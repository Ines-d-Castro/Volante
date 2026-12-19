import fs from 'node:fs';
let script = fs.readFileSync('script.js', 'utf8');
script = script.replace('qs = shuffle(bank).map(question => ({', 'qs = shuffle(bank).slice(0, 30).map(question => ({');
fs.writeFileSync('script.js', script, 'utf8');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('Descobre logo se acertaste e porquê.', 'Vê logo a correção quando o gabarito está confirmado.');
html = html.replace('Perguntas IMT · Categoria B', 'Perguntas IMT · banco em validação');
fs.writeFileSync('index.html', html, 'utf8');
let css = fs.readFileSync('styles.css', 'utf8');
css += `\n\n/* Estados neutros enquanto o gabarito de uma pergunta está em validação. */
.answer.selected {
  border-color: #9caa78;
  background: #f3f5e8;
}
.explain.pending,
.pending {
  color: #7a6331;
}
.explain.pending {
  background: #fbf5df;
  border: 1px solid #e8ddb7;
  border-radius: 12px;
  padding: 14px 16px;
}
.dot.pending {
  color: #70591e;
  background: #f4e9bd;
}
`;
fs.writeFileSync('styles.css', css, 'utf8');
