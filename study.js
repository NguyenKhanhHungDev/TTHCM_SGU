(() => {
  "use strict";

  const STORAGE_KEY_CHECKLIST = "sgu_tthcm_study_checklist_v1";
  const STORAGE_KEY_FLASHCARDS = "sgu_tthcm_flashcards_known_v1";
  const GUIDE = window.TTHCM_STUDY_GUIDE;
  if (!GUIDE) return;

  // =========================================================================
  // STATE
  // =========================================================================
  let activeSection = "chapters"; // chapters | flashcards | traps | tips | essay | checklist
  let chapterFilter = "all";
  let searchQuery = "";
  let checklistState = {};
  let knownCards = {};

  // Flashcard state
  let fcFilter = "all"; // all | Ch.1..Ch.6 | traps | unknown
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  const el = {
    searchInput: document.getElementById("study-page-search"),
    printBtn: document.getElementById("study-print-btn"),
    sectionHeader: document.getElementById("study-section-header"),
    mainContent: document.getElementById("study-main-content"),
    progressPct: document.getElementById("sidebar-progress-pct"),
    progressBar: document.getElementById("sidebar-progress-bar"),
    progressMeta: document.getElementById("sidebar-progress-meta"),
  };

  // =========================================================================
  // UTILITIES
  // =========================================================================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function loadPersistence() {
    try {
      const rawC = localStorage.getItem(STORAGE_KEY_CHECKLIST);
      if (rawC) checklistState = JSON.parse(rawC) || {};
    } catch {
      checklistState = {};
    }
    try {
      const rawF = localStorage.getItem(STORAGE_KEY_FLASHCARDS);
      if (rawF) knownCards = JSON.parse(rawF) || {};
    } catch {
      knownCards = {};
    }
  }

  function saveChecklist() {
    try {
      localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(checklistState));
    } catch {
      // ignore
    }
  }

  function saveKnownCards() {
    try {
      localStorage.setItem(STORAGE_KEY_FLASHCARDS, JSON.stringify(knownCards));
    } catch {
      // ignore
    }
  }

  // =========================================================================
  // BUILD FLASHCARD DECK (42 Keyword Triggers + 22 SGU Trap Pairs = 64 Cards)
  // =========================================================================
  function getAllFlashcards() {
    const kwCards = (GUIDE.keywordTriggers || []).map((k, idx) => ({
      id: `kw-${idx}`,
      type: "Từ khóa chốt nhanh",
      chapter: k.chapter,
      front: k.trigger,
      hint: "Nhìn thấy từ khóa này trên đề SGU → chốt ngay đáp án nào?",
      back: k.target,
    }));

    const trapCards = (GUIDE.traps || []).map((t, idx) => {
      const shortChap = t.chapter.replace("Chương ", "Ch.");
      return {
        id: `trap-${idx}`,
        type: "Cặp hay bẫy SGU",
        chapter: shortChap,
        front: `Phân biệt: ${t.pairA}  vs  ${t.pairB}`,
        hint: "Đề SGU rất hay tráo chữ hai khái niệm này — điểm khác nhau cốt lõi là gì?",
        back: t.rule,
      };
    });

    return [...kwCards, ...trapCards];
  }

  function rebuildFlashcardDeck(shouldShuffle) {
    const all = getAllFlashcards();
    const q = normalizeVi(searchQuery.trim());
    let list = all.filter((card) => {
      if (fcFilter === "traps" && card.type !== "Cặp hay bẫy SGU") return false;
      if (fcFilter === "unknown" && knownCards[card.id]) return false;
      if (fcFilter.startsWith("Ch.") && card.chapter !== fcFilter) return false;
      if (q) {
        return normalizeVi(`${card.chapter} ${card.type} ${card.front} ${card.back}`).includes(q);
      }
      return true;
    });
    if (shouldShuffle) list = shuffleArray(list);
    fcDeck = list;
    fcIndex = 0;
    fcFlipped = false;
  }

  // =========================================================================
  // SIDEBAR PROGRESS & NAVIGATION
  // =========================================================================
  function updateProgressWidgets() {
    const allChecklist = (GUIDE.checklistGroups || []).flatMap((g) => g.items);
    const doneChecklist = allChecklist.filter((it) => Boolean(checklistState[it.id])).length;
    const pct = allChecklist.length > 0 ? Math.round((doneChecklist / allChecklist.length) * 100) : 0;

    const allCards = getAllFlashcards();
    const knownCount = allCards.filter((c) => Boolean(knownCards[c.id])).length;

    el.progressPct.textContent = `${pct}%`;
    el.progressBar.style.width = `${pct}%`;
    el.progressMeta.textContent = `Đã thuộc ${doneChecklist}/${allChecklist.length} mục checklist · ${knownCount}/${allCards.length} thẻ Flashcard`;
  }

  const SECTION_META = {
    chapters: {
      title: "01 · Kiến thức cốt lõi (Chương 1 – Chương 6)",
      desc: "Học trọn phần này để nắm đủ 100% kiến thức giải quyết 23 mã đề SGU & 6 Giáo án (2022–01/2026). Mỗi chương mở đầu bằng công thức nhớ nhanh 30 giây.",
    },
    flashcards: {
      title: "02 · Luyện Flashcard lật thẻ (64 thẻ học chủ động)",
      desc: "Bấm vào thẻ hoặc nhấn phím Space để lật mặt sau; dùng phím ← / → để chuyển thẻ và đánh dấu thẻ đã thuộc.",
    },
    traps: {
      title: "03 · Từ điển 42 Từ khóa chốt nhanh & 22 Cặp khái niệm hay bẫy",
      desc: "Quét nhanh 42 từ khóa “nhìn là khoanh” và 22 cặp hay bị tráo chữ nhất trong đề thật SGU (đối chiếu từ ảnh bài thi chấm mực đỏ).",
    },
    tips: {
      title: "04 · Playbook gỡ bí khi chưa biết chắc đáp án",
      desc: "Lưu đồ loại trừ 30 giây, 10 chiến thuật kèm ví dụ câu hỏi thật A/B/C/D giải từng bước và mổ xẻ Bài đọc hiểu 3 bậc.",
    },
    essay: {
      title: "05 · Công thức Tự luận ~250 từ (ăn trọn 2,5 điểm)",
      desc: "Khung 4 bước / 6 câu vàng, bài mẫu giải phẫu 4 màu (243 từ), bản đồ 10 nhóm đề tủ SGU, bộ cụm từ nối và 6 câu trích dẫn vạn năng.",
    },
    checklist: {
      title: "06 · Checklist ôn tập cấp tốc (3 chặng · 26 mục)",
      desc: "Tick chọn từng mục đã thuộc lòng (tự lưu trên trình duyệt) để kiểm soát độ sẵn sàng cho mục tiêu 9,0+.",
    },
  };

  function renderTableHtml(tbl) {
    if (!tbl) return "";
    return `
      <div class="guide-table-block">
        ${tbl.caption ? `<div class="guide-table-caption">${escapeHtml(tbl.caption)}</div>` : ""}
        <div class="trap-table-wrap">
          <table class="trap-table guide-data-table">
            <thead>
              <tr>${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${tbl.rows
                .map(
                  (row) => `
                  <tr>
                    ${row
                      .map(
                        (cell, ci) =>
                          `<td class="${ci === 0 ? "guide-data-table__lead" : ""}">${escapeHtml(cell).replace(/\n/g, "<br />")}</td>`
                      )
                      .join("")}
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // RENDER ACTIVE STUDY SECTION
  // =========================================================================
  function renderSection() {
    updateProgressWidgets();

    document.querySelectorAll("[data-study-section]").forEach((btn) => {
      const active = btn.getAttribute("data-study-section") === activeSection;
      btn.classList.toggle("study-nav-btn--active", active);
      btn.setAttribute("aria-current", active ? "true" : "false");
    });

    const meta = SECTION_META[activeSection] || SECTION_META.chapters;
    el.sectionHeader.innerHTML = `
      <h2 class="study-canvas__title">${escapeHtml(meta.title)}</h2>
      <p class="study-canvas__desc">${escapeHtml(meta.desc)}</p>
    `;

    const q = normalizeVi(searchQuery.trim());

    // -----------------------------------------------------------------------
    // 01. CHAPTERS
    // -----------------------------------------------------------------------
    if (activeSection === "chapters") {
      const pillsHtml = `
        <div class="guide-subbar">
          <div class="guide-chapter-pills" role="group" aria-label="Lọc theo chương">
            <button type="button" class="guide-pill ${chapterFilter === "all" ? "guide-pill--active" : ""}" data-guide-ch="all">
              Tất cả 6 chương
            </button>
            ${GUIDE.chapters
              .map(
                (ch) => `
                <button type="button" class="guide-pill ${chapterFilter === ch.id ? "guide-pill--active" : ""}" data-guide-ch="${ch.id}">
                  ${escapeHtml(ch.tag)}
                </button>
              `
              )
              .join("")}
          </div>
          <div class="guide-expand-controls">
            <button type="button" class="text-link-btn" data-guide-expand="open">Mở rộng tất cả</button>
            <span class="guide-sep">·</span>
            <button type="button" class="text-link-btn" data-guide-expand="close">Thu gọn</button>
          </div>
        </div>
      `;

      const filtered = GUIDE.chapters.filter((ch) => {
        if (chapterFilter !== "all" && ch.id !== chapterFilter) return false;
        if (!q) return true;
        const secText = ch.sections
          .map((sec) => {
            const pText = (sec.points || []).map((p) => `${p.term} ${p.detail}`).join(" ");
            const tText = sec.table
              ? `${sec.table.caption || ""} ${sec.table.headers.join(" ")} ${sec.table.rows.map((r) => r.join(" ")).join(" ")}`
              : "";
            return `${sec.heading} ${pText} ${tText}`;
          })
          .join(" ");
        return normalizeVi(
          [
            ch.tag,
            ch.title,
            ch.memoryHook || "",
            ch.weightNote,
            ch.watchOut,
            ...(ch.examAnchors || []),
            ...ch.milestones,
            secText,
          ].join(" ")
        ).includes(q);
      });

      if (filtered.length === 0) {
        el.mainContent.innerHTML =
          pillsHtml +
          `<div class="guide-empty">Không tìm thấy mục kiến thức nào khớp với “${escapeHtml(searchQuery)}”. Thử chuyển sang mục Từ khóa &amp; Bẫy hoặc Mẹo gỡ bí.</div>`;
        return;
      }

      const cardsHtml = filtered
        .map(
          (ch, idx) => `
          <details class="guide-chapter-card" ${chapterFilter !== "all" || idx === 0 || Boolean(q) ? "open" : ""}>
            <summary class="guide-chapter-summary">
              <div class="guide-chapter-card__head">
                <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
                <h3 class="guide-chapter-card__title">${escapeHtml(ch.title)}</h3>
              </div>
              <p class="guide-chapter-card__weight">${escapeHtml(ch.weightNote)}</p>
            </summary>

            <div class="guide-chapter-body">
              ${
                ch.memoryHook
                  ? `
                <div class="guide-memory-hook">
                  <div class="guide-memory-hook__title">Mẹo thuộc lòng cả ${escapeHtml(ch.tag)} trong 30 giây</div>
                  <div class="guide-memory-hook__text">${escapeHtml(ch.memoryHook)}</div>
                </div>
              `
                  : ""
              }

              ${ch.sections
                .map(
                  (sec) => `
                  <section class="guide-section">
                    <h4 class="guide-section__heading">${escapeHtml(sec.heading)}</h4>
                    ${
                      sec.points && sec.points.length > 0
                        ? `
                        <ul class="guide-anchor-list">
                          ${sec.points
                            .map(
                              (item) => `
                              <li>
                                <strong>${escapeHtml(item.term)}:</strong>
                                <span>${escapeHtml(item.detail).replace(/\n/g, "<br />")}</span>
                              </li>
                            `
                            )
                            .join("")}
                        </ul>
                      `
                        : ""
                    }
                    ${renderTableHtml(sec.table)}
                  </section>
                `
                )
                .join("")}

              ${
                ch.examAnchors && ch.examAnchors.length > 0
                  ? `
                <div class="guide-exam-anchors">
                  <div class="guide-exam-anchors__title">Chi tiết đinh hay ra trực tiếp trong đề thật SGU &amp; Giáo án (học thuộc để không sót điểm)</div>
                  <ul class="guide-exam-anchors__list">
                    ${ch.examAnchors.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
                  </ul>
                </div>
              `
                  : ""
              }

              <div class="guide-milestones">
                <span class="guide-milestones__label">Mốc năm &amp; tác phẩm trọng tâm:</span>
                <div class="guide-milestones__chips">
                  ${ch.milestones.map((m) => `<span class="guide-milestone-chip">${escapeHtml(m)}</span>`).join("")}
                </div>
              </div>

              <div class="guide-watchout">
                <strong>Cảnh báo rơi điểm thực tế SGU:</strong> ${escapeHtml(ch.watchOut)}
              </div>
            </div>
          </details>
        `
        )
        .join("");

      el.mainContent.innerHTML =
        pillsHtml + `<div class="guide-chapter-grid">${cardsHtml}</div>`;
      return;
    }

    // -----------------------------------------------------------------------
    // 02. INTERACTIVE FLASHCARDS (64 CARDS)
    // -----------------------------------------------------------------------
    if (activeSection === "flashcards") {
      const filters = [
        { id: "all", label: "Tất cả (64)" },
        { id: "unknown", label: "Chưa thuộc" },
        { id: "traps", label: "22 Cặp bẫy SGU" },
        { id: "Ch.1", label: "Ch.1" },
        { id: "Ch.2", label: "Ch.2" },
        { id: "Ch.3", label: "Ch.3" },
        { id: "Ch.4", label: "Ch.4" },
        { id: "Ch.5", label: "Ch.5" },
        { id: "Ch.6", label: "Ch.6" },
      ];

      const toolbarHtml = `
        <div class="guide-subbar">
          <div class="guide-chapter-pills">
            ${filters
              .map(
                (f) => `
                <button type="button" class="guide-pill ${fcFilter === f.id ? "guide-pill--active" : ""}" data-fc-filter="${f.id}">
                  ${escapeHtml(f.label)}
                </button>
              `
              )
              .join("")}
          </div>
          <div class="guide-expand-controls">
            <button type="button" class="text-link-btn" data-fc-action="shuffle">Trộn thứ tự thẻ</button>
            <span class="guide-sep">·</span>
            <button type="button" class="text-link-btn" data-fc-action="reset">Đặt lại đã thuộc</button>
          </div>
        </div>
      `;

      if (fcDeck.length === 0) {
        el.mainContent.innerHTML =
          toolbarHtml +
          `<div class="guide-empty">Không còn thẻ nào trong bộ lọc này (hoặc bạn đã đánh dấu thuộc hết!). Bấm “Tất cả (64)” hoặc “Đặt lại đã thuộc” để ôn lại.</div>`;
        return;
      }

      if (fcIndex >= fcDeck.length) fcIndex = 0;
      const card = fcDeck[fcIndex];
      const isKnown = Boolean(knownCards[card.id]);

      el.mainContent.innerHTML = `
        ${toolbarHtml}
        <div class="fc-stage">
          <div class="fc-meta">
            <span class="fc-counter">Thẻ <strong>${fcIndex + 1}</strong> / ${fcDeck.length}</span>
            <div class="fc-tags">
              <span class="guide-chapter-badge">${escapeHtml(card.chapter)}</span>
              <span class="auto-chip">${escapeHtml(card.type)}</span>
              ${isKnown ? `<span class="auto-chip auto-chip--ok">✓ Đã thuộc</span>` : ""}
            </div>
          </div>

          <button type="button" class="fc-card ${fcFlipped ? "fc-card--flipped" : ""}" data-fc-action="flip" aria-pressed="${fcFlipped}">
            <div class="fc-card__face-label">
              ${fcFlipped ? "ĐÁP ÁN CHUẨN SGU (Bấm để úp lại)" : "CÂU HỎI / TỪ KHÓA (Bấm hoặc nhấn Space để lật)"}
            </div>
            <div class="fc-card__content">
              ${fcFlipped ? escapeHtml(card.back) : escapeHtml(card.front)}
            </div>
            <div class="fc-card__hint">
              ${fcFlipped ? "Tự kiểm tra xem bạn vừa nhẩm có trúng từ khóa này không!" : escapeHtml(card.hint)}
            </div>
          </button>

          <div class="fc-controls">
            <button type="button" class="tool-btn" data-fc-action="prev">← Thẻ trước</button>
            <button type="button" class="tool-btn ${isKnown ? "fc-known-btn--active" : ""}" data-fc-action="toggle-known">
              ${isKnown ? "✓ Đã thuộc (bấm bỏ đánh dấu)" : "Đánh dấu Đã thuộc"}
            </button>
            <button type="button" class="primary-btn" data-fc-action="next">Thẻ tiếp theo →</button>
          </div>
        </div>
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // 03. TRAPS & KEYWORD TRIGGERS
    // -----------------------------------------------------------------------
    if (activeSection === "traps") {
      const kwFiltered = (GUIDE.keywordTriggers || []).filter(
        (k) => !q || normalizeVi(`${k.chapter} ${k.trigger} ${k.target}`).includes(q)
      );
      const trapsFiltered = (GUIDE.traps || []).filter(
        (t) => !q || normalizeVi(`${t.chapter} ${t.pairA} ${t.pairB} ${t.rule}`).includes(q)
      );

      if (kwFiltered.length === 0 && trapsFiltered.length === 0) {
        el.mainContent.innerHTML = `<div class="guide-empty">Không tìm thấy từ khóa hoặc cặp bẫy nào khớp với “${escapeHtml(searchQuery)}”.</div>`;
        return;
      }

      el.mainContent.innerHTML = `
        <div class="guide-callout">
          <strong>Mẹo học siêu tốc trước giờ thi:</strong> Đọc kỹ <strong>${(GUIDE.traps || []).length} cặp khái niệm hay bị tráo chữ</strong> trước, sau đó quét nhanh <strong>${(GUIDE.keywordTriggers || []).length} từ khóa “nhìn là chốt”</strong> (hoặc bấm sang mục <strong>02 · Flashcard</strong> để luyện lật thẻ).
        </div>

        ${
          trapsFiltered.length > 0
            ? `
          <h3 class="guide-subhead">A. Bảng ${trapsFiltered.length} cặp khái niệm hay bẫy &amp; dễ nhầm nhất đề SGU</h3>
          <div class="trap-table-wrap guide-block-gap">
            <table class="trap-table">
              <thead>
                <tr>
                  <th>Chương</th>
                  <th>Cặp khái niệm rất dễ nhầm</th>
                  <th>Chốt phân biệt chuẩn để khoanh đúng</th>
                </tr>
              </thead>
              <tbody>
                ${trapsFiltered
                  .map(
                    (t) => `
                    <tr>
                      <td class="trap-table__ch">${escapeHtml(t.chapter)}</td>
                      <td class="trap-table__pair">
                        <span class="trap-chip trap-chip--a">${escapeHtml(t.pairA)}</span>
                        <span class="trap-vs">vs</span>
                        <span class="trap-chip trap-chip--b">${escapeHtml(t.pairB)}</span>
                      </td>
                      <td class="trap-table__rule">${escapeHtml(t.rule)}</td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
            : ""
        }

        ${
          kwFiltered.length > 0
            ? `
          <h3 class="guide-subhead">B. Từ điển ${kwFiltered.length} từ khóa “Nhìn thấy trên đề → Chốt ngay đáp án”</h3>
          <div class="kw-grid">
            ${kwFiltered
              .map(
                (k) => `
                <div class="kw-card">
                  <div class="kw-card__top">
                    <span class="kw-card__ch">${escapeHtml(k.chapter)}</span>
                    <strong class="kw-card__trigger">${escapeHtml(k.trigger)}</strong>
                  </div>
                  <div class="kw-card__arrow" aria-hidden="true">→</div>
                  <div class="kw-card__target">${escapeHtml(k.target)}</div>
                </div>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // 04. TEST-TAKING TIPS PLAYBOOK
    // -----------------------------------------------------------------------
    if (activeSection === "tips") {
      const flow = GUIDE.decisionFlow || [];
      const filtered = (GUIDE.tips || []).filter((tip) => {
        if (!q) return true;
        const cs = tip.caseStudy
          ? `${tip.caseStudy.stem} ${tip.caseStudy.options.join(" ")} ${tip.caseStudy.walkthrough}`
          : "";
        return normalizeVi(`${tip.category} ${tip.badge} ${tip.title} ${tip.rule} ${tip.whySgu || ""} ${cs}`).includes(q);
      });
      const rw = GUIDE.readingWalkthrough;

      if (filtered.length === 0) {
        el.mainContent.innerHTML = `<div class="guide-empty">Không tìm thấy mẹo nào khớp với “${escapeHtml(searchQuery)}”.</div>`;
        return;
      }

      el.mainContent.innerHTML = `
        <div class="guide-callout guide-callout--accent">
          <strong>Nguyên tắc vàng:</strong> Mẹo là <em>quy trình loại trừ khoa học</em> giúp chuyển những câu phân vân từ xác suất 25% → 50% → 85–90% đúng khi đi thi thật.
        </div>

        ${
          !q && flow.length > 0
            ? `
          <h3 class="guide-subhead">Quy trình 30 giây gỡ bí khi gặp câu chưa biết chắc đáp án</h3>
          <div class="flow-grid guide-block-gap">
            ${flow
              .map(
                (f) => `
                <div class="flow-card">
                  <span class="flow-card__step">${escapeHtml(f.step)}</span>
                  <strong class="flow-card__title">${escapeHtml(f.title)}</strong>
                  <p class="flow-card__detail">${escapeHtml(f.detail)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }

        <h3 class="guide-subhead">${filtered.length} Chiến thuật xử lý thực chiến (kèm ví dụ giải từng bước)</h3>
        <div class="tips-list guide-block-gap">
          ${filtered
            .map(
              (tip, idx) => `
              <article class="tip-card tip-card--rich">
                <div class="tip-card__top">
                  <span class="tip-card__num">Mẹo ${idx + 1}</span>
                  <span class="tip-card__cat">${escapeHtml(tip.category)}</span>
                  <span class="tip-card__badge">${escapeHtml(tip.badge)}</span>
                </div>
                <h4 class="tip-card__title">${escapeHtml(tip.title)}</h4>
                <p class="tip-card__rule">${escapeHtml(tip.rule).replace(/\n/g, "<br />")}</p>
                ${tip.whySgu ? `<div class="tip-card__why"><strong>Vì sao hay gặp ở SGU:</strong> ${escapeHtml(tip.whySgu)}</div>` : ""}
                ${
                  tip.caseStudy
                    ? `
                    <div class="tip-case">
                      <div class="tip-case__stem"><strong>Ví dụ thực chiến:</strong> ${escapeHtml(tip.caseStudy.stem)}</div>
                      <ul class="tip-case__opts">${tip.caseStudy.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
                      <div class="tip-case__solve"><strong>Cách loại trừ &amp; chốt:</strong> ${escapeHtml(tip.caseStudy.walkthrough)}</div>
                    </div>
                  `
                    : ""
                }
              </article>
            `
            )
            .join("")}
        </div>

        ${
          rw && (!q || normalizeVi(`${rw.title} ${rw.passage}`).includes(q))
            ? `
          <h3 class="guide-subhead">${escapeHtml(rw.title)}</h3>
          <div class="rw-card">
            <blockquote class="rw-card__passage">${escapeHtml(rw.passage)}</blockquote>
            <div class="rw-steps">
              ${rw.steps
                .map(
                  (s) => `
                  <div class="rw-step">
                    <span class="rw-step__level">${escapeHtml(s.level)}</span>
                    <div class="rw-step__q">${escapeHtml(s.question)}</div>
                    <div class="rw-step__how">${escapeHtml(s.howToSpot)}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // 05. ESSAY 250 WORDS BLUEPRINT
    // -----------------------------------------------------------------------
    if (activeSection === "essay") {
      const bp = GUIDE.essayBlueprint;
      const sample = bp.dissectedSample;
      const topTen = (bp.topTenEssayMap || []).filter(
        (it) => !q || normalizeVi(`${it.topic} ${it.mustHave}`).includes(q)
      );
      const quotesFiltered = (bp.goldenQuotes || []).filter(
        (it) => !q || normalizeVi(`${it.chapter} ${it.quote} ${it.useFor}`).includes(q)
      );

      el.mainContent.innerHTML = `
        <div class="guide-callout">
          <strong>Mục tiêu Phần 3 Tự luận (${escapeHtml(bp.maxPoints)}):</strong>
          Viết thành <strong>1 đoạn văn liền mạch</strong> dài <strong>${escapeHtml(bp.targetWords)}</strong>, bám đủ 4 mắt xích dưới đây để ăn trọn biểu điểm giảng viên SGU.
        </div>

        <div class="essay-steps-grid">
          ${bp.steps
            .map(
              (s) => `
              <div class="essay-step-card">
                <div class="essay-step-card__head">
                  <strong>${escapeHtml(s.step)}</strong>
                  <span class="essay-step-card__pts">${escapeHtml(s.points)}</span>
                </div>
                <div class="essay-step-card__words">Độ dài gợi ý: ${escapeHtml(s.words)}</div>
                <p class="essay-step-card__guide">${escapeHtml(s.guide)}</p>
              </div>
            `
            )
            .join("")}
        </div>

        ${
          sample && !q
            ? `
          <h3 class="guide-subhead">Giải phẫu trực quan 1 Bài viết mẫu đạt 2,5/2,5 điểm (${escapeHtml(sample.wordCount)})</h3>
          <div class="dissect-card guide-block-gap">
            <div class="dissect-card__prompt"><strong>Đề minh họa:</strong> ${escapeHtml(sample.prompt)}</div>
            <div class="dissect-segments">
              ${sample.segments
                .map(
                  (seg) => `
                  <div class="dissect-seg dissect-seg--${escapeHtml(seg.tone)}">
                    <span class="dissect-seg__label">${escapeHtml(seg.label)}</span>
                    <p class="dissect-seg__text">${escapeHtml(seg.text)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          topTen.length > 0
            ? `
          <h3 class="guide-subhead">Bản đồ ${topTen.length} nhóm đề Tự luận tủ hay ra nhất SGU (3 ý bắt buộc mỗi đề)</h3>
          <div class="trap-table-wrap guide-block-gap">
            <table class="trap-table guide-data-table">
              <thead>
                <tr>
                  <th>Nhóm đề tủ SGU</th>
                  <th>3 Ý vàng bắt buộc phải có để ăn trọn 2,5 điểm</th>
                </tr>
              </thead>
              <tbody>
                ${topTen
                  .map(
                    (it) => `
                    <tr>
                      <td class="guide-data-table__lead">${escapeHtml(it.topic)}</td>
                      <td>${escapeHtml(it.mustHave)}</td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
            : ""
        }

        ${
          !q && bp.connectors
            ? `
          <h3 class="guide-subhead">Bộ cụm từ nối học thuật giúp đoạn văn mạch lạc</h3>
          <div class="connectors-grid guide-block-gap">
            ${bp.connectors
              .map(
                (c) => `
                <div class="connector-card">
                  <strong>${escapeHtml(c.role)}:</strong>
                  <span>${escapeHtml(c.phrases)}</span>
                </div>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }

        ${
          quotesFiltered.length > 0
            ? `
          <h3 class="guide-subhead">6 Câu trích dẫn “vạn năng” của Hồ Chí Minh (mỗi chương 1 câu dễ thuộc)</h3>
          <div class="quotes-grid">
            ${quotesFiltered
              .map(
                (it) => `
                <div class="quote-card">
                  <span class="guide-chapter-badge">${escapeHtml(it.chapter)}</span>
                  <blockquote class="quote-card__text">${escapeHtml(it.quote)}</blockquote>
                  <div class="quote-card__use"><strong>Dùng cho đề:</strong> ${escapeHtml(it.useFor)}</div>
                </div>
              `
              )
              .join("")}
          </div>
        `
            : ""
        }

        <div class="guide-watchout guide-watchout--spaced">
          <strong>4 lỗi khiến bài Tự luận bị trừ điểm oan:</strong>
          <ul class="guide-avoid-list">
            ${bp.avoidMistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
          </ul>
        </div>
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // 06. CHECKLIST
    // -----------------------------------------------------------------------
    const groups = GUIDE.checklistGroups || [];
    const allItems = groups.flatMap((g) => g.items);
    const doneCount = allItems.filter((it) => Boolean(checklistState[it.id])).length;
    const pct = allItems.length > 0 ? Math.round((doneCount / allItems.length) * 100) : 0;

    el.mainContent.innerHTML = `
      <div class="checklist-summary">
        <div class="checklist-summary__top">
          <div>
            <strong>Tiến độ ôn tập của bạn:</strong>
            <span class="checklist-summary__stat">${doneCount} / ${allItems.length} mục (${pct}%)</span>
          </div>
          <button type="button" class="text-link-btn" data-reset-checklist="true">Đặt lại checklist</button>
        </div>
        <div class="checklist-bar" aria-hidden="true">
          <div class="checklist-bar__fill" style="width: ${pct}%"></div>
        </div>
      </div>

      <div class="checklist-groups">
        ${groups
          .map((grp) => {
            const visibleItems = grp.items.filter(
              (it) => !q || normalizeVi(`${grp.title} ${it.text}`).includes(q)
            );
            if (visibleItems.length === 0) return "";
            const grpDone = grp.items.filter((it) => Boolean(checklistState[it.id])).length;
            return `
              <section class="checklist-group">
                <div class="checklist-group__head">
                  <div>
                    <h3 class="checklist-group__title">${escapeHtml(grp.title)}</h3>
                    <p class="checklist-group__desc">${escapeHtml(grp.desc)}</p>
                  </div>
                  <span class="checklist-group__count">${grpDone}/${grp.items.length}</span>
                </div>
                <div class="checklist-items">
                  ${visibleItems
                    .map((it) => {
                      const checked = Boolean(checklistState[it.id]);
                      return `
                        <label class="checklist-item ${checked ? "checklist-item--done" : ""}">
                          <input type="checkbox" data-check-item="${escapeHtml(it.id)}" ${checked ? "checked" : ""} />
                          <span>${escapeHtml(it.text)}</span>
                        </label>
                      `;
                    })
                    .join("")}
                </div>
              </section>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // PRINT FULL STUDY GUIDE
  // =========================================================================
  function printGuide() {
    if (activeSection === "chapters") {
      el.mainContent.querySelectorAll("details.guide-chapter-card").forEach((d) => {
        d.open = true;
      });
    }
    window.print();
  }

  // =========================================================================
  // EVENTS & HASH ROUTING
  // =========================================================================
  function syncSectionFromHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (SECTION_META[hash]) {
      activeSection = hash;
    }
  }

  function bindEvents() {
    window.addEventListener("hashchange", () => {
      syncSectionFromHash();
      if (activeSection === "flashcards" && fcDeck.length === 0) {
        rebuildFlashcardDeck(false);
      }
      renderSection();
    });
    document.querySelectorAll("[data-study-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSection = btn.getAttribute("data-study-section") || "chapters";
        window.history.replaceState(null, "", `#${activeSection}`);
        if (activeSection === "flashcards" && fcDeck.length === 0) {
          rebuildFlashcardDeck(false);
        }
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    el.searchInput.addEventListener("input", () => {
      searchQuery = el.searchInput.value;
      if (activeSection === "flashcards") {
        rebuildFlashcardDeck(false);
      }
      renderSection();
    });

    el.printBtn.addEventListener("click", printGuide);

    el.mainContent.addEventListener("click", (event) => {
      const chBtn = event.target.closest("[data-guide-ch]");
      if (chBtn) {
        chapterFilter = chBtn.getAttribute("data-guide-ch") || "all";
        renderSection();
        return;
      }

      const expBtn = event.target.closest("[data-guide-expand]");
      if (expBtn) {
        const shouldOpen = expBtn.getAttribute("data-guide-expand") === "open";
        el.mainContent.querySelectorAll("details.guide-chapter-card").forEach((d) => {
          d.open = shouldOpen;
        });
        return;
      }

      const resetBtn = event.target.closest("[data-reset-checklist]");
      if (resetBtn) {
        checklistState = {};
        saveChecklist();
        renderSection();
        return;
      }

      const fcFilterBtn = event.target.closest("[data-fc-filter]");
      if (fcFilterBtn) {
        fcFilter = fcFilterBtn.getAttribute("data-fc-filter") || "all";
        rebuildFlashcardDeck(false);
        renderSection();
        return;
      }

      const fcActionBtn = event.target.closest("[data-fc-action]");
      if (fcActionBtn) {
        const act = fcActionBtn.getAttribute("data-fc-action");
        if (act === "flip") {
          fcFlipped = !fcFlipped;
        } else if (act === "prev" && fcDeck.length > 0) {
          fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
          fcFlipped = false;
        } else if (act === "next" && fcDeck.length > 0) {
          fcIndex = (fcIndex + 1) % fcDeck.length;
          fcFlipped = false;
        } else if (act === "toggle-known" && fcDeck[fcIndex]) {
          const cid = fcDeck[fcIndex].id;
          if (knownCards[cid]) delete knownCards[cid];
          else knownCards[cid] = true;
          saveKnownCards();
        } else if (act === "shuffle") {
          rebuildFlashcardDeck(true);
        } else if (act === "reset") {
          knownCards = {};
          saveKnownCards();
          rebuildFlashcardDeck(false);
        }
        renderSection();
      }
    });

    el.mainContent.addEventListener("change", (event) => {
      const cb = event.target.closest("[data-check-item]");
      if (!cb) return;
      const itemId = cb.getAttribute("data-check-item");
      checklistState[itemId] = Boolean(cb.checked);
      saveChecklist();
      renderSection();
    });

    // Keyboard shortcuts for Flashcards
    document.addEventListener("keydown", (event) => {
      if (activeSection !== "flashcards" || fcDeck.length === 0) return;
      if (document.activeElement === el.searchInput) return;
      if (event.code === "Space") {
        event.preventDefault();
        fcFlipped = !fcFlipped;
        renderSection();
      } else if (event.key === "ArrowRight") {
        fcIndex = (fcIndex + 1) % fcDeck.length;
        fcFlipped = false;
        renderSection();
      } else if (event.key === "ArrowLeft") {
        fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
        fcFlipped = false;
        renderSection();
      }
    });
  }

  function init() {
    loadPersistence();
    syncSectionFromHash();
    rebuildFlashcardDeck(false);
    bindEvents();
    renderSection();
  }

  init();
})();
