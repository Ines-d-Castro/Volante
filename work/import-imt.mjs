import fs from 'node:fs/promises';
import * as pdfjs from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';

const ROOT = './work/pdfs';
const records = [];

function groupLines(items) {
  const positioned = items
    .filter(item => item.str && item.str.trim())
    .map(item => ({ x: item.transform[4], y: item.transform[5], width: item.width || 0, text: item.str }));
  positioned.sort((a, b) => b.y - a.y || a.x - b.x);
  const groups = [];
  for (const item of positioned) {
    let line = groups.find(candidate => Math.abs(candidate.y - item.y) < 1.6);
    if (!line) {
      line = { y: item.y, x: item.x, parts: [] };
      groups.push(line);
    }
    line.x = Math.min(line.x, item.x);
    line.parts.push(item);
  }
  return groups.map(line => {
    line.parts.sort((a, b) => a.x - b.x);
    let text = '';
    let previousEnd = null;
    for (const part of line.parts) {
      const startsWithSpace = /^\s/.test(part.text);
      if (text && previousEnd !== null && part.x - previousEnd > 1.1 && !startsWithSpace && !/\s$/.test(text)) text += ' ';
      text += part.text;
      previousEnd = part.x + part.width;
    }
    return { y: line.y, x: line.x, text: text.replace(/\s+/g, ' ').trim() };
  }).sort((a, b) => b.y - a.y);
}

function parsePage(lines, group, pageNo, pageHeight) {
  const relevant = lines.filter(line => line.x >= 190 && line.x <= 260 && line.text);
  const questions = [];
  let current = null;
  for (const line of relevant) {
    const optionMatch = line.text.match(/^([a-d])\)\s*(.*)$/i);
    if (optionMatch) {
      if (!current) current = { promptLines: [], options: [], ys: [] };
      current.options.push({ id: optionMatch[1].toLowerCase(), text: optionMatch[2].trim() });
      current.ys.push(line.y);
      continue;
    }
    if (current?.options.length) {
      if (line.x >= 212) {
        current.options[current.options.length - 1].text += ` ${line.text}`;
        current.ys.push(line.y);
        continue;
      }
      if (current.promptLines.length && current.options.length >= 2) questions.push(current);
      current = { promptLines: [], options: [], ys: [] };
    }
    if (!current) current = { promptLines: [], options: [], ys: [] };
    current.promptLines.push(line.text);
    current.ys.push(line.y);
  }
  if (current?.promptLines.length && current.options.length >= 2) questions.push(current);

  const starts = questions.map(q => Math.max(...q.promptLines.map((_, i) => {
    // Prompt text lines are encountered before the first answer option.
    const promptCount = q.promptLines.length;
    return q.ys[i] ?? 0;
  })));
  const deltas = starts.slice(0, -1).map((y, i) => y - starts[i + 1]).filter(x => x > 30 && x < 180).sort((a, b) => a - b);
  const medianRow = deltas.length ? deltas[Math.floor(deltas.length / 2)] : 98;

  return questions.map((q, i) => {
    const prompt = q.promptLines.join(' ').replace(/\s+/g, ' ').trim();
    const startY = starts[i];
    const nextY = starts[i + 1] ?? startY - medianRow;
    const rowHeight = Math.max(50, Math.min(180, startY - nextY));
    return {
      id: `imt-g${group}-p${pageNo}-q${i + 1}`,
      categoryScope: group <= 12 ? 'A+B (needs B filter)' : 'heavy categories (needs filtering)',
      prompt,
      options: q.options.map(option => ({ id: option.id, text: option.text.replace(/\s+/g, ' ').trim() })),
      correctOptionId: null,
      explanation: null,
      answerStatus: 'unverified',
      source: {
        publisher: 'IMT',
        title: `Questões de Exames de Condutores — Grupo ${group}`,
        group,
        page: pageNo,
        url: `https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/Condutores/PerguntasExames/Documents/rel_${group}_condutores.pdf#page=${pageNo}`
      },
      imageRegionPt: {
        x: 36,
        yTop: Math.max(0, pageHeight - (startY + 9)),
        width: 148,
        height: rowHeight
      }
    };
  });
}

for (let group = 1; group <= 14; group++) {
  const file = `${ROOT}/imt-grupo-${group}-condutores.pdf`;
  const data = new Uint8Array(await fs.readFile(file));
  const document = await pdfjs.getDocument({ data, disableFontFace: true, useSystemFonts: true }).promise;
  for (let pageNo = 1; pageNo <= document.numPages; pageNo++) {
    const page = await document.getPage(pageNo);
    const content = await page.getTextContent();
    records.push(...parsePage(groupLines(content.items), group, pageNo, page.view[3]));
  }
  console.log(`Grupo ${group}: ${document.numPages} páginas processadas.`);
}
const output = {
  schemaVersion: 1,
  status: 'raw-import-unverified',
  note: 'Importação de texto/opções dos PDFs públicos do IMT. O gabarito oficial não está marcado nos PDFs; nenhum item deste ficheiro deve entrar em correção automática sem validação jurídica e filtragem por categoria.',
  totalParsed: records.length,
  questions: records
};
await fs.writeFile('./work/imt-raw-questions.json', JSON.stringify(output));
console.log(`Total importado: ${records.length}`);

