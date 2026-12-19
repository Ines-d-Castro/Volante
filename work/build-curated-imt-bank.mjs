import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const raw = JSON.parse(await fs.readFile('./work/imt-raw-questions.json', 'utf8'));
const byId = new Map(raw.questions.map(question => [question.id, question]));
const CE = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const RST_B5 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/1998-169035729-182781668';
const RST_M1 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/1998-169035729-182781634';
const REG_TYRE = 'https://diariodarepublica.pt/dr/detalhe/decreto-regulamentar/7-1998-516913';
const curated = [
 ['imt-g1-p1-q1','a','A visão em túnel reduz a visão lateral/periférica. Por isso, a opção relativa à perda de visão lateral é a correta.',null,'Perceção e visão'],
 ['imt-g1-p1-q2','a','A ingestão de álcool pode reduzir o campo visual lateral do condutor.',null,'Perceção e visão'],
 ['imt-g1-p1-q3','a','O artigo 152.º do Código da Estrada obriga os condutores a submeter-se às provas previstas para deteção de álcool ou substâncias psicotrópicas.',CE,'Fiscalização e álcool'],
 ['imt-g1-p1-q4','a','O sinal B5 manda ceder passagem aos veículos que circulam em sentido contrário no estreitamento da faixa de rodagem.',RST_B5,'Cedência de passagem'],
 ['imt-g1-p1-q5','a','O sinal de cedência de passagem indica que devo reduzir a velocidade e ceder passagem aos veículos na via prioritária.',RST_B5,'Cedência de passagem'],
 ['imt-g2-p1-q2','a','É proibido estacionar quando o veículo impede o trânsito ou obriga os outros veículos a usar a parte da faixa destinada ao sentido contrário (artigo 50.º).',CE,'Paragem e estacionamento'],
 ['imt-g2-p1-q3','a','O artigo 49.º proíbe parar ou estacionar a menos de 5 m antes e 25 m depois dos sinais de paragem de transporte coletivo de passageiros.',CE,'Paragem e estacionamento'],
 ['imt-g5-p1-q2','c','À noite devo adaptar a velocidade à visibilidade e aumentar a distância de segurança.',CE,'Condução noturna'],
 ['imt-g5-p1-q4','c','Perante irregularidades no pavimento, devo adaptar a velocidade às condições da via (artigos 24.º e 25.º).',CE,'Velocidade e condições da via'],
 ['imt-g5-p1-q6','c','Com o piso molhado, devo adaptar a velocidade às condições de aderência, visibilidade e trânsito (artigos 24.º e 25.º).',CE,'Velocidade e condições da via'],
 ['imt-g7-p1-q5','a','A cedência de passagem à ambulância decorre da marcha de urgência devidamente assinalada (artigos 64.º e 65.º).',CE,'Veículos em serviço de urgência'],
 ['imt-g9-p1-q4','c','O estacionamento em segunda fila é proibido (artigo 50.º).',CE,'Paragem e estacionamento'],
 ['imt-g11-p1-q2','a','A via de aceleração permite ajustar a velocidade para entrar na via principal sem perigo ou embaraço (artigo 73.º).',CE,'Autoestrada'],
 ['imt-g11-p1-q3','b','O colete retrorrefletor permite que o condutor seja visto pelos outros utentes quando sai do veículo em caso de avaria ou acidente (artigo 88.º).',CE,'Segurança'],
 ['imt-g2-p2-q7','a','Fora das localidades, é proibido estacionar nas faixas de rodagem (artigo 49.º).',CE,'Paragem e estacionamento'],
 ['imt-g9-p1-q3','c','Os automóveis não podem circular sem os dispositivos de escape/silenciamento exigidos; o Código também proíbe a emissão de ruído acima dos limites legais (artigo 80.º).',CE,'Veículo e ruído'],
 ['imt-g12-p1-q4','c','É possível conduzir com segurança em condições atmosféricas desfavoráveis se adaptar a condução às condições existentes (artigos 24.º e 25.º).',CE,'Condições atmosféricas'],
 ['imt-g12-p1-q6','a','A inversão do sentido de marcha é proibida numa passagem de nível (artigo 45.º).',CE,'Passagem de nível'],
 ['imt-g12-p2-q4','a','É proibido estacionar em segunda fila (artigo 50.º).',CE,'Paragem e estacionamento'],
 ['imt-g12-p2-q6','a','O condutor pode verificar o nível do óleo, seguindo o procedimento correto indicado para o veículo.',null,'Manutenção do veículo'],
 ['imt-g12-p3-q2','c','A marcha lenta não pode causar embaraço injustificado aos restantes utentes da via (artigo 26.º).',CE,'Marcha lenta'],
 ['imt-g12-p3-q4','c','Os veículos em serviço urgente podem afastar-se de certas regras quando a missão o exige, mas devem respeitar as cautelas de segurança (artigos 64.º e 65.º).',CE,'Veículos em serviço de urgência'],
 ['imt-g4-p3-q2','c','Nos automóveis ligeiros, a altura mínima dos relevos principais dos pneus é 1,6 mm.',REG_TYRE,'Pneus'],
 ['imt-g4-p1-q7','c','Para a maioria dos condutores, considera-se condução sob influência de álcool a partir de 0,5 g/l (artigo 81.º).',CE,'Álcool'],
 ['imt-g4-p2-q4','b','Para um condutor não sujeito a limite especial, uma TAS de 0,9 g/l enquadra-se no intervalo de contraordenação muito grave (artigo 146.º).',CE,'Álcool e contraordenações'],
 ['imt-g7-p3-q3','a','O colete retrorrefletor é obrigatório quando o condutor sai do veículo para colocar o sinal de pré-sinalização de perigo (artigo 88.º).',CE,'Segurança'],
 ['imt-g9-p2-q3','a','O artigo 25.º manda moderar especialmente a velocidade nos locais assinalados com sinais de perigo.',CE,'Velocidade e sinalização'],
 ['imt-g5-p2-q3','b','Quando a bateria permite manutenção, deve completar-se o nível com água destilada, não com ácido ou líquido de arrefecimento.',null,'Manutenção do veículo'],
 ['imt-g9-p1-q7','c','É proibido parar ou estacionar em pontes (artigo 49.º).',CE,'Paragem e estacionamento'],
 ['imt-g2-p2-q1','a','O artigo 31.º determina que todos os condutores cedam passagem aos veículos que saiam de uma passagem de nível.',CE,'Cedência de passagem']
];

