/* ==========================================================================
   topics/learn-skills/assets/quiz.js
   Reusable retrieval-practice quiz component for learn-skills lessons.
   ========================================================================== */
(function () {
  function initQuiz(root) {
    const raw = root.getAttribute("data-quiz");
    if (!raw) return;

    let questions;
    try {
      questions = JSON.parse(raw);
    } catch (err) {
      root.textContent = "Quiz configuration error.";
      return;
    }

    const state = {
      answered: new Map(),
      correctCount: 0,
    };

    function render() {
      root.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "quiz-wrapper";

      questions.forEach((q, qIdx) => {
        const card = document.createElement("div");
        card.className = "quiz-question";

        const prompt = document.createElement("div");
        prompt.className = "quiz-prompt";
        prompt.textContent = `${qIdx + 1}. ${q.prompt}`;
        card.appendChild(prompt);

        const optionsBox = document.createElement("div");
        optionsBox.className = "quiz-options";

        const feedback = document.createElement("div");
        feedback.className = "quiz-feedback";

        q.options.forEach((optText, optIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-option";
          btn.textContent = optText;

          btn.addEventListener("click", () => {
            if (state.answered.has(qIdx)) return;
            state.answered.set(qIdx, optIdx);
            const isCorrect = optIdx === q.correctIndex;
            if (isCorrect) state.correctCount += 1;

            const siblings = optionsBox.querySelectorAll(".quiz-option");
            siblings.forEach((s, idx) => {
              s.disabled = true;
              if (idx === q.correctIndex) s.classList.add("is-correct");
              else if (idx === optIdx) s.classList.add("is-wrong");
            });

            feedback.textContent = isCorrect
              ? `Correct — ${q.explanation}`
              : `Not quite — ${q.explanation}`;
            feedback.classList.add("is-visible");
            updateScore();
          });

          optionsBox.appendChild(btn);
        });

        card.appendChild(optionsBox);
        card.appendChild(feedback);
        wrapper.appendChild(card);
      });

      const footer = document.createElement("div");
      footer.className = "quiz-footer";

      const scoreEl = document.createElement("div");
      scoreEl.className = "quiz-score";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn";
      resetBtn.textContent = "Reset Quiz";
      resetBtn.addEventListener("click", () => {
        state.answered.clear();
        state.correctCount = 0;
        render();
      });

      function updateScore() {
        scoreEl.textContent = `Score: ${state.correctCount} / ${questions.length} (${state.answered.size} answered)`;
      }

      updateScore();
      footer.appendChild(scoreEl);
      footer.appendChild(resetBtn);
      wrapper.appendChild(footer);
      root.appendChild(wrapper);
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-quiz]").forEach(initQuiz);
  });
})();
