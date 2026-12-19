const bank = window.VOLANTE_BANK;

const SAVE_KEY = 'volante-active-test-v3';
let qs = [];
let answers = {};
let pos = 0;
let seconds = 1800;
let tick = null;
let locked = false;
let isPaused = false;
let finished = false;
const $ = id => document.getElementById(id);

function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Lê um teste guardado; elimina dados incompletos ou de uma versão antiga.
function readSavedTest() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (saved?.version !== 3 || !Array.isArray(saved.qs) || saved.qs.length !== 30 ||
        !saved.answers || !Number.isFinite(saved.seconds) || saved.seconds <= 0) return null;
    return saved;
  } catch {
    return null;
  }
}

// Guarda perguntas, respostas, posição e segundos restantes no próprio navegador.
function saveProgress() {
  if (qs.length !== 30 || finished || seconds <= 0) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      version: 3,
      qs,
      answers,
      pos,
      seconds
    }));
  } catch {
    // O teste continua a funcionar mesmo se o navegador bloquear o armazenamento local.
  }
}

function updateStartButton() {
  const button = $('start');
  if (!button) return;
  button.innerHTML = readSavedTest()
    ? 'Retomar teste <span>↻</span>'
    : 'Começar treino <span>→</span>';
}

function showQuiz() {
  $('home').classList.add('hide');
  document.querySelector('.side').classList.add('hide');
  $('result').classList.add('hide');
  $('quiz').classList.remove('hide');
}

function loadSavedTest(saved) {
  qs = saved.qs;
  answers = saved.answers;
  pos = Math.min(Math.max(0, saved.pos || 0), qs.length - 1);
  seconds = saved.seconds;
  finished = false;
  isPaused = true;
}

function startNewTest() {
  clearInterval(tick);
  tick = null;
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  qs = shuffle(bank).slice(0, 30).map(question => ({
    ...question,
    choices: shuffle(question.a.map((text, original) => ({ text, original })))
  }));
  answers = {};
  pos = 0;
  seconds = 1800;
  locked = false;
  isPaused = false;
  finished = false;
  $('pause-banner').classList.add('hide');
  $('quiz').classList.remove('paused');
  showQuiz();
  render();
  runTimer();
}

// O botão inicial retoma um teste guardado; sem teste guardado, começa um novo.
function beginOrResume() {
  if (qs.length === 30 && isPaused && !finished) {
    showQuiz();
    resumeTest();
    return;
  }
  const saved = readSavedTest();
  if (saved) {
    loadSavedTest(saved);
    showQuiz();
    render();
    resumeTest();
    return;
  }
  startNewTest();
}

function updateTimer() {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const remainingSeconds = String(seconds % 60).padStart(2, '0');
  $('timer').textContent = minutes + ':' + remainingSeconds;
  $('timer').classList.toggle('warn', seconds < 300);
}

function runTimer() {
  clearInterval(tick);
  updateTimer();
  tick = setInterval(() => {
    if (isPaused || document.hidden) return;
    seconds -= 1;
    updateTimer();
    saveProgress();
    if (seconds <= 0) finish(true);
  }, 1000);
}

// Para o relógio e grava o estado antes de sair da página ou mudar de separador.
function pauseTest(showMessage = false) {
  if (qs.length !== 30 || finished) return;
  clearInterval(tick);
  tick = null;
  isPaused = true;
  $('quiz').classList.add('paused');
  saveProgress();
  if (showMessage && !$('quiz').classList.contains('hide')) {
    $('pause-banner').classList.remove('hide');
  }
  updateStartButton();
}

function resumeTest() {
  if (qs.length !== 30 || finished) {
    beginOrResume();
    return;
  }
  isPaused = false;
  $('pause-banner').classList.add('hide');
  $('quiz').classList.remove('paused');
  updateTimer();
  saveProgress();
  runTimer();
}

function goHome(event) {
  event?.preventDefault();
  if (!$('quiz').classList.contains('hide')) pauseTest(false);
  $('quiz').classList.add('hide');
  $('result').classList.add('hide');
  $('home').classList.remove('hide');
  document.querySelector('.side').classList.remove('hide');
  $('pause-banner').classList.add('hide');
  updateStartButton();
  try { history.replaceState(null, '', '#home'); } catch {}
}

function handleVisibilityChange() {
  if (document.hidden) {
    if (!$('quiz').classList.contains('hide')) pauseTest(false);
  } else if (isPaused && !$('quiz').classList.contains('hide')) {
    $('pause-banner').classList.remove('hide');
  }
}

