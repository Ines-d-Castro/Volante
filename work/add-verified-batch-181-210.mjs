import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const ce33 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043182';
const ce24 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043178';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const imt = 'https://www.imt-ip.pt/wp-content/uploads/IMTT/Portugues/Condutores/PerguntasExames/Documents/rel_1_condutores.pdf';
const reviewed = {
  'imt-g1-p26-q6': ['a', 'Os painéis retrorrefletores assinalam automóveis ou conjuntos pesados; o critério indicado nesta pergunta é o peso bruto superior a 3,5 toneladas. Referência técnica: banco oficial de perguntas do IMT, Grupo 1, página 26.', `${imt}#page=26`],
  'imt-g1-p26-q7': ['b', 'Não devo iniciar a ultrapassagem: a marca longitudinal contínua visível não pode ser pisada ou transposta. RST, artigo 60.º.', rst],
  'imt-g1-p27-q1': ['b', 'Para sair da autoestrada e entrar na estação de serviço, devo ocupar a via mais à direita com antecedência e entrar na via de abrandamento logo que possível. CE, artigo 73.º, n.º 3.', ce],
  'imt-g1-p27-q2': ['b', 'Ao sair da autoestrada utiliza-se a via de abrandamento; a via de aceleração serve para entrar na corrente de trânsito. CE, artigo 73.º, n.os 2 e 3.', ce],
  'imt-g1-p27-q3': ['b', 'A afirmação é falsa. Dentro das localidades, quando existem várias vias no mesmo sentido, o condutor pode usar a via mais conveniente ao seu destino, respeitando as exceções e a sinalização. CE, artigo 14.º, n.º 2.', ce],
  'imt-g1-p27-q4': ['a', 'O sinal de velocidade máxima de 80 km/h fixa o limite que não posso exceder no troço sinalizado. RST, sinal C13.', rst],
  'imt-g1-p27-q5': ['b', 'Não. A imagem mostra o sinal C14a, que proíbe ultrapassar os veículos abrangidos pela regra, incluindo um automóvel. RST, artigo 24.º.', rst],
  'imt-g1-p27-q6': ['a', 'O sinal C14a proíbe a ultrapassagem; devo manter-me na via da direita e não usar a via de sentido contrário para passar. RST, artigo 24.º; CE, artigos 13.º e 36.º.', rst],
  'imt-g1-p27-q7': ['a', 'O sinal circular de 30 km/h impõe uma velocidade máxima de 30 km/h. A seta azul indica uma via de sentido único; não é, por si só, o sinal circular de direção obrigatória. RST, artigos 21.º e 34.º.', rst],
  'imt-g1-p28-q1': ['a', 'O sinal vertical de proibição prevalece sobre a marca rodoviária. A hierarquia legal coloca os sinais verticais acima das marcas rodoviárias. CE, artigo 7.º, n.º 2.', ce],
  'imt-g1-p28-q2': ['a', 'Não posso virar à esquerda: o sinal vertical de proibição prevalece sobre a seta pintada no pavimento. CE, artigo 7.º, n.º 2.', ce],
  'imt-g1-p28-q3': ['b', 'Não. A sinalização da via e a marca de seleção indicam que a via onde me encontro não permite virar à esquerda. Só posso avançar quando o sinal luminoso autorizar e seguir a direção permitida. CE, artigos 6.º e 7.º; RST, artigos 30.º e 61.º.', ce],
  'imt-g1-p28-q4': ['b', 'O sinal mostra uma via para cada sentido: uma das setas indica o sentido oposto ao meu. RST, sinal de indicação de trânsito nos dois sentidos.', rst],
  'imt-g1-p28-q6': ['b', 'A sinalização atribui prioridade ao meu sentido no estreitamento. A ambulância só beneficia das prerrogativas de marcha urgente quando assinala devidamente essa situação; a imagem não mostra esses avisadores. CE, artigos 29.º e 64.º; RST, sinal D1.', ce],
  'imt-g1-p28-q7': ['b', 'O sinal C1 proíbe o trânsito de veículos a partir deste acesso; não afirma que todos os veículos só possam circular no sentido oposto. RST, artigo 24.º.', rst],
  'imt-g1-p29-q1': ['a', 'Sim. A sinalização temporária que altera o regime normal prevalece sobre a mensagem variável, os sinais luminosos, os sinais verticais e as marcas rodoviárias; os sinais também prevalecem sobre as regras gerais. CE, artigo 7.º.', ce],
  'imt-g1-p29-q2': ['a', 'Sim. A sinalização de mensagem variável pode regular a circulação e condicionar vias específicas, e tem precedência sobre sinais luminosos, verticais e marcas rodoviárias. CE, artigo 7.º; RST, artigo 52.º.', ce],
  'imt-g1-p29-q3': ['b', 'Sim. A luz verde visível para a via à esquerda autoriza os veículos dessa via a avançar, respeitando as regras de prudência e cedência aplicáveis. CE, artigo 69.º; RST, artigo 71.º.', ce],
  'imt-g1-p29-q4': ['b', 'As ordens do agente regulador prevalecem sobre o sinal luminoso vermelho e sobre as regras gerais. CE, artigo 7.º, n.º 3.', ce],
  'imt-g1-p29-q5': ['b', 'A luz amarela intermitente autoriza a passagem, desde que seja feita com especial prudência. RST, artigo 71.º.', rst],
  'imt-g1-p29-q6': ['a', 'Como o meu veículo está mais próximo do local onde o cruzamento é possível, é o outro condutor que deve recuar. CE, artigo 33.º, n.º 2.', ce33],
  'imt-g1-p29-q7': ['b', 'Estando ambos à mesma distância e sendo uma via de forte inclinação, deve recuar o condutor que desce. CE, artigo 33.º, n.º 2, alínea d).', ce33],
  'imt-g1-p30-q1': ['a', 'Verdadeiro. Se as distâncias forem idênticas, qualquer veículo deve recuar perante um conjunto de veículos. CE, artigo 33.º, n.º 2, alínea c).', ce33],
  'imt-g1-p30-q2': ['a', 'A via à esquerda da minha é a destinada ao sentido contrário; os condutores que pretendam ultrapassar podem ocupá-la apenas depois de confirmar que a manobra é segura e permitida. CE, artigos 13.º e 38.º.', ce],
  'imt-g1-p30-q3': ['b', 'A afirmação é falsa: os sinais da imagem limitam a velocidade, mas não proíbem por si só a inversão do sentido de marcha. A manobra depende das condições de visibilidade, largura, intensidade do trânsito e restantes sinais/marcas. CE, artigos 35.º e 45.º.', ce],
  'imt-g1-p30-q4': ['a', 'A imagem mostra boa visibilidade e um sinal STOP dirigido aos veículos que entram pela direita. Posso inverter o sentido se a manobra não criar perigo nem embaraço e se não houver outra proibição. CE, artigos 29.º, 35.º e 45.º.', ce],
  'imt-g1-p30-q5': ['a', 'Para virar à esquerda numa via de dois sentidos, devo aproximar-me do eixo da faixa de rodagem com antecedência e executar a manobra pelo trajeto adequado. CE, artigo 44.º.', ce],
  'imt-g1-p30-q7': ['a', 'Não. A marcha atrás não é proibida em todos os entroncamentos; é proibida, entre outros locais, nos entroncamentos de visibilidade reduzida. CE, artigo 47.º, n.º 1, alínea b).', ce],
  'imt-g1-p31-q1': ['a', 'Não. A marca longitudinal contínua visível não pode ser transposta para inverter o sentido de marcha. RST, artigo 60.º; CE, artigo 146.º, alínea o).', rst]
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
