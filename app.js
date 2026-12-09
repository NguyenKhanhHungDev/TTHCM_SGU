(() => {
  "use strict";

  const STORAGE_KEY_STATE = "sgu_tthcm_exam_state_v1";
  const STORAGE_KEY_HISTORY = "sgu_tthcm_exam_history_v1";
  const STORAGE_KEY_PROFILE = "sgu_tthcm_student_profile_v1";

  const LETTERS_LOWER = ["a", "b", "c", "d"];
  const BANK = window.TTHCM_EXAM_BANK;
  const STUDY_GUIDE = window.TTHCM_STUDY_GUIDE;

  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  let currentExam = null;
  let answers = {}; // qId -> { selected: number|null, marks: ["empty"|"x"|"circled"|"filled", ...] }
  let highlights = {}; // `${passageId}-${sentenceIdx}` -> true
  let essayText = "";
  let rubricScores = {}; // rubricId -> number
  let customPart3 = null; // optional user-selected Part 3 essay topic from full 15-topic slide/exam bank
  let isSubmitted = false;
  let isHighlighting = false;
  let remainingSeconds = 3600;
  let timerPaused = false;
  let timerInterval = null;
  let elapsedOnSubmit = 0;
  let stripFilter = "final"; // "final" | "final-real" | "final-sim" | "midterm"
  let guideActiveTab = "chapters"; // "chapters" | "traps" | "tips" | "essay"
  let guideChapterFilter = "all"; // "all" | "ch1".."ch6"
  let guideSearchQuery = "";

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
    bannerEssayScore: document.getElementById("banner-essay-score"),
    bannerTimeUsed: document.getElementById("banner-time-used"),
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
    autosaveHint: document.getElementById("autosave-hint"),
    essayRubricPanel: document.getElementById("essay-rubric-panel"),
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

  function getAllUniqueEssayTopics() {
    const map = new Map();
    BANK.exams.forEach((ex) => {
      const key = ex.part3.prompt.slice(0, 55);
      if (!map.has(key)) {
        map.set(key, {
          key,
          chapter: ex.part3.chapter,
          title: `${ex.part3.chapter} · ${ex.part3.prompt.slice(0, 54)}...`,
          part3: ex.part3,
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
          part3: item,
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
      ...BANK.exams.flatMap((ex) => ex.part1),
      ...(BANK.extraPart1Pool || []),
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

    // Deduplicate reading passages by first 60 chars
    const passageMap = new Map();
    BANK.exams.forEach((ex) => {
      ex.part2.forEach((p) => {
        const key = p.passage.slice(0, 60);
        if (!passageMap.has(key)) passageMap.set(key, p);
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
          ${pointStr}${escapeHtml(q.question)}${tagStr}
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

        return `
          <div class="reading-group" id="passage-${passage.id}">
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

  function renderPart3() {
    const activePart3 = getActivePart3();
    const topics = getAllUniqueEssayTopics();
    const activeKey = activePart3.prompt.slice(0, 55);

    el.essayTopicSelect.innerHTML = topics
      .map((t) => {
        const selected = t.key === activeKey ? "selected" : "";
        return `<option value="${escapeHtml(t.key)}" ${selected}>${escapeHtml(t.title)}</option>`;
      })
      .join("");
    el.essayTopicSelect.disabled = isSubmitted;

    el.part3Prompt.textContent = activePart3.prompt;
    el.essayInput.value = essayText;
    el.essayInput.readOnly = isSubmitted;
    el.sampleEssayContent.textContent = activePart3.sampleAnswer;
    updateEssayWordMeter();

    if (isSubmitted) {
      el.essayRubricPanel.hidden = false;
      renderRubricCriteria();
    } else {
      el.essayRubricPanel.hidden = true;
    }
  }

  function renderRubricCriteria() {
    const scores = computeScores();
    el.rubricScoreDisplay.textContent = `${formatScoreTwo(scores.p3Score)} / ${formatScore(
      currentExam.part3Points
    )}`;

    el.rubricCriteriaList.innerHTML = getActivePart3().rubric
      .map((item) => {
        const currentVal = Number(rubricScores[item.id] || 0);
        const half = Number((item.points / 2).toFixed(2));
        const levels = [
          { label: "0đ", val: 0 },
          { label: `${formatScore(half)}đ`, val: half },
          { label: `${formatScore(item.points)}đ`, val: item.points },
        ];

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

        return `
          <div class="rubric-item">
            <div class="rubric-item__text">
              <strong>(Tối đa ${formatScore(item.points)}đ)</strong> ${escapeHtml(item.label)}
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
    el.bannerEssayScore.textContent = `${formatScoreTwo(scores.p3Score)} / ${formatScore(
      currentExam.part3Points
    )}`;
    el.bannerTimeUsed.textContent = formatTime(elapsedOnSubmit);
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
    stopTimer();
    const totalDur = currentExam.durationMinutes * 60;
    elapsedOnSubmit = Math.max(0, totalDur - remainingSeconds);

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
            <span class="history-row__score">${formatScoreTwo(item.mcqScore)} / 7,5đ TN</span>
          </div>
        `
        )
        .join("");
    }
  }

  // =========================================================================
  // STUDY GUIDE & TEST-TAKING TIPS MODAL RENDERING
  // =========================================================================
  function normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function openStudyGuide(tabName) {
    if (!STUDY_GUIDE) return;
    if (tabName) {
      guideActiveTab = tabName;
    }
    renderStudyGuide();
    el.studyGuideModal.hidden = false;
  }

  function renderStudyGuide() {
    if (!STUDY_GUIDE) return;

    document.querySelectorAll("[data-guide-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-guide-tab") === guideActiveTab;
      btn.classList.toggle("guide-tab--active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const q = normalizeVi(guideSearchQuery.trim());

    if (guideActiveTab === "chapters") {
      const pillsHtml = `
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
      `;

      const filtered = STUDY_GUIDE.chapters.filter((ch) => {
        if (guideChapterFilter !== "all" && ch.id !== guideChapterFilter) return false;
        if (!q) return true;
        const blob = normalizeVi(
          [
            ch.tag,
            ch.title,
            ch.weightNote,
            ch.watchOut,
            ...ch.milestones,
            ...ch.mustMemorize.map((m) => `${m.label} ${m.detail}`),
          ].join(" ")
        );
        return blob.includes(q);
      });

      if (filtered.length === 0) {
        el.studyGuideContent.innerHTML =
          pillsHtml +
          `<div class="guide-empty">Không tìm thấy mục kiến thức nào khớp với "${escapeHtml(guideSearchQuery)}". Thử chuyển sang tab "16 cặp hay bẫy" hoặc "Mẹo khi chưa chắc".</div>`;
        return;
      }

      const cardsHtml = filtered
        .map(
          (ch) => `
          <article class="guide-chapter-card">
            <header class="guide-chapter-card__head">
              <span class="guide-chapter-badge">${escapeHtml(ch.tag)}</span>
              <h3 class="guide-chapter-card__title">${escapeHtml(ch.title)}</h3>
            </header>
            <p class="guide-chapter-card__weight">${escapeHtml(ch.weightNote)}</p>
            <ul class="guide-anchor-list">
              ${ch.mustMemorize
                .map(
                  (item) => `
                  <li>
                    <strong>${escapeHtml(item.label)}:</strong>
                    <span>${escapeHtml(item.detail)}</span>
                  </li>
                `
                )
                .join("")}
            </ul>
            <div class="guide-milestones">
              <span class="guide-milestones__label">Mốc năm &amp; tác phẩm:</span>
              <div class="guide-milestones__chips">
                ${ch.milestones
                  .map((m) => `<span class="guide-milestone-chip">${escapeHtml(m)}</span>`)
                  .join("")}
              </div>
            </div>
            <div class="guide-watchout">
              <strong>Lưu ý tránh mất điểm:</strong> ${escapeHtml(ch.watchOut)}
            </div>
          </article>
        `
        )
        .join("");

      el.studyGuideContent.innerHTML = pillsHtml + `<div class="guide-chapter-grid">${cardsHtml}</div>`;
      return;
    }

    if (guideActiveTab === "traps") {
      const filtered = STUDY_GUIDE.traps.filter((t) => {
        if (!q) return true;
        return normalizeVi(`${t.chapter} ${t.pairA} ${t.pairB} ${t.rule}`).includes(q);
      });

      if (filtered.length === 0) {
        el.studyGuideContent.innerHTML = `<div class="guide-empty">Không tìm thấy cặp khái niệm nào khớp với "${escapeHtml(guideSearchQuery)}".</div>`;
        return;
      }

      el.studyGuideContent.innerHTML = `
        <div class="guide-callout">
          <strong>Vì sao cần học thuộc 16 cặp này?</strong> Phần lớn câu khó ở đề thật SGU không hỏi kiến thức ngoài giáo trình, mà <em>tráo đổi chính xác 1–2 thuật ngữ</em> giữa các cặp khái niệm dưới đây (đã đối chiếu trực tiếp từ ảnh đề chấm mực đỏ SGU).
        </div>
        <div class="trap-table-wrap">
          <table class="trap-table">
            <thead>
              <tr>
                <th>Chương</th>
                <th>Cặp khái niệm rất dễ nhầm</th>
                <th>Chốt phân biệt nhanh để khoanh đúng</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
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
      `;
      return;
    }

    if (guideActiveTab === "tips") {
      const filtered = STUDY_GUIDE.tips.filter((tip) => {
        if (!q) return true;
        return normalizeVi(`${tip.category} ${tip.badge} ${tip.title} ${tip.rule} ${tip.example}`).includes(q);
      });

      if (filtered.length === 0) {
        el.studyGuideContent.innerHTML = `<div class="guide-empty">Không tìm thấy mẹo nào khớp với "${escapeHtml(guideSearchQuery)}".</div>`;
        return;
      }

      el.studyGuideContent.innerHTML = `
        <div class="guide-callout guide-callout--accent">
          <strong>Nguyên tắc sử dụng:</strong> Mẹo chỉ dùng làm <em>bộ lọc loại trừ &amp; gỡ bí 50/50</em> khi bạn không nhớ chắc 100% đáp án — luôn kết hợp với kiến thức nền Chương 1–6 để đạt 8,5–9,5 điểm ổn định.
        </div>
        <div class="tips-grid">
          ${filtered
            .map(
              (tip, idx) => `
              <article class="tip-card">
                <div class="tip-card__top">
                  <span class="tip-card__num">Mẹo ${idx + 1}</span>
                  <span class="tip-card__cat">${escapeHtml(tip.category)}</span>
                  <span class="tip-card__badge">${escapeHtml(tip.badge)}</span>
                </div>
                <h3 class="tip-card__title">${escapeHtml(tip.title)}</h3>
                <p class="tip-card__rule">${escapeHtml(tip.rule).replace(/\n/g, "<br />")}</p>
                <div class="tip-card__example">${escapeHtml(tip.example)}</div>
              </article>
            `
            )
            .join("")}
        </div>
      `;
      return;
    }

    // Tab 4: Essay Blueprint
    const bp = STUDY_GUIDE.essayBlueprint;
    const quotesFiltered = bp.goldenQuotes.filter((item) => {
      if (!q) return true;
      return normalizeVi(`${item.chapter} ${item.quote} ${item.useFor}`).includes(q);
    });

    el.studyGuideContent.innerHTML = `
      <div class="guide-callout">
        <strong>Mục tiêu Phần 3 Tự luận (${escapeHtml(bp.maxPoints)}):</strong>
        Viết thành <strong>1 đoạn văn mạch lạc</strong> dài <strong>${escapeHtml(bp.targetWords)}</strong>, bám đủ 4 mắt xích bên dưới để ăn trọn 3 tiêu chí chấm điểm của giảng viên SGU.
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

      <div class="guide-watchout guide-watchout--spaced">
        <strong>3 lỗi khiến bài Tự luận bị trừ điểm oan:</strong>
        <ul class="guide-avoid-list">
          ${bp.avoidMistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
        </ul>
      </div>
    `;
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

      // Rubric self-grading buttons
      const rubricBtn = event.target.closest("[data-rubric-id]");
      if (rubricBtn && isSubmitted) {
        const rId = rubricBtn.getAttribute("data-rubric-id");
        const val = Number(rubricBtn.getAttribute("data-rubric-val"));
        rubricScores[rId] = val;
        renderRubricCriteria();
        renderAnswerMatrix();
        renderResultBanner();
        saveCurrentState();
      }
    });

    // Student profile inputs
    el.studentName.addEventListener("input", saveStudentProfile);
    el.studentId.addEventListener("input", saveStudentProfile);

    // Part 3 Essay topic switcher (15+ official SGU slide & past-exam topics)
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

    // Study Guide & Test-Taking Tips Modal
    el.openStudyGuideBtn.addEventListener("click", () => {
      openStudyGuide("chapters");
    });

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

    el.studyGuideSearch.addEventListener("input", () => {
      guideSearchQuery = el.studyGuideSearch.value;
      renderStudyGuide();
    });

    el.studyGuideContent.addEventListener("click", (event) => {
      const chBtn = event.target.closest("[data-guide-ch]");
      if (chBtn) {
        guideChapterFilter = chBtn.getAttribute("data-guide-ch") || "all";
        renderStudyGuide();
      }
    });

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

    [el.examModal, el.submitModal, el.studyGuideModal].forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          modal.hidden = true;
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        el.examModal.hidden = true;
        el.submitModal.hidden = true;
        el.studyGuideModal.hidden = true;
      }
    });
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function init() {
    loadStudentProfile();
    bindEvents();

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