function render() {
  const q = qs[pos];
  locked = Object.hasOwn(answers, pos);
  $('topic').textContent = 'Pergunta IMT · ' + q.topic;
  $('prompt').textContent = q.q;

  const media = $('question-image');
  media.replaceChildren();
  if (q.image) {
    const figure = document.createElement('figure');
    figure.className = 'question-figure';
    const img = document.createElement('img');
    img.src = q.image;
    img.alt = q.imageAlt || '';
    const caption = document.createElement('figcaption');
    caption.textContent = q.imageCredit || 'Imagem publicada pelo IMT.';
    if (q.questionSource) {
      const sourceLink = document.createElement('a');
      sourceLink.href = q.questionSource;
      sourceLink.target = '_blank';
      sourceLink.rel = 'noreferrer';
      sourceLink.textContent = ' Ver PDF do IMT ↗';
      caption.append(sourceLink);
    }
    figure.append(img, caption);
    media.append(figure);
    media.classList.remove('hide');
  } else {
    media.classList.add('hide');
  }

  $('qcount').textContent = (pos + 1) + ' / ' + qs.length;
  $('bar').style.width = (pos / qs.length * 100) + '%';
  $('answers').replaceChildren();
  q.choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.className = 'answer';
    const letter = document.createElement('span');
    letter.className = 'letter';
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement('span');
    text.textContent = choice.text;
    button.append(letter, text);
    button.onclick = () => choose(choice.original);
    if (locked) {
      button.disabled = true;
      if (q.ok !== null && q.ok !== undefined && choice.original === q.ok) button.classList.add('correct');
      if (q.ok !== null && q.ok !== undefined && answers[pos] === choice.original && choice.original !== q.ok) button.classList.add('wrong');
      if ((q.ok === null || q.ok === undefined) && answers[pos] === choice.original) button.classList.add('selected');
    }
    $('answers').append(button);
  });

  const feedback = $('explain');
  feedback.replaceChildren();
  if (locked && (q.ok === null || q.ok === undefined)) {
    feedback.className = 'explain pending';
    feedback.textContent = 'Gabarito em validação. A tua resposta ficou guardada, mas não será contada como certa ou errada.';
  } else if (locked) {
    const isCorrect = answers[pos] === q.ok;
    feedback.className = 'explain ' + (isCorrect ? 'good' : 'bad');
    feedback.append(document.createTextNode(isCorrect ? '✓ Correto. ' : '✕ Errado. Resposta certa: ' + q.a[q.ok] + ' '));
    if (q.why) feedback.append(document.createTextNode(q.why));
    if (q.answerSource) {
      const legalLink = document.createElement('a');
      legalLink.href = q.answerSource;
      legalLink.target = '_blank';
      legalLink.rel = 'noreferrer';
      legalLink.textContent = ' Ver fonte legal ↗';
      feedback.append(legalLink);
    }
  } else {
    feedback.className = 'hide';
  }

  $('next').classList.toggle('hide', !locked);
  $('skip').classList.toggle('hide', locked);
  $('next').textContent = pos === qs.length - 1 ? 'Ver resultados →' : 'Próxima pergunta →';
  $('answered').textContent = Object.keys(answers).length + ' / ' + qs.length;
  const gradedAnswers = Object.entries(answers).filter(([index]) => qs[index].ok !== null && qs[index].ok !== undefined);
  const rightCount = gradedAnswers.filter(([index, answer]) => answer === qs[index].ok).length;
  const wrongCount = gradedAnswers.length - rightCount;
  const pendingCount = Object.keys(answers).length - gradedAnswers.length;
  $('right').textContent = rightCount;
  $('wrong').textContent = wrongCount;
  $('pending').textContent = pendingCount;
  $('dots').innerHTML = qs.map((question, index) => {
    const answered = Object.hasOwn(answers, index);
    const isGraded = question.ok !== null && question.ok !== undefined;
    const resultClass = !answered ? '' : !isGraded ? 'pending' : answers[index] === question.ok ? 'ok' : 'no';
    return '<button class="dot ' + (index === pos ? 'active ' : '') + resultClass + '" onclick="jump(' + index + ')">' + (index + 1) + '</button>';
  }).join('');
}

