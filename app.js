// ==================== UTILITAIRES ====================

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ==================== ÉTAT GLOBAL ====================

const QUIZ_SIZE = 42;
const TOTAL_TIME = 50 * 60; // secondes

let questions = []; // 40 questions mélangées (avec leurs options mélangées)
let currentIndex = 0;
let answers = {}; // { questionIndex: { chosenText, correct } }
let submitted = {}; // { questionIndex: true }
let timerInterval = null;
let timeLeft = TOTAL_TIME;

// ==================== INITIALISATION ====================

function initQuiz() {
	const btnNext = document.getElementById('btn-next');
	btnNext.textContent = 'Suivant →';
	btnNext.disabled = false;
	btnNext.onclick = null;
    // Choisir 40 questions aléatoirement parmi les 42
    const selected = shuffle(ALL_QUESTIONS);

    // Mélanger les options de chaque question
    questions = selected.map(q => ({
        ...q,
        options: shuffle(q.options)
    }));

    currentIndex = 0;
    answers = {};
    submitted = {};
    timeLeft = TOTAL_TIME;

    document.getElementById('total-q').textContent = QUIZ_SIZE;
    document.getElementById('live-total').textContent = '0';
    document.getElementById('live-score').textContent = '0';

    renderQuestion();
    startTimer();
}

// ==================== TIMER ====================

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    const el = document.getElementById('timer-display');
    el.textContent = `${m}:${s}`;
    el.className = '';
    if (timeLeft <= 300) el.classList.add('danger');
    else if (timeLeft <= 600) el.classList.add('warning');
}

// ==================== RENDU D'UNE QUESTION ====================

function renderQuestion() {
    const q = questions[currentIndex];
    const idx = currentIndex;

    // Numéro et texte
    document.getElementById('question-number').textContent = `Question ${idx + 1}`;
    document.getElementById('question-text').textContent = q.text;
    document.getElementById('current-q').textContent = idx + 1;

    // Barre de progression
    const pct = ((idx) / QUIZ_SIZE) * 100;
    document.getElementById('progress-bar-fill').style.width = pct + '%';

    // Boutons d'options
    const panel = document.getElementById('options-panel');
    panel.innerHTML = '';

    const isSubmitted = submitted[idx] === true;
    const chosen = answers[idx]?.chosenText ?? null;

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.disabled = isSubmitted;

        if (isSubmitted) {
            if (opt.correct) btn.classList.add('reveal');
            if (opt.text === chosen) {
                btn.classList.add(opt.correct ? 'correct' : 'wrong');
            }
        } else if (opt.text === chosen) {
            btn.classList.add('selected');
        }

        if (!isSubmitted) {
            btn.addEventListener('click', () => selectOption(opt.text));
        }
        panel.appendChild(btn);
    });

    // Boutons de navigation
    document.getElementById('btn-prev').disabled = (idx === 0);
    document.getElementById('btn-next').disabled = (idx === QUIZ_SIZE - 1);

    const btnSubmit = document.getElementById('btn-submit');
    btnSubmit.disabled = isSubmitted || !answers[idx];

    // Verdict
    if (isSubmitted) {
        showVerdict(idx);
    } else {
        hideVerdict();
    }

    // Score live
    updateLiveScore();
}

function selectOption(text) {
    const idx = currentIndex;
    if (submitted[idx]) return;

    answers[idx] = {
        chosenText: text
    };

    // Mettre à jour l'affichage des boutons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.textContent === text);
    });

    document.getElementById('btn-submit').disabled = false;
}

// ==================== SOUMISSION ====================

