(() => {
  "use strict";

  const STORAGE_KEY_STATE = "sgu_tthcm_exam_state_v1";
  const STORAGE_KEY_HISTORY = "sgu_tthcm_exam_history_v1";
  const STORAGE_KEY_PROFILE = "sgu_tthcm_student_profile_v1";
  const STORAGE_KEY_CHECKLIST = "sgu_tthcm_study_checklist_v1";

  const LETTERS_LOWER = ["a", "b", "c", "d"];
  const BANK = window.TTHCM_EXAM_BANK;
  const STUDY_GUIDE = window.TTHCM_STUDY_GUIDE;
  const ESSAY_RULES = window.TTHCM_ESSAY_RULES || [];

  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  let currentExam = null;
  let answers = {}; // qId -> { selected: number|null, marks: ["empty"|"x"|"circled"|"filled", ...] }
  let highlights = {}; // `${passageId}-${sentenceIdx}` -> true
  let essayText = "";
  let rubricScores = {}; // rubricId -> number
  let essayAutoReport = null; // last auto-grader result object
  let essayGraderMode = "strict9"; // "strict9" (default anti-inflation SGU 9+ mode) | "standard"
  let essayManuallyAdjusted = false;
  let essayEditAfterSubmit = false;
  let customPart3 = null; // optional user-selected Part 3 essay topic from full 15-topic slide/exam bank
  let isSubmitted = false;
  let isHighlighting = false;
  let remainingSeconds = 3600;
  let timerPaused = false;
  let timerInterval = null;
  let elapsedOnSubmit = 0;
  let stripFilter = "final"; // "final" | "final-real" | "final-sim" | "midterm"
  let guideActiveTab = "chapters"; // "chapters" | "traps" | "tips" | "essay" | "checklist"
  let guideChapterFilter = "all"; // "all" | "ch1".."ch6"
  let guideSearchQuery = "";
  let guideChecklistState = {}; // itemId -> boolean

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const el = {
    topbarCode: document.getElementById("topbar-exam-code"),
    topbarTitle: document.getElementById("topbar-exam-title"),
    openExamModalBtn: document.getElementById("open-exam-modal-btn"),
    openStudyGuideBtn: document.getElementById("open-study-guide-btn"),
    timerPill: document.getElementById("timer-pill"),
    timerDisplay: document.getElementById("timer-display"),
    timerToggleBtn: document.getElementById("timer-toggle-btn"),
    timerToggleLabel: document.getElementById("timer-toggle-label"),
    highlighterBtn: document.getElementById("highlighter-btn"),
    highlighterNotice: document.getElementById("highlighter-notice"),
    clearHighlightsBtn: document.getElementById("clear-highlights-btn"),
    printBtn: document.getElementById("print-btn"),
    submitBtn: document.getElementById("submit-btn"),

    examStripChips: document.getElementById("exam-strip-chips"),
    quickRandomBtn: document.getElementById("quick-random-btn"),
    countFinal: document.getElementById("count-final"),
    countFinalReal: document.getElementById("count-final-real"),
    countFinalSim: document.getElementById("count-final-sim"),
    countMidterm: document.getElementById("count-midterm"),
    originBanner: document.getElementById("exam-origin-banner"),
    originBannerBadge: document.getElementById("origin-banner-badge"),
    originBannerNote: document.getElementById("origin-banner-note"),

    resultBanner: document.getElementById("result-banner"),
    bannerTotalScore: document.getElementById("banner-total-score"),
    bannerMcqScore: document.getElementById("banner-mcq-score"),
    bannerEssayLabel: document.getElementById("banner-essay-label"),
    bannerEssayScore: document.getElementById("banner-essay-score"),
    bannerTimeUsed: document.getElementById("banner-time-used"),
    bannerTargetChip: document.getElementById("banner-target-chip"),
    bannerTargetStatus: document.getElementById("banner-target-status"),
    jumpRubricBtn: document.getElementById("jump-rubric-btn"),
    retakeBtn: document.getElementById("retake-btn"),

    examSheet: document.getElementById("exam-sheet"),
    paperExamHeader: document.getElementById("paper-exam-header"),
    paperDuration: document.getElementById("paper-duration"),
    paperSemester: document.getElementById("paper-semester"),
    paperExamCode: document.getElementById("paper-exam-code"),
    studentName: document.getElementById("student-name"),
    studentId: document.getElementById("student-id"),
    answerMatrixTable: document.getElementById("answer-matrix-table"),

    part1PointsLabel: document.getElementById("part1-points-label"),
    part2PointsLabel: document.getElementById("part2-points-label"),
    part3PointsLabel: document.getElementById("part3-points-label"),
    part3LimitLabel: document.getElementById("part3-limit-label"),
    essayTopicSelect: document.getElementById("essay-topic-select"),
    part1Questions: document.getElementById("part1-questions"),
    part2Passages: document.getElementById("part2-passages"),
    part3Prompt: document.getElementById("part3-prompt"),
    essayInput: document.getElementById("essay-input"),
    essayWordCount: document.getElementById("essay-word-count"),
    essayWordStatus: document.getElementById("essay-word-status"),
    essayRegradeBtn: document.getElementById("essay-regrade-btn"),
    essayEditToggleBtn: document.getElementById("essay-edit-toggle-btn"),
    autosaveHint: document.getElementById("autosave-hint"),
    essayRubricPanel: document.getElementById("essay-rubric-panel"),
    essayAutoReport: document.getElementById("essay-auto-report"),
    graderModeDesc: document.getElementById("grader-mode-desc"),
    restoreAutoEssayBtn: document.getElementById("restore-auto-essay-btn"),
    rubricScoreDisplay: document.getElementById("rubric-score-display"),
    rubricCriteriaList: document.getElementById("rubric-criteria-list"),
    sampleEssayContent: document.getElementById("sample-essay-content"),

    railProgressText: document.getElementById("rail-progress-text"),
    railP1Pills: document.getElementById("rail-p1-pills"),
    railP2Pills: document.getElementById("rail-p2-pills"),
    railP3Btn: document.getElementById("rail-p3-btn"),
    railEssayWords: document.getElementById("rail-essay-words"),
    railPacingList: document.getElementById("rail-pacing-list"),
    cleanSheetMarksBtn: document.getElementById("clean-sheet-marks-btn"),

    examModal: document.getElementById("exam-modal"),
    examListContainer: document.getElementById("exam-list-container"),
    examHistoryContainer: document.getElementById("exam-history-container"),
    randomDurationSelect: document.getElementById("random-duration-select"),
    generateRandomBtn: document.getElementById("generate-random-btn"),

    submitModal: document.getElementById("submit-modal"),
    submitConfirmSummary: document.getElementById("submit-confirm-summary"),
    submitConfirmWarning: document.getElementById("submit-confirm-warning"),
    confirmSubmitBtn: document.getElementById("confirm-submit-btn"),

    studyGuideModal: document.getElementById("study-guide-modal"),
    studyGuideSearch: document.getElementById("study-guide-search"),
    studyGuideContent: document.getElementById("study-guide-content"),
    printGuideBtn: document.getElementById("print-guide-btn"),
  };

  // =========================================================================
  // HELPERS
  // =========================================================================
  function formatScore(num) {
    return Number(num)
      .toFixed(2)
      .replace(".", ",")
      .replace(/,00$/, ",0");
  }

  function formatScoreTwo(num) {
    return Number(num).toFixed(2).replace(".", ",");
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function countWords(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function shuffleQuestionOptions(q) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correct,
    }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      options: shuffled.map((item) => item.text),
      correct: shuffled.findIndex((item) => item.isCorrect),
    };
  }

  function getAllMcqItems(exam) {
    const items = [];
    exam.part1.forEach((q, idx) => {
      items.push({
        qId: q.id,
        part: 1,
        indexLabel: `Câu ${idx + 1}`,
        points: exam.part1PointsEach,
        question: q,
      });
    });
    exam.part2.forEach((passage, pIdx) => {
      passage.questions.forEach((q, qIdx) => {
        items.push({
          qId: q.id,
          part: 2,
          passageIndex: pIdx,
          qIndexInPassage: qIdx,
          indexLabel: `B${pIdx + 1}-C${qIdx + 1}`,
          points: exam.part2PointPattern[qIdx] ?? 0.5,
          question: q,
        });
      });
    });
    return items;
  }

  function ensureAnswerRecord(qId) {
    if (!answers[qId]) {
      answers[qId] = {
        selected: null,
        marks: ["empty", "empty", "empty", "empty"],
      };
    }
    return answers[qId];
  }

  function renderMarkSvg(markState) {
    if (markState === "x") {
      return `
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-label="Đã đánh dấu X">
          <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      `;
    }
    if (markState === "circled") {
      return `
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-label="Đã khoanh tròn bỏ chọn">
          <path d="M6 6L14 14M14 6L6 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.65" />
          <circle cx="10" cy="10" r="7.2" stroke="currentColor" stroke-width="1.7" />
        </svg>
      `;
    }
    if (markState === "filled") {
      return `
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-label="Đã tô đen chọn lại">
          <rect x="2.5" y="2.5" width="13" height="13" rx="1.5" fill="currentColor" />
        </svg>
      `;
    }
    return "";
  }

  // =========================================================================
  // PERSISTENCE (localStorage)
  // =========================================================================
  function loadStudentProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (!raw) return;
      const profile = JSON.parse(raw);
      if (profile.name) el.studentName.value = profile.name;
      if (profile.studentId) el.studentId.value = profile.studentId;
    } catch {
      // ignore storage errors
    }
  }

  function saveStudentProfile() {
    try {
      localStorage.setItem(
        STORAGE_KEY_PROFILE,
        JSON.stringify({
          name: el.studentName.value,
          studentId: el.studentId.value,
        })
      );
    } catch {
      // ignore
    }
  }

  function resolveExamItemSource(item, exam) {
    if (item && item.source) return item.source;
    if (!exam) return "ÔN TRẮC NGHIỆM (2).pdf (SGU)";
    const badge =
      exam.originBadge ||
      (exam.origin === "real" ? "Đề thật SGU" : "Đề luyện mô phỏng");
    return `${badge} · ${exam.code}`;
  }

  function getAllUniqueEssayTopics() {
    const map = new Map();
    BANK.exams.forEach((ex) => {
      const key = ex.part3.prompt.slice(0, 55);
      if (!map.has(key)) {
        map.set(key, {
          key,
          chapter: ex.part3.chapter,
          title: `${ex.part3.chapter} · ${ex.part3.prompt.slice(0, 54)}...`,
          part3: {
            ...ex.part3,
            source: resolveExamItemSource(ex.part3, ex),
          },
        });
      }
    });
    (BANK.extraEssayPrompts || []).forEach((item) => {
      const key = item.prompt.slice(0, 55);
      if (!map.has(key)) {
        map.set(key, {
          key,
          chapter: item.chapter,
          title: item.title,
          part3: {
            ...item,
            source: item.source || "Slide Câu hỏi thảo luận / thuyết trình SGU (Ch.1–6)",
          },
        });
      }
    });
    return Array.from(map.values()).sort((a, b) =>
      a.chapter.localeCompare(b.chapter, "vi")
    );
  }

  function getActivePart3() {
    return customPart3 || currentExam.part3;
  }

  function saveCurrentState() {
    if (!currentExam) return;
    try {
      const payload = {
        examId: currentExam.id,
        customExam: currentExam.isGenerated ? currentExam : null,
        customPart3,
        answers,
        highlights,
        essayText,
        rubricScores,
        isSubmitted,
        remainingSeconds,
        elapsedOnSubmit,
      };
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(payload));
      el.autosaveHint.textContent = "Đã lưu tự động";
    } catch {
      // ignore
    }
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STATE);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function getHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    try {
      const list = getHistory();
      list.unshift(entry);
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(list.slice(0, 12)));
    } catch {
      // ignore
    }
  }

  // =========================================================================
  // RANDOM SGU FINAL EXAM GENERATOR
  // =========================================================================
  function generateRandomFinalExam(durationMinutes) {
    const allPart1 = [
      ...BANK.exams.flatMap((ex) =>
        ex.part1.map((q) => ({
          ...q,
          source: resolveExamItemSource(q, ex),
        }))
      ),
      ...(BANK.extraPart1Pool || []).map((q) => ({
        ...q,
        source: q.source || "ÔN TRẮC NGHIỆM (2).pdf (SGU)",
      })),
    ];
    const chapters = [
      "Chương 1",
      "Chương 2",
      "Chương 3",
      "Chương 4",
      "Chương 5",
      "Chương 6",
    ];

    const usedStems = new Set();
    const pickedPart1 = [];

    chapters.forEach((chap) => {
      const candidates = shuffleArray(
        allPart1.filter(
          (q) => q.chapter === chap && !usedStems.has(q.question.trim())
        )
      );
      if (candidates.length > 0) {
        const chosen = candidates[0];
        usedStems.add(chosen.question.trim());
        pickedPart1.push(
          shuffleQuestionOptions({
            ...chosen,
            id: `rnd-p1-${pickedPart1.length + 1}`,
          })
        );
      }
    });

    // Deduplicate reading passages by first 60 chars while preserving exact origin source
    const passageMap = new Map();
    BANK.exams.forEach((ex) => {
      ex.part2.forEach((p) => {
        const key = p.passage.slice(0, 60);
        if (!passageMap.has(key)) {
          passageMap.set(key, {
            ...p,
            source: resolveExamItemSource(p, ex),
          });
        }
      });
    });
    (BANK.extraReadingPassages || []).forEach((p) => {
      const key = p.passage.slice(0, 60);
      if (!passageMap.has(key)) passageMap.set(key, p);
    });

    const pickedPassages = shuffleArray(Array.from(passageMap.values()))
      .slice(0, 3)
      .map((p, idx) => ({
        ...p,
        id: `rnd-r-${idx + 1}`,
        questions: p.questions.map((q, qIdx) =>
          shuffleQuestionOptions({
            ...q,
            id: `rnd-r-${idx + 1}-q${qIdx + 1}`,
          })
        ),
      }));

    const allEssays = getAllUniqueEssayTopics().map((t) => t.part3);
    const chosenEssay = shuffleArray(allEssays)[0];
    const randomCodeNum = Math.floor(400 + Math.random() * 500);

    return {
      id: `rnd-${Date.now()}`,
      isGenerated: true,
      origin: "random",
      originBadge: "Đề trộn ngẫu nhiên",
      originNote:
        "Đề thi thử tạo tự động (trộn ngẫu nhiên từ kho câu hỏi thật SGU và câu luyện bám sát Giáo trình TTHCM 2021, tự đảo đáp án A/B/C/D).",
      code: `TTHCM ${randomCodeNum}`,
      shortTitle: `Đề ngẫu nhiên ${randomCodeNum} (Chuẩn Cuối kỳ SGU)`,
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện trộn ngẫu nhiên — Bao phủ đủ 6 chương",
      type: "final",
      durationMinutes: Number(durationMinutes) || 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Đề thi cuối kỳ được tạo tự động chuẩn cấu trúc SGU (6 câu TNKQ theo 6 chương + 3 bài đọc hiểu + 1 tự luận 250 từ).",
      part1: pickedPart1,
      part2: pickedPassages,
      part3: chosenEssay,
    };
  }

  // =========================================================================
  // SCORING CALCULATIONS
  // =========================================================================
  function computeScores() {
    let p1Correct = 0;
    let p1Score = 0;
    currentExam.part1.forEach((q) => {
      const rec = answers[q.id];
      if (rec && rec.selected === q.correct) {
        p1Correct += 1;
        p1Score += currentExam.part1PointsEach;
      }
    });

    let p2Correct = 0;
    let p2Score = 0;
    let p2Total = 0;
    currentExam.part2.forEach((passage) => {
      passage.questions.forEach((q, qIdx) => {
        p2Total += 1;
        const rec = answers[q.id];
        if (rec && rec.selected === q.correct) {
          p2Correct += 1;
          p2Score += currentExam.part2PointPattern[qIdx] ?? 0.5;
        }
      });
    });

    let p3Score = 0;
    getActivePart3().rubric.forEach((item) => {
      p3Score += Number(rubricScores[item.id] || 0);
    });

    const mcqScore = p1Score + p2Score;
    const totalScore = mcqScore + p3Score;

    return {
      p1Correct,
      p1Total: currentExam.part1.length,
      p1Score,
      p2Correct,
      p2Total,
      p2Score,
      mcqCorrect: p1Correct + p2Correct,
      mcqTotal: currentExam.part1.length + p2Total,
      mcqScore,
      p3Score,
      totalScore,
    };
  }

  // =========================================================================
  // RENDERING — OFFICIAL SGU ANSWER MATRIX TABLE
  // =========================================================================
  function renderAnswerMatrix() {
    const p1Count = currentExam.part1.length; // 6 (final) or 4 (midterm)
    const p2Count = currentExam.part2.length; // 3 (final) or 2 (midterm)
    const rowsPerReading = Math.max(1, Math.floor(p1Count / p2Count)); // 2 rows per reading!
    const scores = isSubmitted ? computeScores() : null;

    // All rows share one <tbody> so rowspans never get clipped across <thead>/<tbody>
    // Total columns = 20: [P1: 5] + [P2: 13] + [P3: 1] + [CBCT/Total: 1]
    const proctorRowSpan = 4 + p1Count;
    const essayCellRowSpan = 3 + p1Count;

    let html = `
      <tbody>
        <tr>
          <th colspan="19" class="answer-matrix__banner">
            PHẦN TRẢ LỜI CỦA THÍ SINH
            <span class="answer-matrix__banner-rule">
              (đánh dấu × vào đáp án đúng, bỏ ô đã chọn thì khoanh tròn, chọn lại ô đã chọn thì tô đen cả ô)
            </span>
          </th>
          <th rowspan="${proctorRowSpan}" class="answer-matrix__proctor-cell">
            <div>Chữ kí<br />CBCT</div>
            <div class="proctor-sign-stamp">${isSubmitted ? "Đã thu bài" : ""}</div>
          </th>
        </tr>
        <tr>
          <th colspan="5" class="answer-matrix__subhead">Phần 1: TNKQ</th>
          <th colspan="13" class="answer-matrix__subhead">Phần 2: Bài đọc</th>
          <th rowspan="${essayCellRowSpan}" class="answer-matrix__essay-note">
            <strong>Phần 3: Tự luận</strong><br />
            <em>(Thí sinh làm bài luận trực tiếp trên tờ giấy thi)</em>
          </th>
        </tr>
        <tr>
          <th rowspan="2" class="answer-matrix__row-label">Câu</th>
          <th rowspan="2" class="answer-matrix__opt-head">a</th>
          <th rowspan="2" class="answer-matrix__opt-head">b</th>
          <th rowspan="2" class="answer-matrix__opt-head">c</th>
          <th rowspan="2" class="answer-matrix__opt-head">d</th>
          <th rowspan="2" class="answer-matrix__row-label">Bài</th>
          <th colspan="4" class="answer-matrix__subhead">Câu 1</th>
          <th colspan="4" class="answer-matrix__subhead">Câu 2</th>
          <th colspan="4" class="answer-matrix__subhead">Câu 3</th>
        </tr>
        <tr>
          ${[0, 1, 2]
            .map(
              () =>
                LETTERS_LOWER.map(
                  (l) => `<th class="answer-matrix__opt-head">${l}</th>`
                ).join("")
            )
            .join("")}
        </tr>
    `;

    for (let r = 0; r < p1Count; r += 1) {
      const p1Q = currentExam.part1[r];
      const p1Rec = ensureAnswerRecord(p1Q.id);

      html += `<tr>`;
      html += `<td class="answer-matrix__row-label">${r + 1}</td>`;

      for (let opt = 0; opt < 4; opt += 1) {
        const mark = p1Rec.marks[opt];
        let cellClass = "matrix-cell";
        if (isSubmitted) {
          if (p1Rec.selected === opt && opt === p1Q.correct) {
            cellClass += " matrix-cell--graded-correct";
          } else if (p1Rec.selected === opt && opt !== p1Q.correct) {
            cellClass += " matrix-cell--graded-wrong";
          } else if (opt === p1Q.correct && p1Rec.selected !== opt) {
            cellClass += " matrix-cell--graded-missed";
          }
        }

        html += `
          <td class="${cellClass}">
            <button
              type="button"
              class="matrix-cell__btn"
              data-qid="${p1Q.id}"
              data-opt="${opt}"
              ${isSubmitted ? "disabled" : ""}
              aria-label="Phần 1 Câu ${r + 1} đáp án ${LETTERS_LOWER[opt]}"
            >${renderMarkSvg(mark)}</button>
          </td>
        `;
      }

      // Render Part 2 reading row when r aligns with passage boundary
      if (r % rowsPerReading === 0) {
        const passageIdx = Math.floor(r / rowsPerReading);
        const passage = currentExam.part2[passageIdx];
        if (passage) {
          html += `
            <td rowspan="${rowsPerReading}" class="answer-matrix__row-label">
              Bài<br />đọc ${passageIdx + 1}
            </td>
          `;

          passage.questions.forEach((rq, qIdx) => {
            const rqRec = ensureAnswerRecord(rq.id);
            for (let opt = 0; opt < 4; opt += 1) {
              const mark = rqRec.marks[opt];
              let cellClass = "matrix-cell";
              if (isSubmitted) {
                if (rqRec.selected === opt && opt === rq.correct) {
                  cellClass += " matrix-cell--graded-correct";
                } else if (rqRec.selected === opt && opt !== rq.correct) {
                  cellClass += " matrix-cell--graded-wrong";
                } else if (opt === rq.correct && rqRec.selected !== opt) {
                  cellClass += " matrix-cell--graded-missed";
                }
              }
              html += `
                <td rowspan="${rowsPerReading}" class="${cellClass}">
                  <button
                    type="button"
                    class="matrix-cell__btn"
                    data-qid="${rq.id}"
                    data-opt="${opt}"
                    ${isSubmitted ? "disabled" : ""}
                    aria-label="Bài đọc ${passageIdx + 1} Câu ${qIdx + 1} đáp án ${LETTERS_LOWER[opt]}"
                  >${renderMarkSvg(mark)}</button>
                </td>
              `;
            }
          });
        }
      }

      html += `</tr>`;
    }

    // Official Examiner Section (PHẦN GHI CỦA CÁN BỘ CHẤM THI + TỔNG ĐIỂM)
    html += `
        <tr>
          <th colspan="19" class="examiner-banner">PHẦN GHI CỦA CÁN BỘ CHẤM THI</th>
          <th class="examiner-total-head">TỔNG ĐIỂM</th>
        </tr>
        <tr>
          <td class="answer-matrix__row-label">Số câu<br />đúng</td>
          <td colspan="4" class="examiner-value">${
            isSubmitted ? `${scores.p1Correct}/${scores.p1Total}` : ""
          }</td>
          <td colspan="13" class="examiner-value">${
            isSubmitted ? `${scores.p2Correct}/${scores.p2Total}` : ""
          }</td>
          <td class="examiner-value">${isSubmitted ? "Tự chấm" : ""}</td>
          <td rowspan="2" class="examiner-total-cell">
            ${
              isSubmitted
                ? `${formatScoreTwo(scores.totalScore)}<span class="examiner-total-sub">/ 10,00</span>`
                : ""
            }
          </td>
        </tr>
        <tr>
          <td class="answer-matrix__row-label">Điểm</td>
          <td colspan="4" class="examiner-value">${
            isSubmitted ? formatScoreTwo(scores.p1Score) : ""
          }</td>
          <td colspan="13" class="examiner-value">${
            isSubmitted ? formatScoreTwo(scores.p2Score) : ""
          }</td>
          <td class="examiner-value">${
            isSubmitted ? formatScoreTwo(scores.p3Score) : ""
          }</td>
        </tr>
      </tbody>
    `;

    el.answerMatrixTable.innerHTML = html;
  }

  // =========================================================================
  // RENDERING — PART 1 & PART 2 QUESTIONS
  // =========================================================================
  function shouldUseSingleColumn(options) {
    const maxLen = Math.max(...options.map((o) => o.length));
    return maxLen > 42;
  }

  function renderQuestionBlockHtml(q, displayNumber, pointValue, showPointInline) {
    const rec = ensureAnswerRecord(q.id);
    const singleCol = shouldUseSingleColumn(q.options);
    const isWrongAfterGrade =
      isSubmitted && rec.selected !== q.correct;

    const optionsHtml = q.options
      .map((optText, idx) => {
        const isSelected = rec.selected === idx;
        let cls = "option-btn";
        if (isSubmitted) {
          if (idx === q.correct) {
            cls += " option-btn--correct";
          } else if (isSelected && idx !== q.correct) {
            cls += " option-btn--wrong";
          }
        } else if (isSelected) {
          cls += " option-btn--selected";
        }

        return `
          <button
            type="button"
            class="${cls}"
            data-qid="${q.id}"
            data-opt="${idx}"
            ${isSubmitted ? "disabled" : ""}
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <span class="option-btn__letter">${LETTERS_LOWER[idx]})</span>
            <span class="option-btn__text">${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    const pointStr = showPointInline
      ? `<span class="question-block__points">(${formatScore(pointValue)}đ)</span> `
      : "";

    const tagStr =
      isSubmitted && q.chapter
        ? `<span class="question-block__tag">${escapeHtml(q.chapter)}</span>`
        : isSubmitted && q.level
          ? `<span class="question-block__tag">${escapeHtml(q.level)}</span>`
          : "";

    const sourceLabel = !showPointInline
      ? resolveExamItemSource(q, currentExam)
      : q.source || "";
    const sourceBadgeHtml = sourceLabel
      ? `<span class="source-pill" title="Nguồn gốc câu hỏi">Nguồn: ${escapeHtml(sourceLabel)}</span>`
      : "";

    let explanationHtml = "";
    if (isSubmitted) {
      const correctLetter = LETTERS_LOWER[q.correct].toUpperCase();
      const statusText =
        rec.selected === q.correct
          ? `Chính xác (+${formatScore(pointValue)}đ)`
          : rec.selected === null
            ? `Chưa chọn — Đáp án đúng: ${correctLetter}`
            : `Chưa chính xác — Đáp án đúng: ${correctLetter}`;

      explanationHtml = `
        <div class="explanation-box ${isWrongAfterGrade ? "explanation-box--wrong" : ""}">
          <strong>${statusText}.</strong> ${escapeHtml(q.explanation)}
        </div>
      `;
    }

    return `
      <div class="question-block ${isWrongAfterGrade ? "question-block--graded-wrong" : ""}" id="q-${q.id}">
        <p class="question-block__stem">
          <span class="question-block__label">Câu ${displayNumber}:</span>
          ${pointStr}${escapeHtml(q.question)}${tagStr}${sourceBadgeHtml}
        </p>
        <div class="options-grid ${singleCol ? "options-grid--single" : ""}">
          ${optionsHtml}
        </div>
        ${explanationHtml}
      </div>
    `;
  }

  function renderPart1() {
    el.part1Questions.innerHTML = currentExam.part1
      .map((q, idx) =>
        renderQuestionBlockHtml(q, idx + 1, currentExam.part1PointsEach, false)
      )
      .join("");
  }

  function splitPassageIntoSentences(text) {
    const matches = text.match(/[^.!?…]+[.!?…]*\s*/g);
    return matches && matches.length > 0 ? matches : [text];
  }

  function renderPart2() {
    el.part2Passages.innerHTML = currentExam.part2
      .map((passage, pIdx) => {
        const sentences = splitPassageIntoSentences(passage.passage);
        const passageHtml = sentences
          .map((sentence, sIdx) => {
            const key = `${passage.id}-${sIdx}`;
            const marked = highlights[key] ? " passage-sentence--marked" : "";
            return `<span class="passage-sentence${marked}" data-highlight-key="${key}">${escapeHtml(
              sentence
            )}</span>`;
          })
          .join("");

        const questionsHtml = passage.questions
          .map((q, qIdx) =>
            renderQuestionBlockHtml(
              q,
              qIdx + 1,
              currentExam.part2PointPattern[qIdx] ?? 0.5,
              true
            )
          )
          .join("");

        const passageSource = resolveExamItemSource(passage, currentExam);
        return `
          <div class="reading-group" id="passage-${passage.id}">
            <div class="reading-group__meta">
              <span class="source-pill" title="Nguồn gốc bài đọc">Nguồn: ${escapeHtml(passageSource)}</span>
            </div>
            <p class="reading-passage">
              <span class="reading-passage__title">Bài đọc ${pIdx + 1}:</span>
              ${passageHtml}
            </p>
            ${questionsHtml}
          </div>
        `;
      })
      .join("");
  }

  // =========================================================================
  // RENDERING — PART 3 ESSAY & RUBRIC
  // =========================================================================
  function updateEssayWordMeter() {
    const words = countWords(essayText);
    const limit = currentExam.essayWordLimit || 250;
    el.essayWordCount.textContent = `${words} / ${limit} từ`;
    el.railEssayWords.textContent = `${words} từ`;

    el.essayWordCount.classList.remove(
      "word-count-badge--good",
      "word-count-badge--over"
    );

    if (words === 0) {
      el.essayWordStatus.textContent = "Chưa viết bài";
    } else if (words < 140) {
      el.essayWordStatus.textContent = "Nên triển khai đủ 3 ý (~180–250 từ)";
    } else if (words <= limit) {
      el.essayWordCount.classList.add("word-count-badge--good");
      el.essayWordStatus.textContent = "Đạt độ dài chuẩn đề thi";
    } else {
      el.essayWordCount.classList.add("word-count-badge--over");
      el.essayWordStatus.textContent = `Vượt giới hạn ${words - limit} từ — nên cô đọng lại`;
    }
  }

  // =========================================================================
  // PART 3 ESSAY AUTO-GRADER ENGINE (CLIENT-SIDE RUBRIC EVALUATOR)
  // =========================================================================
  const VI_STOPWORDS = new Set([
    "va", "cua", "cac", "nhung", "trong", "voi", "cho", "la", "duoc", "nay",
    "do", "mot", "co", "khong", "phai", "de", "ve", "theo", "nhu", "thi",
    "ma", "khi", "da", "se", "dang", "rat", "nhieu", "hon", "nhat", "tai",
    "tu", "den", "qua", "ra", "vao", "len", "xuong", "lai", "cung",
    "hay", "hoac", "neu", "vi", "nen", "boi", "nham", "bang", "tren", "duoi",
    "giua", "sau", "truoc", "moi", "tat", "ca", "tung", "it",
    "ro", "rang", "dung", "du", "nhau", "minh", "ta", "toi", "em", "anh",
    "chi", "ban", "viec", "su", "tinh", "cach", "diem", "muc", "phan", "bai",
    "viet", "doan", "van", "trinh", "bay", "neu", "phan", "tich", "lam",
    "hien", "nay", "can", "biet", "thay", "luon", "con", "het", "suc",
    "gioi", "han", "khoang", "toi", "da", "khai", "quat", "ngan", "gon",
    "so", "noi", "dung", "de", "nghia", "vai", "tro",
    "thu", "nhat", "hai", "ba", "bon", "nam", "sau", "chuong", "cau"
  ]);

  const STUDENT_LINK_MARKERS = [
    "sinh vien",
    "ban than",
    "la sinh vien",
    "dai hoc sai gon",
    "the he tre",
    "tuoi tre",
    "trach nhiem",
    "hoc tap",
    "ren luyen",
    "tu duong",
    "hanh dong",
    "mang xa hoi",
    "khong gian mang",
    "vua hong vua chuyen",
    "noi di doi voi lam",
    "cong dan",
    "guong mau",
    "tich cuc",
    "dong gop",
    "phan bac",
  ];

  const QUOTE_OR_HCM_MARKERS = [
    "ho chi minh",
    "bac ho",
    "nguoi khang dinh",
    "nguoi nhan manh",
    "nguoi day",
    "nguoi noi",
    "nguoi can dan",
    "di chuc",
    "tuyen ngon",
    "unesco",
    "chu tich",
    "khong co gi quy hon",
    "doan ket",
    "van hoa soi duong",
    "trong nguoi",
    "dang ta la dao duc",
    "ly luan suong",
  ];

  const CONCRETE_EVIDENCE_MARKERS = [
    "1930", "1945", "1946", "1960", "1966", "1969", "1986", "1987", "1991", "2011",
    "unclos", "1982", "hoang sa", "truong sa", "doi moi", "chuyen doi so",
    "cong nghiep hoa", "hien dai hoa", "hien phap", "tong tuyen cu",
    "khong co vung cam", "tham nhung", "mang xa hoi", "khong gian mang",
    "cong dan toan cau", "dai hoi", "nghi quyet", "24c", "luat phap quoc te",
    "quoc te", "hoi nhap", "viet minh", "duong cach menh", "chanh cuong"
  ];

  const ACADEMIC_CONNECTORS = [
    "truoc het", "ben canh do", "hon the nua", "ngoai ra", "dac biet",
    "dong thoi", "nguoc lai", "tuy nhien", "vi vay", "do do", "tu do",
    "chinh vi the", "trong boi canh", "thuc tien", "khong chi", "ma con",
    "tom lai", "la sinh vien", "thu nhat", "thu hai", "mat khac"
  ];

  const GENERIC_STUDENT_ACTIONS = [
    "hoc tap", "ren luyen", "tu duong", "phan bac", "mang xa hoi",
    "khong gian mang", "vua hong vua chuyen", "noi di doi voi lam",
    "ngoai ngu", "ky nang so", "phap luat", "tinh nguyen", "chung cu",
    "can kiem liem chinh", "ban sac", "guong mau", "nghien cuu", "trach nhiem"
  ];

  function tokenizeMeaningful(str) {
    const cleaned = normalizeVi(str)
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleaned) return { words: [], bigrams: [], raw: "" };
    const allWords = cleaned.split(" ");
    const meaningful = allWords.filter((w) => w.length >= 2 && !VI_STOPWORDS.has(w));
    const bigrams = [];
    for (let i = 0; i < allWords.length - 1; i += 1) {
      const a = allWords[i];
      const b = allWords[i + 1];
      if (a.length >= 2 && b.length >= 2 && !(VI_STOPWORDS.has(a) && VI_STOPWORDS.has(b))) {
        bigrams.push(`${a} ${b}`);
      }
    }
    return {
      words: Array.from(new Set(meaningful)),
      bigrams: Array.from(new Set(bigrams)),
      raw: cleaned,
    };
  }

  function extractDisplayPhrases(label) {
    return String(label || "")
      .split(/[,;:.–—()]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 6 && s.length <= 68);
  }

  function roundQuarter(val, maxPoints) {
    const clamped = Math.max(0, Math.min(maxPoints, val));
    const snapped = Math.round(clamped / 0.25) * 0.25;
    return Number(Math.min(maxPoints, Math.max(0, snapped)).toFixed(2));
  }

  function findEssayRule(part3) {
    if (!part3 || !part3.prompt) return null;
    const key55 = part3.prompt.trim().slice(0, 55);
    const exact = ESSAY_RULES.find((r) => r.key === key55);
    if (exact) return exact;
    const normPrompt = normalizeVi(part3.prompt);
    return (
      ESSAY_RULES.find((r) => normPrompt.includes(normalizeVi(r.key).slice(0, 42))) ||
      null
    );
  }

  function evaluateSubIdea(subIdea, essayNorm, isStrict) {
    const groups = subIdea.anyGroups || [];
    if (groups.length === 0) {
      return { ratio: 0, status: "missing", matchedPhrases: [] };
    }

    let groupsHit = 0;
    const matchedPhrases = [];

    groups.forEach((grp) => {
      const hitsInGroup = grp.filter((phrase) => essayNorm.includes(phrase));
      if (hitsInGroup.length > 0) {
        groupsHit += 1;
        hitsInGroup.slice(0, 2).forEach((p) => {
          if (!matchedPhrases.includes(p)) matchedPhrases.push(p);
        });
      }
    });

    if (groups.length === 1) {
      const uniqueHits = groups[0].filter((phrase) => essayNorm.includes(phrase));
      if (uniqueHits.length >= 2) {
        return { ratio: 1.0, status: "hit", matchedPhrases };
      }
      if (uniqueHits.length === 1) {
        // Strict teacher requires deeper elaboration (2+ distinct concepts) for full credit, 1 concept = partial
        return {
          ratio: isStrict ? 0.68 : 0.85,
          status: isStrict ? "partial" : "hit",
          matchedPhrases,
        };
      }
      return { ratio: 0, status: "missing", matchedPhrases: [] };
    }

    // Multi-group subIdea: requires BOTH/ALL required sub-aspects!
    if (groupsHit === groups.length) {
      return { ratio: 1.0, status: "hit", matchedPhrases };
    }
    if (groupsHit > 0) {
      return {
        ratio: isStrict ? 0.38 : 0.55,
        status: "partial",
        matchedPhrases,
      };
    }
    return { ratio: 0, status: "missing", matchedPhrases: [] };
  }

  function autoGradeEssay(text, part3, mode) {
    const activeMode = mode || essayGraderMode || "strict9";
    const isStrict = activeMode === "strict9";
    const trimmed = String(text || "").trim();
    const words = countWords(trimmed);
    const limit = (currentExam && currentExam.essayWordLimit) || part3.wordLimit || 250;
    const rubric = part3.rubric || [];
    const rule = findEssayRule(part3);
    const questionType = rule
      ? rule.questionType
      : "Tự luận phân tích & liên hệ theo Rubric SGU";

    if (words === 0) {
      const zeroMap = {};
      const perCriterion = rubric.map((r, idx) => {
        zeroMap[r.id] = 0;
        const spec = rule && rule.criteriaSpecs && rule.criteriaSpecs[idx];
        return {
          id: r.id,
          label: r.label,
          autoScore: 0,
          maxPoints: r.points,
          status: "low",
          note: "Chưa có bài viết.",
          subResults: (spec ? spec.subIdeas : []).map((si) => ({
            label: si.label,
            status: "missing",
            matchedPhrases: [],
          })),
        };
      });
      return {
        mode: activeMode,
        hasDedicatedRule: Boolean(rule),
        questionType,
        scoresMap: zeroMap,
        totalAutoScore: 0,
        verdict: "Chưa viết bài",
        verdictTone: "low",
        wordCount: 0,
        sentenceCount: 0,
        isOffTopic: false,
        penalties: [],
        teacherComment:
          "Bạn chưa viết bài cho Phần 3 Tự luận (2,5 điểm). Hãy bấm “Sửa bài & chấm lại” để tập viết đúng 1 đoạn văn 190–245 từ trả lời đủ từng ý yêu cầu của đề.",
        gates: [
          { label: `Độ dài chuẩn (185–${limit} từ)`, pass: false, detail: "0 từ" },
          { label: "Trúng trọng tâm câu hỏi", pass: false, detail: "Chưa có bài" },
          { label: "1 đoạn văn liền mạch (≥ 5 câu)", pass: false, detail: "0 câu" },
          { label: "Mạch lạc & từ nối học thuật", pass: false, detail: "0 từ nối" },
          {
            label:
              rule && rule.requiresExample
                ? "Trích dẫn / Dẫn chứng cụ thể theo đề"
                : "Trích dẫn HCM / Luận cứ sắc nét",
            pass: false,
            detail: "Chưa có",
          },
        ],
        passedGatesCount: 0,
        strengths: [],
        improvements: ["Bấm “Sửa bài & chấm lại” để bắt đầu viết bài Tự luận."],
        perCriterion,
      };
    }

    const essayNorm = normalizeVi(trimmed);
    const essayTokens = tokenizeMeaningful(trimmed);
    const rawWordsList = essayTokens.raw ? essayTokens.raw.split(" ") : [];
    const uniqueRatio =
      rawWordsList.length > 0
        ? new Set(rawWordsList).size / rawWordsList.length
        : 0;
    const isSpam = rawWordsList.length >= 15 && uniqueRatio < 0.24;

    // Anti-prompt-copying check: how many words are NOT just copied from the prompt itself?
    const promptTokens = tokenizeMeaningful(part3.prompt || "");
    const novelWords = essayTokens.words.filter((w) => !promptTokens.words.includes(w));
    const isPromptCopyOnly = words >= 15 && novelWords.length < 10;

    const sentences = trimmed
      .split(/[.!?…\n]+/)
      .map((s) => s.trim())
      .filter((s) => countWords(s) >= 5);
    const sentenceCount = sentences.length;
    const avgWordsPerSentence = sentenceCount > 0 ? words / sentenceCount : 0;
    const bulletLines = trimmed
      .split("\n")
      .filter((ln) => /^\s*([-*+•]|\d+[.)])\s+/.test(ln)).length;
    const paragraphBreaks = trimmed
      .split(/\n\s*\n/)
      .filter((p) => p.trim().length > 0).length;
    const isBulletHeavy = isStrict ? bulletLines >= 2 : bulletLines >= 4;
    const isMultiParagraph = isStrict ? paragraphBreaks >= 3 : paragraphBreaks >= 4;

    const hasExplicitQuote = /[“”"][^“”"]{8,}[“”"]/.test(trimmed);
    const matchedQuoteMarkers = QUOTE_OR_HCM_MARKERS.filter((m) => essayNorm.includes(m));
    const matchedEvidence = CONCRETE_EVIDENCE_MARKERS.filter((m) => essayNorm.includes(m));
    const hasQuoteOrEvidence =
      hasExplicitQuote ||
      (matchedQuoteMarkers.length >= 2 && matchedEvidence.length >= 1) ||
      matchedEvidence.length >= 2;

    const matchedConnectors = ACADEMIC_CONNECTORS.filter((c) => essayNorm.includes(c));
    const hasAcademicFlow =
      matchedConnectors.length >= (isStrict ? 3 : 2) && avgWordsPerSentence >= 11;

    const matchedSpecificActions = GENERIC_STUDENT_ACTIONS.filter((m) =>
      essayNorm.includes(m)
    );
    const hasStudentIdentity = /sinh vien|ban than|em |tuoi tre|the he tre/.test(
      essayNorm
    );
    const hasConcreteStudentLink =
      hasStudentIdentity && matchedSpecificActions.length >= 2;

    const isOverStrictLimit = words > limit;
    const isOverHardLimit = words > limit + 15;
    const isGoldenLength = words >= 185 && words <= limit;

    // 1. Check Topic Alignment SPECIFIC TO THIS QUESTION (Anti-Generic-Template Gate!)
    const sampleSentences = String(part3.sampleAnswer || "")
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean);
    const sampleAllTokens = tokenizeMeaningful(part3.sampleAnswer || "");
    const globalSampleHits = sampleAllTokens.words.filter((w) =>
      essayTokens.words.includes(w)
    );
    const globalTopicRatio =
      sampleAllTokens.words.length > 0
        ? globalSampleHits.length / Math.min(sampleAllTokens.words.length, 28)
        : 0;

    let topicCoreHits = 0;
    let topicCoreTotal = 0;
    if (rule && rule.topicCore) {
      topicCoreTotal = rule.topicCore.length;
      rule.topicCore.forEach((grp) => {
        if (grp.some((phrase) => essayNorm.includes(phrase))) {
          topicCoreHits += 1;
        }
      });
    }

    const isHardOffTopic = rule
      ? topicCoreHits === 0 ||
        (topicCoreTotal >= 2 &&
          topicCoreHits < 2 &&
          (isStrict || globalTopicRatio < 0.22))
      : globalTopicRatio < 0.12;
    const isWeakTopic = rule
      ? !isHardOffTopic && topicCoreTotal >= 2 && topicCoreHits < 2
      : globalTopicRatio < 0.2;

    // 2. Evaluate each Rubric Criterion STRICTLY against THIS QUESTION'S subIdeas
    const scoresMap = {};
    const perCriterion = [];
    const penalties = [];
    let totalSubIdeas = 0;
    let fullSubIdeas = 0;
    let missingSubIdeasList = [];

    rubric.forEach((r, idx) => {
      const spec = rule && rule.criteriaSpecs && rule.criteriaSpecs[idx];
      const sliceStart = Math.floor((idx * sampleSentences.length) / Math.max(1, rubric.length));
      const sliceEnd = Math.ceil(((idx + 1) * sampleSentences.length) / Math.max(1, rubric.length));
      const sampleSlice = sampleSentences
        .slice(sliceStart, Math.max(sliceStart + 1, sliceEnd))
        .join(" ");
      const refLabelTokens = tokenizeMeaningful(r.label);
      const refSampleTokens = tokenizeMeaningful(sampleSlice);

      const labelHits = refLabelTokens.words.filter((w) => essayTokens.words.includes(w));
      const labelRecall =
        refLabelTokens.words.length > 0
          ? labelHits.length / refLabelTokens.words.length
          : 0;
      const sampleHits = refSampleTokens.words.filter((w) => essayTokens.words.includes(w));
      const sampleRecall =
        refSampleTokens.words.length > 0
          ? sampleHits.length / refSampleTokens.words.length
          : 0;

      let criterionRatio = 0;
      const subResults = [];

      if (spec && spec.subIdeas && spec.subIdeas.length > 0) {
        let weightedSum = 0;
        let weightTotal = 0;
        spec.subIdeas.forEach((si) => {
          totalSubIdeas += 1;
          const res = evaluateSubIdea(si, essayNorm, isStrict);
          weightedSum += res.ratio * (si.weight || 1);
          weightTotal += si.weight || 1;
          if (res.status === "hit") fullSubIdeas += 1;
          if (res.status === "missing") missingSubIdeasList.push(si.label);
          subResults.push({
            label: si.label,
            status: res.status,
            matchedPhrases: res.matchedPhrases,
          });
        });
        const ideaScore = weightTotal > 0 ? weightedSum / weightTotal : 0;
        if (ideaScore === 0) {
          criterionRatio = 0;
        } else {
          const depthSupport = Math.min(1, labelRecall * 0.55 + sampleRecall * 0.45);
          // 82% driven by answering THIS question's specific required sub-ideas + 18% lexical depth
          criterionRatio = ideaScore * 0.82 + Math.min(ideaScore + 0.15, depthSupport) * 0.18;
        }
      } else {
        // Fallback for any custom prompt not in ESSAY_RULES
        const refBigrams = Array.from(
          new Set([...refLabelTokens.bigrams, ...refSampleTokens.bigrams])
        );
        const bigramHits = refBigrams.filter((bg) => essayTokens.raw.includes(bg));
        const bigramRatio =
          refBigrams.length > 0
            ? bigramHits.length / Math.min(refBigrams.length, 15)
            : 0;
        criterionRatio =
          labelRecall * 0.42 + sampleRecall * 0.28 + Math.min(1, bigramRatio) * 0.3;
      }

      // Check question-specific WRONG STANCE trap (e.g., agreeing with multi-party, picking objective over subjective)
      let stancePenalty = 0;
      let stanceMsg = "";
      if (spec && spec.wrongStance) {
        const hitWrong = spec.wrongStance.patterns.some((p) => essayNorm.includes(p));
        if (hitWrong) {
          stancePenalty = spec.wrongStance.penalty || 0.75;
          stanceMsg = spec.wrongStance.message;
          penalties.push({
            label: `Sai lập trường / đáp án cốt lõi (-${formatScore(stancePenalty)}đ)`,
            detail: stanceMsg,
          });
        }
      }

      // Strict conversion from criterionRatio -> score
      let score = 0;
      if (isSpam || isPromptCopyOnly || isHardOffTopic) {
        score = 0;
      } else {
        if (isStrict) {
          if (criterionRatio >= 0.84) score = r.points;
          else if (criterionRatio >= 0.65) score = roundQuarter(r.points * 0.78, r.points);
          else if (criterionRatio >= 0.44) score = roundQuarter(r.points * 0.52, r.points);
          else if (criterionRatio >= 0.24) score = roundQuarter(r.points * 0.28, r.points);
          else score = 0;
        } else {
          if (criterionRatio >= 0.72) score = r.points;
          else if (criterionRatio >= 0.5) score = roundQuarter(r.points * 0.78, r.points);
          else if (criterionRatio >= 0.3) score = roundQuarter(r.points * 0.55, r.points);
          else if (criterionRatio >= 0.16) score = roundQuarter(r.points * 0.3, r.points);
          else score = 0;
        }
        if (stancePenalty > 0) {
          score = Number(Math.max(0, score - stancePenalty).toFixed(2));
        }
        if (isWeakTopic && score > r.points * 0.5) {
          score = roundQuarter(r.points * 0.5, r.points);
        }
      }

      scoresMap[r.id] = score;

      const status =
        score >= r.points - 0.01 ? "full" : score >= r.points * 0.5 ? "partial" : "low";

      let note = "";
      if (isSpam) {
        note = "Phát hiện lặp từ bất thường — 0 điểm.";
      } else if (isPromptCopyOnly) {
        note = "Chủ yếu chép lại chữ của đề bài, chưa có nội dung trả lời thực chất.";
      } else if (isHardOffTopic) {
        note = "Lạc đề: chưa trả lời vào đúng vấn đề mà câu hỏi này yêu cầu.";
      } else if (stanceMsg) {
        note = stanceMsg;
      } else if (status === "full") {
        note = "Đạt trọn điểm tiêu chí: đã trả lời trúng và đủ chiều sâu các ý bắt buộc.";
      } else if (subResults.length > 0) {
        const missingHere = subResults
          .filter((s) => s.status !== "hit")
          .map((s) => s.label);
        note =
          missingHere.length > 0
            ? `Còn thiếu / viết chưa sâu: ${missingHere[0]}`
            : "Đã chạm ý nhưng triển khai còn mỏng, cần bổ sung luận cứ cụ thể hơn.";
      } else {
        note = "Chưa triển khai đủ ý cốt lõi của tiêu chí này.";
      }

      perCriterion.push({
        id: r.id,
        label: r.label,
        autoScore: score,
        maxPoints: r.points,
        status,
        note,
        subResults,
      });
    });

    // 3. Apply Tough SGU Teacher Global Caps & Format Penalties
    let rawTotal = Number(
      Object.values(scoresMap)
        .reduce((a, b) => a + b, 0)
        .toFixed(2)
    );

    // Helper to deduct penalty transparently from the highest-scoring criterion (preferring last)
    function deductFromScores(amount) {
      let rem = amount;
      for (let i = rubric.length - 1; i >= 0 && rem > 0.001; i -= 1) {
        const rid = rubric[i].id;
        const canTake = Math.min(scoresMap[rid], rem);
        if (canTake > 0) {
          scoresMap[rid] = Number((scoresMap[rid] - canTake).toFixed(2));
          perCriterion[i].autoScore = scoresMap[rid];
          perCriterion[i].status =
            scoresMap[rid] >= rubric[i].points - 0.01
              ? "full"
              : scoresMap[rid] >= rubric[i].points * 0.5
                ? "partial"
                : "low";
          rem = Number((rem - canTake).toFixed(2));
        }
      }
    }

    function capTotalAt(maxCap, reasonLabel, reasonDetail) {
      const cur = Number(
        Object.values(scoresMap)
          .reduce((a, b) => a + b, 0)
          .toFixed(2)
      );
      if (cur > maxCap) {
        deductFromScores(Number((cur - maxCap).toFixed(2)));
        penalties.push({ label: reasonLabel, detail: reasonDetail });
      }
    }

    if (isSpam) {
      penalties.push({
        label: "Lặp từ bất thường (0,00đ)",
        detail: "Bài viết không có giá trị học thuật do lặp lại cùng một cụm từ.",
      });
    } else if (isPromptCopyOnly) {
      penalties.push({
        label: "Chép lại đề bài (0,00đ)",
        detail: "Bài viết chủ yếu lặp lại câu chữ trong đề, chưa triển khai nội dung trả lời.",
      });
    } else if (isHardOffTopic) {
      penalties.push({
        label: "Lạc đề / Văn mẫu chung chung (0,00đ)",
        detail:
          "Bài viết không chạm vào các từ khóa cốt lõi của chính câu hỏi này (giáo viên khó tính chấm thẳng 0 điểm nếu viết lạc đề hoặc dùng văn mẫu chung không trả lời câu hỏi).",
      });
    } else {
      // Check if any criterion triggered wrongStance -> cap total score like a strict lecturer
      const hasWrongStance = penalties.some((p) =>
        p.label.startsWith("Sai lập trường")
      );
      if (isStrict && hasWrongStance) {
        capTotalAt(
          0.5,
          "Khóa trần do sai lập trường cốt lõi (tối đa 0,50đ)",
          "Trả lời ngược quan điểm cốt lõi của câu hỏi nên chỉ giữ tối đa điểm hình thức/diễn đạt."
        );
      }

      // Length caps (strict SGU teacher never gives high marks to ultra-short essays)
      if (isStrict) {
        if (words < 50) {
          capTotalAt(0.25, "Bài quá ngắn (< 50 từ · trần 0,25đ)", `Mới viết ${words} từ — chưa đủ thành đoạn văn phân tích.`);
        } else if (words < 90) {
          capTotalAt(0.75, "Bài quá sơ sài (< 90 từ · trần 0,75đ)", `Mới viết ${words} từ — thiếu chiều sâu lý luận và dẫn chứng.`);
        } else if (words < 130) {
          capTotalAt(1.25, "Thiếu dung lượng (< 130 từ · trần 1,25đ)", `Mới viết ${words} từ — cần triển khai 185–245 từ để đạt ≥ 2,00đ.`);
        } else if (words < 165) {
          capTotalAt(1.75, "Hơi ngắn (< 165 từ · trần 1,75đ)", `Mới viết ${words} từ — để đạt mức 2,00–2,50đ chuẩn 9+ nên viết 190–245 từ.`);
        } else if (words < 185) {
          capTotalAt(2.0, "Chưa đủ độ sâu 9+ (< 185 từ · trần 2,00đ)", `Mới viết ${words} từ — bổ sung thêm 20–40 từ luận cứ/dẫn chứng để chạm 2,25–2,50đ.`);
        }
      } else if (words < 75) {
        capTotalAt(1.0, "Bài quá ngắn (< 75 từ · trần 1,00đ)", `Mới viết ${words} từ.`);
      }

      // Over 250-word limit penalty
      if (isStrict && isOverStrictLimit) {
        const pen = isOverHardLimit ? 0.5 : 0.25;
        deductFromScores(pen);
        penalties.push({
          label: `Vượt giới hạn ${limit} từ (-${formatScore(pen)}đ)`,
          detail: `Bài dài ${words}/${limit} từ (lố ${words - limit} từ) — giáo viên khó tính trừ ngay điểm hình thức vì vi phạm yêu cầu giới hạn từ.`,
        });
      } else if (!isStrict && words > limit + 15) {
        deductFromScores(0.25);
        penalties.push({
          label: `Vượt giới hạn ${limit} từ (-0,25đ)`,
          detail: `Bài dài ${words}/${limit} từ — cần cô đọng lại.`,
        });
      }

      // Format penalty (bullet points or fragmented paragraphs)
      if (isBulletHeavy || isMultiParagraph) {
        deductFromScores(0.25);
        penalties.push({
          label: "Sai hình thức 1 đoạn văn (-0,25đ)",
          detail: isBulletHeavy
            ? `Phát hiện ${bulletLines} dòng gạch đầu dòng — đề yêu cầu viết 1 đoạn văn liền mạch.`
            : `Tách thành ${paragraphBreaks} đoạn rời — nên gộp thành 1 đoạn văn duy nhất.`,
        });
      }

      // Strict academic flow penalty for long essays lacking connectors
      if (isStrict && words >= 120 && matchedConnectors.length < 2) {
        deductFromScores(0.25);
        penalties.push({
          label: "Diễn đạt rời rạc, thiếu từ nối lập luận (-0,25đ)",
          detail: "Thiếu từ nối chuyển ý ('Trước hết...', 'Bên cạnh đó...', 'Tuy nhiên...', 'Từ đó...') khiến mạch lập luận bị đứt đoạn.",
        });
      }

      // Student link check ONLY when THIS prompt actually asks for personal/student link
      if (isStrict && rule && rule.requiresStudentLink && !hasConcreteStudentLink) {
        capTotalAt(
          2.0,
          "Liên hệ bản thân sinh viên còn chung chung / thiếu (trần 2,00đ)",
          "Đề bài yêu cầu liên hệ bản thân/sinh viên: cần nêu rõ vai trò sinh viên kèm ít nhất 2 hành động cụ thể."
        );
      }

      // Tough teacher 2.50/2.50 absolute perfection gate
      const curAfter = Number(
        Object.values(scoresMap)
          .reduce((a, b) => a + b, 0)
          .toFixed(2)
      );
      const needsEvidence = !rule || rule.requiresExample;
      const perfectionPass =
        penalties.length === 0 &&
        isGoldenLength &&
        sentenceCount >= 5 &&
        !isBulletHeavy &&
        hasAcademicFlow &&
        (needsEvidence ? hasQuoteOrEvidence : true) &&
        (!rule || !rule.requiresStudentLink || hasConcreteStudentLink) &&
        (totalSubIdeas === 0 || fullSubIdeas === totalSubIdeas);

      if (isStrict && curAfter >= 2.5 && !perfectionPass) {
        deductFromScores(0.25);
        penalties.push({
          label: "Chưa đạt chuẩn tuyệt đối 2,50đ (-0,25đ)",
          detail:
            "Ở mức Giáo viên khó tính 9+, để đạt 2,50 tròn cần đồng thời: đủ 100% ý con, 185–250 từ, ≥ 5 câu liền mạch, ≥ 3 từ nối học thuật và có trích dẫn/dẫn chứng sắc nét.",
        });
      }
    }

    const totalAutoScore = Number(
      Object.values(scoresMap)
        .reduce((a, b) => a + b, 0)
        .toFixed(2)
    );

    // 4. Build dynamic Question-Specific Quality Gates
    const gates = [
      {
        label: "Trả lời trúng trọng tâm câu hỏi",
        pass: !isHardOffTopic && !isWeakTopic && !isPromptCopyOnly && !isSpam,
        detail: isHardOffTopic
          ? "Lạc đề"
          : isWeakTopic
            ? "Mới chạm 1 phần chủ đề"
            : totalSubIdeas > 0
              ? `Đạt trọn ${fullSubIdeas}/${totalSubIdeas} ý bắt buộc`
              : "Đúng chủ đề",
      },
      {
        label: `Độ dài chuẩn (185–${limit} từ)`,
        pass: isGoldenLength,
        detail: `${words}/${limit} từ`,
      },
      {
        label: "Hình thức 1 đoạn văn (≥ 5 câu, 0 gạch đầu dòng)",
        pass: sentenceCount >= 5 && !isBulletHeavy && !isMultiParagraph,
        detail: `${sentenceCount} câu${bulletLines > 0 ? ` · ${bulletLines} gạch đầu dòng` : ""}`,
      },
      {
        label: "Lập luận mạch lạc (≥ 3 từ nối học thuật)",
        pass: hasAcademicFlow,
        detail: `${matchedConnectors.length} từ nối`,
      },
    ];

    if (rule && rule.requiresStudentLink) {
      gates.push({
        label: "Liên hệ hành động sinh viên cụ thể (đề yêu cầu)",
        pass: hasConcreteStudentLink,
        detail: hasConcreteStudentLink
          ? `${matchedSpecificActions.length} hành động cụ thể`
          : "Thiếu / còn sáo rỗng",
      });
    } else {
      gates.push({
        label: "Trích dẫn HCM / Dẫn chứng thực tế cụ thể",
        pass: hasQuoteOrEvidence,
        detail: hasExplicitQuote
          ? "Có trích dẫn “...”"
          : matchedEvidence.length > 0
            ? `${matchedEvidence.length} dẫn chứng`
            : "Chưa có",
      });
    }

    const passedGatesCount = gates.filter((g) => g.pass).length;

    const strengths = [];
    const improvements = [];
    if (!isHardOffTopic && !isSpam && !isPromptCopyOnly) {
      if (fullSubIdeas > 0 && totalSubIdeas > 0) {
        strengths.push(
          `Trả lời trúng trọn vẹn ${fullSubIdeas}/${totalSubIdeas} ý bắt buộc riêng của câu hỏi này.`
        );
      }
      if (isGoldenLength) {
        strengths.push(`Độ dài đạt khung vàng (${words}/${limit} từ), đúng chuẩn tờ thi SGU.`);
      }
      if (hasQuoteOrEvidence) {
        strengths.push("Có dẫn chứng thực tiễn / trích dẫn Hồ Chí Minh làm tăng tính thuyết phục.");
      } else {
        improvements.push("Nên bổ sung 1 câu trích dẫn ngắn của Hồ Chí Minh hoặc 1 dẫn chứng cụ thể (tên vụ việc, mốc năm, văn kiện) để bài đủ lực đạt 2,25–2,50đ.");
      }
      if (hasAcademicFlow) {
        strengths.push(`Cách viết có từ nối học thuật mạch lạc (${matchedConnectors.length} cụm từ nối).`);
      }
      missingSubIdeasList.forEach((m) => {
        improvements.push(`Bổ sung ngay ý bắt buộc của đề đang bị thiếu: ${m}.`);
      });
    } else {
      improvements.push(
        "Cần đọc thật kỹ câu hỏi của đề này và trả lời trực tiếp vào từng vế đề yêu cầu — không viết văn mẫu chung chung."
      );
    }

    // 5. Generate candid Tough-Teacher Verdict & Red-Ink Comment
    let verdict = "Chưa đạt — còn thiếu nhiều ý trọng tâm của đề";
    let verdictTone = "low";
    let teacherComment = "";

    if (isHardOffTopic || isSpam || isPromptCopyOnly) {
      verdict = "Lạc đề / Không đạt yêu cầu (0,00đ)";
      verdictTone = "low";
      teacherComment =
        "Bài viết chưa đi vào đúng câu hỏi của đề này (hoặc lặp từ/chép lại đề). Khi đi thi thật, giảng viên sẽ gạch thẳng không cho điểm nội dung — hãy đọc kỹ yêu cầu đề và viết lại đúng trọng tâm.";
    } else if (totalAutoScore >= 2.25) {
      verdict =
        totalAutoScore >= 2.5
          ? "Hoàn hảo tuyệt đối (2,50/2,50đ — Chuẩn 9,5–10!)"
          : "Rất tốt (2,25/2,50đ — Vững mục tiêu 9,0+!)";
      verdictTone = "high";
      teacherComment =
        totalAutoScore >= 2.5
          ? "Bài viết xuất sắc: trả lời trúng 100% các vế yêu cầu riêng của đề, có dẫn chứng/trích dẫn sắc nét, mạch lập luận chặt chẽ và giữ chuẩn hình thức 1 đoạn văn ≤ 250 từ."
          : "Bài viết rất chắc tay, bám sát đáp án của đề. Chỉ cần rà nhẹ 1 điểm trừ/chưa sâu bên dưới là hoàn toàn chạm 2,50 tròn khi thi thật.";
    } else if (totalAutoScore >= 1.75) {
      verdict = "Khá (1,75–2,00đ — Gần chạm ngưỡng 9,0)";
      verdictTone = "good";
      teacherComment = `Bài viết đúng hướng nhưng chưa đủ sắc để giảng viên khó tính cho 2,25–2,50đ.${missingSubIdeasList.length > 0 ? ` Đang hụt rõ nhất ở ý: “${missingSubIdeasList[0]}”.` : ""} Hãy bổ sung trực tiếp ý còn thiếu và đảm bảo không dính lỗi trừ điểm hình thức.`;
    } else if (totalAutoScore >= 1.0) {
      verdict = "Trung bình (1,00–1,50đ — Thiếu ý hoặc thiếu dung lượng)";
      verdictTone = "mid";
      teacherComment = `Bài mới chạm một phần yêu cầu câu hỏi (${fullSubIdeas}/${totalSubIdeas} ý đạt trọn).${penalties.length > 0 ? ` Ngoài ra còn bị ảnh hưởng bởi: ${penalties[0].label}.` : ""} Nên sửa lại ngay bằng nút “Sửa bài & chấm lại”.`;
    } else {
      teacherComment =
        "Bài viết còn quá mỏng hoặc bỏ sót đa số ý bắt buộc mà câu hỏi này yêu cầu. Hãy xem danh sách các ý dấu ✕ màu đỏ ở bảng dưới và viết bổ sung từng ý một.";
    }

    return {
      mode: activeMode,
      hasDedicatedRule: Boolean(rule),
      questionType,
      scoresMap,
      totalAutoScore,
      verdict,
      verdictTone,
      wordCount: words,
      sentenceCount,
      isOffTopic: isHardOffTopic,
      penalties,
      teacherComment,
      gates,
      passedGatesCount,
      strengths,
      improvements,
      perCriterion,
    };
  }

  function runEssayAutoGrading(applyToScores) {
    const activePart3 = getActivePart3();
    essayAutoReport = autoGradeEssay(essayText, activePart3);
    if (applyToScores) {
      rubricScores = { ...essayAutoReport.scoresMap };
      essayManuallyAdjusted = false;
    }
    return essayAutoReport;
  }

  function renderPart3() {
    const activePart3 = getActivePart3();
    const topics = getAllUniqueEssayTopics();
    const activeKey = activePart3.prompt.slice(0, 55);

    if (el.essayTopicSelect) {
      el.essayTopicSelect.innerHTML = topics
        .map((t) => {
          const selected = t.key === activeKey ? "selected" : "";
          return `<option value="${escapeHtml(t.key)}" ${selected}>${escapeHtml(t.title)}</option>`;
        })
        .join("");
      el.essayTopicSelect.disabled = isSubmitted;
    }

    const part3Source = resolveExamItemSource(activePart3, currentExam);
    el.part3Prompt.innerHTML = `${escapeHtml(activePart3.prompt)} <span class="source-pill" title="Nguồn gốc câu tự luận">Nguồn: ${escapeHtml(part3Source)}</span>`;
    el.essayInput.value = essayText;
    el.essayInput.readOnly = isSubmitted && !essayEditAfterSubmit;
    el.sampleEssayContent.textContent = activePart3.sampleAnswer;
    updateEssayWordMeter();

    if (isSubmitted) {
      el.essayEditToggleBtn.hidden = false;
      el.essayEditToggleBtn.textContent = essayEditAfterSubmit
        ? "Khóa ô viết"
        : "Sửa bài & chấm lại";
      el.essayRegradeBtn.hidden = !essayEditAfterSubmit;
      el.essayRubricPanel.hidden = false;
      if (!essayAutoReport) {
        runEssayAutoGrading(Object.keys(rubricScores).length === 0);
      }
      renderRubricCriteria();
    } else {
      el.essayEditToggleBtn.hidden = true;
      el.essayRegradeBtn.hidden = true;
      el.essayRubricPanel.hidden = true;
    }
  }

  function renderEssayAutoReport() {
    if (!el.essayAutoReport) return;
    if (!essayAutoReport) {
      el.essayAutoReport.innerHTML = "";
      return;
    }
    const r = essayAutoReport;
    el.restoreAutoEssayBtn.hidden = !essayManuallyAdjusted;

    document.querySelectorAll("[data-grader-mode]").forEach((btn) => {
      const active = btn.getAttribute("data-grader-mode") === essayGraderMode;
      btn.classList.toggle("mode-pill--active", active);
    });
    if (el.graderModeDesc) {
      el.graderModeDesc.textContent =
        essayGraderMode === "strict9"
          ? "Giáo viên khó tính 9+ (chấm riêng theo câu hỏi)"
          : "Tiêu chuẩn (tham khảo)";
    }

    const gatesHtml = (r.gates || [])
      .map(
        (g) => `
        <div class="gate-chip ${g.pass ? "gate-chip--pass" : "gate-chip--fail"}">
          <span class="gate-chip__icon" aria-hidden="true">${g.pass ? "✓" : "✕"}</span>
          <span class="gate-chip__text"><strong>${escapeHtml(g.label)}:</strong> ${escapeHtml(g.detail)}</span>
        </div>
      `
      )
      .join("");

    const penaltiesHtml =
      r.penalties && r.penalties.length > 0
        ? `
          <div class="teacher-penalties">
            <div class="teacher-penalties__title">Các khoản bị trừ điểm / giới hạn trần (Giáo viên khó tính)</div>
            <ul>
              ${r.penalties
                .map(
                  (p) =>
                    `<li><strong>${escapeHtml(p.label)}:</strong> ${escapeHtml(p.detail)}</li>`
                )
                .join("")}
            </ul>
          </div>
        `
        : "";

    const strengthsHtml =
      r.strengths.length > 0
        ? `
          <div class="auto-report__col auto-report__col--good">
            <div class="auto-report__col-title">Điểm đã làm tốt</div>
            <ul>${r.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        `
        : "";

    const improveHtml =
      r.improvements.length > 0
        ? `
          <div class="auto-report__col auto-report__col--warn">
            <div class="auto-report__col-title">Cần sửa ngay để chạm 2,25–2,50đ</div>
            <ul>${r.improvements.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        `
        : `
          <div class="auto-report__col auto-report__col--good">
            <div class="auto-report__col-title">Đánh giá tổng quát</div>
            <ul><li>Bài viết đáp ứng đầy đủ mọi yêu cầu chuyên biệt của câu hỏi này!</li></ul>
          </div>
        `;

    el.essayAutoReport.innerHTML = `
      <div class="auto-report__head">
        <div class="auto-report__verdict auto-report__verdict--${escapeHtml(r.verdictTone)}">
          ${essayGraderMode === "strict9" ? "Giáo viên khó tính 9+" : "Chấm Tiêu chuẩn"}:
          <strong>${formatScoreTwo(r.totalAutoScore)} / 2,50đ</strong> — ${escapeHtml(r.verdict)}
        </div>
        <div class="auto-report__chips">
          <span class="auto-chip auto-chip--topic">${escapeHtml(r.questionType || "")}</span>
          <span class="auto-chip ${r.passedGatesCount === (r.gates || []).length ? "auto-chip--ok" : ""}">Đạt ${r.passedGatesCount || 0}/${(r.gates || []).length} chuẩn</span>
        </div>
      </div>
      ${
        r.teacherComment
          ? `<div class="teacher-comment"><strong>Lời phê chấm bài:</strong> ${escapeHtml(r.teacherComment)}</div>`
          : ""
      }
      ${penaltiesHtml}
      <div class="gates-grid">${gatesHtml}</div>
      <div class="auto-report__grid">
        ${strengthsHtml}
        ${improveHtml}
      </div>
    `;
  }

  function renderRubricCriteria() {
    const scores = computeScores();
    el.rubricScoreDisplay.textContent = `${formatScoreTwo(scores.p3Score)} / ${formatScore(
      currentExam.part3Points
    )}`;
    renderEssayAutoReport();

    el.rubricCriteriaList.innerHTML = getActivePart3().rubric
      .map((item) => {
        const currentVal = Number(rubricScores[item.id] || 0);
        const autoItem =
          essayAutoReport &&
          essayAutoReport.perCriterion.find((c) => c.id === item.id);

        const levels = [];
        for (let v = 0; v <= item.points + 0.001; v += 0.25) {
          const rounded = Number(Math.min(item.points, v).toFixed(2));
          if (!levels.some((lv) => Math.abs(lv.val - rounded) < 0.01)) {
            levels.push({ label: `${formatScore(rounded)}đ`, val: rounded });
          }
        }
        if (Math.abs(levels[levels.length - 1].val - item.points) >= 0.01) {
          levels.push({ label: `${formatScore(item.points)}đ`, val: item.points });
        }

        const buttonsHtml = levels
          .map((lv) => {
            const active = Math.abs(currentVal - lv.val) < 0.01;
            return `
              <button
                type="button"
                class="rubric-level-btn ${active ? "rubric-level-btn--active" : ""}"
                data-rubric-id="${item.id}"
                data-rubric-val="${lv.val}"
              >${lv.label}</button>
            `;
          })
          .join("");

        const subListHtml =
          autoItem && autoItem.subResults && autoItem.subResults.length > 0
            ? `
              <ul class="rubric-subideas">
                ${autoItem.subResults
                  .map((sr) => {
                    const icon = sr.status === "hit" ? "✓" : sr.status === "partial" ? "◐" : "✕";
                    const tag =
                      sr.status === "hit"
                        ? "Đạt"
                        : sr.status === "partial"
                          ? "Chưa sâu / thiếu vế"
                          : "Thiếu";
                    return `
                      <li class="rubric-subidea rubric-subidea--${escapeHtml(sr.status)}">
                        <span class="rubric-subidea__badge">${icon} ${tag}</span>
                        <span>${escapeHtml(sr.label)}</span>
                      </li>
                    `;
                  })
                  .join("")}
              </ul>
            `
            : "";

        return `
          <div class="rubric-item">
            <div class="rubric-item__text">
              <div>
                <strong>(Tối đa ${formatScore(item.points)}đ)</strong> ${escapeHtml(item.label)}
              </div>
              ${
                autoItem
                  ? `<div class="rubric-item__auto-note rubric-item__auto-note--${escapeHtml(autoItem.status)}">Máy chấm <strong>${formatScore(autoItem.autoScore)}đ</strong>: ${escapeHtml(autoItem.note)}</div>`
                  : ""
              }
              ${subListHtml}
            </div>
            <div class="rubric-item__controls">${buttonsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  // =========================================================================
  // RENDERING — SIDE NAVIGATOR RAIL & RESULT BANNER
  // =========================================================================
  function renderRail() {
    const allMcq = getAllMcqItems(currentExam);
    const answeredCount = allMcq.filter(
      (item) => answers[item.qId] && answers[item.qId].selected !== null
    ).length;

    el.railProgressText.textContent = `${answeredCount}/${allMcq.length} TN`;

    // Part 1 pills
    el.railP1Pills.style.gridTemplateColumns = `repeat(${currentExam.part1.length}, minmax(0, 1fr))`;
    el.railP1Pills.innerHTML = currentExam.part1
      .map((q, idx) => {
        const rec = answers[q.id];
        let cls = "q-pill";
        if (isSubmitted) {
          cls += rec && rec.selected === q.correct ? " q-pill--correct" : " q-pill--wrong";
        } else if (rec && rec.selected !== null) {
          cls += " q-pill--answered";
        }
        return `<button type="button" class="${cls}" data-jump-q="q-${q.id}">${idx + 1}</button>`;
      })
      .join("");

    // Part 2 pills grouped by reading passage
    el.railP2Pills.innerHTML = currentExam.part2
      .map((passage, pIdx) => {
        const pills = passage.questions
          .map((q, qIdx) => {
            const rec = answers[q.id];
            let cls = "q-pill";
            if (isSubmitted) {
              cls += rec && rec.selected === q.correct ? " q-pill--correct" : " q-pill--wrong";
            } else if (rec && rec.selected !== null) {
              cls += " q-pill--answered";
            }
            return `<button type="button" class="${cls}" data-jump-q="q-${q.id}">C${qIdx + 1}</button>`;
          })
          .join("");

        return `
          <div class="rail-reading-row">
            <span class="rail-reading-row__name">Bài ${pIdx + 1}</span>
            <div class="rail-reading-row__pills">${pills}</div>
          </div>
        `;
      })
      .join("");

    // Update pacing guide based on final vs midterm
    if (!el.railPacingList) return;
    if (currentExam.type === "midterm") {
      el.railPacingList.innerHTML = `
        <li><span>Phần 1 (4 câu TNKQ)</span><strong>4–5 phút</strong></li>
        <li><span>Phần 2 (2 bài đọc)</span><strong>10–12 phút</strong></li>
        <li><span>Phần 3 (Đoạn ~250 từ)</span><strong>10–12 phút</strong></li>
        <li><span>Soát phiếu trả lời</span><strong>2–3 phút</strong></li>
      `;
    } else {
      el.railPacingList.innerHTML = `
        <li><span>Phần 1 (6 câu TNKQ)</span><strong>5–8 phút</strong></li>
        <li><span>Phần 2 (3 bài đọc)</span><strong>15–20 phút</strong></li>
        <li><span>Phần 3 (Đoạn ~250 từ)</span><strong>20–25 phút</strong></li>
        <li><span>Soát phiếu trả lời</span><strong>5 phút</strong></li>
      `;
    }
  }

  function renderResultBanner() {
    if (!isSubmitted) {
      el.resultBanner.hidden = true;
      el.submitBtn.textContent = "Nộp bài";
      return;
    }

    const scores = computeScores();
    el.resultBanner.hidden = false;
    el.submitBtn.textContent = "Làm lại";
    el.bannerTotalScore.textContent = `${formatScoreTwo(scores.totalScore)} / 10`;
    el.bannerMcqScore.textContent = `${formatScoreTwo(scores.mcqScore)} / 7,5 (${scores.mcqCorrect}/${scores.mcqTotal})`;
    if (el.bannerEssayLabel) {
      el.bannerEssayLabel.textContent = essayManuallyAdjusted
        ? "Tự luận (đã chỉnh tay)"
        : essayGraderMode === "strict9"
          ? "Tự luận (Khắt khe 9+)"
          : "Tự luận (Tiêu chuẩn)";
    }
    el.bannerEssayScore.textContent = `${formatScoreTwo(scores.p3Score)} / ${formatScore(
      currentExam.part3Points
    )}`;
    el.bannerTimeUsed.textContent = formatTime(elapsedOnSubmit);

    if (el.bannerTargetChip && el.bannerTargetStatus) {
      el.bannerTargetChip.classList.remove("score-chip--hit", "score-chip--miss");
      if (scores.totalScore >= 9.0) {
        el.bannerTargetChip.classList.add("score-chip--hit");
        el.bannerTargetStatus.textContent = "Đạt chuẩn ≥ 9,0đ!";
      } else {
        el.bannerTargetChip.classList.add("score-chip--miss");
        const gap = formatScoreTwo(9.0 - scores.totalScore);
        const advice =
          scores.mcqScore < 7.0 && scores.p3Score < 2.0
            ? "TN + TL"
            : scores.mcqScore < 7.0
              ? "cần TN ≥ 7,0đ"
              : "cần TL ≥ 2,0đ";
        el.bannerTargetStatus.textContent = `Thiếu ${gap}đ (${advice})`;
      }
    }
  }

  function renderPaperMeta() {
    el.topbarCode.textContent = currentExam.code;
    el.topbarTitle.textContent = currentExam.shortTitle;
    el.paperExamHeader.textContent = currentExam.examHeader;
    el.paperDuration.textContent = String(currentExam.durationMinutes);
    el.paperSemester.textContent = currentExam.semester;
    el.paperExamCode.textContent = currentExam.code;

    const p1Max = currentExam.part1.length * currentExam.part1PointsEach;
    const p2Max =
      currentExam.part2.length *
      currentExam.part2PointPattern.reduce((sum, v) => sum + v, 0);

    el.part1PointsLabel.textContent = `${formatScore(p1Max)} ĐIỂM`;
    el.part2PointsLabel.textContent = `${formatScore(p2Max)} ĐIỂM`;
    el.part3PointsLabel.textContent = `${formatScore(currentExam.part3Points)} ĐIỂM`;
    el.part3LimitLabel.textContent = `(Viết đoạn văn — giới hạn trong ${currentExam.essayWordLimit} từ)`;
  }

  function renderOriginBanner() {
    const origin = currentExam.origin || (currentExam.isGenerated ? "random" : "simulated");
    const badgeText =
      currentExam.originBadge ||
      (origin === "real"
        ? "Đề thật SGU"
        : origin === "random"
          ? "Đề trộn ngẫu nhiên"
          : "Đề luyện mô phỏng");
    const noteText =
      currentExam.originNote || currentExam.description || "";

    el.originBanner.classList.remove(
      "origin-banner--real",
      "origin-banner--simulated",
      "origin-banner--random"
    );
    el.originBanner.classList.add(`origin-banner--${origin}`);

    el.originBannerBadge.classList.remove(
      "origin-pill--real",
      "origin-pill--simulated",
      "origin-pill--random"
    );
    el.originBannerBadge.classList.add(`origin-pill--${origin}`);
    el.originBannerBadge.textContent = badgeText;
    el.originBannerNote.textContent = noteText;
  }

  function renderExamStrip() {
    if (!el.examStripChips) return;
    const finals = BANK.exams.filter((e) => e.type === "final");
    const finalReals = finals.filter((e) => e.origin === "real");
    const finalSims = finals.filter((e) => e.origin === "simulated");
    const midterms = BANK.exams.filter((e) => e.type === "midterm");

    el.countFinal.textContent = String(finals.length);
    el.countFinalReal.textContent = String(finalReals.length);
    el.countFinalSim.textContent = String(finalSims.length);
    el.countMidterm.textContent = String(midterms.length);

    document.querySelectorAll("[data-strip-filter]").forEach((tab) => {
      const active = tab.getAttribute("data-strip-filter") === stripFilter;
      tab.classList.toggle("strip-tab--active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const visible =
      stripFilter === "final"
        ? finals
        : stripFilter === "final-real"
          ? finalReals
          : stripFilter === "final-sim"
            ? finalSims
            : midterms;

    el.examStripChips.innerHTML = visible
      .map((ex) => {
        const active = currentExam && currentExam.id === ex.id;
        const dotClass =
          ex.origin === "real" ? "origin-dot--real" : "origin-dot--simulated";
        const tagText =
          ex.originBadge ||
          (ex.origin === "real" ? "Đề thật SGU" : "Đề luyện mô phỏng");
        return `
          <button
            type="button"
            class="exam-chip ${active ? "exam-chip--active" : ""}"
            data-strip-exam-id="${ex.id}"
            title="[${escapeHtml(tagText)}] ${escapeHtml(ex.shortTitle)}"
          >
            <span class="origin-dot ${dotClass}" aria-hidden="true"></span>
            <span>${escapeHtml(ex.code)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderAll() {
    document.body.classList.toggle("exam-in-progress", !isSubmitted);
    document.body.classList.toggle("exam-submitted", isSubmitted);
    const proctorPill = document.getElementById("proctor-mode-pill");
    if (proctorPill) {
      proctorPill.textContent = isSubmitted ? "Đã nộp bài" : "Đang thi";
      proctorPill.classList.toggle("proctor-live-pill--done", isSubmitted);
    }

    renderPaperMeta();
    renderOriginBanner();
    renderExamStrip();
    renderAnswerMatrix();
    renderPart1();
    renderPart2();
    renderPart3();
    renderRail();
    renderResultBanner();
    updateTimerDisplay();
  }

  // =========================================================================
  // INTERACTIONS — SGU 3-STATE MARKING RULE (× → ⊗ → ■)
  // =========================================================================
  function handleOptionSelect(qId, optIdx) {
    if (isSubmitted) return;
    const rec = ensureAnswerRecord(qId);

    if (rec.selected === optIdx) {
      // Clicking currently selected option cancels it (khoanh tròn bỏ chọn)
      rec.marks[optIdx] = "circled";
      rec.selected = null;
    } else {
      // Cancel previous selected option by circling it
      if (rec.selected !== null) {
        rec.marks[rec.selected] = "circled";
      }
      // If picking a previously circled option, fill it black (tô đen cả ô); else mark X
      if (rec.marks[optIdx] === "circled") {
        rec.marks[optIdx] = "filled";
      } else {
        rec.marks[optIdx] = "x";
      }
      rec.selected = optIdx;
    }

    renderAnswerMatrix();
    renderPart1();
    renderPart2();
    renderRail();
    saveCurrentState();
  }

  function cleanAbandonedMarks() {
    if (isSubmitted) return;
    Object.keys(answers).forEach((qId) => {
      const rec = answers[qId];
      rec.marks = ["empty", "empty", "empty", "empty"];
      if (rec.selected !== null) {
        rec.marks[rec.selected] = "x";
      }
    });
    renderAnswerMatrix();
    saveCurrentState();
  }

  // =========================================================================
  // TIMER LOGIC
  // =========================================================================
  function updateTimerDisplay() {
    el.timerDisplay.textContent = formatTime(remainingSeconds);
    el.timerPill.classList.remove("timer-pill--warning", "timer-pill--danger");

    if (!isSubmitted) {
      if (remainingSeconds <= 180) {
        el.timerPill.classList.add("timer-pill--danger");
      } else if (remainingSeconds <= 300) {
        el.timerPill.classList.add("timer-pill--warning");
      }
    }

    el.timerToggleLabel.textContent = timerPaused ? "Tiếp tục" : "Tạm dừng";
    el.timerToggleBtn.disabled = isSubmitted;
  }

  function startTimer() {
    stopTimer();
    timerInterval = window.setInterval(() => {
      if (timerPaused || isSubmitted) return;
      if (remainingSeconds > 0) {
        remainingSeconds -= 1;
        updateTimerDisplay();
        if (remainingSeconds % 15 === 0) {
          saveCurrentState();
        }
      } else {
        stopTimer();
        finalizeSubmission(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // =========================================================================
  // EXAM LOADING, SUBMISSION & RESET
  // =========================================================================
  function loadExam(exam, restoredState) {
    currentExam = exam;
    customPart3 = null;
    answers = {};
    highlights = {};
    essayText = "";
    rubricScores = {};
    essayAutoReport = null;
    essayManuallyAdjusted = false;
    essayEditAfterSubmit = false;
    isSubmitted = false;
    timerPaused = false;
    remainingSeconds = exam.durationMinutes * 60;
    elapsedOnSubmit = 0;

    // Initialize clean answer slots
    getAllMcqItems(exam).forEach((item) => {
      ensureAnswerRecord(item.qId);
    });

    if (restoredState) {
      customPart3 = restoredState.customPart3 || null;
      answers = restoredState.answers || answers;
      highlights = restoredState.highlights || {};
      essayText = restoredState.essayText || "";
      rubricScores = restoredState.rubricScores || {};
      isSubmitted = Boolean(restoredState.isSubmitted);
      if (typeof restoredState.remainingSeconds === "number") {
        remainingSeconds = restoredState.remainingSeconds;
      }
      elapsedOnSubmit = restoredState.elapsedOnSubmit || 0;
    }

    if (!exam.isGenerated) {
      const matches =
        (stripFilter === "final" && exam.type === "final") ||
        (stripFilter === "final-real" && exam.type === "final" && exam.origin === "real") ||
        (stripFilter === "final-sim" && exam.type === "final" && exam.origin === "simulated") ||
        (stripFilter === "midterm" && exam.type === "midterm");
      if (!matches) {
        stripFilter = exam.type === "midterm" ? "midterm" : "final";
      }
    }

    renderAll();
    if (!isSubmitted) {
      startTimer();
    } else {
      stopTimer();
    }
    saveCurrentState();
  }

  function openSubmitConfirmation() {
    if (isSubmitted) {
      // Acting as "Làm lại" button
      loadExam(currentExam, null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const allMcq = getAllMcqItems(currentExam);
    const answeredCount = allMcq.filter(
      (item) => answers[item.qId] && answers[item.qId].selected !== null
    ).length;
    const unanswered = allMcq.length - answeredCount;
    const words = countWords(essayText);

    el.submitConfirmSummary.textContent = `Bạn đã hoàn thành ${answeredCount}/${allMcq.length} câu trắc nghiệm và viết ${words} từ ở Phần 3 Tự luận.`;

    const warnings = [];
    if (unanswered > 0) {
      warnings.push(`Còn ${unanswered} câu trắc nghiệm chưa chọn đáp án.`);
    }
    if (words === 0) {
      warnings.push("Bạn chưa viết bài cho Phần 3 Tự luận (2,5 điểm).");
    }

    if (warnings.length > 0) {
      el.submitConfirmWarning.hidden = false;
      el.submitConfirmWarning.textContent = warnings.join(" ");
    } else {
      el.submitConfirmWarning.hidden = true;
    }

    el.submitModal.hidden = false;
  }

  function finalizeSubmission(autoTimeout) {
    isSubmitted = true;
    essayEditAfterSubmit = false;
    stopTimer();
    const totalDur = currentExam.durationMinutes * 60;
    elapsedOnSubmit = Math.max(0, totalDur - remainingSeconds);

    // Automatically grade Part 3 essay by Rubric right on submit!
    runEssayAutoGrading(true);

    const scores = computeScores();
    saveHistoryEntry({
      code: currentExam.code,
      title: currentExam.shortTitle,
      date: new Date().toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      mcqScore: scores.mcqScore,
      essayScore: scores.p3Score,
      totalScore: scores.totalScore,
      mcqCorrect: scores.mcqCorrect,
      mcqTotal: scores.mcqTotal,
      essayWords: countWords(essayText),
      autoTimeout: Boolean(autoTimeout),
    });

    el.submitModal.hidden = true;
    renderAll();
    saveCurrentState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // EXAM PICKER MODAL RENDERING
  // =========================================================================
  function renderExamCardHtml(ex) {
    const active = currentExam && currentExam.id === ex.id;
    const badgeLabel =
      ex.originBadge ||
      (ex.origin === "real" ? "Đề thật SGU" : "Đề luyện mô phỏng");
    const originBadge =
      ex.origin === "real"
        ? `<span class="meta-pill meta-pill--real">${escapeHtml(badgeLabel)}</span>`
        : `<span class="meta-pill meta-pill--simulated">${escapeHtml(badgeLabel)}</span>`;
    const typeBadge =
      ex.type === "midterm"
        ? `<span class="meta-pill meta-pill--midterm">Giữa kỳ · ${ex.durationMinutes} phút</span>`
        : `<span class="meta-pill">Cuối kỳ · ${ex.durationMinutes} phút</span>`;

    return `
      <button
        type="button"
        class="exam-card-option ${active ? "exam-card-option--active" : ""}"
        data-pick-exam-id="${ex.id}"
      >
        <div class="exam-card-option__top">
          <span class="exam-card-option__title">${escapeHtml(ex.shortTitle)}</span>
          <div class="exam-card-option__badges">
            ${originBadge}
            <span class="meta-pill">${escapeHtml(ex.code)}</span>
            ${typeBadge}
          </div>
        </div>
        <p class="exam-card-option__desc">${escapeHtml(ex.originNote || ex.description)}</p>
      </button>
    `;
  }

  function renderExamModal() {
    const finals = BANK.exams.filter((e) => e.type === "final");
    const midterms = BANK.exams.filter((e) => e.type === "midterm");

    el.examListContainer.innerHTML = `
      ${finals.map(renderExamCardHtml).join("")}
      <details class="midterm-collapse">
        <summary class="midterm-collapse__summary">
          Kho Đề Kiểm tra Giữa kỳ thật SGU (${midterms.length} đề · 30 phút — bấm để mở khi cần)
        </summary>
        <div class="midterm-collapse__body">
          ${midterms.map(renderExamCardHtml).join("")}
        </div>
      </details>
    `;

    const history = getHistory();
    if (history.length === 0) {
      el.examHistoryContainer.innerHTML = `<div class="history-empty">Chưa có bài nộp nào. Hoàn thành một đề để xem thống kê điểm tại đây.</div>`;
    } else {
      el.examHistoryContainer.innerHTML = history
        .map(
          (item) => `
          <div class="history-row">
            <div>
              <strong>${escapeHtml(item.code)}</strong> — ${escapeHtml(item.date)}
              <span>(${item.mcqCorrect}/${item.mcqTotal} câu TN · Tự luận ${item.essayWords} từ)</span>
            </div>
            <span class="history-row__score">${
              typeof item.totalScore === "number"
                ? `${formatScoreTwo(item.totalScore)} / 10đ (TN ${formatScoreTwo(item.mcqScore)} + TL ${formatScoreTwo(item.essayScore || 0)})`
                : `${formatScoreTwo(item.mcqScore)} / 7,5đ TN`
            }</span>
          </div>
        `
        )
        .join("");
    }
  }

  // =========================================================================
  // STUDY GUIDE & TEST-TAKING TIPS MODAL RENDERING (v2)
  // =========================================================================
  function normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function loadGuideChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CHECKLIST);
      if (raw) guideChecklistState = JSON.parse(raw) || {};
    } catch {
      guideChecklistState = {};
    }
  }

  function saveGuideChecklist() {
    try {
      localStorage.setItem(
        STORAGE_KEY_CHECKLIST,
        JSON.stringify(guideChecklistState)
      );
    } catch {
      // ignore storage errors
    }
  }

  function openStudyGuide(tabName) {
    if (!STUDY_GUIDE) return;
    if (tabName) {
      guideActiveTab = tabName;
    }
    renderStudyGuide();
    el.studyGuideModal.hidden = false;
  }

  function renderGuideTableHtml(tbl) {
    if (!tbl) return "";
    return `
      <div class="guide-table-block">
        ${tbl.caption ? `<div class="guide-table-caption">${escapeHtml(tbl.caption)}</div>` : ""}
        <div class="trap-table-wrap">
          <table class="trap-table guide-data-table">
            <thead>
              <tr>
                ${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
              </tr>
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

  function renderStudyGuide() {
    if (!STUDY_GUIDE) return;

    document.querySelectorAll("[data-guide-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-guide-tab") === guideActiveTab;
      btn.classList.toggle("guide-tab--active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const q = normalizeVi(guideSearchQuery.trim());

    // -----------------------------------------------------------------------
    // TAB 1: KIẾN THỨC CỐT LÕI 6 CHƯƠNG (CHUẨN SĐTD + BẢNG ĐỐI CHIẾU)
    // -----------------------------------------------------------------------
    if (guideActiveTab === "chapters") {
      const pillsHtml = `
        <div class="guide-subbar">
          <div class="guide-chapter-pills" role="group" aria-label="Lọc theo chương">
            <button type="button" class="guide-pill ${guideChapterFilter === "all" ? "guide-pill--active" : ""}" data-guide-ch="all">
              Tất cả 6 chương
            </button>
            ${STUDY_GUIDE.chapters
              .map(
                (ch) => `
                <button type="button" class="guide-pill ${guideChapterFilter === ch.id ? "guide-pill--active" : ""}" data-guide-ch="${ch.id}">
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

      const filtered = STUDY_GUIDE.chapters.filter((ch) => {
        if (guideChapterFilter !== "all" && ch.id !== guideChapterFilter) return false;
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
        const blob = normalizeVi(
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
        );
        return blob.includes(q);
      });

      if (filtered.length === 0) {
        el.studyGuideContent.innerHTML =
          pillsHtml +
          `<div class="guide-empty">Không tìm thấy nội dung nào khớp với “${escapeHtml(guideSearchQuery)}”. Thử tìm ở tab “Từ khóa &amp; 20 cặp bẫy” hoặc “Mẹo khi chưa chắc”.</div>`;
        return;
      }

      const cardsHtml = filtered
        .map(
          (ch, idx) => `
          <details class="guide-chapter-card" ${guideChapterFilter !== "all" || idx === 0 || Boolean(q) ? "open" : ""}>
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
                    ${renderGuideTableHtml(sec.table)}
                  </section>
                `
                )
                .join("")}

              ${
                ch.examAnchors && ch.examAnchors.length > 0
                  ? `
                <div class="guide-exam-anchors">
                  <div class="guide-exam-anchors__title">Chi tiết đinh hay ra trực tiếp trong đề thật SGU (học thuộc để không sót điểm)</div>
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
                  ${ch.milestones
                    .map((m) => `<span class="guide-milestone-chip">${escapeHtml(m)}</span>`)
                    .join("")}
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

      el.studyGuideContent.innerHTML =
        pillsHtml + `<div class="guide-chapter-grid">${cardsHtml}</div>`;
      return;
    }

    // -----------------------------------------------------------------------
    // TAB 2: 30 TỪ KHÓA "NHÌN LÀ CHỐT" & 20 CẶP BẪY HAY SAI NHẤT SGU
    // -----------------------------------------------------------------------
    if (guideActiveTab === "traps") {
      const kwFiltered = (STUDY_GUIDE.keywordTriggers || []).filter((k) => {
        if (!q) return true;
        return normalizeVi(`${k.chapter} ${k.trigger} ${k.target}`).includes(q);
      });
      const trapsFiltered = (STUDY_GUIDE.traps || []).filter((t) => {
        if (!q) return true;
        return normalizeVi(`${t.chapter} ${t.pairA} ${t.pairB} ${t.rule}`).includes(q);
      });

      if (kwFiltered.length === 0 && trapsFiltered.length === 0) {
        el.studyGuideContent.innerHTML = `<div class="guide-empty">Không tìm thấy từ khóa hoặc cặp bẫy nào khớp với “${escapeHtml(guideSearchQuery)}”.</div>`;
        return;
      }

      el.studyGuideContent.innerHTML = `
        <div class="guide-callout">
          <strong>Cách học siêu tốc:</strong> Đọc lướt <strong>${(STUDY_GUIDE.keywordTriggers || []).length} từ khóa “nhìn thấy → chốt đáp án”</strong> trước khi vào phòng thi, sau đó học kỹ <strong>${(STUDY_GUIDE.traps || []).length} cặp khái niệm hay bị giảng viên SGU tráo chữ</strong> (đã đối chiếu trực tiếp từ ảnh bài thi chấm mực đỏ).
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
    // TAB 3: MẸO GỠ BÍ KHI CHƯA CHẮC ĐÁP ÁN (FLOWCHART + 10 CASE STUDY + ĐỌC HIỂU)
    // -----------------------------------------------------------------------
    if (guideActiveTab === "tips") {
      const flow = STUDY_GUIDE.decisionFlow || [];
      const filtered = (STUDY_GUIDE.tips || []).filter((tip) => {
        if (!q) return true;
        const cs = tip.caseStudy
          ? `${tip.caseStudy.stem} ${tip.caseStudy.options.join(" ")} ${tip.caseStudy.walkthrough}`
          : "";
        return normalizeVi(
          `${tip.category} ${tip.badge} ${tip.title} ${tip.rule} ${tip.whySgu || ""} ${cs}`
        ).includes(q);
      });
      const rw = STUDY_GUIDE.readingWalkthrough;

      if (filtered.length === 0) {
        el.studyGuideContent.innerHTML = `<div class="guide-empty">Không tìm thấy mẹo nào khớp với “${escapeHtml(guideSearchQuery)}”.</div>`;
        return;
      }

      el.studyGuideContent.innerHTML = `
        <div class="guide-callout guide-callout--accent">
          <strong>Nguyên tắc vàng:</strong> Mẹo không thay thế việc học bài, mà là <em>quy trình loại trừ khoa học</em> giúp bạn chuyển những câu phân vân 25% → 50% → 85–90% đúng, tối ưu thêm 1,5–2,5 điểm trong phòng thi thật.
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
                ${
                  tip.whySgu
                    ? `<div class="tip-card__why"><strong>Vì sao hay gặp ở SGU:</strong> ${escapeHtml(tip.whySgu)}</div>`
                    : ""
                }
                ${
                  tip.caseStudy
                    ? `
                    <div class="tip-case">
                      <div class="tip-case__stem"><strong>Ví dụ thực chiến:</strong> ${escapeHtml(tip.caseStudy.stem)}</div>
                      <ul class="tip-case__opts">
                        ${tip.caseStudy.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
                      </ul>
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
    // TAB 4: TỰ LUẬN ~250 TỪ (2,5Đ) + GIẢI PHẪU BÀI MẪU + 10 ĐỀ TỦ
    // -----------------------------------------------------------------------
    if (guideActiveTab === "essay") {
      const bp = STUDY_GUIDE.essayBlueprint;
      const sample = bp.dissectedSample;
      const topTen = (bp.topTenEssayMap || []).filter((item) => {
        if (!q) return true;
        return normalizeVi(`${item.topic} ${item.mustHave}`).includes(q);
      });
      const quotesFiltered = (bp.goldenQuotes || []).filter((item) => {
        if (!q) return true;
        return normalizeVi(`${item.chapter} ${item.quote} ${item.useFor}`).includes(q);
      });

      el.studyGuideContent.innerHTML = `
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
                    (item) => `
                    <tr>
                      <td class="guide-data-table__lead">${escapeHtml(item.topic)}</td>
                      <td>${escapeHtml(item.mustHave)}</td>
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
                (item) => `
                <div class="quote-card">
                  <span class="guide-chapter-badge">${escapeHtml(item.chapter)}</span>
                  <blockquote class="quote-card__text">${escapeHtml(item.quote)}</blockquote>
                  <div class="quote-card__use"><strong>Dùng cho đề:</strong> ${escapeHtml(item.useFor)}</div>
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
    // TAB 5: CHECKLIST ÔN TẬP CẤP TỐC (LƯU TIẾN ĐỘ TRONG LOCALSTORAGE)
    // -----------------------------------------------------------------------
    const groups = STUDY_GUIDE.checklistGroups || [];
    const allItems = groups.flatMap((g) => g.items);
    const doneCount = allItems.filter((it) => Boolean(guideChecklistState[it.id])).length;
    const pct = allItems.length > 0 ? Math.round((doneCount / allItems.length) * 100) : 0;

    el.studyGuideContent.innerHTML = `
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
            const grpDone = grp.items.filter((it) => Boolean(guideChecklistState[it.id])).length;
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
                      const checked = Boolean(guideChecklistState[it.id]);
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

  function printFullStudyGuide() {
    if (!STUDY_GUIDE) return;
    const win = window.open("", "_blank", "width=960,height=780");
    if (!win) {
      window.print();
      return;
    }

    const chaptersHtml = STUDY_GUIDE.chapters
      .map(
        (ch) => `
        <section class="pg-chapter">
          <h2>${escapeHtml(ch.tag)}: ${escapeHtml(ch.title)}</h2>
          ${ch.memoryHook ? `<p class="pg-hook"><strong>Mẹo nhớ nhanh 30 giây:</strong> ${escapeHtml(ch.memoryHook)}</p>` : ""}
          <p class="pg-note">${escapeHtml(ch.weightNote)}</p>
          ${ch.sections
            .map(
              (sec) => `
              <h3>${escapeHtml(sec.heading)}</h3>
              ${
                sec.points && sec.points.length > 0
                  ? `<ul>${sec.points
                      .map(
                        (p) =>
                          `<li><strong>${escapeHtml(p.term)}:</strong> ${escapeHtml(p.detail).replace(/\n/g, "<br />")}</li>`
                      )
                      .join("")}</ul>`
                  : ""
              }
              ${
                sec.table
                  ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${sec.table.rows
                      .map(
                        (r) =>
                          `<tr>${r.map((c) => `<td>${escapeHtml(c).replace(/\n/g, "<br />")}</td>`).join("")}</tr>`
                      )
                      .join("")}</tbody></table>`
                  : ""
              }
            `
            )
            .join("")}
          ${
            ch.examAnchors && ch.examAnchors.length > 0
              ? `<p><strong>Chi tiết đinh hay ra trong đề thật SGU:</strong></p><ul>${ch.examAnchors.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>`
              : ""
          }
          <p class="pg-warn"><strong>Cảnh báo SGU:</strong> ${escapeHtml(ch.watchOut)}</p>
        </section>
      `
      )
      .join("");

    const trapsHtml = STUDY_GUIDE.traps
      .map(
        (t) =>
          `<tr><td><strong>${escapeHtml(t.chapter)}</strong></td><td>${escapeHtml(t.pairA)} <em>vs</em> ${escapeHtml(t.pairB)}</td><td>${escapeHtml(t.rule)}</td></tr>`
      )
      .join("");

    const tipsHtml = STUDY_GUIDE.tips
      .map(
        (tip, i) => `
        <div class="pg-tip">
          <h4>Mẹo ${i + 1} (${escapeHtml(tip.category)}): ${escapeHtml(tip.title)}</h4>
          <p>${escapeHtml(tip.rule).replace(/\n/g, "<br />")}</p>
          ${tip.caseStudy ? `<p class="pg-case"><strong>Ví dụ:</strong> ${escapeHtml(tip.caseStudy.stem)} → <em>${escapeHtml(tip.caseStudy.walkthrough)}</em></p>` : ""}
        </div>
      `
      )
      .join("");

    const bp = STUDY_GUIDE.essayBlueprint;
    const essayHtml = `
      <p><strong>Khung chuẩn (${escapeHtml(bp.targetWords)} — ${escapeHtml(bp.maxPoints)}):</strong></p>
      <ul>${bp.steps.map((s) => `<li><strong>${escapeHtml(s.step)} (${escapeHtml(s.points)}, ${escapeHtml(s.words)}):</strong> ${escapeHtml(s.guide)}</li>`).join("")}</ul>
      <h3>6 Câu trích dẫn “vạn năng”</h3>
      <ul>${bp.goldenQuotes.map((q) => `<li><strong>${escapeHtml(q.chapter)}:</strong> ${escapeHtml(q.quote)} — ${escapeHtml(q.useFor)}</li>`).join("")}</ul>
    `;

    win.document.write(`<!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <title>Cẩm Nang Ôn Thi & Mẹo Làm Bài — TTHCM SGU</title>
        <style>
          @page { size: A4 portrait; margin: 14mm; }
          body { font-family: "Times New Roman", Georgia, serif; font-size: 11pt; line-height: 1.48; color: #171614; margin: 0; }
          h1 { font-size: 16pt; text-align: center; margin: 0 0 6px; text-transform: uppercase; }
          .pg-sub { text-align: center; font-size: 10pt; color: #43403a; margin: 0 0 14px; }
          h2 { font-size: 13pt; margin: 16px 0 6px; padding-bottom: 3px; border-bottom: 1.5px solid #183a6d; color: #183a6d; }
          h3 { font-size: 11.5pt; margin: 10px 0 4px; color: #171614; }
          h4 { font-size: 11pt; margin: 8px 0 3px; }
          p, li { margin: 3px 0; }
          ul { padding-left: 18px; margin: 4px 0 8px; }
          table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 10pt; }
          th, td { border: 1px solid #999; padding: 5px 7px; text-align: left; vertical-align: top; }
          th { background: #f3f1eb; }
          .pg-warn { background: #fdf5e6; border-left: 3px solid #9a5b08; padding: 5px 8px; font-size: 10pt; }
          .pg-case { background: #f6f4ef; padding: 4px 8px; font-size: 10pt; }
          .pg-tip { page-break-inside: avoid; margin-bottom: 6px; }
        </style>
      </head>
      <body>
        <h1>Cẩm Nang Ôn Thi &amp; Mẹo Làm Bài — Tư Tưởng Hồ Chí Minh (SGU)</h1>
        <p class="pg-sub">Bám sát Giáo trình 2021, 6 Sơ đồ tư duy SGU &amp; 21 mã đề thực chiến</p>
        ${chaptersHtml}
        <h2>Bảng 20 cặp khái niệm hay bẫy &amp; dễ nhầm nhất đề SGU</h2>
        <table><thead><tr><th>Chương</th><th>Cặp dễ nhầm</th><th>Chốt phân biệt nhanh</th></tr></thead><tbody>${trapsHtml}</tbody></table>
        <h2>10 Mẹo gỡ bí khi chưa chắc đáp án</h2>
        ${tipsHtml}
        <h2>Công thức viết Tự luận 250 từ (2,5 điểm)</h2>
        ${essayHtml}
        <script>window.onload = function () { window.print(); };</script>
      </body>
      </html>`);
    win.document.close();
  }

  // =========================================================================
  // EVENT LISTENERS
  // =========================================================================
  function bindEvents() {
    // Delegate option clicks in both top matrix & paper body
    el.examSheet.addEventListener("click", (event) => {
      const optBtn = event.target.closest("[data-qid][data-opt]");
      if (optBtn) {
        const qId = optBtn.getAttribute("data-qid");
        const optIdx = Number(optBtn.getAttribute("data-opt"));
        handleOptionSelect(qId, optIdx);
        return;
      }

      // Highlighting sentences in Reading Passages
      const sentenceEl = event.target.closest("[data-highlight-key]");
      if (sentenceEl && isHighlighting) {
        const key = sentenceEl.getAttribute("data-highlight-key");
        if (highlights[key]) {
          delete highlights[key];
          sentenceEl.classList.remove("passage-sentence--marked");
        } else {
          highlights[key] = true;
          sentenceEl.classList.add("passage-sentence--marked");
        }
        saveCurrentState();
        return;
      }

      // Rubric manual adjustment buttons
      const rubricBtn = event.target.closest("[data-rubric-id]");
      if (rubricBtn && isSubmitted) {
        const rId = rubricBtn.getAttribute("data-rubric-id");
        const val = Number(rubricBtn.getAttribute("data-rubric-val"));
        rubricScores[rId] = val;
        essayManuallyAdjusted = true;
        renderRubricCriteria();
        renderAnswerMatrix();
        renderResultBanner();
        saveCurrentState();
      }
    });

    // Essay edit-after-submit & re-grade buttons
    el.essayEditToggleBtn.addEventListener("click", () => {
      if (!isSubmitted) return;
      essayEditAfterSubmit = !essayEditAfterSubmit;
      renderPart3();
      if (essayEditAfterSubmit) {
        el.essayInput.focus();
      }
    });

    el.essayRegradeBtn.addEventListener("click", () => {
      if (!isSubmitted) return;
      essayText = el.essayInput.value;
      runEssayAutoGrading(true);
      essayEditAfterSubmit = false;
      renderPart3();
      renderAnswerMatrix();
      renderResultBanner();
      saveCurrentState();
    });

    el.restoreAutoEssayBtn.addEventListener("click", () => {
      if (!isSubmitted) return;
      runEssayAutoGrading(true);
      renderRubricCriteria();
      renderAnswerMatrix();
      renderResultBanner();
      saveCurrentState();
    });

    document.querySelectorAll("[data-grader-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-grader-mode");
        if (!nextMode || nextMode === essayGraderMode) return;
        essayGraderMode = nextMode;
        if (isSubmitted) {
          runEssayAutoGrading(true);
          renderRubricCriteria();
          renderAnswerMatrix();
          renderResultBanner();
          saveCurrentState();
        }
      });
    });

    // Student profile inputs
    el.studentName.addEventListener("input", saveStudentProfile);
    el.studentId.addEventListener("input", saveStudentProfile);

    // Part 3 Essay topic switcher (optional — hidden in strict Exam Room)
    if (el.essayTopicSelect) {
      el.essayTopicSelect.addEventListener("change", () => {
        if (isSubmitted) return;
        const pickedKey = el.essayTopicSelect.value;
        const found = getAllUniqueEssayTopics().find((t) => t.key === pickedKey);
        if (found) {
          customPart3 =
            found.key === currentExam.part3.prompt.slice(0, 55)
              ? null
              : found.part3;
          rubricScores = {};
          renderPart3();
          saveCurrentState();
        }
      });
    }

    // Part 3 Essay typing
    el.essayInput.addEventListener("input", () => {
      essayText = el.essayInput.value;
      updateEssayWordMeter();
      el.autosaveHint.textContent = "Đang lưu...";
      saveCurrentState();
    });

    // Timer pause/resume
    el.timerToggleBtn.addEventListener("click", () => {
      if (isSubmitted) return;
      timerPaused = !timerPaused;
      updateTimerDisplay();
    });

    // Highlighter mode toggle
    el.highlighterBtn.addEventListener("click", () => {
      isHighlighting = !isHighlighting;
      el.highlighterBtn.setAttribute("aria-pressed", String(isHighlighting));
      el.highlighterNotice.hidden = !isHighlighting;
      el.examSheet.classList.toggle("is-highlighting", isHighlighting);
    });

    el.clearHighlightsBtn.addEventListener("click", () => {
      highlights = {};
      renderPart2();
      saveCurrentState();
    });

    // Print A4
    el.printBtn.addEventListener("click", () => {
      window.print();
    });

    // Submit / Retake
    el.submitBtn.addEventListener("click", openSubmitConfirmation);
    el.confirmSubmitBtn.addEventListener("click", () => finalizeSubmission(false));
    el.retakeBtn.addEventListener("click", () => {
      loadExam(currentExam, null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.jumpRubricBtn.addEventListener("click", () => {
      el.essayRubricPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Side Rail navigation jumps
    document.querySelector(".exam-rail").addEventListener("click", (event) => {
      const jumpBtn = event.target.closest("[data-jump-q]");
      if (jumpBtn) {
        const targetId = jumpBtn.getAttribute("data-jump-q");
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    el.railP3Btn.addEventListener("click", () => {
      document
        .getElementById("section-part-3")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    });

    el.cleanSheetMarksBtn.addEventListener("click", cleanAbandonedMarks);

    // Exam Selector Modal
    el.openExamModalBtn.addEventListener("click", () => {
      renderExamModal();
      el.examModal.hidden = false;
    });

    // Study Guide & Test-Taking Tips Modal (guarded — hidden in strict Exam Room)
    if (el.openStudyGuideBtn) {
      el.openStudyGuideBtn.addEventListener("click", () => {
        openStudyGuide("chapters");
      });
    }

    document.querySelectorAll("[data-open-guide-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-open-guide-tab") || "chapters";
        openStudyGuide(tab);
      });
    });

    document.querySelectorAll("[data-guide-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        guideActiveTab = btn.getAttribute("data-guide-tab") || "chapters";
        renderStudyGuide();
      });
    });

    if (el.studyGuideSearch) {
      el.studyGuideSearch.addEventListener("input", () => {
        guideSearchQuery = el.studyGuideSearch.value;
        renderStudyGuide();
      });
    }

    if (el.studyGuideContent) {
      el.studyGuideContent.addEventListener("click", (event) => {
        const chBtn = event.target.closest("[data-guide-ch]");
        if (chBtn) {
          guideChapterFilter = chBtn.getAttribute("data-guide-ch") || "all";
          renderStudyGuide();
          return;
        }

        const expandBtn = event.target.closest("[data-guide-expand]");
        if (expandBtn) {
          const shouldOpen = expandBtn.getAttribute("data-guide-expand") === "open";
          el.studyGuideContent
            .querySelectorAll("details.guide-chapter-card")
            .forEach((d) => {
              d.open = shouldOpen;
            });
          return;
        }

        const resetBtn = event.target.closest("[data-reset-checklist]");
        if (resetBtn) {
          guideChecklistState = {};
          saveGuideChecklist();
          renderStudyGuide();
        }
      });

      el.studyGuideContent.addEventListener("change", (event) => {
        const cb = event.target.closest("[data-check-item]");
        if (!cb) return;
        const itemId = cb.getAttribute("data-check-item");
        guideChecklistState[itemId] = Boolean(cb.checked);
        saveGuideChecklist();
        renderStudyGuide();
      });
    }

    if (el.printGuideBtn) {
      el.printGuideBtn.addEventListener("click", printFullStudyGuide);
    }

    el.examListContainer.addEventListener("click", (event) => {
      const card = event.target.closest("[data-pick-exam-id]");
      if (!card) return;
      const examId = card.getAttribute("data-pick-exam-id");
      const found = BANK.exams.find((e) => e.id === examId);
      if (found) {
        el.examModal.hidden = true;
        loadExam(found, null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el.generateRandomBtn.addEventListener("click", () => {
      const dur = Number(el.randomDurationSelect.value) || 60;
      const generated = generateRandomFinalExam(dur);
      el.examModal.hidden = true;
      loadExam(generated, null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Quick Exam Switcher Strip
    document.querySelectorAll("[data-strip-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        stripFilter = tab.getAttribute("data-strip-filter");
        renderExamStrip();
      });
    });

    if (el.examStripChips) {
      el.examStripChips.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-strip-exam-id]");
        if (!chip) return;
        const examId = chip.getAttribute("data-strip-exam-id");
        const found = BANK.exams.find((e) => e.id === examId);
        if (found) {
          loadExam(found, null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    el.quickRandomBtn.addEventListener("click", () => {
      const generated = generateRandomFinalExam(60);
      loadExam(generated, null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modalId = btn.getAttribute("data-close-modal");
        document.getElementById(modalId).hidden = true;
      });
    });

    [el.examModal, el.submitModal, el.studyGuideModal].filter(Boolean).forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          modal.hidden = true;
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (el.examModal) el.examModal.hidden = true;
        if (el.submitModal) el.submitModal.hidden = true;
        if (el.studyGuideModal) el.studyGuideModal.hidden = true;
      }
    });
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function init() {
    loadStudentProfile();
    loadGuideChecklist();
    bindEvents();

    const urlExamParam = new URLSearchParams(window.location.search).get("exam");
    if (urlExamParam) {
      if (urlExamParam === "random") {
        loadExam(generateRandomFinalExam(60), null);
      } else {
        const matchedFromUrl = BANK.exams.find((ex) => ex.id === urlExamParam);
        loadExam(matchedFromUrl || BANK.exams[0], null);
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      return;
    }

    const saved = loadSavedState();
    if (saved) {
      const matchedExam =
        saved.customExam ||
        BANK.exams.find((ex) => ex.id === saved.examId) ||
        BANK.exams[0];
      loadExam(matchedExam, saved);
    } else {
      loadExam(BANK.exams[0], null);
    }
  }

  init();
})();
