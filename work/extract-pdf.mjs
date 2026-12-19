import fs from 'node:fs/promises';
import * as pdfjs from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';
const data = new Uint8Array(await fs.readFile('./work/pdfs/imt-grupo-1-condutores.pdf'));
const doc = await pdfjs.getDocument({data, disableFontFace:true, useSystemFonts:true}).promise;
const page = await doc.getPage(1);
const tc = await page.getTextContent();
console.log(JSON.stringify({pages:doc.numPages,items:tc.items.length,text:tc.items.map(x=>x.str).join(' ').slice(0,1800)},null,2));

