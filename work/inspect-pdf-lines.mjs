import fs from 'node:fs/promises';
import * as pdfjs from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';
const data=new Uint8Array(await fs.readFile('./work/pdfs/imt-grupo-1-condutores.pdf'));
const doc=await pdfjs.getDocument({data,disableFontFace:true,useSystemFonts:true}).promise;
const page=await doc.getPage(1);const tc=await page.getTextContent();
const lines=new Map();for(const x of tc.items){const y=Math.round(x.transform[5]*2)/2;const arr=lines.get(y)||[];arr.push({x:Math.round(x.transform[4]),s:x.str});lines.set(y,arr)}
for(const y of [...lines.keys()].sort((a,b)=>b-a)){const arr=lines.get(y).sort((a,b)=>a.x-b.x);console.log(y,arr.map(x=>`${x.x}:${x.s}`).join(' | '))}


