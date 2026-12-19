import fs from 'node:fs';
const p='BANCO-DE-PERGUNTAS.md';let d=fs.readFileSync(p,'utf8');
d=d.replace('A aplicação sorteia 30 perguntas entre as 54 perguntas atualmente validadas','A aplicação sorteia 30 perguntas entre as 81 perguntas atualmente validadas');
d=d.replace('`questions-imt-b.js`: banco ativo de 54 perguntas','`questions-imt-b.js`: banco ativo de 81 perguntas');
d=d.replace('54 candidatos têm resposta e explicação validadas nesta fase; os restantes continuam sem gabarito','81 candidatos têm resposta e explicação validadas nesta fase; os restantes continuam sem gabarito');
fs.writeFileSync(p,d,'utf8');
const c=JSON.parse(fs.readFileSync('work/imt-b-candidate-bank.json','utf8'));
const canonical=JSON.parse(fs.readFileSync('questions.json','utf8'));
console.log(JSON.stringify({candidateTotal:c.questions.length,validated:c.questions.filter(q=>q.answerStatus==='verified'||q.answerStatus==='reviewed').length,unverified:c.questions.filter(q=>q.correctOptionId===null).length,active:canonical.questions.length}));
