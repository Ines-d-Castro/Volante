import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const ce15 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116041966';
const ce18 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116041969';
const ce24 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043178';
const ce61 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043228';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const bridge = 'https://diariodarepublica.pt/dr/detalhe/decreto-lei/288-a-1999-152709';
const imt = 'https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/Condutores/PerguntasExames/Documents/rel_1_condutores.pdf';
const imtTech = 'https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/Condutores/PerguntasExames/Documents/rel_10_condutores.pdf#page=24';
const reviewed = {
  'imt-g1-p22-q4': ['b', 'As crianças são utilizadores vulneráveis. A menor estatura e a possibilidade de comportamento imprevisível exigem atenção especial e velocidade adequada. CE, artigos 1.º e 24.º; Manual do Ensino da Condução do IMT.', ce24],
  'imt-g1-p22-q5': ['b', 'Perante o animal, devo reduzir a velocidade, estar pronto a parar e só usar um sinal sonoro breve se houver perigo iminente. CE, artigos 22.º e 24.º.', ce24],
  'imt-g1-p22-q6': ['b', 'Não posso ultrapassar imediatamente antes nem sobre uma passagem assinalada para peões. CE, artigo 41.º, n.º 1, alínea d).', ce],
  'imt-g1-p22-q7': ['b', 'A existência de duas vias no mesmo sentido não elimina a proibição de ultrapassar imediatamente antes ou sobre uma passagem assinalada para peões. CE, artigo 41.º, n.os 1, alínea d), e 3.', ce],
  'imt-g1-p23-q1': ['a', 'A opção adequada é alertar o peão com um toque breve e circular devagar, passando apenas quando houver espaço seguro. O sinal sonoro só é permitido nos casos do artigo 22.º; as luzes de perigo não autorizam uma passagem insegura. CE, artigos 22.º e 24.º.', ce],
  'imt-g1-p23-q2': ['b', 'A afirmação é falsa: o Código não proíbe sempre a ultrapassagem em túneis. A manobra continua dependente da sinalização, visibilidade, largura e segurança do local; a velocidade deve ser moderada. CE, artigos 24.º, 25.º e 41.º.', ce],
  'imt-g1-p23-q3': ['a', 'A imagem mostra circulação noturna, pelo que são obrigatórias as luzes regulamentares. Ao seguir outro veículo a menos de 100 m, usam-se as luzes de cruzamento. CE, artigo 61.º, n.º 1, alínea b).', ce61],
  'imt-g1-p23-q4': ['b', 'A marca longitudinal contínua visível na imagem não pode ser pisada nem transposta para efetuar a ultrapassagem. RST, artigo 60.º; CE, artigo 146.º, alínea o).', rst],
  'imt-g1-p23-q5': ['a', 'A condução defensiva exige atenção especial aos peões, que são utilizadores vulneráveis. CE, artigos 1.º e 24.º.', ce24],
  'imt-g1-p23-q6': ['b', 'Não devo iniciar uma mudança de direção quando ela cria perigo ou embaraço para o trânsito; a fila e a posição dos outros veículos tornam a manobra inadequada nesta imagem. CE, artigo 35.º.', ce],
  'imt-g1-p23-q7': ['a', 'O nevoeiro reduz a visibilidade. Devo adaptar a velocidade às condições ambientais e conseguir parar no espaço livre e visível à minha frente. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p24-q1': ['b', 'A presença de peões junto à via exige atenção e velocidade adequada; a imagem não impõe uma paragem imediata se não houver necessidade de evitar perigo. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p24-q2': ['b', 'O peão deve usar a berma ou, quando não exista, transitar pelo lado esquerdo da faixa de rodagem, de frente para os veículos, salvo exceções legais. Na imagem segue pelo lado direito. CE, artigos 99.º e 100.º.', ce],
  'imt-g1-p24-q3': ['b', 'Não. Com outros veículos à frente, não posso usar as luzes de estrada de modo a encandeá-los; devo usar as luzes de cruzamento nas situações previstas. CE, artigo 61.º, n.º 1, alínea b), e n.º 6.', ce61],
  'imt-g1-p24-q4': ['a', 'O vento pode aumentar a resistência ao avanço e alterar o consumo de combustível; o efeito depende da direção e intensidade. Fonte técnica: U.S. Department of Energy/EPA, fueleconomy.gov.', 'https://www.fueleconomy.gov/feg/pdfs/guides/FEG1977.pdf#page=4'],
  'imt-g1-p24-q5': ['b', 'Com chuva e visibilidade/adêrencia reduzidas, devo aumentar a distância de segurança e adaptar a velocidade. CE, artigos 18.º e 24.º.', ce18],
  'imt-g1-p24-q6': ['a', 'A chuva, a zona em obras e o tráfego são condições ambientais e de circulação desfavoráveis; devo moderar a velocidade. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p24-q7': ['b', 'A pressão deve ser verificada de preferência com os pneus frios, porque aumenta durante a utilização. Fonte técnica: Michelin Portugal; o IMT também publica esta pergunta no seu banco oficial.', 'https://www.michelin.pt/auto/conselhos/pressao-dos-pneus/encher-pneus'],
  'imt-g1-p25-q1': ['a', 'Certo. Condições atmosféricas desfavoráveis obrigam a adaptar a velocidade para conseguir conduzir e parar em segurança. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p25-q2': ['b', 'Um automóvel com peso bruto de 4500 kg é pesado: os ligeiros têm peso bruto até 3500 kg e lotação máxima de nove lugares, incluindo o condutor. CE, artigo 106.º, n.º 1.', ce],
  'imt-g1-p25-q3': ['b', 'A aquaplanagem pode ocorrer quando a velocidade não é adequada à água e às condições do piso. Pneus gastos podem agravar o risco, mas não são a única causa. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p25-q4': ['a', 'Sim. A imagem mostra chuva intensa e visibilidade reduzida; nestas condições são obrigatórias as luzes adequadas, incluindo as de cruzamento quando há veículos próximos à frente. CE, artigo 61.º, n.º 1, alínea b).', ce61],
  'imt-g1-p25-q5': ['b', 'Fora das localidades, o sinal sonoro breve pode ser usado nos casos previstos na lei, como avisar a intenção de ultrapassar ou em locais de visibilidade reduzida. Dentro das localidades, à noite, é substituído por sinais luminosos. CE, artigos 22.º e 23.º.', ce],
  'imt-g1-p25-q6': ['a', 'Certo. Em trânsito intenso em filas paralelas, não se deve mudar de fila para ultrapassar; o avanço mais rápido de uma fila não é considerado ultrapassagem. CE, artigos 15.º e 42.º.', ce15],
  'imt-g1-p25-q7': ['a', 'Sim. A imagem mostra emissão excessiva de fumo pelo veículo. O trânsito de veículos a motor que emitam fumos ou gases acima dos limites regulamentares é proibido. CE, artigo 79.º, n.º 1.', ce],
  'imt-g1-p26-q1': ['a', 'Na Ponte 25 de Abril aplica-se um regime especial: em caso de avaria, os ocupantes devem permanecer dentro do veículo, ou à sua frente se isso não for possível, e não o devem tentar deslocar. A pré-sinalização continua sujeita às regras aplicáveis. Decreto-Lei n.º 288-A/99, artigo 4.º, n.º 2; CE, artigo 88.º.', bridge],
  'imt-g1-p26-q3': ['a', 'Devo mandar reparar o sistema de escape. A circulação de veículos com ruído acima dos limites legais é proibida; desmontar o escape não resolve a infração nem mantém o veículo conforme. CE, artigo 80.º.', ce],
  'imt-g1-p26-q4': ['b', 'Travões que atuam de forma desigual no mesmo eixo podem puxar o veículo para um dos lados e alterar a trajetória. O IMT inclui este efeito nas matérias técnicas do exame; deve mandar verificar o sistema de travagem.', imtTech],
  'imt-g1-p26-q5': ['a', 'Em certas baterias convencionais com eletrólito acessível, repõe-se apenas a água destilada necessária para cobrir as placas, seguindo o nível indicado pelo fabricante; não se adiciona líquido de arrefecimento. Fonte técnica: questões de formação do IMT.', 'https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/Condutores/PerguntasExames/Documents/rel_2_CAM%27s.pdf#page=3']
};

const byId = new Map(candidate.questions.map((q) => [q.id, q]));
for (const [id, [letter, explanation, url]] of Object.entries(reviewed)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Pergunta ausente: ${id}`);
  q.correctOptionId = letter;
  q.explanation = explanation;
  q.answerStatus = 'verified';
  q.categoryStatus = 'reviewed-category-B';
  q.answerSource = {
    publisher: url.includes('fueleconomy.gov') ? 'U.S. Department of Energy / EPA' : url.includes('michelin.pt') ? 'Michelin Portugal' : url.includes('imt-ip.pt') ? 'IMT' : url.includes('288-a-1999') ? 'Diário da República' : 'Diário da República',
    url
  };
  q.answerCheckedOn = '2026-12-17';
}
fs.writeFileSync(candidatePath, JSON.stringify(candidate), 'utf8');

const canonicalPath = 'questions.json';
const canonical = JSON.parse(fs.readFileSync(canonicalPath, 'utf8'));
const existing = new Map(canonical.questions.map((q) => [q.id, q]));
for (const id of Object.keys(reviewed)) {
  const q = byId.get(id);
  const group = q.questionSource.group;
  const page = q.questionSource.page;
  existing.set(id, {
    id,
    category: 'B',
    topic: `Grupo IMT ${group}`,
    prompt: q.prompt,
    options: q.options,
    correctOptionId: q.correctOptionId,
    explanation: q.explanation,
    answerStatus: q.answerStatus,
    questionSource: q.questionSource,
    answerSource: q.answerSource,
    image: q.image,
    imageAlt: `Imagem associada à pergunta ${id} no PDF oficial do IMT.`,
    imageCredit: `Imagem original do IMT — Grupo ${group}, página ${page}.`,
    checkedOn: q.answerCheckedOn
  });
}
canonical.questions = [...existing.values()];
canonical.status = 'expanded-verified-selection';
canonical.description = `${canonical.questions.length} perguntas do IMT com gabarito e explicação revistos com base na legislação ou em fontes técnicas oficiais. O restante banco candidato continua em validação.`;
fs.writeFileSync(canonicalPath, `${JSON.stringify(canonical, null, 2)}\n`, 'utf8');

const runtime = canonical.questions.map((q) => ({
  id: q.id,
  topic: q.topic,
  q: q.prompt,
  a: q.options.map((o) => o.text),
  ok: q.options.findIndex((o) => o.id === q.correctOptionId),
  why: q.explanation,
  image: q.image,
  imageAlt: q.imageAlt,
  imageCredit: q.imageCredit,
  questionSource: q.questionSource.url,
  answerSource: q.answerSource?.url ?? null
}));
fs.writeFileSync('questions-imt-b.js', `window.VOLANTE_BANK = ${JSON.stringify(runtime)};\n`, 'utf8');

const verifiedCount = candidate.questions.filter((q) => q.answerStatus === 'verified').length;
const reviewedCount = candidate.questions.filter((q) => q.answerStatus === 'reviewed').length;
const pendingCount = candidate.questions.filter((q) => q.correctOptionId == null).length;
const docPath = 'BANCO-DE-PERGUNTAS.md';
let docs = fs.readFileSync(docPath, 'utf8');
docs = docs.replace(/entre \d+ perguntas com chave de resposta ativa/, `entre ${runtime.length} perguntas com chave de resposta ativa`);
docs = docs.replace(/Destas, \d+ estão marcadas como `verified`; \d+ do conjunto inicial ainda estão em auditoria de fontes\./, `Destas, ${verifiedCount} estão marcadas como \`verified\`; ${reviewedCount} do conjunto inicial ainda estão em auditoria de fontes.`);
docs = docs.replace(/`questions-imt-b\.js`: banco ativo de \d+ perguntas/, `\`questions-imt-b.js\`: banco ativo de ${runtime.length} perguntas`);
docs = docs.replace(/\d+ candidatos têm gabarito validado por fonte legal; \d+ perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte\. Os outros \d+ candidatos continuam sem chave e fora do teste\./, `${verifiedCount} candidatos têm gabarito validado por lei ou fonte técnica oficial; ${reviewedCount} perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte. Os outros ${pendingCount} candidatos continuam sem chave e fora do teste.`);
docs = docs.replace('Identificar a opção correta consultando a lei ou regulamento oficial em vigor. Registar o artigo, o URL e a data da verificação.', 'Identificar a opção correta consultando a lei ou regulamento oficial em vigor; para matéria técnica, usar uma fonte oficial ou técnica adequada. Registar o artigo ou referência, o URL e a data da verificação.');
fs.writeFileSync(docPath, docs, 'utf8');

console.log(`Validadas ${Object.keys(reviewed).length} perguntas adicionais; total ativo: ${runtime.length}; candidatas verificadas: ${verifiedCount}; em auditoria: ${reviewedCount}; sem chave: ${pendingCount}.`);
