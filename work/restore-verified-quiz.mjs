import fs from 'node:fs';
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('O banco inicial reúne perguntas, opções e imagens extraídas dos PDFs do IMT. O filtro da categoria B e os gabaritos ainda estão em validação. Perguntas sem resposta confirmada não serão contadas como certas ou erradas.', 'O teste usa 30 perguntas do IMT com resposta e explicação revistas. Há mais perguntas extraídas em preparação, mas só entram no teste depois de verificarmos o gabarito.');
html = html.replace('Vê logo a correção quando o gabarito está confirmado.', 'Vê logo se acertaste e lê uma explicação.');
html = html.replace('Cada tentativa escolhe 30 perguntas aleatórias do banco extraído dos PDFs do IMT. O filtro da categoria B é preliminar e as explicações estão desativadas; perguntas sem gabarito confirmado ficam como “por validar”.', 'Cada tentativa apresenta 30 perguntas com correção e explicação. As perguntas adicionais extraídas dos PDFs do IMT só serão incluídas depois de verificarmos as respostas.');
html = html.replace('Perguntas IMT · banco em validação', 'Perguntas IMT · Categoria B');
html = html.replace('<script src="questions-imt-candidates.js"></script>', '<script src="questions-imt-b.js"></script>');
fs.writeFileSync('index.html', html, 'utf8');

let script = fs.readFileSync('script.js', 'utf8');
script = script.replace("const SAVE_KEY = 'volante-active-test-v2';", "const SAVE_KEY = 'volante-active-test-v3';");
script = script.replace('saved?.version !== 2', 'saved?.version !== 3');
script = script.replace('version: 2,', 'version: 3,');
script = script.replace("feedback.append(document.createTextNode(isCorrect ? '✓ Correto.' : '✕ Errado. Resposta certa: ' + q.a[q.ok]));", `feedback.append(document.createTextNode(isCorrect ? '✓ Correto. ' : '✕ Errado. Resposta certa: ' + q.a[q.ok] + ' '));
    if (q.why) feedback.append(document.createTextNode(q.why));`);
script = script.replace(`: '<p class="right">Resposta certa: ' + question.a[question.ok] + '</p>';`, `: '<p class="right">Resposta certa: ' + question.a[question.ok] + '</p><p>' + (question.why || '') + '</p>';`);
script = script.replace(`return '<article class="reviewItem"><div class="small">' + (index + 1) + ' · ' + question.topic + '</div><h4>' + question.q + '</h4><p class="' + responseClass + '">A tua resposta: ' + selected + '</p>' + status + '</article>';`, `const answerSource = question.answerSource ? '<p><a href="' + question.answerSource + '" target="_blank" rel="noreferrer">Ver fonte legal ↗</a></p>' : '';
    return '<article class="reviewItem"><div class="small">' + (index + 1) + ' · ' + question.topic + '</div><h4>' + question.q + '</h4><p class="' + responseClass + '">A tua resposta: ' + selected + '</p>' + status + answerSource + '</article>';`);
script = script.replace('O banco está em fase inicial: algumas respostas ainda não têm gabarito confirmado. Essas perguntas aparecem na revisão como “em validação” e não entram na taxa de acertos.', 'Este simulado usa as 30 perguntas da seleção atual, com correção e explicações. As perguntas adicionais continuam em validação e serão integradas em novos lotes.');
fs.writeFileSync('script.js', script, 'utf8');

let doc = fs.readFileSync('BANCO-DE-PERGUNTAS.md', 'utf8');
doc = doc.replace('A aplicação sorteia 30 perguntas do banco candidato extraído dos PDFs oficiais, com imagens, cronómetro de 30 minutos e revisão final. As explicações estão ocultas nesta fase; perguntas sem gabarito não são contabilizadas como certas ou erradas.', 'A aplicação sorteia as 30 perguntas da seleção validada, com imagens, cronómetro de 30 minutos, correção, explicação e resultado de aprovação/reprovação.');
doc = doc.replace('`questions-imt-candidates.js`: banco candidato carregado pelo navegador, derivado da extração em lote.', '`questions-imt-b.js`: banco ativo de 30 perguntas com gabarito e explicação.');
doc = doc.replace('Os 3.912 registos são um filtro automático preliminar por categoria B, não um banco confirmado nem equivalente ao Bom Condutor. O teste sorteia perguntas deste conjunto.', 'Os 3.912 registos são um filtro automático preliminar por categoria B, não um banco confirmado nem equivalente ao Bom Condutor. O conjunto ainda não está ligado ao teste; só entra depois de validação de categoria e gabarito.');
fs.writeFileSync('BANCO-DE-PERGUNTAS.md', doc, 'utf8');
