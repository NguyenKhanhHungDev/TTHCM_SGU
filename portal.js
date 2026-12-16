(() => {
  "use strict";

  // Backward-compatible redirect: if someone opens ./index.html?exam=...
  // send them straight to ./exam.html?exam=...
  const params = new URLSearchParams(window.location.search);
  if (params.has("exam")) {
    window.location.replace(`./exam.html${window.location.search}`);
    return;
  }

  const STORAGE_KEY_CHECKLIST = "sgu_tthcm_study_checklist_v1";
  const STORAGE_KEY_FLASHCARDS = "sgu_tthcm_flashcards_known_v1";
  const STORAGE_KEY_STATE = "sgu_tthcm_exam_state_v1";
  const STORAGE_KEY_HISTORY = "sgu_tthcm_exam_history_v1";

  const TOTAL_CHECKLIST = 26;
  const TOTAL_FLASHCARDS = 64;

  function safeReadJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  // 1. Hydrate Study Hub progress card
  const checklist = safeReadJson(STORAGE_KEY_CHECKLIST) || {};
  const flashcards = safeReadJson(STORAGE_KEY_FLASHCARDS) || {};

  const doneChecklist = Object.values(checklist).filter(Boolean).length;
  const knownCards = Object.values(flashcards).filter(Boolean).length;
  const pct = Math.min(100, Math.round((doneChecklist / TOTAL_CHECKLIST) * 100));

  const pctEl = document.getElementById("portal-study-pct");
  const barEl = document.getElementById("portal-study-bar");
  const metaEl = document.getElementById("portal-study-meta");

  if (pctEl) pctEl.textContent = `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (metaEl) {
    metaEl.textContent = `${doneChecklist}/${TOTAL_CHECKLIST} mục checklist · ${knownCards}/${TOTAL_FLASHCARDS} thẻ Flashcard đã thuộc`;
  }

  // 2. Hydrate Exam Room status card
  const savedExam = safeReadJson(STORAGE_KEY_STATE);
  const history = safeReadJson(STORAGE_KEY_HISTORY);
  const historyCount = Array.isArray(history) ? history.length : 0;

  const examBadgeEl = document.getElementById("portal-exam-badge");
  const examMetaEl = document.getElementById("portal-exam-meta");
  const examCtaLabelEl = document.getElementById("portal-exam-cta-label");

  if (savedExam && !savedExam.isSubmitted && savedExam.examId) {
    const minsLeft = Math.max(0, Math.ceil((Number(savedExam.remainingSeconds) || 0) / 60));
    const answeredCount = savedExam.answers
      ? Object.values(savedExam.answers).filter((a) => a && a.selected !== null && a.selected !== undefined).length
      : 0;
    const codeLabel =
      (savedExam.customExam && savedExam.customExam.code) ||
      String(savedExam.examId).toUpperCase();

    if (examBadgeEl) examBadgeEl.textContent = "Đang làm dở";
    if (examMetaEl) {
      examMetaEl.textContent = `Bài đang lưu: ${codeLabel} · đã chọn ${answeredCount} câu · còn ~${minsLeft} phút${historyCount > 0 ? ` (đã nộp ${historyCount} lượt)` : ""}`;
    }
    if (examCtaLabelEl) examCtaLabelEl.textContent = "Tiếp tục bài thi đang làm";
  } else if (historyCount > 0) {
    const latest = history[0];
    const latestScore =
      latest && typeof latest.totalScore === "number"
        ? latest.totalScore.toFixed(2).replace(".", ",")
        : null;
    if (examBadgeEl) examBadgeEl.textContent = `${historyCount} lượt đã nộp`;
    if (examMetaEl) {
      examMetaEl.textContent = latestScore
        ? `Lần thi gần nhất: ${latest.code || "SGU"} — ${latestScore}/10 điểm · Sẵn sàng làm đề tiếp theo`
        : `Đã hoàn thành ${historyCount} lượt thi thử · 23 mã đề & trộn đề ngẫu nhiên`;
    }
  }
})();