function choose(i){if(locked||isPaused)return;answers[pos]=i;saveProgress();render()}function jump(i){if(isPaused)return;pos=i;saveProgress();render()}function next(){if(isPaused)return;if(pos<qs.length-1){pos++;saveProgress();render()}else finish()}function skip(){if(isPaused)return;if(pos<qs.length-1){pos++;saveProgress();render()}else finish()}function finish(timeout = false) {
  clearInterval(tick);
  tick = null;
  finished = true;
  isPaused = false;
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  $('pause-banner').classList.add('hide');
  $('quiz').classList.remove('paused');
  $('quiz').classList.add('hide');

  const gradedAnswers = Object.entries(answers).filter(([index]) => qs[index].ok !== null && qs[index].ok !== undefined);
  const correct = gradedAnswers.filter(([index, answer]) => answer === qs[index].ok).length;
  const wrong = gradedAnswers.length - correct;
  const pending = Object.keys(answers).length - gradedAnswers.length;
  const unanswered = qs.length - Object.keys(answers).length;
  const pct = gradedAnswers.length ? Math.round(correct / gradedAnswers.length * 100) : 0;
  const fullyGraded = gradedAnswers.length === qs.length;
  const title = fullyGraded ? (correct >= 27 ? 'Simulado aprovado!' : 'Continua a treinar.') : 'Resultado parcial';
  const resultDesc = correct + ' certas e ' + wrong + ' erradas entre ' + gradedAnswers.length + ' corrigidas · ' + pending + ' por validar · ' + unanswered + ' sem resposta';
  const elapsed = 1800 - seconds;

  $('result').classList.remove('hide');
  $('result').innerHTML = '<div class="resulttop"><div><div class="eyebrow">' + (timeout ? 'Tempo terminado' : 'Treino concluído') + '</div><h2>' + title + '</h2><div class="resultdesc">' + resultDesc + ' · ' + Math.floor(elapsed / 60) + ' min ' + String(elapsed % 60).padStart(2, '0') + ' s de treino</div></div><div class="ring" style="--pct:' + pct + '%"><b>' + (gradedAnswers.length ? pct + '%' : '—') + '</b></div></div><div class="resultstats"><div class="stat"><b>' + correct + '</b><span>Certas</span></div><div class="stat"><b>' + wrong + '</b><span>Erradas</span></div><div class="stat"><b>' + pending + '</b><span>Por validar</span></div></div><div class="resultbuttons"><button class="primary" onclick="startNewTest()">Refazer com perguntas baralhadas <span>↻</span></button><button class="secondary" onclick="window.scrollTo(0,document.body.scrollHeight)">Rever respostas ↓</button></div><div class="reviewTitle"><h3>Revisão do teste</h3><span class="tag">' + (wrong + pending + unanswered) + ' para rever</span></div>' + qs.map((question, index) => {
    const selected = answers[index] === undefined ? 'Sem resposta' : question.a[answers[index]];
    const status = question.ok === null || question.ok === undefined
      ? '<p class="pending">Gabarito em validação; esta resposta não foi corrigida.</p>'
      : '<p class="right">Resposta certa: ' + question.a[question.ok] + '</p><p>' + (question.why || '') + '</p>';
    const responseClass = question.ok === null || question.ok === undefined ? 'pending' : answers[index] === question.ok ? 'right' : 'wrong';
    const answerSource = question.answerSource ? '<p><a href="' + question.answerSource + '" target="_blank" rel="noreferrer">Ver fonte legal ↗</a></p>' : '';
    return '<article class="reviewItem"><div class="small">' + (index + 1) + ' · ' + question.topic + '</div><h4>' + question.q + '</h4><p class="' + responseClass + '">A tua resposta: ' + selected + '</p>' + status + answerSource + '</article>';
  }).join('') + '<div class="notice">Este simulado usa as 30 perguntas da seleção atual, com correção e explicações. As perguntas adicionais continuam em validação e serão integradas em novos lotes.</div>';
}

$('start').onclick=beginOrResume;$('next').onclick=next;$('skip').onclick=skip;$('home-link').addEventListener('click',goHome);$('resume-test').onclick=resumeTest;document.addEventListener('visibilitychange',handleVisibilityChange);window.addEventListener('pagehide',()=>{if(!$('quiz').classList.contains('hide'))pauseTest(false)});window.addEventListener('pageshow',()=>{if(isPaused&&!$('quiz').classList.contains('hide'))$('pause-banner').classList.remove('hide')});updateStartButton();