function submitAnswer() {
    const idx = currentIndex;
    if (submitted[idx] || !answers[idx]) return;

    const q = questions[idx];
    const chosenText = answers[idx].chosenText;
    const correct = q.options.find(o => o.text === chosenText)?.correct ?? false;

    answers[idx].correct = correct;
    submitted[idx] = true;

    document.getElementById('btn-submit').disabled = true;

    // Colorer les boutons
    document.querySelectorAll('.option-btn').forEach(btn => {
        const opt = q.options.find(o => o.text === btn.textContent);
        btn.disabled = true;
        if (opt?.correct) btn.classList.add('reveal');
        if (btn.textContent === chosenText) {
            btn.classList.add(opt?.correct ? 'correct' : 'wrong');
        }
    });

    showVerdict(idx);
    updateLiveScore();
	// Si c'est la dernière question, remplacer le bouton Suivant par "Terminer"
	if (idx === QUIZ_SIZE - 1){
		  const btnNext = document.getElementById('btn-next');
		  btnNext.textContent = 'Terminer le quiz →';
		  btnNext.disabled = false;
		  btnNext.onclick = () => endQuiz();
	}
}

// ==================== VERDICT ====================

function showVerdict(idx) {
    const q = questions[idx];
    const chosenText = answers[idx]?.chosenText;
    const correct = answers[idx]?.correct;
    const correctOpt = q.options.find(o => o.correct);

    const box = document.getElementById('verdict-box');
    const header = document.getElementById('verdict-header');
    const body = document.getElementById('verdict-body');

    box.classList.remove('hidden');

    if (correct) {
        header.className = 'verdict-header ok';
        header.textContent = '✅ Bonne réponse !';
    } else {
        header.className = 'verdict-header ko';
        header.textContent = `❌ Mauvaise réponse. La bonne réponse était : « ${correctOpt.text} »`;
    }

    // Explication de la bonne réponse
    let html = `<p><strong>Pourquoi ?</strong> ${q.explanation}</p>`;

    // Pourquoi les autres sont fausses
    if (q.wrongExplanations) {
        const wrongKeys = Object.keys(q.wrongExplanations);
        if (wrongKeys.length > 0) {
            html += `<p><strong>Pourquoi les autres propositions sont incorrectes :</strong></p>`;
            wrongKeys.forEach(key => {
                if (key !== chosenText || !correct) {
                    html += `<p>• <em>${key}</em> : ${q.wrongExplanations[key]}</p>`;
                }
            });
        }
    }

    // Référence
    if (q.reference) {
        html += `<div class="ref-block">📖 <strong>Référence :</strong> ${q.reference}</div>`;
    }

    body.innerHTML = html;
}

function hideVerdict() {
    document.getElementById('verdict-box').classList.add('hidden');
}

// ==================== SCORE ====================

function updateLiveScore() {
    const nbSubmitted = Object.keys(submitted).length;
    const nbCorrect = Object.values(answers).filter(a => a.correct).length;
    document.getElementById('live-score').textContent = nbCorrect;
    document.getElementById('live-total').textContent = nbSubmitted;
}

// ==================== FIN DU QUIZ ====================

