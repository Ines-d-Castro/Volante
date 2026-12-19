import fs from 'node:fs';
const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const reviewed = {
  'imt-g1-p5-q3': ['a', 'O sinal C17 proíbe a utilização de sinais sonoros, salvo as exceções previstas no Código da Estrada. RST, artigo 2.º; CE, artigo 22.º.', rst],
  'imt-g1-p5-q4': ['a', 'O sinal de proibição representado interdita a circulação aos automóveis pesados. RST, artigo 2.º, sinais C3.', rst],
  'imt-g1-p5-q5': ['a', 'O sinal com a inscrição 3,5 t e o pictograma de mercadorias proíbe a circulação de automóveis de mercadorias cujo peso total ultrapasse esse limite. RST, artigo 2.º, sinal C3 e painel de peso.', rst],
  'imt-g1-p5-q6': ['a', 'O sinal mostrado é o C14b, que proíbe a ultrapassagem a todos os automóveis pesados, incluindo os pesados de passageiros. RST, artigo 2.º.', rst],
  'imt-g1-p5-q7': ['b', 'A regra é circular pela via mais à direita, mas há exceções, por exemplo para ultrapassar ou mudar de direção; por isso, “sempre” torna a afirmação falsa. CE, artigo 14.º.', ce],
  'imt-g1-p6-q1': ['b', 'O sinal C17 proíbe a utilização de sinais sonoros. RST, artigo 2.º.', rst],
  'imt-g1-p6-q2': ['b', 'O sinal triangular de entroncamento alerta para uma interseção em que vigora a regra geral da prioridade à direita; não indica que a via transversal tenha prioridade. RST, artigo 2.º, sinal A24.', rst],
  'imt-g1-p6-q3': ['b', 'A imagem mostra um entroncamento com via lateral, não um cruzamento de quatro ramos. O sinal de perigo não atribui prioridade à via lateral. RST, artigo 2.º.', rst],
  'imt-g1-p6-q4': ['b', 'A imagem mostra acesso a uma via reservada/autoestrada. A inversão do sentido de marcha é proibida nas autoestradas e respetivos acessos. CE, artigo 72.º.', ce],
  'imt-g1-p6-q5': ['b', 'Uma curva, por si só, não proíbe sempre a ultrapassagem. A manobra só é proibida nos locais e condições previstos na lei e tem de poder ser feita sem perigo. CE, artigos 38.º e 41.º.', ce],
  'imt-g1-p6-q6': ['b', 'A marca longitudinal contínua não pode ser transposta para efetuar a manobra. RST, artigo 60.º e marca M1.', rst],
  'imt-g1-p7-q2': ['a', 'O sinal C11b proíbe virar à esquerda na próxima interseção. RST, artigo 2.º.', rst],
  'imt-g1-p7-q3': ['a', 'A posição do agente, com os braços horizontalmente estendidos, impõe paragem aos veículos cuja marcha intersete a direção indicada pelos braços; nesta imagem devo parar. RST, artigo 7.º.', rst],
  'imt-g1-p7-q6': ['b', 'Sem sinais especiais de marcha urgente, o veículo de polícia obedece às regras gerais. Como se aproxima pela esquerda, deve ceder passagem ao veículo que se apresenta pela direita. CE, artigos 30.º e 64.º.', ce],
  'imt-g1-p7-q7': ['a', 'Não estando em missão urgente assinalada, o veículo de polícia está sujeito às regras gerais de prioridade; o veículo que se apresenta pela esquerda deve ceder passagem. CE, artigos 30.º e 64.º.', ce],
  'imt-g1-p8-q2': ['a', 'A sinalização identifica uma via de trânsito rápido, sem cruzamentos de nível. CE, artigo 1.º, definição de autoestrada/via reservada, e sinalização mostrada na imagem.', ce],
  'imt-g1-p8-q3': ['b', 'A sinalização identifica uma via de trânsito rápido, sem cruzamentos de nível nem acesso direto a propriedades marginais. CE, artigo 1.º.', ce],
  'imt-g1-p8-q4': ['a', 'O sinal indica sentido único; inverter a marcha levaria a circular em sentido contrário ao estabelecido, o que é proibido. CE, artigos 13.º e 45.º; RST, sinal D1.', ce],
  'imt-g1-p8-q5': ['a', 'O Código da Estrada permite sinais sonoros em caso de perigo iminente, usando-os de forma breve. CE, artigo 22.º.', ce],
  'imt-g1-p8-q6': ['b', 'O sinal triangular de perigo alerta para estreitamento da via; não é, por si só, um sinal de proibição de inversão de marcha. A manobra continua sujeita às proibições gerais do CE, artigo 45.º. CE, artigo 45.º; RST, artigo 2.º.', ce],
  'imt-g1-p8-q7': ['a', 'O sinal azul indica direção obrigatória em frente. Devo seguir a direção indicada. RST, artigo 2.º, sinais D1.', rst],
  'imt-g1-p9-q2': ['b', 'O sinal C17 visível na imagem proíbe sinais sonoros. A luz verde não justifica buzinar; o CE só permite o sinal sonoro nas situações previstas no artigo 22.º.', ce],
  'imt-g1-p9-q3': ['b', 'As placas “veículo longo” são usadas para identificar veículos ou conjuntos com comprimento superior a 12 m. RST, disposições sobre identificação de veículos longos.', rst],
  'imt-g1-p9-q4': ['b', 'Mesmo com luz verde, não devo entrar no cruzamento se for previsível ficar imobilizado e bloquear a circulação. CE, artigo 69.º.', ce]
};
const byId = new Map(candidate.questions.map(q => [q.id, q]));
for (const [id, [letter, explanation, url]] of Object.entries(reviewed)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Pergunta não encontrada: ${id}`);
  q.correctOptionId = letter;
  q.explanation = explanation;
  q.answerStatus = 'verified';
  q.categoryStatus = 'reviewed-category-B';
  q.answerSource = { publisher: 'Diário da República', url };
  q.answerCheckedOn = '2026-12-17';
}
fs.writeFileSync(candidatePath, JSON.stringify(candidate), 'utf8');

const canonicalPath = 'questions.json';
const canonical = JSON.parse(fs.readFileSync(canonicalPath, 'utf8'));
const existing = new Map(canonical.questions.map(q => [q.id, q]));
for (const [id] of Object.entries(reviewed)) {
  const q = byId.get(id);
  const old = existing.get(id);
  if (old) continue;
  const page = q.questionSource.page;
  const group = q.questionSource.group;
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
canonical.description = '54 perguntas do IMT com gabarito e explicação revistos com base no Código da Estrada e no Regulamento de Sinalização. O banco candidato completo continua em validação.';
fs.writeFileSync(canonicalPath, JSON.stringify(canonical, null, 2) + '\n', 'utf8');

const runtime = canonical.questions.map(q => ({
  id: q.id,
  topic: q.topic,
  q: q.prompt,
  a: q.options.map(o => o.text),
  ok: q.options.findIndex(o => o.id === q.correctOptionId),
  why: q.explanation,
  image: q.image,
  imageAlt: q.imageAlt,
  imageCredit: q.imageCredit,
  questionSource: q.questionSource.url,
  answerSource: q.answerSource?.url ?? null
}));
fs.writeFileSync('questions-imt-b.js', `window.VOLANTE_BANK = ${JSON.stringify(runtime)};\n`, 'utf8');
console.log(`Gabaritos validados adicionados: ${Object.keys(reviewed).length}. Banco corrigido ativo: ${runtime.length}.`);
