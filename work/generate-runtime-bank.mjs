import fs from 'node:fs';
const source = JSON.parse(fs.readFileSync('work/imt-b-candidate-bank.json', 'utf8'));
const questions = source.questions.map((q) => ({
  id: q.id,
  topic: `Grupo IMT ${q.questionSource.group}`,
  q: q.prompt,
  a: q.options.map((option) => option.text),
  ok: q.correctOptionId == null ? null : q.options.findIndex((option) => option.id === q.correctOptionId),
  why: '',
  image: q.image ?? null,
  imageAlt: `Imagem da pergunta no PDF oficial do IMT, grupo ${q.questionSource.group}, página ${q.questionSource.page}.`,
  imageCredit: `Imagem do IMT — Grupo ${q.questionSource.group}, página ${q.questionSource.page}.`,
  questionSource: q.questionSource.url,
  answerSource: q.answerSource?.url ?? null
}));
fs.writeFileSync('questions-imt-candidates.js', `window.VOLANTE_BANK = ${JSON.stringify(questions)};\n`, 'utf8');
console.log(`Banco pronto: ${questions.length} perguntas.`);
