import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const ce18 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116041969';
const ce24 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043178';
const ce33 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043182';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const imtManual = 'https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/EnsinoConducao/ManuaisEnsinoConducao/Documents/IMTT_Manual_Ensino_Conducao.pdf';
const medicine = 'https://diariodarepublica.pt/dr/detalhe/decreto-lei/37-2014-571913';
const reviewed = {
  'imt-g1-p31-q2': ['b', 'Não posso inverter o sentido de marcha nesta curva/trecho: a linha contínua e a configuração da via não permitem transpor a marca com segurança. A inversão também é proibida em locais de visibilidade insuficiente. CE, artigos 35.º e 45.º; RST, artigo 60.º.', rst],
  'imt-g1-p31-q3': ['a', 'Para virar à esquerda devo aproximar-me, com antecedência, do eixo da faixa de rodagem e só executar a manobra sem perigo ou embaraço para o trânsito. CE, artigos 35.º e 44.º.', ce],
  'imt-g1-p31-q4': ['b', 'Na mudança de direção à esquerda devo aproximar-me do eixo da faixa de rodagem, com antecedência, e tomar as precauções necessárias. CE, artigo 44.º.', ce],
  'imt-g1-p31-q5': ['b', 'O sinal azul de direção obrigatória manda seguir no sentido indicado; não posso inverter a marcha para contrariar essa indicação. RST, artigo 27.º.', rst],
  'imt-g1-p31-q6': ['a', 'Certo. A marcha atrás só é permitida como manobra auxiliar ou de recurso, deve ser lenta e percorrer a menor distância possível. CE, artigo 46.º.', ce],
  'imt-g1-p31-q7': ['b', 'A inversão do sentido de marcha não pode causar perigo nem embaraço para o trânsito. A opção a permite um embaraço injustificado e está errada. CE, artigo 35.º.', ce],
  'imt-g1-p32-q1': ['b', 'Não. A imagem mostra uma curva de visibilidade reduzida; a inversão do sentido de marcha é proibida nesse local. CE, artigo 45.º, n.º 1, alínea b).', ce],
  'imt-g1-p32-q2': ['b', 'Na via não urbana mostrada, o limite geral para automóveis pesados sem reboque é 80 km/h. A opção a é falsa porque nem todos os automóveis ligeiros têm limite de 90 km/h: os ligeiros de mercadorias têm limite inferior. CE, artigo 27.º.', ce],
  'imt-g1-p32-q3': ['a', 'Verdadeiro. O limite máximo pode ser reduzido por sinalização; 50 km/h pode ser o limite aplicável num troço não urbano devidamente sinalizado. CE, artigos 7.º e 27.º.', ce],
  'imt-g1-p32-q4': ['a', 'Verdadeiro. A lei admite limites de velocidade inferiores aos limites gerais, incluindo em autoestradas, quando devidamente sinalizados. CE, artigos 7.º e 27.º.', ce],
  'imt-g1-p32-q5': ['b', 'Falso. Nas autoestradas não se pode circular a velocidade instantânea inferior a 50 km/h, sem prejuízo de situações em que a marcha tenha de ser reduzida por segurança ou circunstâncias excecionais. CE, artigo 27.º.', ce],
  'imt-g1-p32-q6': ['a', 'Sim. O limite de 120 km/h não dispensa o dever de adaptar a velocidade às condições nem o cumprimento de um limite inferior assinalado. CE, artigos 24.º e 27.º.', ce24],
  'imt-g1-p32-q7': ['b', 'Falso. Tranquilizantes e outros medicamentos podem afetar a atenção, a coordenação e o tempo de reação; não tornam a condução segura por melhorarem a sensação de bem-estar. CE, artigo 81.º; Decreto-Lei n.º 37/2014.', medicine],
  'imt-g1-p33-q1': ['b', 'A afirmação é falsa. O sinal de cedência de passagem no estreitamento manda ceder aos veículos que circulam em sentido contrário; não me dá prioridade. RST, artigo 21.º.', rst],
  'imt-g1-p33-q2': ['a', 'Verdadeiro. A fadiga em viagens prolongadas pode afetar o corpo, o sistema nervoso, a atenção e a visão. Referência de formação: Manual do Ensino da Condução do IMT.', imtManual],
  'imt-g1-p33-q3': ['a', 'Posso avançar se não circularem veículos em sentido contrário, desde que a manobra seja feita com segurança e respeitando o sinal de prioridade. CE, artigos 29.º e 33.º; RST, sinal de prioridade no estreitamento.', ce33],
  'imt-g1-p33-q4': ['a', 'Certo. A velocidade deve ser especialmente moderada nos locais assinalados com sinais de perigo. CE, artigo 25.º, n.º 1, alínea l).', ce24],
  'imt-g1-p33-q5': ['a', 'Sim. A velocidade deve ser especialmente moderada em curvas, lombas e outros locais de visibilidade reduzida. CE, artigo 25.º, n.º 1, alínea h).', ce24],
  'imt-g1-p33-q6': ['b', 'Falso. O sinal azul da imagem concede prioridade ao meu sentido no estreitamento; não me obriga a ceder passagem a qualquer veículo em sentido contrário. RST, artigo 21.º.', rst],
  'imt-g1-p33-q7': ['a', 'Verdadeiro. Um aviso sonoro pode alertar para um perigo que ainda não foi visto e permitir uma reação; nunca substitui a observação da via. CE, artigos 22.º e 24.º; Manual do Ensino da Condução do IMT.', ce24],
  'imt-g1-p34-q1': ['a', 'Verdadeiro. À noite há menos informação visual e a perceção de obstáculos e distâncias pode ficar dificultada, afetando a decisão do condutor. Referência de formação: Manual do Ensino da Condução do IMT.', imtManual],
  'imt-g1-p34-q2': ['a', 'A afirmação está correta. A transposição de uma linha contínua é uma infração grave; quando delimita sentidos de trânsito, é muito grave. As contraordenações graves ou muito graves podem implicar inibição de conduzir. CE, artigos 145.º, 146.º, alínea o), e 147.º.', ce],
  'imt-g1-p34-q3': ['a', 'Sim. O desrespeito das regras relativas à inversão do sentido de marcha e à marcha atrás é contraordenação grave e pode implicar inibição de conduzir. CE, artigos 145.º, alínea f), e 147.º.', ce],
  'imt-g1-p34-q5': ['a', 'Certo. A imagem mostra uma curva e visibilidade limitada, pelo que a velocidade deve ser especialmente moderada. CE, artigos 24.º e 25.º, n.º 1, alínea h).', ce24],
  'imt-g1-p34-q6': ['b', 'Não devo ceder neste caso: estou mais próximo do local onde os veículos podem cruzar. Quando é preciso recuar, deve fazê-lo o condutor que está mais afastado desse local. CE, artigo 33.º, n.º 2.', ce33],
  'imt-g1-p34-q7': ['b', 'A afirmação é falsa. Pelo posicionamento mostrado, o meu veículo está mais próximo do local onde o cruzamento é possível; o outro condutor é que deve recuar. CE, artigo 33.º, n.º 2.', ce33],
  'imt-g1-p35-q1': ['a', 'Sim. O sinal de cedência de passagem no estreitamento obriga-me a ceder passagem aos veículos que circulam em sentido contrário. RST, artigo 21.º.', rst],
  'imt-g1-p35-q2': ['b', 'O sinal azul concede prioridade ao meu sentido no estreitamento; devo avançar com precaução e os veículos em sentido contrário devem ceder passagem. RST, artigo 21.º.', rst],
  'imt-g1-p35-q3': ['b', 'A opção b é a que melhor corresponde às condições adversas indicadas no exame. A regra legal é mais ampla: devo adaptar a velocidade a todas as condições meteorológicas e ambientais relevantes, não apenas aos exemplos listados. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p35-q4': ['b', 'Sim. Devo manter distância lateral suficiente em relação aos veículos que circulam no mesmo sentido ou em sentido oposto para evitar acidentes. CE, artigo 18.º, n.º 2.', ce18]
};

const byId = new Map(candidate.questions.map((q) => [q.id, q]));
for (const [id, [letter, explanation, url]] of Object.entries(reviewed)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Pergunta ausente: ${id}`);
  q.correctOptionId = letter;
  q.explanation = explanation;
  q.answerStatus = 'verified';
  q.categoryStatus = 'reviewed-category-B';
  q.answerSource = { publisher: url.includes('imt-ip.pt') ? 'IMT' : 'Diário da República', url };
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
docs = docs.replace(/\d+ candidatos têm gabarito validado por (?:fonte legal|lei ou fonte técnica oficial); \d+ perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte\. Os outros \d+ candidatos continuam sem chave e fora do teste\./, `${verifiedCount} candidatos têm gabarito validado por lei ou fonte técnica oficial; ${reviewedCount} perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte. Os outros ${pendingCount} candidatos continuam sem chave e fora do teste.`);
docs = docs.replace('Identificar a opção correta consultando a lei ou regulamento oficial em vigor. Registar o artigo, o URL e a data da verificação.', 'Identificar a opção correta consultando a lei ou regulamento oficial em vigor; para matéria técnica, usar uma fonte oficial ou técnica adequada. Registar o artigo ou referência, o URL e a data da verificação.');
fs.writeFileSync(docPath, docs, 'utf8');

console.log(`Validadas ${Object.keys(reviewed).length} perguntas adicionais; total ativo: ${runtime.length}; candidatas verificadas: ${verifiedCount}; em auditoria: ${reviewedCount}; sem chave: ${pendingCount}.`);