function endQuiz() {
    clearInterval(timerInterval);

    const nbCorrect = Object.values(answers).filter(a => a.correct).length;
    const total = QUIZ_SIZE;
    const pct = Math.round((nbCorrect / total) * 100);

    showScreen('screen-results');

    document.getElementById('result-score-display').textContent = `${nbCorrect} / ${total}`;

    let mention = '',
        cls = '';
    if (pct >= 90) {
        mention = '🏆 Excellent !';
        cls = 'mention-excellent';
    } else if (pct >= 75) {
        mention = '👍 Bien';
        cls = 'mention-bien';
    } else if (pct >= 60) {
        mention = '📘 Passable';
        cls = 'mention-passable';
    } else {
        mention = '📕 À retravailler';
        cls = 'mention-insuffisant';
    }

    const mentionEl = document.getElementById('result-mention');
    mentionEl.textContent = mention;
    mentionEl.className = `result-mention ${cls}`;

    const nbSkipped = total - Object.keys(answers).length;
    document.getElementById('result-breakdown').innerHTML = `
    <strong>Détail :</strong><br>
    ✅ Bonnes réponses : ${nbCorrect}<br>
    ❌ Mauvaises réponses : ${Object.keys(answers).length - nbCorrect}<br>
    ⏭️ Questions non répondues : ${nbSkipped}<br>
    📊 Score : ${pct} %
  `;
  // Détail chiffré
  document.getElementById('result-breakdown').innerHTML = `
    <strong>Détail :</strong><br>
    ✅ Bonnes réponses : ${nbCorrect}<br>
    ❌ Mauvaises réponses : ${Object.keys(answers).length - nbCorrect}<br>
    ⏭️ Questions non répondues : ${nbSkipped}<br>
    📊 Score : ${pct} %
  `;

  // Questions ratées
  const wrongQuestions = questions.filter((q, i) => answers[i] && !answers[i].correct);

  let wrongHTML = '';
  if (wrongQuestions.length === 0) {
    wrongHTML = '<p style="color:var(--vert); font-weight:600;">🎉 Aucune erreur !</p>';
  } else {
    wrongHTML = wrongQuestions.map(q => {
      const idx = questions.indexOf(q);
      const chosenText = answers[idx]?.chosenText;
      const optionsHTML = q.options.map(opt => `
        <div style="
          padding: 10px 14px;
          margin-bottom: 8px;
          border-radius: 8px;
          border: 2px solid ${opt.correct ? 'var(--vert)' : (opt.text === chosenText ? 'var(--rouge)' : 'var(--gris-bord)')};
          background: ${opt.correct ? '#e8f5e9' : (opt.text === chosenText ? '#ffebee' : 'var(--blanc)')};
          color: ${opt.correct ? 'var(--vert)' : (opt.text === chosenText ? 'var(--rouge)' : 'var(--texte)')};
          font-weight: ${(opt.correct || opt.text === chosenText) ? '600' : '400'};
        ">${opt.correct ? '✅ ' : (opt.text === chosenText ? '❌ ' : '')}${opt.text}</div>
      `).join('');

      return `
        <div style="background:var(--blanc); border-radius:10px; box-shadow:var(--ombre); padding:24px 28px; margin-bottom:20px; border-left:5px solid var(--rouge);">
          <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--rouge); margin-bottom:10px;">Question ${idx + 1}</div>
          <p style="margin-bottom:16px; line-height:1.7;">${q.text}</p>
          ${optionsHTML}
        </div>
      `;
    }).join('');
  }

  document.getElementById('result-wrong-questions').innerHTML = wrongHTML;
}

// ==================== NAVIGATION ENTRE ÉCRANS ====================

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ==================== ÉVÉNEMENTS ====================

document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('screen-quiz');
    initQuiz();
});

document.getElementById('btn-submit').addEventListener('click', submitAnswer);

document.getElementById('btn-prev').addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
});

document.getElementById('btn-next').addEventListener('click', () => {
    if (currentIndex < QUIZ_SIZE - 1) {
        currentIndex++;
        renderQuestion();
    }
});

document.getElementById('btn-restart').addEventListener('click', () => {
    showScreen('screen-welcome');
});

document.getElementById('btn-view-all').addEventListener('click', () => {
    const container = document.getElementById('all-questions-list');
    container.innerHTML = '';

    ALL_QUESTIONS.forEach((q, i) => {
        let optionsHTML = q.options.map(opt => `
      <div style="
        padding: 10px 14px;
        margin-bottom: 8px;
        border-radius: 8px;
        border: 2px solid ${opt.correct ? 'var(--vert)' : 'var(--gris-bord)'};
        background: ${opt.correct ? '#e8f5e9' : 'var(--blanc)'};
        color: ${opt.correct ? 'var(--vert)' : 'var(--texte)'};
        font-weight: ${opt.correct ? '600' : '400'};
      ">${opt.correct ? '✅ ' : ''}${opt.text}</div>
    `).join('');

        container.innerHTML += `
      <div style="background:var(--blanc); border-radius:10px; box-shadow:var(--ombre); padding:24px 28px; margin-bottom:20px; border-left:5px solid var(--bleu);">
        <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--bleu-clair); margin-bottom:10px;">Question ${i + 1}</div>
        <p style="margin-bottom:16px; line-height:1.7;">${q.text}</p>
        ${optionsHTML}
      </div>
    `;
    });

    showScreen('screen-all-questions');
});

document.getElementById('btn-back-welcome').addEventListener('click', () => {
    showScreen('screen-welcome');
});

document.getElementById('btn-back-welcome-2').addEventListener('click', () => {
    showScreen('screen-welcome');
});