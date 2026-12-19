import fs from 'node:fs';
let script = fs.readFileSync('script.js', 'utf8');
script = script.replace("const SAVE_KEY = 'volante-active-test-v1';", "const SAVE_KEY = 'volante-active-test-v2';");
script = script.replace('saved?.version !== 1', 'saved?.version !== 2');
script = script.replace('version: 1,', 'version: 2,');
const renderStart = script.indexOf('function render(){');
const chooseStart = script.indexOf('function choose(', renderStart);
if (renderStart < 0 || chooseStart < 0) throw new Error('Não encontrei render()/choose().');
const renderCode = `function render() {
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
    feedback.append(document.createTextNode(isCorrect ? '✓ Correto.' : '✕ Errado. Resposta certa: ' + q.a[q.ok]));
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

`;
script = script.slice(0, renderStart) + renderCode + script.slice(chooseStart);
const finishStart = script.indexOf('function finish(');
const listenersStart = script.indexOf("$('start').onclick", finishStart);
if (finishStart < 0 || listenersStart < 0) throw new Error('Não encontrei finish()/listeners.');
const finishCode = `function finish(timeout = false) {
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
  $('result').innerHTML = '<div class="resulttop"><div><div class="eyebrow">' + (timeout ? 'Tempo terminado' : 'Treino concluído') + '</div><h2>' + title + '</h2><div class="resultdesc">' + resultDesc + ' · ' + Math.floor(elapsed / 60) + ' min ' + String(elapsed % 60).padStart(2, '0') + ' s de treino</div></div><div class="ring" style="--pct:' + pct + '%"><b>' + (gradedAnswers.length ? pct + '%' : '—') + '</b></div></div><div class="resultstats"><div class="stat"><b>' + correct + '</b><span>Certas</span></div><div class="stat"><b>' + wrong + '</b><span>Erradas</span></div><div class="stat"><b>' + pending + '</b><span>Por validar</span></div></div><div class="resultbuttons"><button class="primary" onclick="startNewTest()">Refazer com perguntas baralhadas <span>↻</span></button><button class="secondary" onclick="window.scrollTo({top:document.body.scrollHeight,behavior:\'smooth\'})">Rever respostas ↓</button></div><div class="reviewTitle"><h3>Revisão do teste</h3><span class="tag">' + (wrong + pending + unanswered) + ' para rever</span></div>' + qs.map((question, index) => {
    const selected = answers[index] === undefined ? 'Sem resposta' : question.a[answers[index]];
    const status = question.ok === null || question.ok === undefined
      ? '<p class="pending">Gabarito em validação; esta resposta não foi corrigida.</p>'
      : '<p class="right">Resposta certa: ' + question.a[question.ok] + '</p>';
    const responseClass = question.ok === null || question.ok === undefined ? 'pending' : answers[index] === question.ok ? 'right' : 'wrong';
    return '<article class="reviewItem"><div class="small">' + (index + 1) + ' · ' + question.topic + '</div><h4>' + question.q + '</h4><p class="' + responseClass + '">A tua resposta: ' + selected + '</p>' + status + '</article>';
  }).join('') + '<div class="notice">O banco está em fase inicial: algumas respostas ainda não têm gabarito confirmado. Essas perguntas aparecem na revisão como “em validação” e não entram na taxa de acertos.</div>';
}

`;
script = script.slice(0, finishStart) + finishCode + script.slice(listenersStart);
fs.writeFileSync('script.js', script, 'utf8');

let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('Este simulado tem 30 perguntas publicadas pelo IMT, com as opções e imagens dos PDFs oficiais. É uma seleção inicial para a categoria B; ainda não inclui o banco completo.', 'O banco inicial reúne perguntas, opções e imagens extraídas dos PDFs do IMT. As respostas ainda estão em validação: as que não têm gabarito confirmado não serão contadas como certas ou erradas.');
html = html.replace('Cada tentativa apresenta 30 perguntas e imagens dos PDFs oficiais do IMT. As respostas e explicações foram revistas com base no Código da Estrada. Esta é uma seleção inicial, não o banco completo.', 'Cada tentativa escolhe 30 perguntas aleatórias do banco extraído dos PDFs do IMT. As explicações estão desativadas nesta fase; perguntas sem gabarito confirmado ficam como “por validar”.');
html = html.replace('<div class="scoreline"><span>Erradas</span><b id="wrong">0</b></div>', '<div class="scoreline"><span>Erradas</span><b id="wrong">0</b></div><div class="scoreline"><span>Por validar</span><b id="pending">0</b></div>');
html = html.replace('<script src="questions-imt-b.js"></script>', '<script src="questions-imt-candidates.js"></script>');
fs.writeFileSync('index.html', html, 'utf8');