const outDir = path.resolve('./assets/imt');
await fs.mkdir(outDir, { recursive: true });
const questions = [];
for (const [id, correctOptionId, explanation, answerSource, topic] of curated) {
  const sourceQuestion = byId.get(id);
  if (!sourceQuestion) throw new Error(`Pergunta IMT em falta: ${id}`);
  const group = sourceQuestion.source.group;
  const page = sourceQuestion.source.page;
  const pdfPath = path.resolve(`./work/pdfs/imt-grupo-${group}-condutores.pdf`);
  const imageName = `${id}.png`;
  const imagePath = path.join(outDir, imageName);
  const region = sourceQuestion.imageRegionPt;
  const dpi = 144;
  const scale = dpi / 72;
  const args = [
    '-f', String(page), '-l', String(page), '-r', String(dpi), '-png', '-singlefile',
    '-x', String(Math.round(region.x * scale)),
    '-y', String(Math.round(region.yTop * scale)),
    '-W', String(Math.round(region.width * scale)),
    '-H', String(Math.round(region.height * scale)),
    pdfPath,
    imagePath.slice(0, -4)
  ];
  const crop = spawnSync('pdftoppm', args, { stdio: 'ignore' });
  if (crop.status !== 0) throw new Error(`Falhou o recorte de imagem ${id}`);
  questions.push({
    id,
    category: 'B',
    topic,
    prompt: sourceQuestion.prompt,
    options: sourceQuestion.options,
    correctOptionId,
    explanation,
    answerStatus: 'reviewed',
    questionSource: {
      publisher: 'IMT',
      title: sourceQuestion.source.title,
      group,
      page,
      url: sourceQuestion.source.url
    },
    answerSource: answerSource ? { publisher: 'Diário da República', url: answerSource } : null,
    image: `assets/imt/${imageName}`,
    imageAlt: `Imagem associada à pergunta ${id} no PDF oficial do IMT.`,
    imageCredit: `Imagem original do IMT — Grupo ${group}, página ${page}.`,
    checkedOn: '2026-12-17'
  });
}

const catalog = {
  schemaVersion: 1,
  category: 'B',
  status: 'initial-official-selection',
  description: '30 perguntas transcritas dos PDFs oficiais do IMT, com as opções originais e imagens recortadas das páginas correspondentes. A seleção é uma amostra inicial da categoria B, não o banco completo.',
  questions
};
await fs.writeFile('./questions.json', JSON.stringify(catalog, null, 2), 'utf8');
const runtimeBank = questions.map(question => ({
  id: question.id,
  topic: question.topic,
  q: question.prompt,
  a: question.options.map(option => option.text),
  ok: question.options.findIndex(option => option.id === question.correctOptionId),
  why: question.explanation,
  image: question.image,
  imageAlt: question.imageAlt,
  imageCredit: question.imageCredit,
  questionSource: question.questionSource.url,
  answerSource: question.answerSource?.url || undefined
}));
await fs.writeFile('./questions-imt-b.js', `window.VOLANTE_BANK = ${JSON.stringify(runtimeBank, null, 2)};\n`, 'utf8');
console.log(`Criadas ${questions.length} perguntas IMT e ${questions.length} recortes de imagem.`);
