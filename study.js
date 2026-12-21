(() => {
  "use strict";

  const STORAGE_KEY_SECTIONS = "sgu_tthcm_study_sections_v1";
  const STORAGE_KEY_CHECKLIST = "sgu_tthcm_study_checklist_v1";
  const STORAGE_KEY_FLASHCARDS = "sgu_tthcm_flashcards_known_v1";
  const STORAGE_KEY_QUIZ = "sgu_tthcm_study_quiz_v1";
  const STORAGE_KEY_READING = "sgu_tthcm_study_reading_v1";
  const STORAGE_KEY_PRACTICE_DONE = "sgu_tthcm_practice_done_v1";
  const STORAGE_KEY_MISTAKES = "sgu_tthcm_study_mistakes_v1";
  const STORAGE_KEY_FONT = "sgu_tthcm_study_font_v1";

  const GUIDE = window.TTHCM_STUDY_GUIDE;
  const EXAM_BANK = window.TTHCM_EXAM_BANK;
  const ESSAY_RULES = window.TTHCM_ESSAY_RULES || [];
  if (!GUIDE) return;

  // =========================================================================
  // STATE (ONLY 3 CLEAN TOP-LEVEL TABS)
  // =========================================================================
  let activeTab = "chapters"; // chapters | practice | progress
  let chapterFilter = "ch1";
  let practiceMode = "mcq"; // mcq | reading | essay | cards
  let fontMode = "normal"; // normal (16.5px) | large (19px)
  let recallMode = false; // true = hide key answer words for active recall
  let searchQuery = "";

  // Persisted mastery states
  let sectionMastery = {};
  let checklistState = {};
  let knownCards = {};
  let quizProgress = {}; // qKey -> { selected, correct }
  let readingProgress = {}; // `${pKey}` -> { picks, submitted }
  let practiceDone = {}; // `mcq:${key}` | `reading:${key}` | `essay:${key}` -> true
  let mistakeLog = { mcq: {}, reading: {}, essay: {} }; // { [key]: { count, lastWrongAt, lastScore } }

  // Practice sub-states
  let quizFilter = "all"; // all | Ch.1..Ch.6 | wrong | unanswered
  let quizList = [];
  let quizIndex = 0;
  let quizLimit10 = false;

  let readingFilter = "all"; // all | Ch.1..Ch.6
  let readingList = [];
  let readingIndex = 0;

  let essayFilter = "all"; // all | mistakes | Ch.1..Ch.6
  let essayList = [];
  let essayIndex = 0;
  let essayDraft = "";
  let essayResult = null;

  let fcFilter = "all"; // all | unknown | traps | Ch.1..Ch.6
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  let toastTimer = null;
  let latestRailTitle = "";
  let latestRailInnerHtml = "";

  const el = {
    searchInput: document.getElementById("study-page-search"),
    searchWrap: document.getElementById("study-search-wrap"),
    mobileSearchToggle: document.getElementById("mobile-search-toggle"),
    mainContent: document.getElementById("study-main-content"),
    topPct: document.getElementById("top-mastery-pct"),
    topRank: document.getElementById("top-mastery-rank"),
    cheerToast: document.getElementById("study-cheer-toast"),
    cheerToastTitle: document.getElementById("cheer-toast-title"),
    cheerToastMsg: document.getElementById("cheer-toast-msg"),
    cheerToastClose: document.getElementById("cheer-toast-close"),
    mobileDock: document.getElementById("mobile-study-dock"),
    mobileDrawer: document.getElementById("mobile-rail-drawer"),
    mobileDrawerTitle: document.getElementById("mobile-drawer-title"),
    mobileDrawerBody: document.getElementById("mobile-drawer-body"),
  };

  // =========================================================================
  // UTILITIES & PERSISTENCE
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

  function countWords(text) {
    const cleaned = String(text || "").trim();
    return cleaned ? cleaned.split(/\s+/).length : 0;
  }

  function readStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) || {} : {};
    } catch {
      return {};
    }
  }

  function writeStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore
    }
  }

  function loadPersistence() {
    sectionMastery = readStorage(STORAGE_KEY_SECTIONS);
    checklistState = readStorage(STORAGE_KEY_CHECKLIST);
    knownCards = readStorage(STORAGE_KEY_FLASHCARDS);
    quizProgress = readStorage(STORAGE_KEY_QUIZ);
    readingProgress = readStorage(STORAGE_KEY_READING);
    practiceDone = readStorage(STORAGE_KEY_PRACTICE_DONE);
    const savedMistakes = readStorage(STORAGE_KEY_MISTAKES);
    mistakeLog = {
      mcq: (savedMistakes && savedMistakes.mcq) || {},
      reading: (savedMistakes && savedMistakes.reading) || {},
      essay: (savedMistakes && savedMistakes.essay) || {},
    };
    // Backfill from existing wrong answers if mistakeLog.mcq is still empty
    Object.keys(quizProgress || {}).forEach((k) => {
      if (quizProgress[k] && !quizProgress[k].correct && !mistakeLog.mcq[k]) {
        mistakeLog.mcq[k] = { count: 1, lastWrongAt: Date.now() };
      }
    });
    try {
      const savedFont = localStorage.getItem(STORAGE_KEY_FONT);
      if (savedFont === "large" || savedFont === "normal") fontMode = savedFont;
    } catch {
      // ignore
    }
  }

  function getMistakeEntry(kind, key) {
    return (mistakeLog[kind] && mistakeLog[kind][key]) || null;
  }

  function getMistakeCount(kind, key) {
    const e = getMistakeEntry(kind, key);
    return e ? Number(e.count) || 0 : 0;
  }

  function recordMistake(kind, key, extra) {
    if (!mistakeLog[kind]) mistakeLog[kind] = {};
    const prev = mistakeLog[kind][key] || { count: 0 };
    mistakeLog[kind][key] = Object.assign({}, prev, extra || {}, {
      count: (Number(prev.count) || 0) + 1,
      lastWrongAt: Date.now(),
    });
    writeStorage(STORAGE_KEY_MISTAKES, mistakeLog);
  }

  function clearMistake(kind, key) {
    if (mistakeLog[kind] && mistakeLog[kind][key]) {
      delete mistakeLog[kind][key];
      writeStorage(STORAGE_KEY_MISTAKES, mistakeLog);
    }
  }

  // =========================================================================
  // DATA POOLS (123 MCQs, 34 Reading Passages, 25 Essays, 64 Flashcards)
  // =========================================================================
  let cachedMcqs = null;
  function getAllMcqs() {
    if (cachedMcqs) return cachedMcqs;
    if (!EXAM_BANK) return (cachedMcqs = []);
    const seen = new Set();
    const list = [];
    function pushQ(q, fallbackSrc) {
      if (!q || !q.question || !Array.isArray(q.options)) return;
      const norm = normalizeVi(q.question).replace(/\s+/g, " ").trim();
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      const m = String(q.chapter || "").match(/Chương\s*([1-6])/i);
      list.push({
        key: q.id || `mcq-${list.length}`,
        chapter: m ? `Ch.${m[1]}` : "Khác",
        chapterFull: q.chapter || "TTHCM",
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation || "",
        source: q.source || fallbackSrc || "Kho SGU",
      });
    }
    (EXAM_BANK.exams || []).forEach((ex) => {
      const src = `${ex.originBadge || (ex.origin === "real" ? "Đề thật SGU" : "Đề mô phỏng")} · ${ex.code}`;
      (ex.part1 || []).forEach((q) => pushQ(q, src));
    });
    (EXAM_BANK.extraPart1Pool || []).forEach((q) => pushQ(q, q.source || "Kho luyện SGU"));
    return (cachedMcqs = list);
  }

  let cachedReadings = null;
  function getAllReadings() {
    if (cachedReadings) return cachedReadings;
    if (!EXAM_BANK) return (cachedReadings = []);
    const seen = new Set();
    const list = [];
    (EXAM_BANK.exams || []).forEach((ex) => {
      const src = `${ex.originBadge || (ex.origin === "real" ? "Đề thật SGU" : "Đề mô phỏng")} · ${ex.code}`;
      (ex.part2 || []).forEach((g, idx) => {
        const keyNorm = normalizeVi(String(g.passage || "").slice(0, 75)).trim();
        if (!keyNorm || seen.has(keyNorm)) return;
        seen.add(keyNorm);
        const m = String(g.chapter || "").match(/Chương\s*([1-6])/i);
        list.push({
          key: `${ex.id}-r${idx}`,
          chapter: m ? `Ch.${m[1]}` : "Khác",
          chapterFull: g.chapter || "Đọc hiểu SGU",
          passage: g.passage,
          source: g.source || src,
          questions: g.questions || [],
        });
      });
    });
    return (cachedReadings = list);
  }

  let cachedEssays = null;
  function getAllEssays() {
    if (cachedEssays) return cachedEssays;
    if (!EXAM_BANK) return (cachedEssays = []);
    const seen = new Set();
    const list = [];
    function pushEssay(p3, src) {
      if (!p3 || !p3.prompt) return;
      const key55 = p3.prompt.trim().slice(0, 55);
      if (seen.has(key55)) return;
      seen.add(key55);
      const rule =
        ESSAY_RULES.find((r) => r.key === key55) ||
        ESSAY_RULES.find((r) => normalizeVi(p3.prompt).includes(normalizeVi(r.key).slice(0, 42))) ||
        null;
      list.push({
        key: key55,
        chapter: p3.chapter || "TTHCM",
        prompt: p3.prompt,
        sampleAnswer: p3.sampleAnswer || "",
        source: p3.source || src || "Kho Tự luận SGU",
        rule,
      });
    }
    (EXAM_BANK.exams || []).forEach((ex) => {
      if (ex.part3) pushEssay(ex.part3, `${ex.originBadge || "SGU"} · ${ex.code}`);
    });
    (EXAM_BANK.extraEssayPrompts || []).forEach((p) => pushEssay(p, p.source || "Slide SGU"));
    return (cachedEssays = list);
  }

  function getAllFlashcards() {
    const kwCards = (GUIDE.keywordTriggers || []).map((k, idx) => ({
      id: `kw-${idx}`,
      type: "Từ khóa",
      chapter: k.chapter,
      front: k.trigger,
      back: k.target,
    }));
    const trapCards = (GUIDE.traps || []).map((t, idx) => ({
      id: `trap-${idx}`,
      type: "Cặp bẫy",
      chapter: t.chapter.replace("Chương ", "Ch."),
      front: `${t.pairA}  vs  ${t.pairB}`,
      back: t.rule,
    }));
    return [...kwCards, ...trapCards];
  }

  function buildOptionOrder(options, shouldShuffle) {
    const idxs = (options || []).map((_, i) => i);
    if (!shouldShuffle || idxs.length <= 1) return idxs;
    // Keep "Tất cả đều đúng / Cả A, B, C đều đúng" pinned at the bottom if present
    const lastIdx = idxs.length - 1;
    const lastText = normalizeVi(options[lastIdx] || "");
    const pinLast =
      /tat ca|ca a\s*,?\s*b|ca ba|ca 3|deu dung|deu sai|cac phuong an tren/.test(lastText);
    if (pinLast) {
      return [...shuffleArray(idxs.slice(0, lastIdx)), lastIdx];
    }
    return shuffleArray(idxs);
  }

  function rebuildQuizList(shouldShuffle, limit10) {
    const q = normalizeVi(searchQuery.trim());
    let list = getAllMcqs().filter((it) => {
      const rec = quizProgress[it.key];
      if (quizFilter === "wrong" && (!rec || rec.correct)) return false;
      if (quizFilter === "frequent" && getMistakeCount("mcq", it.key) <= 0) return false;
      if (quizFilter === "unanswered" && rec) return false;
      if (quizFilter.startsWith("Ch.") && it.chapter !== quizFilter) return false;
      if (q) {
        return normalizeVi(`${it.chapterFull} ${it.question} ${it.options.join(" ")} ${it.explanation}`).includes(q);
      }
      return true;
    });
    if (quizFilter === "frequent" && !shouldShuffle) {
      list.sort((a, b) => getMistakeCount("mcq", b.key) - getMistakeCount("mcq", a.key));
    }
    if (shouldShuffle) list = shuffleArray(list);
    if (limit10 && list.length > 10) list = list.slice(0, 10);
    quizList = list.map((it) => Object.assign({}, it, { optionOrder: buildOptionOrder(it.options, shouldShuffle) }));
    quizIndex = 0;
  }

  function rebuildReadingList() {
    const q = normalizeVi(searchQuery.trim());
    let list = getAllReadings().filter((r) => {
      if (readingFilter === "mistakes" && getMistakeCount("reading", r.key) <= 0) return false;
      if (readingFilter.startsWith("Ch.") && r.chapter !== readingFilter) return false;
      if (q) {
        const qText = r.questions.map((x) => `${x.question} ${x.options.join(" ")}`).join(" ");
        return normalizeVi(`${r.chapterFull} ${r.passage} ${qText}`).includes(q);
      }
      return true;
    });
    if (readingFilter === "mistakes") {
      list.sort((a, b) => getMistakeCount("reading", b.key) - getMistakeCount("reading", a.key));
    }
    readingList = list;
    readingIndex = 0;
  }

  function rebuildEssayList() {
    const q = normalizeVi(searchQuery.trim());
    let list = getAllEssays().filter((e) => {
      const shortCh = String(e.chapter || "").replace("Chương ", "Ch.");
      if (essayFilter === "mistakes" && getMistakeCount("essay", e.key) <= 0) return false;
      if (essayFilter.startsWith("Ch.") && shortCh !== essayFilter) return false;
      if (q) {
        return normalizeVi(`${e.chapter} ${e.prompt} ${e.sampleAnswer || ""}`).includes(q);
      }
      return true;
    });
    if (essayFilter === "mistakes") {
      list.sort((a, b) => getMistakeCount("essay", b.key) - getMistakeCount("essay", a.key));
    }
    essayList = list;
    essayIndex = 0;
    essayDraft = "";
    essayResult = null;
  }

  function rebuildFlashcardDeck(shouldShuffle) {
    const q = normalizeVi(searchQuery.trim());
    let list = getAllFlashcards().filter((c) => {
      if (fcFilter === "traps" && c.type !== "Cặp bẫy") return false;
      if (fcFilter === "unknown" && knownCards[c.id]) return false;
      if (fcFilter.startsWith("Ch.") && c.chapter !== fcFilter) return false;
      if (q) return normalizeVi(`${c.chapter} ${c.front} ${c.back}`).includes(q);
      return true;
    });
    if (shouldShuffle) list = shuffleArray(list);
    fcDeck = list;
    fcIndex = 0;
    fcFlipped = false;
  }

  // =========================================================================
  // MASTERY & ENCOURAGEMENT ENGINE
  // =========================================================================
  const MASTERY_TIERS = [
    {
      min: 0,
      max: 0,
      name: "Sẵn sàng",
      forecast: "Mục tiêu 9,0+",
      tone: "neutral",
      cheer: "Bắt đầu từ dấu tick đầu tiên hoặc làm thử 5 câu trắc nghiệm — bạn sẽ thấy vào guồng cực nhanh!",
    },
    {
      min: 1,
      max: 24,
      name: "Khởi động tốt",
      forecast: "Dự kiến ~6,0–6,5đ",
      tone: "info",
      cheer: "Khởi đầu rất chuẩn! Cứ giữ nhịp học từng chương rồi luyện ngay câu hỏi chương đó nhé.",
    },
    {
      min: 25,
      max: 49,
      name: "Đang vào guồng",
      forecast: "Dự kiến ~7,0–7,5đ",
      tone: "info",
      cheer: "Tiến bộ rõ rệt! Đẩy thêm một chút nữa qua mốc 50% là nền tảng điểm 8+ cực vững.",
    },
    {
      min: 50,
      max: 74,
      name: "Vững nền 8+",
      forecast: "Dự kiến ~8,0–8,5đ",
      tone: "good",
      cheer: "Tuyệt vời! Bạn đã nắm hơn nửa chặng đường — luyện thêm bài đọc hiểu & câu sai để bứt lên 9,0+!",
    },
    {
      min: 75,
      max: 94,
      name: "Tự tin 9,0+",
      forecast: "Dự kiến ~9,0–9,25đ",
      tone: "strong",
      cheer: "Quá đỉnh! Bạn đang ở đúng vùng 9,0+ rồi — vào Phòng thi A4 bấm giờ thử sức ngay thôi!",
    },
    {
      min: 95,
      max: 100,
      name: "Sẵn sàng 9,5–10đ",
      forecast: "Đỉnh cao SGU",
      tone: "master",
      cheer: "Xuất sắc tuyệt đối! Bạn đã phủ kín kiến thức, câu hỏi luyện tập và bẫy đề SGU. Tự tin hái 9–10 nhé!",
    },
  ];

  function computeMasteryStats() {
    const chapterStats = (GUIDE.chapters || []).map((ch) => {
      const items = (ch.sections || []).map((sec, idx) => {
        const id = `${ch.id}-s${idx + 1}`;
        return { id, heading: sec.heading, done: Boolean(sectionMastery[id]) };
      });
      const done = items.filter((it) => it.done).length;
      return {
        id: ch.id,
        tag: ch.tag,
        title: ch.title,
        done,
        total: items.length,
        pct: items.length > 0 ? Math.round((done / items.length) * 100) : 0,
        items,
      };
    });

    const totalSections = chapterStats.reduce((s, c) => s + c.total, 0);
    const doneSections = chapterStats.reduce((s, c) => s + c.done, 0);

    const allChecklist = (GUIDE.checklistGroups || []).flatMap((g) => g.items);
    const totalChecklist = allChecklist.length;
    const doneChecklist = allChecklist.filter((it) => Boolean(checklistState[it.id])).length;

    const allMcqs = getAllMcqs();
    const correctMcqs = allMcqs.filter((q) => quizProgress[q.key] && quizProgress[q.key].correct).length;

    const allCards = getAllFlashcards();
    const knownCount = allCards.filter((c) => Boolean(knownCards[c.id])).length;

    // Balanced mastery: 40% 6 Chapters + 30% Quiz Correct + 15% Checklist + 15% Flashcards
    const secRatio = totalSections > 0 ? doneSections / totalSections : 0;
    const mcqRatio = allMcqs.length > 0 ? correctMcqs / allMcqs.length : 0;
    const chkRatio = totalChecklist > 0 ? doneChecklist / totalChecklist : 0;
    const fcRatio = allCards.length > 0 ? knownCount / allCards.length : 0;

    const overallPct = Math.min(
      100,
      Math.round(secRatio * 40 + mcqRatio * 30 + chkRatio * 15 + fcRatio * 15)
    );

    const tier =
      MASTERY_TIERS.find((t) => overallPct >= t.min && overallPct <= t.max) ||
      MASTERY_TIERS[MASTERY_TIERS.length - 1];
    const tIdx = MASTERY_TIERS.indexOf(tier);
    const nextTier = tIdx < MASTERY_TIERS.length - 1 ? MASTERY_TIERS[tIdx + 1] : null;
    const weakestChapter = chapterStats.filter((c) => c.done < c.total).sort((a, b) => a.pct - b.pct)[0] || null;

    return {
      chapterStats,
      totalSections,
      doneSections,
      secPct: Math.round(secRatio * 100),
      totalMcqs: allMcqs.length,
      correctMcqs,
      mcqPct: Math.round(mcqRatio * 100),
      totalChecklist,
      doneChecklist,
      chkPct: Math.round(chkRatio * 100),
      totalCards: allCards.length,
      knownCount,
      fcPct: Math.round(fcRatio * 100),
      overallPct,
      tier,
      nextTier,
      pctToNext: nextTier ? Math.max(1, nextTier.min - overallPct) : 0,
      weakestChapter,
    };
  }

  function showToast(title, msg) {
    if (!el.cheerToast) return;
    el.cheerToastTitle.textContent = title;
    el.cheerToastMsg.textContent = msg;
    el.cheerToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.cheerToast.hidden = true;
    }, 4000);
  }

  function checkCelebrate(prev, next, extra) {
    if (next.overallPct <= prev.overallPct) return;
    if (prev.overallPct === 0 && next.overallPct > 0) {
      showToast("Khởi đầu quá chuẩn!", "Cứ giữ nhịp này — từng bước nhỏ sẽ đưa bạn tới mốc 9,0+!");
      return;
    }
    if (next.tier.name !== prev.tier.name) {
      showToast(`Lên hạng: ${next.tier.name} (${next.overallPct}%)`, next.tier.cheer);
      return;
    }
    if (extra && extra.chapterDone) {
      showToast(`Hoàn thành trọn ${extra.chapterDone}!`, "Quá chắc tay — thử làm vài câu trắc nghiệm chương này ngay nhé!");
    }
  }

  // =========================================================================
  // QUICK ESSAY PRACTICE GRADER (USES QUESTION-SPECIFIC RULES FROM essay-grader-rules.js)
  // =========================================================================
  function gradePracticeEssay(essayObj, text) {
    const words = countWords(text);
    const norm = normalizeVi(text);
    const rule = essayObj.rule;
    const isOneParagraph = text.trim().split(/\n\s*\n/).filter(Boolean).length <= 1;

    if (words < 20) {
      return {
        score: 0,
        words,
        summary: "Bài viết quá ngắn (dưới 20 từ). Hãy viết đủ ít nhất ~150–250 từ thành 1 đoạn văn liền mạch.",
        subResults: [],
      };
    }

    let ideaHits = 0;
    const subResults = [];
    if (rule && Array.isArray(rule.subIdeas)) {
      rule.subIdeas.forEach((sub) => {
        const groups = sub.anyGroups || [];
        let hitGroups = 0;
        groups.forEach((grp) => {
          if (grp.some((p) => norm.includes(p))) hitGroups += 1;
        });
        const status =
          groups.length > 0 && hitGroups === groups.length
            ? "hit"
            : hitGroups > 0
              ? "partial"
              : "missing";
        if (status === "hit") ideaHits += 1;
        else if (status === "partial") ideaHits += 0.5;
        subResults.push({ label: sub.label, status });
      });
    }

    const totalIdeas = subResults.length || 3;
    const ideaRatio = ideaHits / totalIdeas;
    const hasTopicCore =
      !rule || !rule.topicCore || rule.topicCore.some((p) => norm.includes(p));
    const wrongStanceHit =
      rule && Array.isArray(rule.wrongStance)
        ? rule.wrongStance.some((p) => norm.includes(p))
        : false;
    const hasPersonal = [
      "sinh vien",
      "ban than",
      "the he tre",
      "hoc tap",
      "ren luyen",
      "hanh dong",
    ].some((p) => norm.includes(p));

    let score = 0;
    if (wrongStanceHit) {
      score = 0.5;
    } else if (!hasTopicCore || ideaHits === 0) {
      score = 0.25;
    } else {
      score = ideaRatio * 1.5 + (hasPersonal ? 0.5 : 0.15) + (words >= 150 && words <= 265 && isOneParagraph ? 0.5 : 0.2);
      if (words > 265) score -= 0.25;
      if (!isOneParagraph) score -= 0.25;
    }
    score = Math.max(0, Math.min(2.5, Math.round(score * 4) / 4));

    const summary = wrongStanceHit
      ? "Cảnh báo sai lập trường tư tưởng Hồ Chí Minh (bị khống chế tối đa 0,50đ)."
      : !hasTopicCore
        ? "Bài viết chưa chạm đúng từ khóa trọng tâm của đề."
        : score >= 2.25
          ? "Rất tốt! Đủ ý trọng tâm, có liên hệ sinh viên và đúng khuôn khổ ~250 từ."
          : "Đã có hướng đúng — hãy bổ sung thêm các ý còn thiếu bên dưới để chạm 2,25–2,50đ.";

    return { score, words, isOneParagraph, hasPersonal, summary, subResults };
  }

  // =========================================================================
  // RENDER HELPERS (STRUCTURED ACADEMIC TYPOGRAPHY FOR 6 CHAPTERS)
  // =========================================================================
  const CHAPTER_SHORT_SUBS = {
    ch1: "Khái niệm & PPL",
    ch2: "Cơ sở & 5 Thời kỳ",
    ch3: "ĐLDT & CNXH",
    ch4: "Đảng & Nhà nước",
    ch5: "Đại đoàn kết",
    ch6: "Văn hóa & Đạo đức",
  };

  const CHEVRON_SVG = `<svg class="acc-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const KEEP_ACRONYMS = new Set([
    "CNXH", "ĐLDT", "CMVN", "TTHCM", "SGU", "UNESCO", "GCCN", "CNDVBC", "CNDVLS",
    "TKQĐ", "ĐCSVN", "ĐCS", "CMGPDT", "CMVS", "TBCN", "LLSX", "TLSX", "MTTQ",
    "DTTN", "CNH", "HĐH", "PPL", "VN", "HCM", "CNTB", "CNĐQ", "XHCN", "XH",
    "VH", "ĐĐ", "KT", "PL", "NN", "NNPQ", "MT", "PT", "PP", "PPNC", "SĐTD",
    "ĐH", "TP", "HCM", "NKTT", "CĐTD", "CT", "GD", "ĐT", "I", "II", "III",
    "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XX", "XIX",
  ]);

  function isAcronymToken(tok) {
    const bare = tok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
    return !bare || KEEP_ACRONYMS.has(bare) || bare.length <= 1;
  }

  const PROPER_CASE_MAP = {
    "HỒ": "Hồ",
    "CHÍ": "Chí",
    "MINH": "Minh",
    "VIỆT": "Việt",
    "NAM": "Nam",
    "MÁC": "Mác",
    "LÊNIN": "Lênin",
    "ĐẢNG": "Đảng",
    "SÀI": "Sài",
    "GÒN": "Gòn",
    "PHÁP": "Pháp",
    "MỸ": "Mỹ",
    "NGA": "Nga",
  };

  function softenAllCapsPhrase(phrase, isSentenceStart) {
    const words = phrase.trim().split(/\s+/);
    if (words.length < 2) return phrase;
    // Keep if every word is a known acronym or 1-char token
    const realWords = words.filter((w) => !isAcronymToken(w));
    if (realWords.length === 0) return phrase;
    // Skip short 2-letter combos like "A B"
    if (realWords.every((w) => w.length < 2)) return phrase;

    const mapped = words.map((w, idx) => {
      if (isAcronymToken(w)) return w;
      if (PROPER_CASE_MAP[w]) return PROPER_CASE_MAP[w];
      const lower = w.toLowerCase();
      if (idx === 0 && isSentenceStart) {
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      }
      return lower;
    });
    return mapped.join(" ");
  }

  function formatInlineRich(str) {
    let text = String(str || "").replace(/><|<>|>< /g, " ⇄ ");
    // Convert jarring 2+ word ALL-CAPS phrases into calm highlighted keywords (Unicode-safe for Vietnamese Đ/Ă/Â/Ê/Ô/Ơ/Ư)
    const placeholders = [];
    text = text.replace(
      /(?<![\p{L}\p{N}])\p{Lu}{1,}(?:[\s–-]+\p{Lu}{1,})+(?![\p{L}\p{N}])/gu,
      (match, offset, fullStr) => {
        const before = fullStr.slice(0, offset);
        const isStart = offset === 0 || /(?:^|[:.!?•–—(“"\n])\s*$/.test(before);
        const calm = softenAllCapsPhrase(match, isStart);
        if (calm === match) return match;
        const token = `@@HL${placeholders.length}@@`;
        placeholders.push(calm);
        return token;
      }
    );

    let html = escapeHtml(text);
    // Restore highlighted key phrases as calm bold keywords (clickable to reveal in recallMode)
    placeholders.forEach((p, idx) => {
      html = html.replace(
        `@@HL${idx}@@`,
        `<mark class="mem-hl" tabindex="0" title="Bấm để xem khi đang bật Che từ khóa">${escapeHtml(p)}</mark>`
      );
    });
    // Subtle accent for Vietnamese direct quotes “...”
    html = html.replace(/“([^”]+)”/g, '<span class="kb-quote">“$1”</span>');
    return html;
  }

  function renderMemoryHookHtml(ch) {
    const raw = String(ch.memoryHook || "").trim();
    if (!raw) return "";
    const colonIdx = raw.indexOf(":");
    const headTitle =
      colonIdx > 0 && colonIdx < 60
        ? raw.slice(0, colonIdx).trim()
        : `Chốt nhanh ${ch.tag}`;
    const bodyText = colonIdx > 0 && colonIdx < 60 ? raw.slice(colonIdx + 1).trim() : raw;

    const bracketChunks = bodyText
      .split(/(?:·|\+|\.)\s*(?=\[\d+\])/g)
      .map((s) => s.replace(/^\s*·\s*/, "").trim())
      .filter(Boolean);

    if (bracketChunks.length >= 2) {
      return `
        <section class="mem-summary" aria-label="Tóm tắt nhớ nhanh">
          <div class="mem-summary__head">
            <span class="mem-summary__badge">NHỚ NHANH 30 GIÂY</span>
            <strong class="mem-summary__title">${escapeHtml(headTitle)}</strong>
          </div>
          <ol class="mem-summary__list">
            ${bracketChunks
              .map((chunk) => {
                const m = chunk.match(/^\[(\d+)\]\s*(.*)$/);
                const badge = m ? m[1] : "•";
                const text = m ? m[2] : chunk;
                return `
                  <li>
                    <span class="mem-summary__num">${escapeHtml(badge)}</span>
                    <span class="mem-summary__text">${formatInlineRich(text)}</span>
                  </li>
                `;
              })
              .join("")}
          </ol>
        </section>
      `;
    }

    return `
      <section class="mem-summary" aria-label="Tóm tắt nhớ nhanh">
        <div class="mem-summary__head">
          <span class="mem-summary__badge">NHỚ NHANH 30 GIÂY</span>
          <strong class="mem-summary__title">${escapeHtml(headTitle)}</strong>
        </div>
        <p class="mem-summary__plain">${formatInlineRich(bodyText)}</p>
      </section>
    `;
  }

  function renderKnowledgeItemHtml(p) {
    let title = String(p.term || "").trim();
    let tipTag = "";
    const tagMatch = title.match(/\s*\[([^\]]+)\]\s*$/);
    if (tagMatch) {
      tipTag = tagMatch[1].trim();
      title = title.slice(0, tagMatch.index).trim();
    }

    const detailRaw = String(p.detail || "").trim();
    const lines = detailRaw
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    let bodyHtml = "";
    if (lines.length > 1) {
      bodyHtml = `
        <ul class="kb-sublist">
          ${lines
            .map((line) => {
              const clean = line.replace(/^[•\-–]\s*/, "");
              const cIdx = clean.indexOf(":");
              if (cIdx > 0 && cIdx <= 54 && !clean.slice(0, cIdx).includes("“")) {
                const lead = clean.slice(0, cIdx).trim();
                const rest = clean.slice(cIdx + 1).trim();
                return `<li><strong class="kb-lead">${formatInlineRich(lead)}:</strong> ${formatInlineRich(rest)}</li>`;
              }
              return `<li>${formatInlineRich(clean)}</li>`;
            })
            .join("")}
        </ul>
      `;
    } else {
      bodyHtml = `<p class="kb-para">${formatInlineRich(detailRaw)}</p>`;
    }

    return `
      <div class="kb-row">
        <div class="kb-row__head">
          <h4 class="kb-row__title">${formatInlineRich(title)}</h4>
          ${tipTag ? `<span class="kb-row__tip">${formatInlineRich(tipTag)}</span>` : ""}
        </div>
        <div class="kb-row__body">${bodyHtml}</div>
      </div>
    `;
  }

  function renderAntiConfusionHtml(ch, chTraps) {
    if (!chTraps || chTraps.length === 0) return "";
    return `
      <section class="diff-section" aria-label="Phân biệt để không nhầm lẫn">
        <div class="diff-section__head">
          <span class="diff-section__badge">ĐỪNG NHẦM LẪN</span>
          <h3 class="diff-section__title">Phân biệt cặp khái niệm hay bẫy (${escapeHtml(ch.tag)})</h3>
        </div>
        <div class="diff-list">
          ${chTraps
            .map(
              (t) => `
              <div class="diff-card">
                <div class="diff-card__versus">
                  <span class="diff-pill diff-pill--a">${formatInlineRich(t.pairA)}</span>
                  <span class="diff-neq" aria-hidden="true">≠</span>
                  <span class="diff-pill diff-pill--b">${formatInlineRich(t.pairB)}</span>
                </div>
                <p class="diff-card__rule">${formatInlineRich(t.rule)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderQuotesAndExamplesHtml(ch) {
    const quotes = Array.isArray(ch.quotes) ? ch.quotes : [];
    const examples = Array.isArray(ch.examples) ? ch.examples : [];
    if (quotes.length === 0 && examples.length === 0) return "";
    return `
      <section class="ch-qe-section" aria-label="Trích dẫn của Bác và ví dụ áp dụng vào đề thi">
        ${
          quotes.length
            ? `
            <div class="ch-qe-group">
              <div class="ch-qe-head">
                <span class="ch-qe-badge ch-qe-badge--quote">TRÍCH DẪN CỦA BÁC</span>
                <h3 class="ch-qe-title">Câu trích chuẩn để lắp vào đề (${escapeHtml(ch.tag)})</h3>
              </div>
              <div class="ch-quotes-list">
                ${quotes
                  .map(
                    (qt) => `
                    <figure class="ch-quote-card">
                      <blockquote class="ch-quote-card__text">“${escapeHtml(qt.text)}”</blockquote>
                      <figcaption class="ch-quote-card__meta">
                        <span class="ch-quote-card__src">${escapeHtml(qt.source)}</span>
                        <span class="ch-quote-card__use"><strong>Dùng cho đề:</strong> ${formatInlineRich(qt.useFor)}</span>
                      </figcaption>
                    </figure>
                  `
                  )
                  .join("")}
              </div>
            </div>
          `
            : ""
        }
        ${
          examples.length
            ? `
            <div class="ch-qe-group">
              <div class="ch-qe-head">
                <span class="ch-qe-badge ch-qe-badge--example">VÍ DỤ ÁP DỤNG</span>
                <h3 class="ch-qe-title">Ví dụ thực tế rõ ràng cho từng dạng đề (${escapeHtml(ch.tag)})</h3>
              </div>
              <div class="ch-examples-list">
                ${examples
                  .map(
                    (ex) => `
                    <div class="ch-example-card">
                      <div class="ch-example-card__type">${escapeHtml(ex.promptType)}</div>
                      <p class="ch-example-card__body"><strong>Ví dụ:</strong> ${formatInlineRich(ex.example)}</p>
                      <p class="ch-example-card__apply"><strong>Cách lắp vào bài:</strong> ${formatInlineRich(ex.apply)}</p>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
          `
            : ""
        }
      </section>
    `;
  }

  function renderMilestonesHtml(milestones) {
    if (!Array.isArray(milestones) || milestones.length === 0) return "";
    return `
      <div class="ch-timeline-wrap">
        <div class="ch-block-label">Mốc năm &amp; tác phẩm trọng tâm</div>
        <div class="ch-timeline">
          ${milestones
            .map((m) => {
              const parts = String(m).split(/\s+[—–-]\s+/);
              const date = parts[0] || "";
              const label = parts.slice(1).join(" — ") || "";
              return `
                <div class="ch-milestone">
                  <span class="ch-milestone__date">${escapeHtml(date)}</span>
                  ${label ? `<span class="ch-milestone__label">${escapeHtml(label)}</span>` : ""}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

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
                          `<td class="${ci === 0 ? "guide-data-table__lead" : ""}" data-label="${escapeHtml((tbl.headers && tbl.headers[ci]) || "")}">${formatInlineRich(cell).replace(/\n/g, "<br />")}</td>`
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

  function renderPracticeRailHtml({
    mode,
    title,
    items,
    currentIndex,
    doneCount,
    totalCount,
    markKey,
    markDone,
    markLabel,
    legend,
    mistakes,
    redrillBtn,
  }) {
    const topMistakes = Array.isArray(mistakes) ? mistakes.slice(0, 6) : [];
    const innerHtml = `
        <div class="practice-rail__head">
          <strong class="practice-rail__title">${escapeHtml(title)}</strong>
          <span class="practice-rail__count">${doneCount}/${totalCount} đã làm</span>
        </div>

        ${
          markKey
            ? `<button type="button" class="practice-done-btn ${markDone ? "practice-done-btn--active" : ""}" data-mark-done="${escapeHtml(markKey)}">
                ${markDone ? `✓ Đã đánh dấu làm xong` : (markLabel || `Đánh dấu câu ${currentIndex + 1} đã làm`)}
              </button>`
            : ""
        }

        <div class="practice-rail__grid">
          ${items
            .map((it) => {
              const cls = [
                "pnav-num",
                it.index === currentIndex ? "pnav-num--active" : "",
                it.state ? `pnav-num--${it.state}` : "",
                it.wrongCount > 0 ? "pnav-num--has-mistake" : "",
              ]
                .filter(Boolean)
                .join(" ");
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-pjump="${mode}:${it.index}"
                  title="${escapeHtml(it.title || `Câu ${it.num}`)}${it.wrongCount > 0 ? ` · Hay sai (${it.wrongCount} lần)` : ""}"
                  aria-current="${it.index === currentIndex ? "true" : "false"}"
                >
                  <span>${it.num}</span>
                  ${it.wrongCount > 0 ? `<em class="pnav-badge">${it.wrongCount}</em>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="practice-rail__legend">
          ${legend
            .map(
              (l) =>
                `<span class="pnav-leg"><i class="pnav-dot pnav-dot--${l.cls}" aria-hidden="true"></i>${escapeHtml(l.label)}</span>`
            )
            .join("")}
        </div>

        ${
          topMistakes.length > 0
            ? `
            <div class="practice-mistakes-box">
              <div class="practice-mistakes-box__head">
                <strong>Hay sai (${mistakes.length})</strong>
                ${
                  redrillBtn
                    ? `<button type="button" class="text-link-btn" ${redrillBtn.attr}="${redrillBtn.val}">${escapeHtml(redrillBtn.label)}</button>`
                    : ""
                }
              </div>
              <div class="practice-mistakes-list">
                ${topMistakes
                  .map(
                    (m) => `
                    <button type="button" class="pmistake-item" data-pjump="${mode}:${m.index}" title="${escapeHtml(m.tooltip || m.label)}">
                      <span class="pmistake-item__name">${escapeHtml(m.label)}</span>
                      <span class="pmistake-item__cnt">${escapeHtml(m.countText)}</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            </div>
          `
            : ""
        }
    `;
    latestRailTitle = title;
    latestRailInnerHtml = innerHtml;
    if (el.mobileDrawer && !el.mobileDrawer.hidden && el.mobileDrawerBody) {
      if (el.mobileDrawerTitle) el.mobileDrawerTitle.textContent = title;
      el.mobileDrawerBody.innerHTML = innerHtml;
    }
    return `
      <aside class="practice-rail" id="practice-rail-anchor" aria-label="${escapeHtml(title)}">
        ${innerHtml}
      </aside>
    `;
  }

  function openMobileDrawer() {
    if (!el.mobileDrawer || !latestRailInnerHtml) return;
    if (el.mobileDrawerTitle) el.mobileDrawerTitle.textContent = latestRailTitle || "Mục lục";
    if (el.mobileDrawerBody) el.mobileDrawerBody.innerHTML = latestRailInnerHtml;
    el.mobileDrawer.hidden = false;
    if (document.body && document.body.classList) document.body.classList.add("drawer-open");
  }

  function closeMobileDrawer() {
    if (!el.mobileDrawer) return;
    el.mobileDrawer.hidden = true;
    if (document.body && document.body.classList) document.body.classList.remove("drawer-open");
  }

  function updateHeaderMastery() {
    const stats = computeMasteryStats();
    if (el.topPct) el.topPct.textContent = `${stats.overallPct}%`;
    if (el.topRank) el.topRank.textContent = stats.tier.name;
  }

  function scrollActiveFilterPill() {
    if (!el.mainContent || typeof el.mainContent.querySelectorAll !== "function") return;
    el.mainContent.querySelectorAll(".guide-chapter-pills .guide-pill--active").forEach((pill) => {
      if (pill && typeof pill.scrollIntoView === "function") {
        try {
          pill.scrollIntoView({ behavior: "auto", inline: "nearest", block: "nearest" });
        } catch {
          // ignore older engines
        }
      }
    });
  }

  function scrollPracticeCardIntoView() {
    if (!el.mainContent || typeof el.mainContent.querySelector !== "function") return;
    const card = el.mainContent.querySelector(".practice-layout > .quiz-card, .practice-layout > .fc-stage");
    if (!card || typeof card.getBoundingClientRect !== "function") return;
    const rect = card.getBoundingClientRect();
    if (rect.top < 12 || rect.top > window.innerHeight * 0.6) {
      if (typeof card.scrollIntoView === "function") {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function updateMobileDock() {
    const dock = el.mobileDock;
    if (!dock) return;
    const setVisible = (visible, html) => {
      dock.hidden = !visible;
      if (visible) dock.innerHTML = html;
      if (document.body && document.body.classList) {
        document.body.classList.toggle("has-mobile-dock", visible);
      }
    };

    if (activeTab === "chapters") {
      const idx = GUIDE.chapters.findIndex((c) => c.id === chapterFilter);
      const prevCh = idx > 0 ? GUIDE.chapters[idx - 1] : null;
      const nextCh = idx >= 0 && idx < GUIDE.chapters.length - 1 ? GUIDE.chapters[idx + 1] : null;
      setVisible(
        true,
        `
        <button type="button" class="mdock-btn" ${prevCh ? `data-ch="${prevCh.id}"` : "disabled"}>
          ← ${prevCh ? escapeHtml(prevCh.tag.replace("Chương ", "Ch.")) : "Đầu"}
        </button>
        <button type="button" class="mdock-btn mdock-btn--mid ${recallMode ? "mdock-btn--active" : ""}" data-toggle-recall="1" aria-pressed="${recallMode}">
          ${recallMode ? "Hiện từ khóa" : "Che từ khóa"}
        </button>
        <button type="button" class="mdock-btn mdock-btn--primary" ${nextCh ? `data-ch="${nextCh.id}"` : "disabled"}>
          ${nextCh ? `${escapeHtml(nextCh.tag.replace("Chương ", "Ch."))} →` : "Hết"}
        </button>
      `
      );
      return;
    }

    if (activeTab === "practice") {
      if (practiceMode === "mcq" && quizList.length > 0) {
        const cur = quizList[quizIndex];
        const curMarked = Boolean(cur && practiceDone[`mcq:${cur.key}`]);
        setVisible(
          true,
          `
          <button type="button" class="mdock-btn" data-qact="prev" aria-label="Câu trước">←</button>
          <button type="button" class="mdock-btn mdock-btn--mid" data-scroll-rail="1">
            Câu <strong>${quizIndex + 1}/${quizList.length}</strong>${curMarked ? " ✓" : ""}
          </button>
          <button type="button" class="mdock-btn mdock-btn--primary" data-qact="next">Tiếp →</button>
        `
        );
        return;
      }

      if (practiceMode === "reading" && readingList.length > 0) {
        const r = readingList[readingIndex];
        const st = r && readingProgress[r.key];
        const submitted = Boolean(st && st.submitted);
        const picks = (st && st.picks) || {};
        const pickedCount = r ? r.questions.filter((_, qi) => picks[qi] !== undefined).length : 0;
        const totalQs = r ? r.questions.length : 0;
        setVisible(
          true,
          `
          <button type="button" class="mdock-btn" data-ract="prev" aria-label="Bài trước">←</button>
          <button type="button" class="mdock-btn mdock-btn--mid" data-scroll-rail="1">
            Bài <strong>${readingIndex + 1}/${readingList.length}</strong>
          </button>
          ${
            !submitted
              ? `<button type="button" class="mdock-btn mdock-btn--primary" data-ract="submit" ${pickedCount === 0 ? "disabled" : ""}>Nộp (${pickedCount}/${totalQs})</button>`
              : `<button type="button" class="mdock-btn mdock-btn--primary" data-ract="next">Bài tiếp →</button>`
          }
        `
        );
        return;
      }

      if (practiceMode === "essay" && essayList.length > 0) {
        const canGrade = !essayResult && countWords(essayDraft) > 0;
        setVisible(
          true,
          `
          <button type="button" class="mdock-btn" data-eact="prev" aria-label="Đề trước">←</button>
          <button type="button" class="mdock-btn mdock-btn--mid" data-scroll-rail="1">
            Đề <strong>${essayIndex + 1}/${essayList.length}</strong>
          </button>
          ${
            canGrade
              ? `<button type="button" class="mdock-btn mdock-btn--primary" data-eact="grade">Chấm thử</button>`
              : `<button type="button" class="mdock-btn mdock-btn--primary" data-eact="next">Đề tiếp →</button>`
          }
        `
        );
        return;
      }

      if (practiceMode === "cards" && fcDeck.length > 0) {
        const card = fcDeck[fcIndex];
        const isKnown = Boolean(card && knownCards[card.id]);
        setVisible(
          true,
          `
          <button type="button" class="mdock-btn" data-fcact="prev" aria-label="Thẻ trước">←</button>
          <button type="button" class="mdock-btn mdock-btn--mid ${isKnown ? "mdock-btn--ok" : ""}" data-fcact="known">
            ${isKnown ? "✓ Đã thuộc" : "Đã thuộc"}
          </button>
          <button type="button" class="mdock-btn mdock-btn--primary" data-fcact="next">Tiếp →</button>
        `
        );
        return;
      }
    }

    setVisible(false, "");
  }

  // =========================================================================
  // MAIN RENDER (3 CLEAN TABS)
  // =========================================================================
  function render() {
    renderBody();
    updateMobileDock();
    scrollActiveFilterPill();
  }

  function renderBody() {
    updateHeaderMastery();

    document.querySelectorAll(".study-main-tab").forEach((btn) => {
      const active = btn.getAttribute("data-study-tab") === activeTab;
      btn.classList.toggle("study-main-tab--active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const q = normalizeVi(searchQuery.trim());

    // -----------------------------------------------------------------------
    // TAB 1: HỌC 6 CHƯƠNG (HIGH-CLARITY READER + ANTI-CONFUSION + RECALL)
    // -----------------------------------------------------------------------
    if (activeTab === "chapters") {
      const stepperHtml = `
        <nav class="ch-stepper" aria-label="Chọn 1 trong 6 chương">
          ${GUIDE.chapters
            .map((ch) => {
              const done = ch.sections.filter((_, i) => Boolean(sectionMastery[`${ch.id}-s${i + 1}`])).length;
              const total = ch.sections.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const full = done === total && total > 0;
              const isActive = chapterFilter === ch.id && !q;
              return `
                <button type="button" class="ch-step ${isActive ? "ch-step--active" : ""} ${full ? "ch-step--done" : ""}" data-ch="${ch.id}">
                  <div class="ch-step__top">
                    <span class="ch-step__num">${escapeHtml(ch.tag.replace("Chương ", "Ch."))}</span>
                    <span class="ch-step__status">${full ? "✓" : `${done}/${total}`}</span>
                  </div>
                  <span class="ch-step__sub">${escapeHtml(CHAPTER_SHORT_SUBS[ch.id] || ch.tag)}</span>
                  <span class="ch-step__bar" aria-hidden="true"><span style="width:${pct}%"></span></span>
                </button>
              `;
            })
            .join("")}
        </nav>
      `;

      const chaptersToShow = GUIDE.chapters.filter((ch) => {
        if (!q) return ch.id === chapterFilter;
        const blob = normalizeVi(
          [
            ch.tag,
            ch.title,
            ch.memoryHook || "",
            ch.watchOut || "",
            ...(ch.examAnchors || []),
            ...ch.sections.map((s) => `${s.heading} ${(s.points || []).map((p) => `${p.term} ${p.detail}`).join(" ")}`),
          ].join(" ")
        );
        return blob.includes(q);
      });

      if (chaptersToShow.length === 0) {
        el.mainContent.innerHTML =
          stepperHtml + `<div class="guide-empty">Không tìm thấy nội dung khớp với “${escapeHtml(searchQuery)}”.</div>`;
        return;
      }

      const cardsHtml = chaptersToShow
        .map((ch) => {
          const idx = GUIDE.chapters.findIndex((c) => c.id === ch.id);
          const nextCh = idx >= 0 && idx < GUIDE.chapters.length - 1 ? GUIDE.chapters[idx + 1] : null;
          const shortCh = ch.tag.replace("Chương ", "Ch.");
          const chMcqCount = getAllMcqs().filter((x) => x.chapter === shortCh).length;
          const chTraps = (GUIDE.traps || []).filter((t) => t.chapter === ch.tag);
          const secDone = ch.sections.filter((_, i) => Boolean(sectionMastery[`${ch.id}-s${i + 1}`])).length;
          const secTotal = ch.sections.length;
          const chPct = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0;
          const allDone = secDone === secTotal && secTotal > 0;

          return `
            <article class="study-chapter-clean ${fontMode === "large" ? "reader--large" : ""} ${recallMode ? "reader--recall" : ""}">
              <header class="ch-hero">
                <div class="ch-hero__top">
                  <div class="ch-hero__title-wrap">
                    <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
                    <h2 class="ch-hero__title">${escapeHtml(ch.title)}</h2>
                  </div>
                  <div class="ch-hero__meta">
                    <div class="ch-hero__controls-row">
                      <button
                        type="button"
                        class="tool-btn tool-btn--compact ${recallMode ? "fc-known-btn--active" : ""}"
                        data-toggle-recall="1"
                        aria-pressed="${recallMode}"
                        title="Che các cụm từ khóa quan trọng để tự nhẩm lại, bấm vào ô mờ để xem đáp án"
                      >
                        ${recallMode ? "Hiện lại từ khóa" : "Che từ khóa"}
                      </button>
                      <div class="font-size-switch" role="group" aria-label="Cỡ chữ đọc lý thuyết">
                        <button type="button" class="font-size-btn ${fontMode === "normal" ? "font-size-btn--active" : ""}" data-font-mode="normal">Chữ vừa</button>
                        <button type="button" class="font-size-btn ${fontMode === "large" ? "font-size-btn--active" : ""}" data-font-mode="large">Chữ lớn</button>
                      </div>
                    </div>
                    <div class="guide-expand-controls">
                      <span class="chapter-mastery-pill ${allDone ? "chapter-mastery-pill--done" : secDone > 0 ? "chapter-mastery-pill--partial" : ""}">
                        ${allDone ? `✓ Đủ ${secDone}/${secTotal}` : `Đã vững ${secDone}/${secTotal}`}
                      </span>
                      <button type="button" class="text-link-btn" data-expand="open">Mở hết</button>
                      <span class="guide-sep">·</span>
                      <button type="button" class="text-link-btn" data-expand="close">Thu gọn</button>
                    </div>
                  </div>
                </div>
                <div class="ch-hero__bar" aria-hidden="true"><div style="width:${chPct}%"></div></div>
              </header>

              ${
                recallMode
                  ? `<div class="guide-callout">Đang bật chế độ <strong>Che từ khóa</strong> — tự nhẩm cụm đáp án bị che rồi <strong>bấm vào từng ô mờ</strong> để kiểm tra.</div>`
                  : ""
              }

              ${renderMemoryHookHtml(ch)}

              <div class="reader-sections">
                ${ch.sections
                  .map((sec, sIdx) => {
                    const secId = `${ch.id}-s${sIdx + 1}`;
                    const checked = Boolean(sectionMastery[secId]);
                    return `
                      <details class="reader-sec ${checked ? "reader-sec--mastered" : ""}" ${sIdx === 0 || Boolean(q) ? "open" : ""}>
                        <summary class="reader-sec__summary">
                          <span class="study-acc__left">
                            ${CHEVRON_SVG}
                            <span class="reader-sec__title">${escapeHtml(sec.heading)}</span>
                          </span>
                          <label class="sec-mastery-toggle ${checked ? "sec-mastery-toggle--done" : ""}" onclick="event.stopPropagation()">
                            <input type="checkbox" data-sec-mastery="${secId}" data-sec-chapter="${ch.id}" ${checked ? "checked" : ""} />
                            <span>${checked ? "✓ Đã vững" : "Tick đã vững"}</span>
                          </label>
                        </summary>
                        <div class="reader-sec__body">
                          ${
                            sec.points && sec.points.length
                              ? `<div class="kb-rows">
                                  ${sec.points.map((p) => renderKnowledgeItemHtml(p)).join("")}
                                </div>`
                              : ""
                          }
                          ${renderTableHtml(sec.table)}
                        </div>
                      </details>
                    `;
                  })
                  .join("")}
              </div>

              ${renderAntiConfusionHtml(ch, chTraps)}

              ${renderQuotesAndExamplesHtml(ch)}

              ${renderMilestonesHtml(ch.milestones)}

              ${
                ch.examAnchors && ch.examAnchors.length
                  ? `
                <details class="study-extra-details" ${q ? "open" : ""}>
                  <summary class="study-extra-details__sum">
                    <span class="study-acc__left">
                      ${CHEVRON_SVG}
                      <span>Chi tiết đinh hay ra trực tiếp trong đề SGU (${ch.examAnchors.length} ý)</span>
                    </span>
                  </summary>
                  <div class="study-extra-details__body">
                    <ul class="kb-sublist">
                      ${ch.examAnchors.map((a) => `<li>${formatInlineRich(a)}</li>`).join("")}
                    </ul>
                    <div class="guide-watchout"><strong>Cảnh báo rơi điểm:</strong> ${formatInlineRich(ch.watchOut)}</div>
                  </div>
                </details>
              `
                  : ""
              }

              <footer class="chapter-complete-bar">
                <button type="button" class="tool-btn ${allDone ? "fc-known-btn--active" : ""}" data-toggle-ch-all="${ch.id}">
                  ${allDone ? `✓ Đã nắm trọn ${escapeHtml(ch.tag)}` : `Tick nắm trọn ${escapeHtml(ch.tag)}`}
                </button>
                <div class="guide-expand-controls">
                  <button type="button" class="primary-btn" data-practice-ch="${shortCh}">
                    Luyện ${chMcqCount} câu ${escapeHtml(ch.tag)} →
                  </button>
                  ${
                    nextCh
                      ? `<button type="button" class="tool-btn" data-ch="${nextCh.id}">Sang ${escapeHtml(nextCh.tag)} →</button>`
                      : ""
                  }
                </div>
              </footer>
            </article>
          `;
        })
        .join("");

      el.mainContent.innerHTML = stepperHtml + cardsHtml;
      return;
    }

    // -----------------------------------------------------------------------
    // TAB 2: LUYỆN CÂU HỎI (TRẮC NGHIỆM 123 · ĐỌC HIỂU 34 · TỰ LUẬN 25 · THẺ 64)
    // -----------------------------------------------------------------------
    if (activeTab === "practice") {
      const modeBar = `
        <div class="subview-switch" role="tablist">
          <button type="button" class="subview-switch__btn ${practiceMode === "mcq" ? "subview-switch__btn--active" : ""}" data-pmode="mcq">
            Trắc nghiệm (${getAllMcqs().length})
          </button>
          <button type="button" class="subview-switch__btn ${practiceMode === "reading" ? "subview-switch__btn--active" : ""}" data-pmode="reading">
            Đọc hiểu (${getAllReadings().length} bài)
          </button>
          <button type="button" class="subview-switch__btn ${practiceMode === "essay" ? "subview-switch__btn--active" : ""}" data-pmode="essay">
            Viết Tự luận (${getAllEssays().length} đề)
          </button>
          <button type="button" class="subview-switch__btn ${practiceMode === "cards" ? "subview-switch__btn--active" : ""}" data-pmode="cards">
            Lật thẻ nhanh (${getAllFlashcards().length})
          </button>
        </div>
      `;

      // 2A. MCQ PRACTICE
      if (practiceMode === "mcq") {
        const all = getAllMcqs();
        const done = all.filter((x) => Boolean(quizProgress[x.key])).length;
        const ok = all.filter((x) => quizProgress[x.key] && quizProgress[x.key].correct).length;
        const wrong = done - ok;
        const frequentCount = all.filter((x) => getMistakeCount("mcq", x.key) > 0).length;

        const filters = [
          { id: "all", label: `Tất cả (${all.length})` },
          { id: "unanswered", label: `Chưa làm (${all.length - done})` },
          { id: "frequent", label: `Hay sai (${frequentCount})` },
          { id: "wrong", label: `Đang sai (${wrong})` },
          { id: "Ch.1", label: "Ch.1" },
          { id: "Ch.2", label: "Ch.2" },
          { id: "Ch.3", label: "Ch.3" },
          { id: "Ch.4", label: "Ch.4" },
          { id: "Ch.5", label: "Ch.5" },
          { id: "Ch.6", label: "Ch.6" },
        ];

        const topBar = `
          ${modeBar}
          <div class="practice-mini-bar">
            <span>Đã đúng <strong>${ok}/${all.length}</strong> câu${frequentCount > 0 ? ` · <em>${frequentCount} câu hay sai</em>` : ""}</span>
            <div class="guide-expand-controls">
              ${
                frequentCount > 0
                  ? `<button type="button" class="tool-btn tool-btn--warn" data-qact="drill-mistakes">Ôn lại câu hay sai (${frequentCount})</button>`
                  : ""
              }
              <button type="button" class="tool-btn" data-qact="drill10">Ôn nhanh 10 câu</button>
              <button type="button" class="text-link-btn" data-qact="shuffle" title="Trộn thứ tự câu hỏi và tráo luôn vị trí đáp án A/B/C/D">Trộn câu &amp; đáp án</button>
              <span class="guide-sep">·</span>
              <button type="button" class="text-link-btn" data-qact="reset">Làm lại</button>
            </div>
          </div>
          <div class="guide-subbar">
            <div class="guide-chapter-pills">
              ${filters
                .map(
                  (f) =>
                    `<button type="button" class="guide-pill ${quizFilter === f.id && !quizLimit10 ? "guide-pill--active" : ""} ${f.id === "frequent" && frequentCount > 0 ? "guide-pill--warn" : ""}" data-qfilter="${f.id}">${escapeHtml(f.label)}</button>`
                )
                .join("")}
            </div>
          </div>
        `;

        if (quizList.length === 0) {
          el.mainContent.innerHTML =
            topBar +
            `<div class="guide-empty">Không có câu hỏi nào trong bộ lọc này${quizFilter === "wrong" || quizFilter === "frequent" ? " — tuyệt vời, chưa có câu hay sai!" : "."}</div>`;
          return;
        }
        if (quizIndex >= quizList.length) quizIndex = 0;
        const item = quizList[quizIndex];
        const rec = quizProgress[item.key];
        const letters = ["A", "B", "C", "D"];
        const optOrder = Array.isArray(item.optionOrder) && item.optionOrder.length === item.options.length
          ? item.optionOrder
          : item.options.map((_, i) => i);
        const correctDisplayIdx = Math.max(0, optOrder.indexOf(item.correct));
        const curMarkKey = `mcq:${item.key}`;
        const curMarked = Boolean(practiceDone[curMarkKey]);
        const curWrongCount = getMistakeCount("mcq", item.key);

        const mcqNavItems = quizList.map((qItem, idx) => {
          const r = quizProgress[qItem.key];
          const m = Boolean(practiceDone[`mcq:${qItem.key}`]);
          const wc = getMistakeCount("mcq", qItem.key);
          let state = "";
          if (r) state = r.correct ? "ok" : "err";
          else if (m) state = "done";
          return { index: idx, num: idx + 1, state, wrongCount: wc, title: `Câu ${idx + 1} (${qItem.chapter})` };
        });
        const mcqListDone = mcqNavItems.filter((x) => x.state !== "").length;
        const mcqMistakes = mcqNavItems
          .filter((x) => x.wrongCount > 0)
          .sort((a, b) => b.wrongCount - a.wrongCount)
          .map((x) => ({
            index: x.index,
            label: `Câu ${x.num} · ${quizList[x.index].chapter}`,
            countText: `Sai ${x.wrongCount}×`,
            tooltip: quizList[x.index].question,
          }));
        const mcqRailHtml = renderPracticeRailHtml({
          mode: "mcq",
          title: "Mục lục câu hỏi",
          items: mcqNavItems,
          currentIndex: quizIndex,
          doneCount: mcqListDone,
          totalCount: quizList.length,
          markKey: curMarkKey,
          markDone: curMarked,
          markLabel: `Đánh dấu câu ${quizIndex + 1} đã làm`,
          legend: [
            { cls: "ok", label: "Đúng" },
            { cls: "err", label: "Sai" },
            { cls: "done", label: "Đã đánh dấu" },
          ],
          mistakes: mcqMistakes,
          redrillBtn: frequentCount > 0 ? { attr: "data-qact", val: "drill-mistakes", label: "Ôn lại hết" } : null,
        });

        el.mainContent.innerHTML = `
          ${topBar}
          <div class="practice-layout">
            <article class="quiz-card">
              <div class="quiz-card__meta">
                <span class="fc-counter">Câu <strong>${quizIndex + 1}</strong> / ${quizList.length}${quizLimit10 ? " · Ôn nhanh" : quizFilter === "frequent" ? " · Ôn câu hay sai" : ""}</span>
                <div class="fc-tags">
                  ${
                    curWrongCount > 0
                      ? `<span class="mistake-chip">Hay sai · ${curWrongCount}× <button type="button" class="mistake-chip__x" data-clear-mistake="mcq:${escapeHtml(item.key)}" title="Bỏ đánh dấu hay sai">×</button></span>`
                      : ""
                  }
                  <span class="guide-chapter-badge">${escapeHtml(item.chapterFull)}</span>
                  <span class="auto-chip quiz-source-chip">${escapeHtml(item.source)}</span>
                  <button type="button" class="mobile-jump-rail-btn" data-scroll-rail="1">Mục lục ↓</button>
                </div>
              </div>

              <h3 class="quiz-card__stem">${escapeHtml(item.question)}</h3>

              <div class="quiz-options">
                ${optOrder
                  .map((origIdx, displayIdx) => {
                    const opt = item.options[origIdx];
                    let cls = "quiz-opt";
                    if (rec) {
                      if (origIdx === item.correct) cls += " quiz-opt--correct";
                      else if (origIdx === rec.selected && !rec.correct) cls += " quiz-opt--wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-qpick="${origIdx}" ${rec ? "disabled" : ""}>
                        <span class="quiz-opt__letter">${letters[displayIdx]}</span>
                        <span class="quiz-opt__text">${escapeHtml(opt)}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>

              <div class="fc-controls fc-controls--pinned">
                <button type="button" class="tool-btn" data-qact="prev">← Câu trước</button>
                <button type="button" class="tool-btn fc-mark-inline ${curMarked ? "fc-known-btn--active" : ""}" data-mark-done="${escapeHtml(curMarkKey)}">
                  ${curMarked ? "✓ Đã làm" : "Đánh dấu"}
                </button>
                <button type="button" class="primary-btn" data-qact="next">Câu tiếp theo →</button>
              </div>

              ${
                rec
                  ? `
                  <div class="quiz-feedback ${rec.correct ? "quiz-feedback--ok" : "quiz-feedback--err"}">
                    <div class="quiz-feedback__head">
                      <strong>${
                        rec.correct
                          ? curWrongCount > 0
                            ? `✓ Chính xác! Đã sửa được câu từng sai ${curWrongCount} lần`
                            : "✓ Chính xác!"
                          : `✗ Sai (${curWrongCount} lần) — Đáp án đúng là ${letters[correctDisplayIdx]}`
                      }</strong>
                      <div class="guide-expand-controls">
                        ${
                          rec.correct && curWrongCount > 0
                            ? `<button type="button" class="text-link-btn" data-clear-mistake="mcq:${escapeHtml(item.key)}">Đã thuộc (bỏ khỏi hay sai)</button><span class="guide-sep">·</span>`
                            : ""
                        }
                        <button type="button" class="text-link-btn" data-qact="retry">Làm lại câu này</button>
                      </div>
                    </div>
                    ${item.explanation ? `<p class="quiz-feedback__exp">${escapeHtml(item.explanation)}</p>` : ""}
                  </div>
                `
                  : ""
              }
            </article>
            ${mcqRailHtml}
          </div>
        `;
        return;
      }

      // 2B. READING PASSAGES PRACTICE (34 PASSAGES · SELECT ALL THEN SUBMIT)
      if (practiceMode === "reading") {
        const readMistakeTotal = getAllReadings().filter((x) => getMistakeCount("reading", x.key) > 0).length;
        const filters = [
          { id: "all", label: `Tất cả (${getAllReadings().length} bài)` },
          { id: "mistakes", label: `Bài hay sai (${readMistakeTotal})` },
          { id: "Ch.1", label: "Ch.1" },
          { id: "Ch.2", label: "Ch.2" },
          { id: "Ch.3", label: "Ch.3" },
          { id: "Ch.4", label: "Ch.4" },
          { id: "Ch.5", label: "Ch.5" },
          { id: "Ch.6", label: "Ch.6" },
        ];
        const topBar = `
          ${modeBar}
          <div class="guide-subbar">
            <div class="guide-chapter-pills">
              ${filters
                .map(
                  (f) =>
                    `<button type="button" class="guide-pill ${readingFilter === f.id ? "guide-pill--active" : ""} ${f.id === "mistakes" && readMistakeTotal > 0 ? "guide-pill--warn" : ""}" data-rfilter="${f.id}">${escapeHtml(f.label)}</button>`
                )
                .join("")}
            </div>
            <div class="guide-expand-controls">
              ${
                readMistakeTotal > 0
                  ? `<button type="button" class="tool-btn tool-btn--warn" data-ract="drill-mistakes">Ôn bài hay sai (${readMistakeTotal})</button>`
                  : ""
              }
              <button type="button" class="text-link-btn" data-ract="reset">Đặt lại tất cả</button>
            </div>
          </div>
        `;

        if (readingList.length === 0) {
          el.mainContent.innerHTML = topBar + `<div class="guide-empty">Không có bài đọc nào khớp bộ lọc này.</div>`;
          return;
        }
        if (readingIndex >= readingList.length) readingIndex = 0;
        const r = readingList[readingIndex];
        const letters = ["A", "B", "C", "D"];

        // Per-passage state: { picks: { [qi]: oi }, submitted: boolean }
        const rawState = readingProgress[r.key];
        const pState =
          rawState && typeof rawState === "object" && rawState.picks
            ? rawState
            : { picks: {}, submitted: false };
        const picks = pState.picks || {};
        const submitted = Boolean(pState.submitted);
        const totalQs = r.questions.length;
        const pickedCount = r.questions.filter((_, qi) => picks[qi] !== undefined).length;
        const correctCount = submitted
          ? r.questions.filter((rq, qi) => picks[qi] === rq.correct).length
          : 0;

        const curReadMarkKey = `reading:${r.key}`;
        const curReadMarked = Boolean(practiceDone[curReadMarkKey]);
        const curReadWrong = getMistakeCount("reading", r.key);

        const readNavItems = readingList.map((rItem, idx) => {
          const st = readingProgress[rItem.key];
          const m = Boolean(practiceDone[`reading:${rItem.key}`]);
          const wc = getMistakeCount("reading", rItem.key);
          let state = "";
          if (st && st.submitted) {
            const ok = rItem.questions.filter((rq, qi) => st.picks && st.picks[qi] === rq.correct).length;
            state = ok === rItem.questions.length ? "ok" : "warn";
          } else if (m) {
            state = "done";
          } else if (st && st.picks && Object.keys(st.picks).length > 0) {
            state = "draft";
          }
          return { index: idx, num: idx + 1, state, wrongCount: wc, title: `Bài đọc ${idx + 1} (${rItem.chapter})` };
        });
        const readDoneCount = readNavItems.filter((x) => x.state === "ok" || x.state === "warn" || x.state === "done").length;
        const readMistakes = readNavItems
          .filter((x) => x.wrongCount > 0)
          .sort((a, b) => b.wrongCount - a.wrongCount)
          .map((x) => ({
            index: x.index,
            label: `Bài ${x.num} · ${readingList[x.index].chapter}`,
            countText: `Sai ${x.wrongCount}×`,
          }));
        const readRailHtml = renderPracticeRailHtml({
          mode: "reading",
          title: "Mục lục bài đọc",
          items: readNavItems,
          currentIndex: readingIndex,
          doneCount: readDoneCount,
          totalCount: readingList.length,
          markKey: curReadMarkKey,
          markDone: curReadMarked,
          markLabel: `Đánh dấu bài ${readingIndex + 1} đã làm`,
          legend: [
            { cls: "ok", label: "Đúng hết" },
            { cls: "warn", label: "Còn sai" },
            { cls: "done", label: "Đã đánh dấu" },
          ],
          mistakes: readMistakes,
          redrillBtn: readMistakeTotal > 0 ? { attr: "data-ract", val: "drill-mistakes", label: "Ôn lại hết" } : null,
        });

        el.mainContent.innerHTML = `
          ${topBar}
          <div class="practice-layout">
            <article class="quiz-card">
              <div class="quiz-card__meta">
                <span class="fc-counter">Bài đọc <strong>${readingIndex + 1}</strong> / ${readingList.length}</span>
                <div class="fc-tags">
                  ${
                    curReadWrong > 0
                      ? `<span class="mistake-chip">Hay sai · ${curReadWrong} lần <button type="button" class="mistake-chip__x" data-clear-mistake="reading:${escapeHtml(r.key)}" title="Bỏ đánh dấu hay sai">×</button></span>`
                      : ""
                  }
                  <span class="guide-chapter-badge">${escapeHtml(r.chapterFull)}</span>
                  ${
                    submitted
                      ? `<span class="auto-chip ${correctCount === totalQs ? "auto-chip--ok" : "auto-chip--warn"}">Kết quả: ${correctCount}/${totalQs}</span>`
                      : `<span class="auto-chip">Đã chọn ${pickedCount}/${totalQs} câu</span>`
                  }
                </div>
              </div>

              <blockquote class="practice-passage">${escapeHtml(r.passage)}</blockquote>

              ${
                submitted
                  ? `
                  <div class="reading-result-banner ${correctCount === totalQs ? "reading-result-banner--ok" : correctCount >= Math.ceil(totalQs / 2) ? "reading-result-banner--mid" : "reading-result-banner--err"}">
                    <div>
                      <strong>${
                        correctCount === totalQs
                          ? `✓ Xuất sắc! Bạn đúng trọn ${correctCount}/${totalQs} câu!`
                          : `Kết quả bài đọc: Đúng ${correctCount}/${totalQs} câu`
                      }</strong>
                      <span>Xem đáp án đúng &amp; giải thích chi tiết từng câu bên dưới.</span>
                    </div>
                    <button type="button" class="tool-btn" data-ract="retry-one">Làm lại bài này</button>
                  </div>
                `
                  : ""
              }

              <div class="practice-reading-qs">
                ${r.questions
                  .map((rq, qi) => {
                    const chosen = picks[qi];
                    const hasPick = chosen !== undefined;
                    const isCorrect = submitted && chosen === rq.correct;
                    return `
                      <div class="practice-rq">
                        <div class="practice-rq__head">
                          <strong>Câu ${qi + 1}:</strong> ${escapeHtml(rq.question)}
                        </div>
                        <div class="quiz-options">
                          ${(rq.options || [])
                            .map((opt, oi) => {
                              let cls = "quiz-opt";
                              if (!submitted) {
                                if (chosen === oi) cls += " quiz-opt--selected";
                              } else {
                                if (oi === rq.correct) cls += " quiz-opt--correct";
                                else if (oi === chosen && !isCorrect) cls += " quiz-opt--wrong";
                              }
                              return `
                                <button type="button" class="${cls}" data-rpick="${qi}:${oi}" ${submitted ? "disabled" : ""}>
                                  <span class="quiz-opt__letter">${letters[oi]}</span>
                                  <span class="quiz-opt__text">${escapeHtml(opt)}</span>
                                </button>
                              `;
                            })
                            .join("")}
                        </div>
                        ${
                          submitted
                            ? `<div class="quiz-feedback ${isCorrect ? "quiz-feedback--ok" : "quiz-feedback--err"}">
                                <strong>${
                                  isCorrect
                                    ? "✓ Chính xác!"
                                    : hasPick
                                      ? `✗ Chưa đúng — Đáp án đúng: ${letters[rq.correct]}`
                                      : `✗ Chưa chọn — Đáp án đúng: ${letters[rq.correct]}`
                                }</strong>
                                ${rq.explanation ? `<p class="quiz-feedback__exp">${escapeHtml(rq.explanation)}</p>` : ""}
                              </div>`
                            : ""
                        }
                      </div>
                    `;
                  })
                  .join("")}
              </div>

              <div class="reading-submit-bar">
                <button type="button" class="tool-btn" data-ract="prev">← Bài trước</button>
                <div class="guide-expand-controls">
                  ${
                    !submitted
                      ? `<button type="button" class="primary-btn" data-ract="submit" ${pickedCount === 0 ? "disabled" : ""}>
                          Nộp bài đọc (${pickedCount}/${totalQs})
                        </button>`
                      : `<button type="button" class="tool-btn" data-ract="retry-one">Làm lại bài này</button>
                         <button type="button" class="primary-btn" data-ract="next">Bài đọc tiếp theo →</button>`
                  }
                </div>
              </div>
            </article>
            ${readRailHtml}
          </div>
        `;
        return;
      }

      // 2C. ESSAY 250-WORD PRACTICE (26 PROMPTS · FILTER BY CHAPTER + INSTANT 9+ GRADER)
      if (practiceMode === "essay") {
        const allEssays = getAllEssays();
        const essayMistakeTotal = allEssays.filter((x) => getMistakeCount("essay", x.key) > 0).length;
        const countByCh = (chShort) =>
          allEssays.filter((x) => String(x.chapter || "").replace("Chương ", "Ch.") === chShort).length;
        const essayFilters = [
          { id: "all", label: `Tất cả (${allEssays.length} đề)` },
          { id: "mistakes", label: `Cần luyện lại (${essayMistakeTotal})` },
          { id: "Ch.1", label: `Ch.1 (${countByCh("Ch.1")})` },
          { id: "Ch.2", label: `Ch.2 (${countByCh("Ch.2")})` },
          { id: "Ch.3", label: `Ch.3 (${countByCh("Ch.3")})` },
          { id: "Ch.4", label: `Ch.4 (${countByCh("Ch.4")})` },
          { id: "Ch.5", label: `Ch.5 (${countByCh("Ch.5")})` },
          { id: "Ch.6", label: `Ch.6 (${countByCh("Ch.6")})` },
        ];
        const essayTopBar = `
          ${modeBar}
          <div class="guide-subbar">
            <div class="guide-chapter-pills">
              ${essayFilters
                .map(
                  (f) =>
                    `<button type="button" class="guide-pill ${essayFilter === f.id ? "guide-pill--active" : ""} ${f.id === "mistakes" && essayMistakeTotal > 0 ? "guide-pill--warn" : ""}" data-efilter="${f.id}">${escapeHtml(f.label)}</button>`
                )
                .join("")}
            </div>
          </div>
        `;

        const essays = essayList;
        if (essays.length === 0) {
          el.mainContent.innerHTML =
            essayTopBar +
            `<div class="guide-empty">Không có đề tự luận nào trong bộ lọc này${essayFilter === "mistakes" ? " — tuyệt vời, chưa có đề nào dưới 2,0đ!" : "."}</div>`;
          return;
        }
        if (essayIndex >= essays.length) essayIndex = 0;
        const cur = essays[essayIndex];
        const wCount = countWords(essayDraft);

        const curEssayMarkKey = `essay:${cur.key}`;
        const curEssayMarked = Boolean(practiceDone[curEssayMarkKey]);
        const curEssayWrong = getMistakeCount("essay", cur.key);
        const essayNavItems = essays.map((eItem, idx) => {
          const wc = getMistakeCount("essay", eItem.key);
          return {
            index: idx,
            num: idx + 1,
            state: wc > 0 ? "warn" : practiceDone[`essay:${eItem.key}`] ? "done" : "",
            wrongCount: wc,
            title: `Đề ${idx + 1} (${eItem.chapter})`,
          };
        });
        const essayDoneCount = essayNavItems.filter((x) => x.state === "done" || x.state === "warn").length;
        const essayMistakes = essayNavItems
          .filter((x) => x.wrongCount > 0)
          .sort((a, b) => b.wrongCount - a.wrongCount)
          .map((x) => ({
            index: x.index,
            label: `Đề ${x.num} · ${essays[x.index].chapter}`,
            countText: `< 2,0đ (${x.wrongCount}×)`,
          }));
        const essayRailHtml = renderPracticeRailHtml({
          mode: "essay",
          title: "Mục lục đề tự luận",
          items: essayNavItems,
          currentIndex: essayIndex,
          doneCount: essayDoneCount,
          totalCount: essays.length,
          markKey: curEssayMarkKey,
          markDone: curEssayMarked,
          markLabel: `Đánh dấu đề ${essayIndex + 1} đã làm`,
          legend: [
            { cls: "done", label: "Đã làm tốt" },
            { cls: "warn", label: "Cần viết lại" },
          ],
          mistakes: essayMistakes,
        });

        el.mainContent.innerHTML = `
          ${essayTopBar}
          <div class="practice-layout">
            <article class="quiz-card">
              <div class="quiz-card__meta">
                <span class="fc-counter">Đề Tự luận <strong>${essayIndex + 1}</strong> / ${essays.length}</span>
                <div class="guide-expand-controls">
                  ${
                    curEssayWrong > 0
                      ? `<span class="mistake-chip">Cần luyện lại (< 2,0đ) <button type="button" class="mistake-chip__x" data-clear-mistake="essay:${escapeHtml(cur.key)}" title="Bỏ đánh dấu">×</button></span>`
                      : ""
                  }
                  <span class="guide-chapter-badge">${escapeHtml(cur.chapter)}</span>
                  <button type="button" class="text-link-btn" data-eact="random">Đổi đề ngẫu nhiên</button>
                </div>
              </div>

              <div class="practice-essay-prompt">${escapeHtml(cur.prompt)}</div>

              <div class="practice-essay-formula">
                <strong>Khung ăn trọn 2,5đ (1 đoạn văn ≤ 250 từ):</strong>
                1. Khẳng định mở đoạn (~35 từ) → 2. Trình bày 2–3 ý chính + 1 trích dẫn HCM (~140 từ) → 3. Liên hệ bản thân sinh viên &amp; chốt (~65 từ).
              </div>

              <div class="practice-essay-editor">
                <textarea
                  id="practice-essay-input"
                  class="practice-essay-textarea"
                  rows="8"
                  placeholder="Gõ đoạn văn luyện tập của bạn tại đây (mục tiêu 180–250 từ, viết liền 1 đoạn)..."
                >${escapeHtml(essayDraft)}</textarea>
                <div class="practice-essay-bar">
                  <span class="fc-counter" id="practice-word-counter"><strong>${wCount}</strong> / 250 từ</span>
                  <div class="guide-expand-controls">
                    <button type="button" class="tool-btn" data-eact="clear">Xóa nháp</button>
                    <button type="button" class="primary-btn" data-eact="grade">Chấm thử ngay (9+)</button>
                  </div>
                </div>
              </div>

              ${
                essayResult
                  ? `
                  <div class="quiz-feedback ${essayResult.score >= 2.0 ? "quiz-feedback--ok" : "quiz-feedback--err"}">
                    <div class="quiz-feedback__head">
                      <strong>Điểm chấm thử: ${essayResult.score.toFixed(2).replace(".", ",")} / 2,50 điểm (${essayResult.words} từ)</strong>
                    </div>
                    <p class="quiz-feedback__exp">${escapeHtml(essayResult.summary)}</p>
                    ${
                      essayResult.subResults.length
                        ? `<div class="practice-subideas">
                            ${essayResult.subResults
                              .map(
                                (s) =>
                                  `<span class="auto-chip ${s.status === "hit" ? "auto-chip--ok" : s.status === "partial" ? "auto-chip--warn" : "auto-chip--err"}">
                                    ${s.status === "hit" ? "✓" : s.status === "partial" ? "~" : "✗"} ${escapeHtml(s.label)}
                                  </span>`
                              )
                              .join("")}
                          </div>`
                        : ""
                    }
                  </div>
                `
                  : ""
              }

              ${
                cur.sampleAnswer
                  ? `
                  <details class="study-extra-details">
                    <summary>Xem bài mẫu tham khảo (~220–240 từ)</summary>
                    <p class="quiz-feedback__exp">${escapeHtml(cur.sampleAnswer)}</p>
                  </details>
                `
                  : ""
              }

              <div class="fc-controls">
                <button type="button" class="tool-btn" data-eact="prev">← Đề trước</button>
                <button type="button" class="primary-btn" data-eact="next">Đề tiếp theo →</button>
              </div>
            </article>
            ${essayRailHtml}
          </div>
        `;
        return;
      }

      // 2D. FLASHCARDS (DYNAMIC COUNT)
      const fcFilters = [
        { id: "all", label: `Tất cả (${getAllFlashcards().length})` },
        { id: "unknown", label: "Chưa thuộc" },
        { id: "traps", label: `${(GUIDE.traps || []).length} Bẫy` },
        { id: "Ch.1", label: "Ch.1" },
        { id: "Ch.2", label: "Ch.2" },
        { id: "Ch.3", label: "Ch.3" },
        { id: "Ch.4", label: "Ch.4" },
        { id: "Ch.5", label: "Ch.5" },
        { id: "Ch.6", label: "Ch.6" },
      ];
      const fcBar = `
        ${modeBar}
        <div class="guide-subbar">
          <div class="guide-chapter-pills">
            ${fcFilters
              .map(
                (f) =>
                  `<button type="button" class="guide-pill ${fcFilter === f.id ? "guide-pill--active" : ""}" data-fcfilter="${f.id}">${escapeHtml(f.label)}</button>`
              )
              .join("")}
          </div>
          <div class="guide-expand-controls">
            <button type="button" class="text-link-btn" data-fcact="shuffle">Trộn thẻ</button>
            <span class="guide-sep">·</span>
            <button type="button" class="text-link-btn" data-fcact="reset">Đặt lại</button>
          </div>
        </div>
      `;

      if (fcDeck.length === 0) {
        el.mainContent.innerHTML = fcBar + `<div class="guide-empty">Bạn đã thuộc hết thẻ trong bộ lọc này!</div>`;
        return;
      }
      if (fcIndex >= fcDeck.length) fcIndex = 0;
      const card = fcDeck[fcIndex];
      const isKnown = Boolean(knownCards[card.id]);

      const fcNavItems = fcDeck.map((cItem, idx) => ({
        index: idx,
        num: idx + 1,
        state: knownCards[cItem.id] ? "ok" : "",
        title: `Thẻ ${idx + 1} (${cItem.chapter})`,
      }));
      const fcDoneCount = fcNavItems.filter((x) => x.state === "ok").length;
      const fcRailHtml = renderPracticeRailHtml({
        mode: "cards",
        title: "Mục lục thẻ",
        items: fcNavItems,
        currentIndex: fcIndex,
        doneCount: fcDoneCount,
        totalCount: fcDeck.length,
        markKey: null,
        markDone: false,
        legend: [{ cls: "ok", label: "Đã thuộc" }],
      });

      el.mainContent.innerHTML = `
        ${fcBar}
        <div class="practice-layout">
          <div class="fc-stage">
            <div class="fc-meta">
              <span class="fc-counter">Thẻ <strong>${fcIndex + 1}</strong> / ${fcDeck.length}</span>
              <div class="fc-tags">
                <span class="guide-chapter-badge">${escapeHtml(card.chapter)}</span>
                ${isKnown ? `<span class="auto-chip auto-chip--ok">✓ Đã thuộc</span>` : ""}
              </div>
            </div>

            <button type="button" class="fc-card ${fcFlipped ? "fc-card--flipped" : ""}" data-fcact="flip">
              <div class="fc-card__face-label">${fcFlipped ? "ĐÁP ÁN CHUẨN SGU" : "BẤM HOẶC NHẤN SPACE ĐỂ LẬT"}</div>
              <div class="fc-card__content">${fcFlipped ? escapeHtml(card.back) : escapeHtml(card.front)}</div>
            </button>

            <div class="fc-controls">
              <button type="button" class="tool-btn" data-fcact="prev">← Trước</button>
              <button type="button" class="tool-btn ${isKnown ? "fc-known-btn--active" : ""}" data-fcact="known">
                ${isKnown ? "✓ Đã thuộc" : "Đánh dấu Đã thuộc"}
              </button>
              <button type="button" class="primary-btn" data-fcact="next">Tiếp →</button>
            </div>
          </div>
          ${fcRailHtml}
        </div>
      `;
      return;
    }

    // -----------------------------------------------------------------------
    // TAB 3: TIẾN ĐỘ NẮM VỮNG & MẸO THI 9+
    // -----------------------------------------------------------------------
    const stats = computeMasteryStats();
    const nextLine = stats.nextTier
      ? `Còn thêm <strong>+${stats.pctToNext}%</strong> nữa là mở khóa hạng <strong>${escapeHtml(stats.nextTier.name)}</strong> (${escapeHtml(stats.nextTier.forecast)}).`
      : `Bạn đã chạm đỉnh — tự tin vào Phòng thi A4 lấy điểm 9–10 thôi!`;

    el.mainContent.innerHTML = `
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
            <p class="mastery-hero__next">${nextLine}</p>
            <div class="mastery-hero__actions">
              ${
                stats.weakestChapter
                  ? `<button type="button" class="primary-btn" data-jump-ch="${stats.weakestChapter.id}">Học tiếp ${escapeHtml(stats.weakestChapter.tag)} (${stats.weakestChapter.pct}%) →</button>`
                  : `<a href="./exam.html" class="primary-btn mastery-hero__exam-link">Vào Phòng Thi Thử A4 →</a>`
              }
              <button type="button" class="tool-btn" data-study-tab="practice">Luyện thêm câu hỏi</button>
              <button type="button" class="text-link-btn" data-reset-all="true">Đặt lại</button>
            </div>
          </div>
        </div>

        <div class="mastery-pillars mastery-pillars--4">
          <div class="mastery-pillar">
            <div class="mastery-pillar__head"><span>6 Chương</span><strong>${stats.doneSections}/${stats.totalSections}</strong></div>
            <div class="checklist-bar"><div class="checklist-bar__fill" style="width:${stats.secPct}%"></div></div>
          </div>
          <div class="mastery-pillar">
            <div class="mastery-pillar__head"><span>Trắc nghiệm đúng</span><strong>${stats.correctMcqs}/${stats.totalMcqs}</strong></div>
            <div class="checklist-bar"><div class="checklist-bar__fill" style="width:${stats.mcqPct}%"></div></div>
          </div>
          <div class="mastery-pillar">
            <div class="mastery-pillar__head"><span>Thẻ đã thuộc</span><strong>${stats.knownCount}/${stats.totalCards}</strong></div>
            <div class="checklist-bar"><div class="checklist-bar__fill" style="width:${stats.fcPct}%"></div></div>
          </div>
          <div class="mastery-pillar">
            <div class="mastery-pillar__head"><span>Mục cấp tốc</span><strong>${stats.doneChecklist}/${stats.totalChecklist}</strong></div>
            <div class="checklist-bar"><div class="checklist-bar__fill" style="width:${stats.chkPct}%"></div></div>
          </div>
        </div>
      </section>

      <h3 class="guide-subhead">Checklist nắm vững 6 Chương</h3>
      <div class="chapter-mastery-grid guide-block-gap">
        ${stats.chapterStats
          .map((ch) => {
            const full = ch.done === ch.total && ch.total > 0;
            return `
              <article class="chapter-mastery-card ${full ? "chapter-mastery-card--done" : ""}">
                <div class="chapter-mastery-card__head">
                  <div>
                    <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
                    <h4 class="chapter-mastery-card__title">${escapeHtml(ch.title)}</h4>
                  </div>
                  <span class="chapter-mastery-card__pct">${ch.pct}%</span>
                </div>
                <div class="checklist-bar"><div class="checklist-bar__fill" style="width:${ch.pct}%"></div></div>
                <div class="chapter-mastery-card__items">
                  ${ch.items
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
              </article>
            `;
          })
          .join("")}
      </div>

      <details class="study-extra-details guide-block-gap">
        <summary>Mẹo gỡ bí khi chưa chắc đáp án (${(GUIDE.tips || []).length} mẹo thực chiến)</summary>
        <div class="tips-list">
          ${(GUIDE.tips || [])
            .map(
              (tip, i) => `
              <div class="tip-mini">
                <strong>Mẹo ${i + 1}: ${escapeHtml(tip.title)}</strong>
                <p>${escapeHtml(tip.rule)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </details>

      <details class="study-extra-details">
        <summary>Checklist ôn cấp tốc 26 mục trước giờ thi (${stats.doneChecklist}/${stats.totalChecklist})</summary>
        <div class="checklist-groups">
          ${(GUIDE.checklistGroups || [])
            .map(
              (grp) => `
              <section class="checklist-group">
                <div class="checklist-group__head">
                  <h4 class="checklist-group__title">${escapeHtml(grp.title)}</h4>
                </div>
                <div class="checklist-items">
                  ${grp.items
                    .map((it) => {
                      const ck = Boolean(checklistState[it.id]);
                      return `
                        <label class="checklist-item ${ck ? "checklist-item--done" : ""}">
                          <input type="checkbox" data-check-item="${escapeHtml(it.id)}" ${ck ? "checked" : ""} />
                          <span>${escapeHtml(it.text)}</span>
                        </label>
                      `;
                    })
                    .join("")}
                </div>
              </section>
            `
            )
            .join("")}
        </div>
      </details>
    `;
  }

  // =========================================================================
  // HASH ROUTING & EVENTS
  // =========================================================================
  function syncFromHash() {
    const h = window.location.hash.replace(/^#/, "");
    if (h === "chapters") activeTab = "chapters";
    else if (h === "practice" || h === "quiz") {
      activeTab = "practice";
      practiceMode = "mcq";
    } else if (h === "reading") {
      activeTab = "practice";
      practiceMode = "reading";
    } else if (h === "essay") {
      activeTab = "practice";
      practiceMode = "essay";
    } else if (h === "flashcards" || h === "traps") {
      activeTab = "practice";
      practiceMode = "cards";
    } else if (h === "progress" || h === "checklist" || h === "tips") {
      activeTab = "progress";
    }
  }

  function bindEvents() {
    window.addEventListener("hashchange", () => {
      syncFromHash();
      render();
    });

    document.addEventListener("click", (event) => {
      const closeDrawer = event.target.closest("[data-close-drawer]");
      if (closeDrawer) {
        closeMobileDrawer();
        return;
      }

      const tabBtn = event.target.closest("[data-study-tab]");
      if (tabBtn) {
        activeTab = tabBtn.getAttribute("data-study-tab") || "chapters";
        closeMobileDrawer();
        window.history.replaceState(null, "", `#${activeTab}`);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    if (el.mobileSearchToggle && el.searchWrap) {
      el.mobileSearchToggle.addEventListener("click", () => {
        const isOpen = el.searchWrap.classList.toggle("study-solo__search--open");
        el.mobileSearchToggle.setAttribute("aria-expanded", String(isOpen));
        if (isOpen && el.searchInput && typeof el.searchInput.focus === "function") {
          el.searchInput.focus();
        }
      });
    }

    if (el.cheerToastClose) {
      el.cheerToastClose.addEventListener("click", () => {
        if (el.cheerToast) el.cheerToast.hidden = true;
      });
    }

    el.searchInput.addEventListener("input", () => {
      searchQuery = el.searchInput.value;
      quizLimit10 = false;
      rebuildQuizList(false, false);
      rebuildReadingList();
      rebuildEssayList();
      rebuildFlashcardDeck(false);
      render();
    });

    el.mainContent.addEventListener("input", (event) => {
      if (event.target && event.target.id === "practice-essay-input") {
        essayDraft = event.target.value;
        const counter = document.getElementById("practice-word-counter");
        if (counter) counter.innerHTML = `<strong>${countWords(essayDraft)}</strong> / 250 từ`;
        if (activeTab === "practice" && practiceMode === "essay") updateMobileDock();
      }
    });

    const handleActionClick = (event) => {
      const scrollRailBtn = event.target.closest("[data-scroll-rail]");
      if (scrollRailBtn) {
        const isMobile = typeof window.innerWidth === "number" ? window.innerWidth <= 860 : true;
        if (isMobile && el.mobileDrawer && latestRailInnerHtml) {
          openMobileDrawer();
        } else {
          const rail = document.getElementById("practice-rail-anchor");
          if (rail && typeof rail.scrollIntoView === "function") {
            rail.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
        return;
      }

      const chBtn = event.target.closest("[data-ch]");
      if (chBtn) {
        chapterFilter = chBtn.getAttribute("data-ch") || "ch1";
        searchQuery = "";
        el.searchInput.value = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const jumpCh = event.target.closest("[data-jump-ch]");
      if (jumpCh) {
        chapterFilter = jumpCh.getAttribute("data-jump-ch") || "ch1";
        activeTab = "chapters";
        window.history.replaceState(null, "", "#chapters");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const toggleRecall = event.target.closest("[data-toggle-recall]");
      if (toggleRecall) {
        recallMode = !recallMode;
        render();
        return;
      }

      const toggleFont = event.target.closest("[data-toggle-font]");
      if (toggleFont) {
        fontMode = fontMode === "large" ? "normal" : "large";
        try {
          localStorage.setItem(STORAGE_KEY_FONT, fontMode);
        } catch {
          // ignore
        }
        render();
        return;
      }

      // Click on a blurred keyword in Active Recall mode to reveal/hide it individually
      const hlEl = event.target.closest(".mem-hl");
      if (hlEl && recallMode) {
        hlEl.classList.toggle("mem-hl--revealed");
        return;
      }

      const fontBtn = event.target.closest("[data-font-mode]");
      if (fontBtn) {
        fontMode = fontBtn.getAttribute("data-font-mode") === "large" ? "large" : "normal";
        try {
          localStorage.setItem(STORAGE_KEY_FONT, fontMode);
        } catch {
          // ignore
        }
        render();
        return;
      }

      const expBtn = event.target.closest("[data-expand]");
      if (expBtn) {
        const open = expBtn.getAttribute("data-expand") === "open";
        el.mainContent.querySelectorAll("details.reader-sec, details.study-extra-details").forEach((d) => {
          d.open = open;
        });
        return;
      }

      const toggleChAll = event.target.closest("[data-toggle-ch-all]");
      if (toggleChAll) {
        const chId = toggleChAll.getAttribute("data-toggle-ch-all");
        const ch = (GUIDE.chapters || []).find((c) => c.id === chId);
        if (ch) {
          const prev = computeMasteryStats();
          const allDone = ch.sections.every((_, i) => Boolean(sectionMastery[`${ch.id}-s${i + 1}`]));
          ch.sections.forEach((_, i) => {
            sectionMastery[`${ch.id}-s${i + 1}`] = !allDone;
          });
          writeStorage(STORAGE_KEY_SECTIONS, sectionMastery);
          if (!allDone) checkCelebrate(prev, computeMasteryStats(), { chapterDone: ch.tag });
          render();
        }
        return;
      }

      const pracCh = event.target.closest("[data-practice-ch]");
      if (pracCh) {
        quizFilter = pracCh.getAttribute("data-practice-ch") || "all";
        quizLimit10 = false;
        activeTab = "practice";
        practiceMode = "mcq";
        rebuildQuizList(false, false);
        window.history.replaceState(null, "", "#practice");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const pJumpBtn = event.target.closest("[data-pjump]");
      if (pJumpBtn) {
        const [mode, idxStr] = (pJumpBtn.getAttribute("data-pjump") || "").split(":");
        const idx = Number(idxStr);
        if (!Number.isNaN(idx) && idx >= 0) {
          if (mode === "mcq" && idx < quizList.length) quizIndex = idx;
          else if (mode === "reading" && idx < readingList.length) readingIndex = idx;
          else if (mode === "essay" && idx < essayList.length) {
            essayIndex = idx;
            essayDraft = "";
            essayResult = null;
          } else if (mode === "cards" && idx < fcDeck.length) {
            fcIndex = idx;
            fcFlipped = false;
          }
          closeMobileDrawer();
          render();
          scrollPracticeCardIntoView();
        }
        return;
      }

      const markDoneBtn = event.target.closest("[data-mark-done]");
      if (markDoneBtn) {
        const key = markDoneBtn.getAttribute("data-mark-done");
        if (key) {
          if (practiceDone[key]) delete practiceDone[key];
          else practiceDone[key] = true;
          writeStorage(STORAGE_KEY_PRACTICE_DONE, practiceDone);
          render();
        }
        return;
      }

      const clearMistakeBtn = event.target.closest("[data-clear-mistake]");
      if (clearMistakeBtn) {
        const raw = clearMistakeBtn.getAttribute("data-clear-mistake") || "";
        const colonIdx = raw.indexOf(":");
        if (colonIdx > 0) {
          const kind = raw.slice(0, colonIdx);
          const key = raw.slice(colonIdx + 1);
          clearMistake(kind, key);
          if (kind === "mcq" && quizFilter === "frequent") rebuildQuizList(false, false);
          if (kind === "reading" && readingFilter === "mistakes") rebuildReadingList();
          if (kind === "essay" && essayFilter === "mistakes") rebuildEssayList();
          render();
        }
        return;
      }

      const pmodeBtn = event.target.closest("[data-pmode]");
      if (pmodeBtn) {
        practiceMode = pmodeBtn.getAttribute("data-pmode") || "mcq";
        render();
        return;
      }

      // MCQ controls
      const qFilterBtn = event.target.closest("[data-qfilter]");
      if (qFilterBtn) {
        quizFilter = qFilterBtn.getAttribute("data-qfilter") || "all";
        quizLimit10 = false;
        rebuildQuizList(false, false);
        render();
        return;
      }

      const qPickBtn = event.target.closest("[data-qpick]");
      if (qPickBtn && quizList[quizIndex]) {
        const prev = computeMasteryStats();
        const chosen = Number(qPickBtn.getAttribute("data-qpick"));
        const item = quizList[quizIndex];
        const isCorrect = chosen === item.correct;
        quizProgress[item.key] = { selected: chosen, correct: isCorrect };
        writeStorage(STORAGE_KEY_QUIZ, quizProgress);
        if (!isCorrect) recordMistake("mcq", item.key);
        else checkCelebrate(prev, computeMasteryStats(), {});
        render();
        return;
      }

      const qActBtn = event.target.closest("[data-qact]");
      if (qActBtn) {
        const act = qActBtn.getAttribute("data-qact");
        const moved = act === "prev" || act === "next" || act === "shuffle" || act === "drill10" || act === "drill-mistakes";
        if (act === "prev" && quizList.length) quizIndex = (quizIndex - 1 + quizList.length) % quizList.length;
        else if (act === "next" && quizList.length) quizIndex = (quizIndex + 1) % quizList.length;
        else if (act === "shuffle") rebuildQuizList(true, quizLimit10);
        else if (act === "drill10") {
          quizFilter = "all";
          quizLimit10 = true;
          rebuildQuizList(true, true);
        } else if (act === "drill-mistakes") {
          // Clear current answer state on mistake questions so user can re-answer fresh while keeping mistake counts!
          Object.keys(mistakeLog.mcq || {}).forEach((k) => {
            if (getMistakeCount("mcq", k) > 0) delete quizProgress[k];
          });
          writeStorage(STORAGE_KEY_QUIZ, quizProgress);
          quizFilter = "frequent";
          quizLimit10 = false;
          rebuildQuizList(true, false);
        } else if (act === "retry" && quizList[quizIndex]) {
          delete quizProgress[quizList[quizIndex].key];
          writeStorage(STORAGE_KEY_QUIZ, quizProgress);
        } else if (act === "reset") {
          quizProgress = {};
          writeStorage(STORAGE_KEY_QUIZ, quizProgress);
          quizLimit10 = false;
          rebuildQuizList(false, false);
        }
        render();
        if (moved) scrollPracticeCardIntoView();
        return;
      }

      // Reading controls
      const rFilterBtn = event.target.closest("[data-rfilter]");
      if (rFilterBtn) {
        readingFilter = rFilterBtn.getAttribute("data-rfilter") || "all";
        rebuildReadingList();
        render();
        return;
      }

      const rPickBtn = event.target.closest("[data-rpick]");
      if (rPickBtn && readingList[readingIndex]) {
        const [qiStr, oiStr] = rPickBtn.getAttribute("data-rpick").split(":");
        const qi = Number(qiStr);
        const oi = Number(oiStr);
        const r = readingList[readingIndex];
        const prev =
          readingProgress[r.key] && readingProgress[r.key].picks
            ? readingProgress[r.key]
            : { picks: {}, submitted: false };
        if (!prev.submitted && r.questions[qi]) {
          prev.picks[qi] = oi;
          readingProgress[r.key] = prev;
          writeStorage(STORAGE_KEY_READING, readingProgress);
          render();
        }
        return;
      }

      const rActBtn = event.target.closest("[data-ract]");
      if (rActBtn) {
        const act = rActBtn.getAttribute("data-ract");
        const r = readingList[readingIndex];
        if (act === "prev" && readingList.length) {
          readingIndex = (readingIndex - 1 + readingList.length) % readingList.length;
        } else if (act === "next" && readingList.length) {
          readingIndex = (readingIndex + 1) % readingList.length;
        } else if (act === "submit" && r) {
          const cur =
            readingProgress[r.key] && readingProgress[r.key].picks
              ? readingProgress[r.key]
              : { picks: {}, submitted: false };
          cur.submitted = true;
          readingProgress[r.key] = cur;
          writeStorage(STORAGE_KEY_READING, readingProgress);
          const ok = r.questions.filter((rq, qi) => cur.picks[qi] === rq.correct).length;
          if (ok === r.questions.length && r.questions.length > 0) {
            showToast(`Tuyệt vời! Đúng trọn ${ok}/${r.questions.length} câu!`, "Kỹ năng đọc hiểu Phần 2 của bạn đang cực kỳ chắc tay!");
          } else {
            recordMistake("reading", r.key, { lastScore: `${ok}/${r.questions.length}` });
          }
        } else if (act === "drill-mistakes") {
          Object.keys(mistakeLog.reading || {}).forEach((k) => {
            if (getMistakeCount("reading", k) > 0) delete readingProgress[k];
          });
          writeStorage(STORAGE_KEY_READING, readingProgress);
          readingFilter = "mistakes";
          rebuildReadingList();
        } else if (act === "retry-one" && r) {
          delete readingProgress[r.key];
          writeStorage(STORAGE_KEY_READING, readingProgress);
        } else if (act === "reset") {
          readingProgress = {};
          writeStorage(STORAGE_KEY_READING, readingProgress);
        }
        render();
        if (act === "prev" || act === "next" || act === "drill-mistakes") scrollPracticeCardIntoView();
        return;
      }

      // Essay controls
      const eFilterBtn = event.target.closest("[data-efilter]");
      if (eFilterBtn) {
        essayFilter = eFilterBtn.getAttribute("data-efilter") || "all";
        rebuildEssayList();
        render();
        return;
      }

      const eActBtn = event.target.closest("[data-eact]");
      if (eActBtn) {
        const essays = essayList;
        const act = eActBtn.getAttribute("data-eact");
        if (act === "prev" && essays.length) {
          essayIndex = (essayIndex - 1 + essays.length) % essays.length;
          essayDraft = "";
          essayResult = null;
        } else if (act === "next" && essays.length) {
          essayIndex = (essayIndex + 1) % essays.length;
          essayDraft = "";
          essayResult = null;
        } else if (act === "random" && essays.length) {
          essayIndex = Math.floor(Math.random() * essays.length);
          essayDraft = "";
          essayResult = null;
        } else if (act === "clear") {
          essayDraft = "";
          essayResult = null;
        } else if (act === "grade" && essays[essayIndex]) {
          essayResult = gradePracticeEssay(essays[essayIndex], essayDraft);
          if (essayResult && essayResult.words > 0) {
            practiceDone[`essay:${essays[essayIndex].key}`] = true;
            writeStorage(STORAGE_KEY_PRACTICE_DONE, practiceDone);
            if (essayResult.score < 2.0) {
              recordMistake("essay", essays[essayIndex].key, { lastScore: essayResult.score });
            } else {
              clearMistake("essay", essays[essayIndex].key);
            }
          }
        }
        render();
        if (act === "prev" || act === "next" || act === "random") scrollPracticeCardIntoView();
        return;
      }

      // Flashcard controls
      const fcFilterBtn = event.target.closest("[data-fcfilter]");
      if (fcFilterBtn) {
        fcFilter = fcFilterBtn.getAttribute("data-fcfilter") || "all";
        rebuildFlashcardDeck(false);
        render();
        return;
      }

      const fcActBtn = event.target.closest("[data-fcact]");
      if (fcActBtn) {
        const act = fcActBtn.getAttribute("data-fcact");
        if (act === "flip") fcFlipped = !fcFlipped;
        else if (act === "prev" && fcDeck.length) {
          fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
          fcFlipped = false;
        } else if (act === "next" && fcDeck.length) {
          fcIndex = (fcIndex + 1) % fcDeck.length;
          fcFlipped = false;
        } else if (act === "known" && fcDeck[fcIndex]) {
          const prev = computeMasteryStats();
          const cid = fcDeck[fcIndex].id;
          const marking = !knownCards[cid];
          if (knownCards[cid]) delete knownCards[cid];
          else knownCards[cid] = true;
          writeStorage(STORAGE_KEY_FLASHCARDS, knownCards);
          if (marking) checkCelebrate(prev, computeMasteryStats(), {});
        } else if (act === "shuffle") rebuildFlashcardDeck(true);
        else if (act === "reset") {
          knownCards = {};
          writeStorage(STORAGE_KEY_FLASHCARDS, knownCards);
          rebuildFlashcardDeck(false);
        }
        render();
        return;
      }

      const resetAll = event.target.closest("[data-reset-all]");
      if (resetAll) {
        sectionMastery = {};
        checklistState = {};
        knownCards = {};
        quizProgress = {};
        readingProgress = {};
        practiceDone = {};
        mistakeLog = { mcq: {}, reading: {}, essay: {} };
        writeStorage(STORAGE_KEY_SECTIONS, sectionMastery);
        writeStorage(STORAGE_KEY_CHECKLIST, checklistState);
        writeStorage(STORAGE_KEY_FLASHCARDS, knownCards);
        writeStorage(STORAGE_KEY_QUIZ, quizProgress);
        writeStorage(STORAGE_KEY_READING, readingProgress);
        writeStorage(STORAGE_KEY_PRACTICE_DONE, practiceDone);
        writeStorage(STORAGE_KEY_MISTAKES, mistakeLog);
        rebuildQuizList(false, false);
        rebuildReadingList();
        rebuildEssayList();
        rebuildFlashcardDeck(false);
        render();
      }
    };

    el.mainContent.addEventListener("click", handleActionClick);
    if (el.mobileDock) {
      el.mobileDock.addEventListener("click", handleActionClick);
    }
    if (el.mobileDrawer) {
      el.mobileDrawer.addEventListener("click", (event) => {
        if (event.target.closest("[data-qact='drill-mistakes']") || event.target.closest("[data-ract='drill-mistakes']")) {
          closeMobileDrawer();
        }
        handleActionClick(event);
      });
    }

    // Touch swipe left/right on Flashcards for effortless phone drilling
    let touchStartX = 0;
    let touchStartY = 0;
    el.mainContent.addEventListener(
      "touchstart",
      (event) => {
        if (activeTab !== "practice" || practiceMode !== "cards") return;
        const t = event.touches && event.touches[0];
        if (!t) return;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
      },
      { passive: true }
    );
    el.mainContent.addEventListener(
      "touchend",
      (event) => {
        if (activeTab !== "practice" || practiceMode !== "cards" || fcDeck.length === 0) return;
        const t = event.changedTouches && event.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) fcIndex = (fcIndex + 1) % fcDeck.length;
          else fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
          fcFlipped = false;
          render();
        }
      },
      { passive: true }
    );

    el.mainContent.addEventListener("change", (event) => {
      const secCb = event.target.closest("[data-sec-mastery]");
      if (secCb) {
        const prev = computeMasteryStats();
        const secId = secCb.getAttribute("data-sec-mastery");
        const chId = secCb.getAttribute("data-sec-chapter");
        sectionMastery[secId] = Boolean(secCb.checked);
        writeStorage(STORAGE_KEY_SECTIONS, sectionMastery);
        const next = computeMasteryStats();
        let chapterDone = null;
        if (secCb.checked && chId) {
          const chN = next.chapterStats.find((c) => c.id === chId);
          const chP = prev.chapterStats.find((c) => c.id === chId);
          if (chN && chP && chN.done === chN.total && chP.done < chP.total) chapterDone = chN.tag;
        }
        checkCelebrate(prev, next, { chapterDone });
        render();
        return;
      }

      const chkCb = event.target.closest("[data-check-item]");
      if (chkCb) {
        const prev = computeMasteryStats();
        checklistState[chkCb.getAttribute("data-check-item")] = Boolean(chkCb.checked);
        writeStorage(STORAGE_KEY_CHECKLIST, checklistState);
        checkCelebrate(prev, computeMasteryStats(), {});
        render();
      }
    });

    // Keyboard shortcuts for Flashcards & Drawer Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && el.mobileDrawer && !el.mobileDrawer.hidden) {
        closeMobileDrawer();
        return;
      }
      if (activeTab !== "practice" || practiceMode !== "cards" || fcDeck.length === 0) return;
      if (document.activeElement === el.searchInput) return;
      if (event.code === "Space") {
        event.preventDefault();
        fcFlipped = !fcFlipped;
        render();
      } else if (event.key === "ArrowRight") {
        fcIndex = (fcIndex + 1) % fcDeck.length;
        fcFlipped = false;
        render();
      } else if (event.key === "ArrowLeft") {
        fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
        fcFlipped = false;
        render();
      }
    });
  }

  function init() {
    loadPersistence();
    syncFromHash();
    rebuildQuizList(false, false);
    rebuildReadingList();
    rebuildEssayList();
    rebuildFlashcardDeck(false);
    bindEvents();
    render();
  }

  init();
})();
