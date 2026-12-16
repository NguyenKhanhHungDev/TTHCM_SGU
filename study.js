(() => {
  "use strict";

  const STORAGE_KEY_CHECKLIST = "sgu_tthcm_study_checklist_v1";
  const STORAGE_KEY_FLASHCARDS = "sgu_tthcm_flashcards_known_v1";
  const STORAGE_KEY_SECTIONS = "sgu_tthcm_study_sections_v1";
  const STORAGE_KEY_QUIZ = "sgu_tthcm_study_quiz_v1";
  const GUIDE = window.TTHCM_STUDY_GUIDE;
  const EXAM_BANK = window.TTHCM_EXAM_BANK;
  if (!GUIDE) return;

  // =========================================================================
  // STATE
  // =========================================================================
  let activeSection = "chapters"; // chapters | flashcards | quiz | traps | tips | essay | checklist
  let chapterFilter = "ch1"; // Default 1 clean chapter at a time so user is never hit by a wall of text!
  let searchQuery = "";
  let checklistState = {};
  let knownCards = {};
  let sectionMasteryState = {};
  let quizProgress = {}; // qKey -> { selected: number, correct: boolean }
  let toastTimer = null;

  // Flashcard state
  let fcFilter = "all"; // all | Ch.1..Ch.6 | traps | unknown
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  // Chapter Quiz state
  let quizFilter = "all"; // all | Ch.1..Ch.6 | wrong | unanswered
  let quizList = [];
  let quizIndex = 0;
  let quizLimit10 = false;

  const el = {
    searchInput: document.getElementById("study-page-search"),
    printBtn: document.getElementById("study-print-btn"),
    sectionHeader: document.getElementById("study-section-header"),
    mainContent: document.getElementById("study-main-content"),
    progressPct: document.getElementById("sidebar-progress-pct"),
    progressBar: document.getElementById("sidebar-progress-bar"),
    progressMeta: document.getElementById("sidebar-progress-meta"),
    rankBadge: document.getElementById("sidebar-rank-badge"),
    forecastChip: document.getElementById("sidebar-forecast-chip"),
    progressCheer: document.getElementById("sidebar-progress-cheer"),
    cheerToast: document.getElementById("study-cheer-toast"),
    cheerToastTitle: document.getElementById("cheer-toast-title"),
    cheerToastMsg: document.getElementById("cheer-toast-msg"),
    cheerToastClose: document.getElementById("cheer-toast-close"),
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
    try {
      const rawS = localStorage.getItem(STORAGE_KEY_SECTIONS);
      if (rawS) sectionMasteryState = JSON.parse(rawS) || {};
    } catch {
      sectionMasteryState = {};
    }
    try {
      const rawQ = localStorage.getItem(STORAGE_KEY_QUIZ);
      if (rawQ) quizProgress = JSON.parse(rawQ) || {};
    } catch {
      quizProgress = {};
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

  function saveSectionMastery() {
    try {
      localStorage.setItem(STORAGE_KEY_SECTIONS, JSON.stringify(sectionMasteryState));
    } catch {
      // ignore
    }
  }

  function saveQuizProgress() {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(quizProgress));
    } catch {
      // ignore
    }
  }

  // =========================================================================
  // BUILD DEDUPLICATED CHAPTER QUIZ BANK FROM EXAM_BANK (123 UNIQUE MCQS)
  // =========================================================================
  let cachedQuizPool = null;
  function getAllQuizQuestions() {
    if (cachedQuizPool) return cachedQuizPool;
    if (!EXAM_BANK) {
      cachedQuizPool = [];
      return cachedQuizPool;
    }
    const seen = new Set();
    const pool = [];

    function pushQuestion(q, fallbackOrigin) {
      if (!q || !q.question || !Array.isArray(q.options)) return;
      const norm = normalizeVi(q.question).replace(/\s+/g, " ").trim();
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      const m = String(q.chapter || "").match(/Chương\s*([1-6])/i);
      const shortCh = m ? `Ch.${m[1]}` : "Khác";
      pool.push({
        key: q.id || `q-${pool.length}`,
        chapter: shortCh,
        chapterFull: q.chapter || "TTHCM",
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation || "",
        source: q.source || fallbackOrigin || "Kho câu hỏi TTHCM SGU",
      });
    }

    (EXAM_BANK.exams || []).forEach((ex) => {
      const label = `${ex.originBadge || (ex.origin === "real" ? "Đề thật SGU" : "Đề mô phỏng")} · ${ex.code}`;
      (ex.part1 || []).forEach((q) => pushQuestion(q, label));
    });
    (EXAM_BANK.extraPart1Pool || []).forEach((q) => {
      pushQuestion(q, q.source || "Kho luyện bổ sung SGU");
    });

    cachedQuizPool = pool;
    return cachedQuizPool;
  }

  function rebuildQuizList(shouldShuffle, limitCount) {
    const all = getAllQuizQuestions();
    const q = normalizeVi(searchQuery.trim());
    let list = all.filter((item) => {
      const rec = quizProgress[item.key];
      if (quizFilter === "wrong" && (!rec || rec.correct)) return false;
      if (quizFilter === "unanswered" && rec) return false;
      if (quizFilter.startsWith("Ch.") && item.chapter !== quizFilter) return false;
      if (q) {
        return normalizeVi(
          `${item.chapterFull} ${item.question} ${item.options.join(" ")} ${item.explanation}`
        ).includes(q);
      }
      return true;
    });
    if (shouldShuffle) list = shuffleArray(list);
    if (limitCount && list.length > limitCount) {
      list = list.slice(0, limitCount);
    }
    quizList = list;
    quizIndex = 0;
  }

  // =========================================================================
  // MASTERY TIERS, COMPUTATION & ENCOURAGEMENT ENGINE
  // =========================================================================
  const MASTERY_TIERS = [
    {
      min: 0,
      max: 0,
      name: "Sẵn sàng xuất phát",
      forecast: "Mục tiêu 9,0+",
      tone: "neutral",
      shortCheer: "Bắt đầu từ dấu tick đầu tiên — mỗi mục nắm vững là thêm điểm chắc tay!",
      cheer:
        "Hành trình chinh phục 9,0+ bắt đầu từ những bước nhỏ nhất! Hãy đọc Công thức nhớ 30 giây của Chương 1 rồi tick vào chuyên đề đầu tiên — bạn sẽ thấy mình học vào nhanh hơn tưởng tượng rất nhiều.",
    },
    {
      min: 1,
      max: 24,
      name: "Khởi động rất tốt",
      forecast: "Dự kiến ~6,0–6,5đ",
      tone: "info",
      shortCheer: "Bước mở đầu cực chuẩn! Cứ giữ đều nhịp tick từng mục nhỏ nhé.",
      cheer:
        "Bước khởi đầu rất tuyệt! Bạn đã vượt qua sức ì ban đầu rồi đấy. Cứ học chắc từng chuyên đề nhỏ — chỉ cần chạm mốc 25% là khung kiến thức cốt lõi bắt đầu nối thành hệ thống rõ ràng.",
    },
    {
      min: 25,
      max: 49,
      name: "Đang vào guồng mạnh",
      forecast: "Dự kiến ~7,0–7,5đ",
      tone: "info",
      shortCheer: "Đang lên tay rõ rệt! Cố thêm chút nữa để mở khóa mốc 50% (8+).",
      cheer:
        "Bạn đang vào guồng rất mượt! Phần lớn các câu nhận biết ở Phần 1 đã nằm trong tầm tay. Đẩy thêm một nhịp nữa sang mốc 50% là bạn chính thức bước vào vùng điểm 8+ vững vàng.",
    },
    {
      min: 50,
      max: 74,
      name: "Vững nền tảng 8+",
      forecast: "Dự kiến ~8,0–8,5đ",
      tone: "good",
      shortCheer: "Quá chắc tay! Hơn nửa chặng đường đã thuộc về bạn rồi!",
      cheer:
        "Tuyệt vời! Hơn nửa khối kiến thức trọng tâm đã nằm gọn trong đầu bạn. Lúc này bạn đủ sức làm mượt Phần 1 và hầu hết bài đọc Phần 2 — hãy chốt thêm các cặp bẫy & Tự luận để bứt phá lên 9,0+!",
    },
    {
      min: 75,
      max: 94,
      name: "Tự tin chạm mốc 9,0+",
      forecast: "Dự kiến ~9,0–9,25đ",
      tone: "strong",
      shortCheer: "Đỉnh quá! Bạn đang đứng ngay trong vùng điểm 9,0+ SGU rồi!",
      cheer:
        "Quá xuất sắc! Độ nắm vững của bạn đã ở đúng chuẩn mục tiêu 9,0+. Giờ chỉ cần rà nốt vài thẻ Flashcard còn sót và luyện bấm giờ 1–2 đề thật SGU trong Phòng thi A4 là cực kỳ yên tâm.",
    },
    {
      min: 95,
      max: 100,
      name: "Bậc thầy TTHCM · 9,5–10đ",
      forecast: "Sẵn sàng 9,5–10đ",
      tone: "master",
      shortCheer: "Xuất sắc tuyệt đối! Tự tin vào phòng thi và hái điểm 9–10 thôi!",
      cheer:
        "Thật sự nể phục sự kiên trì của bạn! Bạn đã phủ kín toàn bộ kiến thức 6 chương, 26 mục trọng tâm và bộ 64 Flashcard bẫy đề SGU. Giữ tinh thần thật thoải mái — điểm 9–10 đang chờ bạn!",
    },
  ];

  function getTierForPct(pct) {
    return (
      MASTERY_TIERS.find((t) => pct >= t.min && pct <= t.max) ||
      MASTERY_TIERS[MASTERY_TIERS.length - 1]
    );
  }

  function computeMasteryStats() {
    const chapterStats = (GUIDE.chapters || []).map((ch) => {
      const items = (ch.sections || []).map((sec, idx) => {
        const id = `${ch.id}-s${idx + 1}`;
        return {
          id,
          heading: sec.heading,
          done: Boolean(sectionMasteryState[id]),
        };
      });
      const done = items.filter((it) => it.done).length;
      const total = items.length;
      return {
        id: ch.id,
        tag: ch.tag,
        title: ch.title,
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
        items,
      };
    });

    const totalSections = chapterStats.reduce((sum, c) => sum + c.total, 0);
    const doneSections = chapterStats.reduce((sum, c) => sum + c.done, 0);

    const allChecklist = (GUIDE.checklistGroups || []).flatMap((g) => g.items);
    const totalChecklist = allChecklist.length;
    const doneChecklist = allChecklist.filter((it) => Boolean(checklistState[it.id])).length;

    const allCards = getAllFlashcards();
    const totalCards = allCards.length;
    const knownCount = allCards.filter((c) => Boolean(knownCards[c.id])).length;

    const secRatio = totalSections > 0 ? doneSections / totalSections : 0;
    const chkRatio = totalChecklist > 0 ? doneChecklist / totalChecklist : 0;
    const fcRatio = totalCards > 0 ? knownCount / totalCards : 0;

    // Weighted mastery: 40% 6 Chapters + 35% 26 Checklist + 25% 64 Flashcards
    const overallPct = Math.min(
      100,
      Math.round(secRatio * 40 + chkRatio * 35 + fcRatio * 25)
    );

    const tier = getTierForPct(overallPct);
    const tierIdx = MASTERY_TIERS.indexOf(tier);
    const nextTier = tierIdx < MASTERY_TIERS.length - 1 ? MASTERY_TIERS[tierIdx + 1] : null;
    const pctToNext = nextTier ? Math.max(1, nextTier.min - overallPct) : 0;

    const weakestChapter =
      chapterStats
        .filter((c) => c.done < c.total)
        .sort((a, b) => a.pct - b.pct)[0] || null;

    return {
      chapterStats,
      totalSections,
      doneSections,
      secPct: Math.round(secRatio * 100),
      totalChecklist,
      doneChecklist,
      chkPct: Math.round(chkRatio * 100),
      totalCards,
      knownCount,
      fcPct: Math.round(fcRatio * 100),
      overallPct,
      tier,
      nextTier,
      pctToNext,
      weakestChapter,
    };
  }

  function showCheerToast(title, message) {
    if (!el.cheerToast) return;
    el.cheerToastTitle.textContent = title;
    el.cheerToastMsg.textContent = message;
    el.cheerToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.cheerToast.hidden = true;
    }, 4500);
  }

  function checkAndCelebrate(prevStats, nextStats, context) {
    if (nextStats.overallPct <= prevStats.overallPct) return;

    if (prevStats.overallPct === 0 && nextStats.overallPct > 0) {
      showCheerToast(
        "Khởi đầu quá chuẩn!",
        "Bạn vừa ghi dấu tick đầu tiên — giữ nhịp này là điểm 9,0+ hoàn toàn trong tầm tay!"
      );
      return;
    }

    if (nextStats.tier.name !== prevStats.tier.name) {
      showCheerToast(
        `Lên hạng mới: ${nextStats.tier.name} (${nextStats.overallPct}%)`,
        `${nextStats.tier.forecast} — ${nextStats.tier.shortCheer}`
      );
      return;
    }

    if (context && context.completedChapterTag) {
      showCheerToast(
        `Hoàn thành trọn ${context.completedChapterTag}!`,
        `Tuyệt vời! Bạn đã nắm vững toàn bộ chuyên đề của ${context.completedChapterTag} — tiếp tục phát huy nhé!`
      );
      return;
    }

    if (context && context.completedGroupTitle) {
      showCheerToast(
        "Chốt trọn 1 chặng ôn tập!",
        `Bạn vừa hoàn thành ${context.completedGroupTitle}. Cực kỳ chắc tay!`
      );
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
    const stats = computeMasteryStats();

    el.progressPct.textContent = `${stats.overallPct}%`;
    el.progressBar.style.width = `${stats.overallPct}%`;
    el.progressMeta.textContent = `${stats.doneSections}/${stats.totalSections} chuyên đề · ${stats.doneChecklist}/${stats.totalChecklist} checklist · ${stats.knownCount}/${stats.totalCards} thẻ`;

    if (el.rankBadge) {
      el.rankBadge.textContent = stats.tier.name;
      el.rankBadge.className = `study-rank-badge study-rank-badge--${stats.tier.tone}`;
    }
    if (el.forecastChip) {
      el.forecastChip.textContent = stats.tier.forecast;
    }
    if (el.progressCheer) {
      el.progressCheer.textContent = stats.tier.shortCheer;
    }
  }

  const SECTION_META = {
    chapters: {
      title: "Kiến thức cốt lõi (Chương 1 – Chương 6)",
      desc: "Chọn từng chương ở thanh bên dưới để học gọn, đọc mẹo nhớ 30 giây và tick Đã nắm vững ngay từng mục.",
    },
    flashcards: {
      title: "Flashcard lật thẻ chủ động (64 thẻ)",
      desc: "Bấm vào thẻ hoặc nhấn Space để lật mặt sau · Phím ← / → để qua thẻ.",
    },
    quiz: {
      title: "Luyện trắc nghiệm theo chương (123 câu)",
      desc: "Chọn đáp án là chấm & hiện giải thích ngay lập tức, không bấm giờ.",
    },
    traps: {
      title: "42 Từ khóa chốt nhanh & 22 Cặp hay bẫy",
      desc: "Bảng tra siêu tốc những chỗ đề SGU hay tráo chữ nhất.",
    },
    tips: {
      title: "10 Mẹo gỡ bí khi chưa chắc đáp án",
      desc: "Lưu đồ loại trừ 30 giây, ví dụ câu hỏi thật A/B/C/D & cách làm Bài đọc hiểu 3 bậc.",
    },
    essay: {
      title: "Công thức Tự luận ~250 từ (2,5 điểm)",
      desc: "Khung 4 bước, bài mẫu giải phẫu 4 màu (243 từ) & 10 nhóm đề tủ SGU.",
    },
    checklist: {
      title: "Checklist nắm vững & Động lực 9,0+",
      desc: "Theo dõi % nắm vững toàn môn, dự báo điểm và các mốc tiếp theo.",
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
    // 01. CHAPTERS (1 CLEAN CHAPTER AT A TIME + COLLAPSIBLE ACCORDIONS)
    // -----------------------------------------------------------------------
    if (activeSection === "chapters") {
      const pillsHtml = `
        <div class="guide-subbar">
          <div class="guide-chapter-pills" role="group" aria-label="Chọn chương học">
            ${GUIDE.chapters
              .map((ch) => {
                const sDone = ch.sections.filter((_, i) => Boolean(sectionMasteryState[`${ch.id}-s${i + 1}`])).length;
                const isAll = sDone === ch.sections.length && ch.sections.length > 0;
                return `
                  <button type="button" class="guide-pill ${chapterFilter === ch.id && !q ? "guide-pill--active" : ""}" data-guide-ch="${ch.id}">
                    ${isAll ? "✓ " : ""}${escapeHtml(ch.tag)}
                  </button>
                `;
              })
              .join("")}
            <button type="button" class="guide-pill ${chapterFilter === "all" && !q ? "guide-pill--active" : ""}" data-guide-ch="all">
              Xem cả 6 chương
            </button>
          </div>
          <div class="guide-expand-controls">
            <button type="button" class="text-link-btn" data-guide-expand="open">Mở hết mục</button>
            <span class="guide-sep">·</span>
            <button type="button" class="text-link-btn" data-guide-expand="close">Thu gọn</button>
          </div>
        </div>
      `;

      const filtered = GUIDE.chapters.filter((ch) => {
        if (!q && chapterFilter !== "all" && ch.id !== chapterFilter) return false;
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
          `<div class="guide-empty">Không tìm thấy mục kiến thức nào khớp với “${escapeHtml(searchQuery)}”. Thử tìm ở mục Từ khóa &amp; Bẫy hoặc Luyện trắc nghiệm.</div>`;
        return;
      }

      const cardsHtml = filtered
        .map((ch) => {
          const chIndex = GUIDE.chapters.findIndex((c) => c.id === ch.id);
          const nextCh = chIndex >= 0 && chIndex < GUIDE.chapters.length - 1 ? GUIDE.chapters[chIndex + 1] : null;
          const secTotal = ch.sections.length;
          const secDone = ch.sections.filter((_, sIdx) => Boolean(sectionMasteryState[`${ch.id}-s${sIdx + 1}`])).length;
          const chAllDone = secTotal > 0 && secDone === secTotal;
          return `
          <article class="guide-chapter-card">
            <div class="guide-chapter-card__head">
              <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
              <h3 class="guide-chapter-card__title">${escapeHtml(ch.title)}</h3>
              <span class="chapter-mastery-pill ${chAllDone ? "chapter-mastery-pill--done" : secDone > 0 ? "chapter-mastery-pill--partial" : ""}">
                ${chAllDone ? `✓ Đã vững (${secDone}/${secTotal})` : `Nắm vững: ${secDone}/${secTotal}`}
              </span>
            </div>
            <p class="guide-chapter-card__weight">${escapeHtml(ch.weightNote)}</p>

            <div class="guide-chapter-body">
              ${
                ch.memoryHook
                  ? `
                <div class="guide-memory-hook">
                  <div class="guide-memory-hook__title">Tóm gọn nhớ nhanh trong 30 giây</div>
                  <div class="guide-memory-hook__text">${escapeHtml(ch.memoryHook)}</div>
                </div>
              `
                  : ""
              }

              ${ch.sections
                .map((sec, sIdx) => {
                  const secId = `${ch.id}-s${sIdx + 1}`;
                  const secChecked = Boolean(sectionMasteryState[secId]);
                  const openByDefault = sIdx === 0 || Boolean(q);
                  return `
                  <details class="study-acc ${secChecked ? "study-acc--mastered" : ""}" ${openByDefault ? "open" : ""}>
                    <summary class="study-acc__summary">
                      <span class="study-acc__title">${escapeHtml(sec.heading)}</span>
                      <label class="sec-mastery-toggle ${secChecked ? "sec-mastery-toggle--done" : ""}" onclick="event.stopPropagation()">
                        <input type="checkbox" data-sec-mastery="${secId}" data-sec-chapter="${ch.id}" ${secChecked ? "checked" : ""} />
                        <span>${secChecked ? "✓ Đã vững" : "Tick đã vững"}</span>
                      </label>
                    </summary>
                    <div class="study-acc__body">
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
                    </div>
                  </details>
                `;
                })
                .join("")}

              <details class="study-extra-details" ${q ? "open" : ""}>
                <summary>Chi tiết đinh hay ra đề SGU, Mốc năm &amp; Cảnh báo bẫy (${escapeHtml(ch.tag)})</summary>
                <div class="guide-chapter-body">
                  ${
                    ch.examAnchors && ch.examAnchors.length > 0
                      ? `
                    <div class="guide-exam-anchors">
                      <div class="guide-exam-anchors__title">Chi tiết đinh hay ra trực tiếp</div>
                      <ul class="guide-exam-anchors__list">
                        ${ch.examAnchors.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
                      </ul>
                    </div>
                  `
                      : ""
                  }

                  <div class="guide-milestones">
                    <span class="guide-milestones__label">Mốc năm &amp; tác phẩm:</span>
                    <div class="guide-milestones__chips">
                      ${ch.milestones.map((m) => `<span class="guide-milestone-chip">${escapeHtml(m)}</span>`).join("")}
                    </div>
                  </div>

                  <div class="guide-watchout">
                    <strong>Cảnh báo bẫy SGU:</strong> ${escapeHtml(ch.watchOut)}
                  </div>
                </div>
              </details>

              <div class="chapter-complete-bar">
                <button
                  type="button"
                  class="tool-btn ${chAllDone ? "fc-known-btn--active" : ""}"
                  data-toggle-chapter-all="${ch.id}"
                >
                  ${chAllDone ? `✓ Đã nắm trọn ${escapeHtml(ch.tag)}` : `Tick nắm trọn ${escapeHtml(ch.tag)}`}
                </button>
                <div class="guide-expand-controls">
                  <button type="button" class="tool-btn" data-quiz-chapter="${escapeHtml(ch.tag.replace("Chương ", "Ch."))}">
                    Luyện câu hỏi ${escapeHtml(ch.tag)}
                  </button>
                  ${
                    nextCh && chapterFilter !== "all"
                      ? `<button type="button" class="primary-btn" data-guide-ch="${nextCh.id}">Sang ${escapeHtml(nextCh.tag)} →</button>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </article>
        `;
        })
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
    // 03. CHAPTER-BY-CHAPTER INSTANT QUIZ TRAINER (123 UNIQUE MCQS)
    // -----------------------------------------------------------------------
    if (activeSection === "quiz") {
      const allQuiz = getAllQuizQuestions();
      const answeredCount = allQuiz.filter((it) => Boolean(quizProgress[it.key])).length;
      const correctCount = allQuiz.filter((it) => quizProgress[it.key] && quizProgress[it.key].correct).length;
      const wrongCount = answeredCount - correctCount;
      const accPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

      const filters = [
        { id: "all", label: `Tất cả (${allQuiz.length})` },
        { id: "unanswered", label: `Chưa làm (${allQuiz.length - answeredCount})` },
        { id: "wrong", label: `Câu làm sai (${wrongCount})` },
        { id: "Ch.1", label: "Ch.1" },
        { id: "Ch.2", label: "Ch.2" },
        { id: "Ch.3", label: "Ch.3" },
        { id: "Ch.4", label: "Ch.4" },
        { id: "Ch.5", label: "Ch.5" },
        { id: "Ch.6", label: "Ch.6" },
      ];

      const statsBarHtml = `
        <div class="quiz-stats-strip">
          <div class="quiz-stat-box">
            <span>Đã luyện</span>
            <strong>${answeredCount}/${allQuiz.length} câu</strong>
          </div>
          <div class="quiz-stat-box quiz-stat-box--ok">
            <span>Trả lời đúng</span>
            <strong>${correctCount} câu (${accPct}%)</strong>
          </div>
          <div class="quiz-stat-box quiz-stat-box--err">
            <span>Cần xem lại</span>
            <strong>${wrongCount} câu</strong>
          </div>
          <div class="quiz-stat-actions">
            <button type="button" class="tool-btn" data-quiz-action="drill10">Ôn nhanh 10 câu ngẫu nhiên</button>
            <button type="button" class="text-link-btn" data-quiz-action="reset">Làm lại từ đầu</button>
          </div>
        </div>
      `;

      const filterBarHtml = `
        <div class="guide-subbar">
          <div class="guide-chapter-pills">
            ${filters
              .map(
                (f) => `
                <button type="button" class="guide-pill ${quizFilter === f.id && !quizLimit10 ? "guide-pill--active" : ""}" data-quiz-filter="${f.id}">
                  ${escapeHtml(f.label)}
                </button>
              `
              )
              .join("")}
          </div>
          <div class="guide-expand-controls">
            <button type="button" class="text-link-btn" data-quiz-action="shuffle">Trộn thứ tự câu</button>
          </div>
        </div>
      `;

      if (quizList.length === 0) {
        el.mainContent.innerHTML =
          statsBarHtml +
          filterBarHtml +
          `<div class="guide-empty">Không có câu hỏi nào trong bộ lọc này${quizFilter === "wrong" ? " — chúc mừng, bạn chưa có câu sai nào!" : "."} Hãy chọn “Tất cả” hoặc chương khác để tiếp tục luyện.</div>`;
        return;
      }

      if (quizIndex >= quizList.length) quizIndex = 0;
      const item = quizList[quizIndex];
      const rec = quizProgress[item.key];
      const letters = ["A", "B", "C", "D"];

      el.mainContent.innerHTML = `
        ${statsBarHtml}
        ${filterBarHtml}
        <article class="quiz-card">
          <div class="quiz-card__meta">
            <span class="fc-counter">Câu <strong>${quizIndex + 1}</strong> / ${quizList.length}${quizLimit10 ? " (Bộ ôn nhanh 10 câu)" : ""}</span>
            <div class="fc-tags">
              <span class="guide-chapter-badge">${escapeHtml(item.chapterFull)}</span>
              <span class="auto-chip">${escapeHtml(item.source)}</span>
            </div>
          </div>

          <h3 class="quiz-card__stem">${escapeHtml(item.question)}</h3>

          <div class="quiz-options">
            ${item.options
              .map((opt, idx) => {
                let cls = "quiz-opt";
                if (rec) {
                  if (idx === item.correct) cls += " quiz-opt--correct";
                  else if (idx === rec.selected && !rec.correct) cls += " quiz-opt--wrong";
                }
                return `
                  <button type="button" class="${cls}" data-quiz-pick="${idx}" ${rec ? "disabled" : ""}>
                    <span class="quiz-opt__letter">${letters[idx]}</span>
                    <span class="quiz-opt__text">${escapeHtml(opt)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            rec
              ? `
              <div class="quiz-feedback ${rec.correct ? "quiz-feedback--ok" : "quiz-feedback--err"}">
                <div class="quiz-feedback__head">
                  <strong>${rec.correct ? "✓ Chính xác! Rất chắc kiến thức!" : `✗ Chưa đúng — Đáp án đúng là ${letters[item.correct]}`}</strong>
                  <button type="button" class="text-link-btn" data-quiz-action="retry-one">Làm lại câu này</button>
                </div>
                ${
                  item.explanation
                    ? `<p class="quiz-feedback__exp"><strong>Giải thích:</strong> ${escapeHtml(item.explanation)}</p>`
                    : ""
                }
              </div>
            `
              : `<p class="quiz-card__hint">Chọn 1 đáp án A/B/C/D để kiểm tra ngay kèm lời giải thích chi tiết.</p>`
          }

          <div class="fc-controls">
            <button type="button" class="tool-btn" data-quiz-action="prev">← Câu trước</button>
            <button type="button" class="primary-btn" data-quiz-action="next">Câu tiếp theo →</button>
          </div>
        </article>
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // 04. TRAPS & KEYWORD TRIGGERS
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
    // 06. MASTERY CHECKLIST & ENCOURAGEMENT DASHBOARD
    // -----------------------------------------------------------------------
    const stats = computeMasteryStats();
    const groups = GUIDE.checklistGroups || [];

    const nextStepHtml = stats.nextTier
      ? `Còn tăng thêm <strong>+${stats.pctToNext}%</strong> nữa là bạn mở khóa hạng <strong>${escapeHtml(stats.nextTier.name)}</strong> (${escapeHtml(stats.nextTier.forecast)}).`
      : `Bạn đã chạm đỉnh bảng xếp hạng ôn thi — chỉ cần giữ phong độ và làm thêm đề bấm giờ để chốt điểm 9,5–10!`;

    el.mainContent.innerHTML = `
      <!-- ENCOURAGEMENT & MASTERY HERO -->
      <section class="mastery-hero mastery-hero--${escapeHtml(stats.tier.tone)}">
        <div class="mastery-hero__top">
          <div class="mastery-gauge">
            <div class="mastery-gauge__pct">${stats.overallPct}%</div>
            <div class="mastery-gauge__label">Độ nắm vững</div>
          </div>

          <div class="mastery-hero__info">
            <div class="mastery-hero__badges">
              <span class="study-rank-badge study-rank-badge--${escapeHtml(stats.tier.tone)}">${escapeHtml(stats.tier.name)}</span>
              <span class="study-forecast-chip">${escapeHtml(stats.tier.forecast)}</span>
            </div>
            <p class="mastery-hero__cheer">${escapeHtml(stats.tier.cheer)}</p>
            <p class="mastery-hero__next">${nextStepHtml}</p>
            <div class="mastery-hero__actions">
              ${
                stats.weakestChapter
                  ? `<button type="button" class="primary-btn" data-jump-chapter="${stats.weakestChapter.id}">Ôn tiếp ${escapeHtml(stats.weakestChapter.tag)} (${stats.weakestChapter.pct}%) →</button>`
                  : `<a href="./exam.html?exam=ck-102" class="primary-btn mastery-hero__exam-link">Vào Phòng Thi Thử SGU 102 →</a>`
              }
              <button type="button" class="tool-btn" data-jump-section="flashcards">
                Luyện Flashcard (${stats.totalCards - stats.knownCount} thẻ chưa thuộc)
              </button>
              <button type="button" class="text-link-btn" data-reset-all-mastery="true">
                Đặt lại toàn bộ tiến độ
              </button>
            </div>
          </div>
        </div>

        <div class="mastery-pillars">
          <div class="mastery-pillar">
            <div class="mastery-pillar__head">
              <span>1. Kiến thức 6 chương (40%)</span>
              <strong>${stats.doneSections}/${stats.totalSections} chuyên đề</strong>
            </div>
            <div class="checklist-bar" aria-hidden="true">
              <div class="checklist-bar__fill" style="width: ${stats.secPct}%"></div>
            </div>
          </div>

          <div class="mastery-pillar">
            <div class="mastery-pillar__head">
              <span>2. Checklist trọng tâm (35%)</span>
              <strong>${stats.doneChecklist}/${stats.totalChecklist} mục</strong>
            </div>
            <div class="checklist-bar" aria-hidden="true">
              <div class="checklist-bar__fill" style="width: ${stats.chkPct}%"></div>
            </div>
          </div>

          <div class="mastery-pillar">
            <div class="mastery-pillar__head">
              <span>3. Flashcard bẫy &amp; từ khóa (25%)</span>
              <strong>${stats.knownCount}/${stats.totalCards} thẻ</strong>
            </div>
            <div class="checklist-bar" aria-hidden="true">
              <div class="checklist-bar__fill" style="width: ${stats.fcPct}%"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- A. 6-CHAPTER MASTERY CHECKLIST MATRIX -->
      <h3 class="guide-subhead">A. Checklist nắm vững theo từng Chương (Ch.1 – Ch.6 · 16 chuyên đề cốt lõi)</h3>
      <div class="chapter-mastery-grid guide-block-gap">
        ${stats.chapterStats
          .map((ch) => {
            const visibleItems = ch.items.filter(
              (it) => !q || normalizeVi(`${ch.tag} ${ch.title} ${it.heading}`).includes(q)
            );
            if (q && visibleItems.length === 0) return "";
            const isFull = ch.done === ch.total && ch.total > 0;
            return `
              <article class="chapter-mastery-card ${isFull ? "chapter-mastery-card--done" : ""}">
                <div class="chapter-mastery-card__head">
                  <div>
                    <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
                    <h4 class="chapter-mastery-card__title">${escapeHtml(ch.title)}</h4>
                  </div>
                  <span class="chapter-mastery-card__pct">${ch.pct}%</span>
                </div>
                <div class="checklist-bar" aria-hidden="true">
                  <div class="checklist-bar__fill" style="width: ${ch.pct}%"></div>
                </div>
                <div class="chapter-mastery-card__items">
                  ${visibleItems
                    .map(
                      (it) => `
                      <label class="checklist-item ${it.done ? "checklist-item--done" : ""}">
                        <input type="checkbox" data-sec-mastery="${it.id}" data-sec-chapter="${ch.id}" ${it.done ? "checked" : ""} />
                        <span>${escapeHtml(it.heading)}</span>
                      </label>
                    `
                    )
                    .join("")}
                </div>
                <div class="chapter-mastery-card__foot">
                  <button type="button" class="text-link-btn" data-jump-chapter="${ch.id}">
                    Đọc chi tiết ${escapeHtml(ch.tag)} →
                  </button>
                  <button type="button" class="text-link-btn" data-toggle-chapter-all="${ch.id}">
                    ${isFull ? "Bỏ tick cả chương" : "Tick nắm trọn chương"}
                  </button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>

      <!-- B. 3-STAGE 26-ITEM EXAM CHECKLIST -->
      <div class="checklist-head-row">
        <h3 class="guide-subhead">B. Checklist ôn cấp tốc 3 chặng (26 mục trọng tâm &amp; 12 mốc vàng)</h3>
        <button type="button" class="text-link-btn" data-reset-checklist="true">Đặt lại 26 mục cấp tốc</button>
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
                          <input type="checkbox" data-check-item="${escapeHtml(it.id)}" data-check-group="${escapeHtml(grp.title)}" ${checked ? "checked" : ""} />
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
      el.mainContent.querySelectorAll("details.study-acc, details.study-extra-details").forEach((d) => {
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
        if (activeSection === "quiz" && quizList.length === 0) {
          rebuildQuizList(false, 0);
        }
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-jump-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSection = btn.getAttribute("data-jump-section") || "checklist";
        window.history.replaceState(null, "", `#${activeSection}`);
        if (activeSection === "flashcards" && fcDeck.length === 0) {
          rebuildFlashcardDeck(false);
        }
        if (activeSection === "quiz" && quizList.length === 0) {
          rebuildQuizList(false, 0);
        }
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    if (el.cheerToastClose) {
      el.cheerToastClose.addEventListener("click", () => {
        if (el.cheerToast) el.cheerToast.hidden = true;
      });
    }

    el.searchInput.addEventListener("input", () => {
      searchQuery = el.searchInput.value;
      if (activeSection === "flashcards") {
        rebuildFlashcardDeck(false);
      }
      if (activeSection === "quiz") {
        quizLimit10 = false;
        rebuildQuizList(false, 0);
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
        el.mainContent.querySelectorAll("details.study-acc, details.study-extra-details").forEach((d) => {
          d.open = shouldOpen;
        });
        return;
      }

      const quizChBtn = event.target.closest("[data-quiz-chapter]");
      if (quizChBtn) {
        quizFilter = quizChBtn.getAttribute("data-quiz-chapter") || "all";
        quizLimit10 = false;
        activeSection = "quiz";
        window.history.replaceState(null, "", "#quiz");
        rebuildQuizList(false, 0);
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const jumpSecBtn = event.target.closest("[data-jump-section]");
      if (jumpSecBtn) {
        activeSection = jumpSecBtn.getAttribute("data-jump-section") || "chapters";
        window.history.replaceState(null, "", `#${activeSection}`);
        if (activeSection === "flashcards" && fcDeck.length === 0) {
          rebuildFlashcardDeck(false);
        }
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const jumpChBtn = event.target.closest("[data-jump-chapter]");
      if (jumpChBtn) {
        chapterFilter = jumpChBtn.getAttribute("data-jump-chapter") || "all";
        activeSection = "chapters";
        window.history.replaceState(null, "", "#chapters");
        renderSection();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const toggleChAllBtn = event.target.closest("[data-toggle-chapter-all]");
      if (toggleChAllBtn) {
        const chId = toggleChAllBtn.getAttribute("data-toggle-chapter-all");
        const ch = (GUIDE.chapters || []).find((c) => c.id === chId);
        if (ch) {
          const prevStats = computeMasteryStats();
          const allChecked = ch.sections.every(
            (_, idx) => Boolean(sectionMasteryState[`${ch.id}-s${idx + 1}`])
          );
          ch.sections.forEach((_, idx) => {
            sectionMasteryState[`${ch.id}-s${idx + 1}`] = !allChecked;
          });
          saveSectionMastery();
          const nextStats = computeMasteryStats();
          if (!allChecked) {
            checkAndCelebrate(prevStats, nextStats, { completedChapterTag: ch.tag });
          }
          renderSection();
        }
        return;
      }

      const resetAllBtn = event.target.closest("[data-reset-all-mastery]");
      if (resetAllBtn) {
        sectionMasteryState = {};
        checklistState = {};
        knownCards = {};
        saveSectionMastery();
        saveChecklist();
        saveKnownCards();
        rebuildFlashcardDeck(false);
        renderSection();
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
          const prevStats = computeMasteryStats();
          const cid = fcDeck[fcIndex].id;
          const markingKnown = !knownCards[cid];
          if (knownCards[cid]) delete knownCards[cid];
          else knownCards[cid] = true;
          saveKnownCards();
          if (markingKnown) {
            checkAndCelebrate(prevStats, computeMasteryStats(), {});
          }
        } else if (act === "shuffle") {
          rebuildFlashcardDeck(true);
        } else if (act === "reset") {
          knownCards = {};
          saveKnownCards();
          rebuildFlashcardDeck(false);
        }
        renderSection();
        return;
      }

      const quizFilterBtn = event.target.closest("[data-quiz-filter]");
      if (quizFilterBtn) {
        quizFilter = quizFilterBtn.getAttribute("data-quiz-filter") || "all";
        quizLimit10 = false;
        rebuildQuizList(false, 0);
        renderSection();
        return;
      }

      const quizPickBtn = event.target.closest("[data-quiz-pick]");
      if (quizPickBtn && quizList[quizIndex]) {
        const chosen = Number(quizPickBtn.getAttribute("data-quiz-pick"));
        const item = quizList[quizIndex];
        quizProgress[item.key] = {
          selected: chosen,
          correct: chosen === item.correct,
        };
        saveQuizProgress();
        renderSection();
        return;
      }

      const quizActBtn = event.target.closest("[data-quiz-action]");
      if (quizActBtn) {
        const act = quizActBtn.getAttribute("data-quiz-action");
        if (act === "prev" && quizList.length > 0) {
          quizIndex = (quizIndex - 1 + quizList.length) % quizList.length;
        } else if (act === "next" && quizList.length > 0) {
          quizIndex = (quizIndex + 1) % quizList.length;
        } else if (act === "shuffle") {
          rebuildQuizList(true, quizLimit10 ? 10 : 0);
        } else if (act === "drill10") {
          quizFilter = "all";
          quizLimit10 = true;
          rebuildQuizList(true, 10);
        } else if (act === "retry-one" && quizList[quizIndex]) {
          delete quizProgress[quizList[quizIndex].key];
          saveQuizProgress();
        } else if (act === "reset") {
          quizProgress = {};
          saveQuizProgress();
          quizLimit10 = false;
          rebuildQuizList(false, 0);
        }
        renderSection();
      }
    });

    el.mainContent.addEventListener("change", (event) => {
      const secCb = event.target.closest("[data-sec-mastery]");
      if (secCb) {
        const prevStats = computeMasteryStats();
        const secId = secCb.getAttribute("data-sec-mastery");
        const chId = secCb.getAttribute("data-sec-chapter");
        sectionMasteryState[secId] = Boolean(secCb.checked);
        saveSectionMastery();
        const nextStats = computeMasteryStats();
        let completedChapterTag = null;
        if (secCb.checked && chId) {
          const chStat = nextStats.chapterStats.find((c) => c.id === chId);
          const prevChStat = prevStats.chapterStats.find((c) => c.id === chId);
          if (chStat && prevChStat && chStat.done === chStat.total && prevChStat.done < prevChStat.total) {
            completedChapterTag = chStat.tag;
          }
        }
        checkAndCelebrate(prevStats, nextStats, { completedChapterTag });
        renderSection();
        return;
      }

      const cb = event.target.closest("[data-check-item]");
      if (!cb) return;
      const prevStats = computeMasteryStats();
      const itemId = cb.getAttribute("data-check-item");
      const grpTitle = cb.getAttribute("data-check-group");
      checklistState[itemId] = Boolean(cb.checked);
      saveChecklist();
      const nextStats = computeMasteryStats();
      let completedGroupTitle = null;
      if (cb.checked && grpTitle) {
        const grp = (GUIDE.checklistGroups || []).find((g) => g.title === grpTitle);
        if (grp && grp.items.every((it) => Boolean(checklistState[it.id]))) {
          completedGroupTitle = grp.title;
        }
      }
      checkAndCelebrate(prevStats, nextStats, { completedGroupTitle });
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
    rebuildQuizList(false, 0);
    bindEvents();
    renderSection();
  }

  init();
})();
