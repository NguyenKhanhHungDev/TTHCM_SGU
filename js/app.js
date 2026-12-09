/* Interactive SGU TTHCM Exam Paper Simulator Engine */
(function () {
  "use strict";

  const LETTERS = ["a", "b", "c", "d"];
  const STORAGE_PROFILE = "tthcm_sgu_profile_v1";
  const STORAGE_HISTORY = "tthcm_sgu_history_v1";

  const state = {
    currentExam: null,
    mode: "exam", // "exam" | "practice"
    submitted: false,
    // answers[questionId] = { current: number|null, discarded: Set<number>, reselected: Set<number> }
    answers: {},
    essayText: "",
    rubricChecked: {},
    timerSeconds: 0,
    timerRunning: false,
    timerInterval: null,
    startedAt: null
  };

  // DOM References
  const el = {
    examSelector: document.getElementById("exam-selector"),
    btnRandomExam: document.getElementById("btn-random-exam"),
    modeExam: document.getElementById("mode-exam"),
    modePractice: document.getElementById("mode-practice"),
    timerPill: document.getElementById("timer-pill"),
    timerDisplay: document.getElementById("timer-display"),
    btnTimerToggle: document.getElementById("btn-timer-toggle"),
    progressBadge: document.getElementById("progress-badge"),
    btnHistory: document.getElementById("btn-history"),
    btnPrint: document.getElementById("btn-print"),
    btnSubmit: document.getElementById("btn-submit"),

    resultBanner: document.getElementById("result-banner"),
    resTotal: document.getElementById("res-total"),
    resP1: document.getElementById("res-p1"),
    resP1Count: document.getElementById("res-p1-count"),
    resP2: document.getElementById("res-p2"),
    resP2Count: document.getElementById("res-p2-count"),
    resP3: document.getElementById("res-p3"),
    btnJumpRubric: document.getElementById("btn-jump-rubric"),
    btnRetry: document.getElementById("btn-retry"),

    sheetExamType: document.getElementById("sheet-exam-type"),
    sheetDuration: document.getElementById("sheet-duration"),
    sheetExamCode: document.getElementById("sheet-exam-code"),
    sheetExamTag: document.getElementById("sheet-exam-tag"),
    cbctComment: document.getElementById("cbct-comment"),
    studentName: document.getElementById("student-name"),
    studentId: document.getElementById("student-id"),

    answerMatrix: document.getElementById("answer-matrix"),
    part1Questions: document.getElementById("part1-questions"),
    part2Readings: document.getElementById("part2-readings"),
    essayPrompt: document.getElementById("essay-prompt"),
    essayLimitNote: document.getElementById("essay-limit-note"),
    wordCounter: document.getElementById("word-counter"),
    essayTextarea: document.getElementById("essay-textarea"),
    essayGuide: document.getElementById("essay-guide"),
    essayRubricScore: document.getElementById("essay-rubric-score"),
    rubricChecklist: document.getElementById("rubric-checklist"),
    essayOutlineList: document.getElementById("essay-outline-list"),
    essaySampleText: document.getElementById("essay-sample-text"),

    historyModal: document.getElementById("history-modal"),
    historyList: document.getElementById("history-list"),
    btnCloseHistory: document.getElementById("btn-close-history"),
    btnCloseHistory2: document.getElementById("btn-close-history-2"),
    btnClearHistory: document.getElementById("btn-clear-history"),

    confirmModal: document.getElementById("confirm-modal"),
    confirmMessage: document.getElementById("confirm-message"),
    btnCancelSubmit: document.getElementById("btn-cancel-submit"),
    btnConfirmSubmit: document.getElementById("btn-confirm-submit")
  };

  function formatScore(num) {
    return num.toFixed(2).replace(".", ",");
  }

  function formatPtsShort(num) {
    return String(num).replace(".", ",") + "đ";
  }

  function countWords(text) {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function getAllMcqQuestions(exam) {
    const list = [];
    exam.part1.forEach((q) => list.push(q));
    exam.part2.forEach((r) => r.questions.forEach((q) => list.push(q)));
    return list;
  }

  // ============================================================
  // PROFILE & HISTORY PERSISTENCE
  // ============================================================
  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.name) el.studentName.value = p.name;
      if (p.studentId) el.studentId.value = p.studentId;
    } catch (_) {
      /* ignore */
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(
        STORAGE_PROFILE,
        JSON.stringify({
          name: el.studentName.value.trim(),
          studentId: el.studentId.value.trim()
        })
      );
    } catch (_) {
      /* ignore */
    }
  }

  function getHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistoryRecord(record) {
    try {
      const history = getHistory();
      history.unshift(record);
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history.slice(0, 30)));
    } catch (_) {
      /* ignore */
    }
  }

  function updateLatestHistoryEssayScore(essayPts, totalPts) {
    try {
      const history = getHistory();
      if (!history.length) return;
      history[0].p3Score = essayPts;
      history[0].totalScore = totalPts;
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
    } catch (_) {
      /* ignore */
    }
  }

  // ============================================================
  // TIMER
  // ============================================================
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
  }

  function renderTimer() {
    const mins = Math.floor(state.timerSeconds / 60);
    const secs = state.timerSeconds % 60;
    el.timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    el.timerPill.classList.toggle("is-warning", state.mode === "exam" && !state.submitted && state.timerSeconds <= 300);
    el.timerPill.classList.toggle("is-paused", state.mode === "exam" && !state.submitted && !state.timerRunning);
    el.btnTimerToggle.textContent = state.timerRunning ? "Tạm dừng" : "Tiếp tục";
    el.timerPill.hidden = state.mode === "practice";
  }

  function startTimer() {
    stopTimer();
    if (state.mode !== "exam" || state.submitted) {
      renderTimer();
      return;
    }
    state.timerRunning = true;
    renderTimer();
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds -= 1;
        renderTimer();
      } else {
        stopTimer();
        submitExam(true);
      }
    }, 1000);
  }

  // ============================================================
  // AUTHENTIC SGU ANSWER MARKING STATE MACHINE
  // ============================================================
  function selectOption(questionId, optionIndex) {
    if (state.submitted && state.mode === "exam") return;

    if (!state.answers[questionId]) {
      state.answers[questionId] = {
        current: null,
        discarded: new Set(),
        reselected: new Set()
      };
    }

    const entry = state.answers[questionId];
    if (entry.current === optionIndex) return;

    if (state.mode === "exam") {
      // Authentic SGU rule: changing an answer circles out the previous box;
      // re-picking a previously circled-out box fills the box solid black.
      if (entry.current !== null) {
        entry.discarded.add(entry.current);
        entry.reselected.delete(entry.current);
      }
      if (entry.discarded.has(optionIndex)) {
        entry.discarded.delete(optionIndex);
        entry.reselected.add(optionIndex);
      }
    } else {
      entry.discarded.clear();
      entry.reselected.clear();
    }

    entry.current = optionIndex;

    syncQuestionUI(questionId);
    updateProgressBadge();
  }

  // ============================================================
  // RENDERING THE AUTHENTIC SGU EXAM SHEET
  // ============================================================
  function populateSelector(selectedId) {
    el.examSelector.innerHTML = "";
    window.TTHCM_DATA.EXAMS.forEach((ex) => {
      const opt = document.createElement("option");
      opt.value = ex.id;
      opt.textContent = ex.name;
      el.examSelector.appendChild(opt);
    });

    if (state.currentExam && !window.TTHCM_DATA.EXAMS.some((e) => e.id === state.currentExam.id)) {
      const opt = document.createElement("option");
      opt.value = state.currentExam.id;
      opt.textContent = state.currentExam.name;
      el.examSelector.appendChild(opt);
    }

    if (selectedId) {
      el.examSelector.value = selectedId;
    }
  }

  function renderAnswerMatrix() {
    const exam = state.currentExam;
    const p1Count = exam.part1.length;
    const rCount = exam.part2.length;
    const rows = Math.max(p1Count, rCount);

    let html = `
      <tbody>
        <tr>
          <th colspan="19">
            PHẦN TRẢ LỜI CỦA THÍ SINH
            <span class="answer-table__instruction">
              (đánh dấu × vào đáp án đúng, bỏ ô đã chọn thì khoanh tròn, chọn lại ô đã chọn thì tô đen cả ô)
            </span>
          </th>
          <th rowspan="4" style="width: 74px;">Chữ kí<br />CBCT</th>
        </tr>
        <tr>
          <th colspan="5">Phần 1: TNKQ</th>
          <th colspan="13">Phần 2: Bài đọc</th>
          <th rowspan="${rows + 3}" style="width: 82px; font-weight: 600;">
            Phần 3: Tự luận<br />
            <span style="font-weight: 400; font-size: 11px;">(Thí sinh làm bài luận trực tiếp trên tờ giấy thi)</span>
          </th>
        </tr>
        <tr>
          <th rowspan="2" class="grid-qnum">Câu</th>
          <th rowspan="2">a</th>
          <th rowspan="2">b</th>
          <th rowspan="2">c</th>
          <th rowspan="2">d</th>
          <th rowspan="2" class="grid-qnum">Bài</th>
          <th colspan="4">Câu 1</th>
          <th colspan="4">Câu 2</th>
          <th colspan="4">Câu 3</th>
        </tr>
        <tr>
          <th>a</th><th>b</th><th>c</th><th>d</th>
          <th>a</th><th>b</th><th>c</th><th>d</th>
          <th>a</th><th>b</th><th>c</th><th>d</th>
        </tr>
    `;

    for (let i = 0; i < rows; i++) {
      const p1Q = exam.part1[i] || null;
      const reading = exam.part2[i] || null;

      html += "<tr>";
      if (p1Q) {
        html += `<td class="grid-qnum">${i + 1}</td>`;
        for (let opt = 0; opt < 4; opt++) {
          html += `<td class="grid-choice-cell" data-grid-qid="${p1Q.id}" data-opt="${opt}" role="button" tabindex="0" aria-label="Phần 1 Câu ${i + 1} đáp án ${LETTERS[opt]}"></td>`;
        }
      } else {
        html += `<td class="grid-qnum"></td><td></td><td></td><td></td><td></td>`;
      }

      if (reading) {
        html += `<td class="grid-qnum">Bài đọc ${i + 1}</td>`;
        reading.questions.forEach((rq, rqIdx) => {
          for (let opt = 0; opt < 4; opt++) {
            html += `<td class="grid-choice-cell" data-grid-qid="${rq.id}" data-opt="${opt}" role="button" tabindex="0" aria-label="Bài đọc ${i + 1} Câu ${rqIdx + 1} đáp án ${LETTERS[opt]}"></td>`;
          }
        });
      } else {
        html += `<td class="grid-qnum"></td>` + "<td></td>".repeat(12);
      }

      if (i === 0) {
        html += `<td rowspan="${rows}"></td>`;
      }
      html += "</tr>";
    }

    html += `
        <tr>
          <th colspan="19">PHẦN GHI CỦA CÁN BỘ CHẤM THI</th>
          <th rowspan="2">TỔNG<br />ĐIỂM</th>
        </tr>
        <tr>
          <td class="grid-qnum">Số câu đúng</td>
          <td colspan="4" class="grid-score-red" id="matrix-p1-correct"></td>
          <td colspan="13" class="grid-score-red" id="matrix-p2-correct"></td>
          <td class="grid-score-red" id="matrix-p3-label">TL</td>
        </tr>
        <tr>
          <td class="grid-qnum">Điểm</td>
          <td colspan="4" class="grid-score-red" id="matrix-p1-score"></td>
          <td colspan="13" class="grid-score-red" id="matrix-p2-score"></td>
          <td class="grid-score-red" id="matrix-p3-score"></td>
          <td class="grid-total-score" id="matrix-total-score"></td>
        </tr>
      </tbody>
    `;

    el.answerMatrix.innerHTML = html;

    el.answerMatrix.querySelectorAll(".grid-choice-cell").forEach((cell) => {
      const handlePick = () => {
        const qid = cell.dataset.gridQid;
        const opt = Number(cell.dataset.opt);
        selectOption(qid, opt);
      };
      cell.addEventListener("click", handlePick);
      cell.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          handlePick();
        }
      });
    });
  }

  function createQuestionBlock(q, displayNumber, showPts) {
    const block = document.createElement("div");
    block.className = "question-block";
    block.dataset.qid = q.id;

    const maxLen = Math.max(...q.options.map((o) => o.length));
    const singleCol = maxLen > 52;

    const ptsText = showPts ? ` <span class="question-stem__pts">(${formatPtsShort(q.pts)})</span>` : "";
    const chapterBadge = q.chapter ? `<span class="chapter-pill" data-chapter-badge hidden>${q.chapter}</span>` : "";

    let optionsHtml = "";
    q.options.forEach((optText, idx) => {
      const inputId = `${q.id}-opt-${idx}`;
      optionsHtml += `
        <label class="option-item" for="${inputId}" data-opt-index="${idx}">
          <input type="radio" id="${inputId}" name="${q.id}" value="${idx}" />
          <span><span class="option-letter">${LETTERS[idx]})</span> ${optText}</span>
        </label>
      `;
    });

    block.innerHTML = `
      <p class="question-stem">
        <span class="question-stem__num">Câu ${displayNumber}:</span>${ptsText} ${q.question} ${chapterBadge}
      </p>
      <div class="options-grid ${singleCol ? "is-single-col" : ""}">
        ${optionsHtml}
      </div>
      <div class="explanation-box" data-explanation hidden>
        <strong>Đáp án đúng: ${LETTERS[q.answer].toUpperCase()}.</strong> ${q.explanation}
      </div>
    `;

    block.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        selectOption(q.id, Number(radio.value));
      });
    });

    return block;
  }

  function renderQuestions() {
    const exam = state.currentExam;

    // Part 1
    el.part1Questions.innerHTML = "";
    exam.part1.forEach((q, idx) => {
      el.part1Questions.appendChild(createQuestionBlock(q, idx + 1, false));
    });

    // Part 2
    el.part2Readings.innerHTML = "";
    exam.part2.forEach((reading) => {
      const card = document.createElement("div");
      card.className = "reading-card";

      const p = document.createElement("p");
      p.className = "reading-card__passage";
      p.innerHTML = `<span class="reading-card__label">${reading.title}:</span> ${reading.passage}`;
      card.appendChild(p);

      const qList = document.createElement("div");
      qList.className = "question-list";
      reading.questions.forEach((q, qIdx) => {
        qList.appendChild(createQuestionBlock(q, qIdx + 1, true));
      });
      card.appendChild(qList);

      el.part2Readings.appendChild(card);
    });

    // Part 3
    el.essayPrompt.textContent = exam.part3.prompt;
    el.essayLimitNote.textContent = `Giới hạn khuyến nghị: tối đa ${exam.part3.wordLimit} từ`;
    el.essayTextarea.value = state.essayText;
    updateWordCounter();

    // Essay Guide & Rubric
    el.rubricChecklist.innerHTML = "";
    window.TTHCM_DATA.ESSAY_RUBRIC.forEach((item) => {
      const label = document.createElement("label");
      label.className = "rubric-item";
      label.innerHTML = `
        <input type="checkbox" data-rubric-id="${item.id}" ${state.rubricChecked[item.id] ? "checked" : ""} />
        <span><span class="rubric-item__pts">+${formatPtsShort(item.pts)}</span> — ${item.label}</span>
      `;
      label.querySelector("input").addEventListener("change", (ev) => {
        state.rubricChecked[item.id] = ev.target.checked;
        recalculateScoresUI(true);
      });
      el.rubricChecklist.appendChild(label);
    });

    el.essayOutlineList.innerHTML = "";
    exam.part3.outline.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      el.essayOutlineList.appendChild(li);
    });

    el.essaySampleText.textContent = exam.part3.sample;
  }

  function syncQuestionUI(questionId) {
    const exam = state.currentExam;
    const allQs = getAllMcqQuestions(exam);
    const q = allQs.find((item) => item.id === questionId);
    if (!q) return;

    const entry = state.answers[questionId] || {
      current: null,
      discarded: new Set(),
      reselected: new Set()
    };

    const showFeedback = state.submitted || (state.mode === "practice" && entry.current !== null);

    // 1. Update question block
    const block = document.querySelector(`.question-block[data-qid="${questionId}"]`);
    if (block) {
      block.classList.remove("is-graded-correct", "is-graded-wrong");
      if (showFeedback) {
        if (entry.current === q.answer) {
          block.classList.add("is-graded-correct");
        } else {
          block.classList.add("is-graded-wrong");
        }
      }

      const badge = block.querySelector("[data-chapter-badge]");
      if (badge) badge.hidden = !showFeedback;

      const exp = block.querySelector("[data-explanation]");
      if (exp) exp.hidden = !showFeedback;

      block.querySelectorAll(".option-item").forEach((optEl) => {
        const idx = Number(optEl.dataset.optIndex);
        const radio = optEl.querySelector('input[type="radio"]');
        radio.checked = entry.current === idx;
        radio.disabled = state.submitted && state.mode === "exam";

        optEl.classList.remove("is-selected", "is-correct", "is-wrong");
        if (showFeedback) {
          if (idx === q.answer) {
            optEl.classList.add("is-correct");
          } else if (entry.current === idx) {
            optEl.classList.add("is-wrong");
          }
        } else if (entry.current === idx) {
          optEl.classList.add("is-selected");
        }
      });
    }

    // 2. Update SGU Answer Matrix cells
    const cells = el.answerMatrix.querySelectorAll(`.grid-choice-cell[data-grid-qid="${questionId}"]`);
    cells.forEach((cell) => {
      const idx = Number(cell.dataset.opt);
      cell.classList.remove("is-selected", "is-discarded", "is-reselected", "is-correct-cell", "is-wrong-cell");
      cell.textContent = "";

      if (entry.current === idx) {
        if (entry.reselected.has(idx)) {
          cell.classList.add("is-reselected");
          cell.textContent = "×";
        } else {
          cell.classList.add("is-selected");
          cell.textContent = "×";
        }
      } else if (entry.discarded.has(idx)) {
        cell.classList.add("is-discarded");
        cell.textContent = "×";
      }

      if (showFeedback) {
        if (idx === q.answer) {
          cell.classList.add("is-correct-cell");
          if (entry.current !== idx) cell.textContent = "✓";
        } else if (entry.current === idx) {
          cell.classList.add("is-wrong-cell");
        }
      }
    });
  }

  function updateProgressBadge() {
    const allQs = getAllMcqQuestions(state.currentExam);
    let answered = 0;
    allQs.forEach((q) => {
      if (state.answers[q.id] && state.answers[q.id].current !== null) answered += 1;
    });
    el.progressBadge.textContent = `${answered}/${allQs.length} câu TN`;
  }

  function updateWordCounter() {
    const limit = state.currentExam ? state.currentExam.part3.wordLimit : 250;
    const words = countWords(el.essayTextarea.value);
    el.wordCounter.textContent = `${words} / ${limit} từ`;
    el.wordCounter.classList.remove("is-good", "is-over");
    if (words > limit + 15) {
      el.wordCounter.classList.add("is-over");
    } else if (words >= 120) {
      el.wordCounter.classList.add("is-good");
    }
  }

  // ============================================================
  // GRADING & SCORING
  // ============================================================
  function computeScores() {
    const exam = state.currentExam;
    let p1Correct = 0;
    let p1Pts = 0;
    exam.part1.forEach((q) => {
      if (state.answers[q.id] && state.answers[q.id].current === q.answer) {
        p1Correct += 1;
        p1Pts += q.pts;
      }
    });

    let p2Correct = 0;
    let p2Total = 0;
    let p2Pts = 0;
    exam.part2.forEach((r) => {
      r.questions.forEach((q) => {
        p2Total += 1;
        if (state.answers[q.id] && state.answers[q.id].current === q.answer) {
          p2Correct += 1;
          p2Pts += q.pts;
        }
      });
    });

    let p3Pts = 0;
    window.TTHCM_DATA.ESSAY_RUBRIC.forEach((item) => {
      if (state.rubricChecked[item.id]) p3Pts += item.pts;
    });

    const totalPts = Math.min(10, p1Pts + p2Pts + p3Pts);
    return {
      p1Correct,
      p1Total: exam.part1.length,
      p1Pts,
      p2Correct,
      p2Total,
      p2Pts,
      p3Pts,
      totalPts
    };
  }

  function recalculateScoresUI(updateHistory) {
    const s = computeScores();

    el.resP1.textContent = formatScore(s.p1Pts);
    el.resP1Count.textContent = `${s.p1Correct}/${s.p1Total} đúng`;
    el.resP2.textContent = formatScore(s.p2Pts);
    el.resP2Count.textContent = `${s.p2Correct}/${s.p2Total} đúng`;
    el.resP3.textContent = formatScore(s.p3Pts);
    el.resTotal.textContent = formatScore(s.totalPts);
    el.essayRubricScore.textContent = formatScore(s.p3Pts);

    const mP1C = document.getElementById("matrix-p1-correct");
    const mP2C = document.getElementById("matrix-p2-correct");
    const mP1S = document.getElementById("matrix-p1-score");
    const mP2S = document.getElementById("matrix-p2-score");
    const mP3S = document.getElementById("matrix-p3-score");
    const mTot = document.getElementById("matrix-total-score");

    if (state.submitted) {
      if (mP1C) mP1C.textContent = `${s.p1Correct}/${s.p1Total}`;
      if (mP2C) mP2C.textContent = `${s.p2Correct}/${s.p2Total}`;
      if (mP1S) mP1S.textContent = formatScore(s.p1Pts);
      if (mP2S) mP2S.textContent = formatScore(s.p2Pts);
      if (mP3S) mP3S.textContent = formatScore(s.p3Pts);
      if (mTot) mTot.textContent = formatScore(s.totalPts);

      const mcqTotal = s.p1Pts + s.p2Pts;
      el.cbctComment.hidden = false;
      el.cbctComment.innerHTML =
        `ĐÃ CHẤM TRẮC NGHIỆM: ${formatScore(mcqTotal)} / 7,50đ<br>` +
        `Tự luận (tự chấm): ${formatScore(s.p3Pts)} / 2,50đ`;

      if (updateHistory) {
        updateLatestHistoryEssayScore(s.p3Pts, s.totalPts);
      }
    }
  }

  function submitExam(autoByTimeout) {
    if (state.submitted) return;
    stopTimer();
    state.submitted = true;

    const allQs = getAllMcqQuestions(state.currentExam);
    allQs.forEach((q) => syncQuestionUI(q.id));

    el.resultBanner.hidden = false;
    el.essayGuide.hidden = false;
    el.btnSubmit.textContent = "Đã nộp bài";
    el.btnSubmit.disabled = true;

    recalculateScoresUI(false);

    const s = computeScores();
    const elapsedSec = state.startedAt
      ? Math.max(1, Math.round((Date.now() - state.startedAt) / 1000))
      : 0;

    saveHistoryRecord({
      examName: state.currentExam.name,
      examCode: state.currentExam.code,
      mode: state.mode,
      date: new Date().toLocaleString("vi-VN"),
      elapsedSec,
      p1Correct: s.p1Correct,
      p1Total: s.p1Total,
      p2Correct: s.p2Correct,
      p2Total: s.p2Total,
      mcqScore: s.p1Pts + s.p2Pts,
      p3Score: s.p3Pts,
      totalScore: s.totalPts,
      autoByTimeout: Boolean(autoByTimeout)
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ============================================================
  // LOAD EXAM & MODE SWITCHING
  // ============================================================
  function loadExam(examObj) {
    stopTimer();
    state.currentExam = examObj;
    state.submitted = false;
    state.answers = {};
    state.essayText = "";
    state.rubricChecked = {};
    state.timerSeconds = examObj.durationMinutes * 60;
    state.startedAt = Date.now();

    populateSelector(examObj.id);

    el.sheetExamType.textContent = examObj.headerTitle;
    el.sheetDuration.textContent = `${examObj.durationMinutes} phút`;
    el.sheetExamCode.textContent = examObj.code;
    el.sheetExamTag.textContent = examObj.tag;

    el.cbctComment.hidden = true;
    el.cbctComment.innerHTML = "";
    el.resultBanner.hidden = true;
    el.essayGuide.hidden = state.mode !== "practice";
    el.btnSubmit.textContent = "Nộp bài";
    el.btnSubmit.disabled = false;

    renderAnswerMatrix();
    renderQuestions();
    updateProgressBadge();
    recalculateScoresUI(false);

    if (state.mode === "exam") {
      startTimer();
    } else {
      renderTimer();
    }
  }

  function setMode(newMode) {
    if (state.mode === newMode) return;
    state.mode = newMode;
    el.modeExam.classList.toggle("is-active", newMode === "exam");
    el.modePractice.classList.toggle("is-active", newMode === "practice");

    el.essayGuide.hidden = !(state.submitted || newMode === "practice");

    if (newMode === "practice") {
      stopTimer();
      renderTimer();
    } else if (!state.submitted) {
      startTimer();
    }

    getAllMcqQuestions(state.currentExam).forEach((q) => syncQuestionUI(q.id));
  }

  // ============================================================
  // MODALS
  // ============================================================
  function openHistoryModal() {
    const history = getHistory();
    if (!history.length) {
      el.historyList.innerHTML = `<p style="color: var(--color-ink-muted); margin: 0;">Chưa có lịch sử làm bài. Hãy hoàn thành và nộp một đề để lưu kết quả.</p>`;
    } else {
      el.historyList.innerHTML = history
        .map((h) => {
          const mins = Math.floor(h.elapsedSec / 60);
          const secs = h.elapsedSec % 60;
          const timeStr = `${mins}p ${String(secs).padStart(2, "0")}s`;
          return `
            <div class="history-item">
              <div>
                <div class="history-item__title">${h.examName}</div>
                <div class="history-item__meta">
                  ${h.date} · TNKQ: ${h.p1Correct}/${h.p1Total} · Đọc hiểu: ${h.p2Correct}/${h.p2Total} · Thời gian: ${timeStr}
                </div>
              </div>
              <div class="history-item__score">${formatScore(h.totalScore)} / 10</div>
            </div>
          `;
        })
        .join("");
    }
    el.historyModal.hidden = false;
  }

  function openConfirmSubmit() {
    if (state.submitted) return;
    const allQs = getAllMcqQuestions(state.currentExam);
    const unanswered = allQs.filter((q) => !state.answers[q.id] || state.answers[q.id].current === null).length;
    const words = countWords(el.essayTextarea.value);

    const notes = [];
    if (unanswered > 0) notes.push(`còn <strong>${unanswered}/${allQs.length}</strong> câu trắc nghiệm chưa chọn`);
    if (words === 0) notes.push("chưa viết <strong>Phần 3 (Tự luận)</strong>");

    if (notes.length) {
      el.confirmMessage.innerHTML = `Bạn ${notes.join(" và ")}. Bạn vẫn muốn nộp bài và xem đáp án ngay chứ?`;
    } else {
      el.confirmMessage.innerHTML = `Bạn đã hoàn thành toàn bộ <strong>${allQs.length} câu trắc nghiệm</strong> và viết <strong>${words} từ</strong> cho phần tự luận. Xác nhận nộp bài để chấm điểm?`;
    }

    el.confirmModal.hidden = false;
  }

  // ============================================================
  // EVENTS & INIT
  // ============================================================
  el.examSelector.addEventListener("change", () => {
    const found = window.TTHCM_DATA.EXAMS.find((e) => e.id === el.examSelector.value);
    if (found) loadExam(found);
  });

  el.btnRandomExam.addEventListener("click", () => {
    const randomExam = window.TTHCM_DATA.generateRandomFinalExam();
    loadExam(randomExam);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.modeExam.addEventListener("click", () => setMode("exam"));
  el.modePractice.addEventListener("click", () => setMode("practice"));

  el.btnTimerToggle.addEventListener("click", () => {
    if (state.submitted || state.mode !== "exam") return;
    if (state.timerRunning) {
      stopTimer();
      renderTimer();
    } else {
      startTimer();
    }
  });

  el.studentName.addEventListener("input", saveProfile);
  el.studentId.addEventListener("input", saveProfile);

  el.essayTextarea.addEventListener("input", () => {
    state.essayText = el.essayTextarea.value;
    updateWordCounter();
  });

  el.btnSubmit.addEventListener("click", openConfirmSubmit);
  el.btnCancelSubmit.addEventListener("click", () => {
    el.confirmModal.hidden = true;
  });
  el.btnConfirmSubmit.addEventListener("click", () => {
    el.confirmModal.hidden = true;
    submitExam(false);
  });

  el.btnRetry.addEventListener("click", () => {
    loadExam(state.currentExam);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.btnJumpRubric.addEventListener("click", () => {
    el.essayGuide.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  el.btnPrint.addEventListener("click", () => window.print());

  el.btnHistory.addEventListener("click", openHistoryModal);
  el.btnCloseHistory.addEventListener("click", () => {
    el.historyModal.hidden = true;
  });
  el.btnCloseHistory2.addEventListener("click", () => {
    el.historyModal.hidden = true;
  });
  el.btnClearHistory.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_HISTORY);
    openHistoryModal();
  });

  // Close modals on backdrop click or Escape key
  [el.historyModal, el.confirmModal].forEach((modal) => {
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      el.historyModal.hidden = true;
      el.confirmModal.hidden = true;
    }
  });

  // Boot
  loadProfile();
  loadExam(window.TTHCM_DATA.EXAMS[0]);
})();
