import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const ce31 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043187';
const ce18 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116041969';
const ce24 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043178';
const ce54 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043219';
const ce56 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043221';
const ce63 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043263';
const ce64 = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830-116043231';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const reviewed = {
  'imt-g1-p18-q2': ['a', 'A imagem não mostra a ambulância em marcha de urgência devidamente assinalada. Ao sair de um acesso particular, deve ceder passagem; a exceção dos veículos de socorro depende de assinalarem adequadamente a marcha urgente e não permite criar perigo. CE, artigos 31.º, n.º 1, alínea a), e 64.º.', ce64],
  'imt-g1-p18-q3': ['b', 'Não. O sinal STOP está voltado para mim, não para o velocípede nem para o automóvel preto. Sou eu que devo parar e ceder passagem aos veículos que circulam na via em que vou entrar. RST, artigo 21.º; CE, artigo 29.º.', rst],
  'imt-g1-p18-q4': ['b', 'O veículo vermelho sai de um caminho particular para entrar na via pública e deve ceder passagem. CE, artigo 31.º, n.º 1, alínea a).', ce31],
  'imt-g1-p18-q5': ['b', 'O sinal de obrigação no cruzamento manda seguir em frente; devo avançar nessa direção apenas quando a sinalização luminosa permitir. RST, artigo 27.º; CE, artigo 6.º.', rst],
  'imt-g1-p18-q6': ['b', 'O sinal azul quadrado com seta para cima é o H3, que indica trânsito de sentido único; não é o sinal circular de obrigação de seguir em frente. RST, artigo 34.º.', rst],
  'imt-g1-p18-q7': ['b', 'Uma taxa de álcool no sangue de 1,1 g/l enquadra-se na contraordenação muito grave prevista para valores iguais ou superiores a 0,8 g/l e inferiores a 1,2 g/l. CE, artigo 146.º, alínea j).', ce],
  'imt-g1-p19-q1': ['a', 'A marcha atrás só é permitida como manobra auxiliar ou de recurso e deve ser feita lentamente e no menor trajeto possível. CE, artigo 46.º, n.º 1.', ce],
  'imt-g1-p19-q2': ['b', 'A imagem mostra uma via de sentido único. Inverter o sentido deixaria o veículo a circular contra o sentido estabelecido. CE, artigo 13.º, n.º 5; RST, artigo 34.º, sinal H3.', rst],
  'imt-g1-p19-q3': ['a', 'O nevoeiro reduz a visibilidade. Devo adaptar a velocidade às condições meteorológicas e ser capaz de parar no espaço livre e visível à minha frente. CE, artigos 24.º e 25.º.', ce24],
  'imt-g1-p19-q5': ['b', 'A via está sinalizada como de sentido único. A inversão deixaria o veículo a circular contra o sentido estabelecido. CE, artigo 13.º, n.º 5; RST, artigo 34.º, sinal H3.', rst],
  'imt-g1-p19-q6': ['a', 'Depois do sinal H3, o trânsito faz-se num único sentido. Inverter a marcha para circular no sentido contrário é proibido. RST, artigo 34.º; CE, artigo 13.º, n.º 5.', rst],
  'imt-g1-p20-q1': ['b', 'A afirmação é falsa: o Código não proíbe ultrapassar em todas as pontes. A imagem mostra várias vias no mesmo sentido; aplicam-se as regras de ultrapassagem e a manobra não pode ser feita pela faixa do sentido contrário. CE, artigo 41.º.', ce],
  'imt-g1-p20-q4': ['a', 'A sujidade pode reduzir a eficácia da iluminação. O CE exige o uso dos dispositivos de iluminação regulamentares nas condições de visibilidade previstas. CE, artigo 61.º.', ce],
  'imt-g1-p20-q5': ['b', 'O triângulo está colocado dentro do veículo, atrás do vidro, e não à distância regulamentar. Quando o veículo fica imobilizado na faixa de rodagem ou na berma, o triângulo deve ser colocado pelo menos 30 m atrás e ficar visível a 100 m. CE, artigo 88.º, n.os 2 e 3.', ce],
  'imt-g1-p20-q6': ['b', 'A linha amarela contínua junto ao passeio proíbe parar e estacionar do lado direito. RST, artigo 61.º.', rst],
  'imt-g1-p20-q7': ['a', 'Os automóveis ligeiros têm de estar equipados com um sinal de pré-sinalização de perigo. CE, artigo 88.º, n.º 1.', ce],
  'imt-g1-p21-q1': ['b', 'A carga não pode reduzir a visibilidade do condutor. CE, artigo 56.º, n.º 3, alínea c).', ce56],
  'imt-g1-p21-q2': ['b', 'A passageira entra pelo lado da faixa de rodagem, com a porta aberta para a circulação. As pessoas devem entrar e sair pelo lado correspondente ao lado em que o veículo está parado ou estacionado, ressalvadas as exceções legais. CE, artigo 54.º, n.os 1 e 2.', ce54],
  'imt-g1-p21-q3': ['a', 'Devo moderar a velocidade e, se existir perigo iminente, usar um sinal sonoro breve para alertar o peão. Não posso contorná-lo ignorando a sua intenção de atravessar. CE, artigos 22.º e 24.º.', ce24],
  'imt-g1-p21-q4': ['b', 'Sim. O CE inclui crianças e idosos entre os utilizadores vulneráveis, aos quais devo prestar especial atenção e adaptar a condução. CE, artigos 1.º e 24.º.', ce24],
  'imt-g1-p21-q5': ['b', 'A afirmação é falsa: quando pretendo reduzir a velocidade, parar, mudar de direção ou fazer outra manobra, tenho de assinalar a intenção com antecedência. CE, artigo 21.º.', ce],
  'imt-g1-p21-q6': ['b', 'O sinal C11b proíbe virar à esquerda; neste cruzamento, devo mudar de direção para a direita. RST, artigo 21.º.', rst],
  'imt-g1-p21-q7': ['a', 'Devo atender às características do veículo que segue à minha frente para ajustar a distância e a velocidade. O CE exige que mantenha distância suficiente para parar em segurança. CE, artigos 18.º e 24.º.', ce18],
  'imt-g1-p22-q1': ['a', 'Devo aguardar a passagem do veículo que vem em sentido contrário no estreitamento e ter atenção ao peão. As manobras só podem ser feitas sem perigo ou embaraço. CE, artigos 33.º e 35.º.', ce],
  'imt-g1-p22-q2': ['a', 'Devo moderar a velocidade perante peões numa rua estreita. Um sinal sonoro breve só deve ser usado quando necessário para prevenir perigo iminente; as luzes de perigo não se ligam apenas por circular devagar. CE, artigos 22.º e 24.º.', ce24],
  'imt-g1-p22-q3': ['a', 'Certo. As crianças são utilizadores vulneráveis e exigem atenção especial. CE, artigos 1.º e 24.º.', ce24]
};

const byId = new Map(candidate.questions.map((q) => [q.id, q]));
for (const [id, [letter, explanation, url]] of Object.entries(reviewed)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Pergunta ausente: ${id}`);
  q.correctOptionId = letter;
  q.explanation = explanation;
  q.answerStatus = 'verified';
  q.categoryStatus = 'reviewed-category-B';
  q.answerSource = { publisher: url.startsWith('https://eur-lex.europa.eu') ? 'União Europeia — EUR-Lex' : 'Diário da República', url };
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
canonical.description = `${canonical.questions.length} perguntas do IMT com gabarito e explicação revistos com base na legislação. O restante banco candidato continua em validação.`;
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
docs = docs.replace(/\d+ candidatos têm gabarito validado por fonte legal; \d+ perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte\. Os outros 3\.806 candidatos continuam sem chave e fora do teste\./, `${verifiedCount} candidatos têm gabarito validado por fonte legal; ${reviewedCount} perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte. Os outros ${pendingCount} candidatos continuam sem chave e fora do teste.`);
fs.writeFileSync(docPath, docs, 'utf8');

console.log(`Validadas ${Object.keys(reviewed).length} perguntas adicionais; total ativo: ${runtime.length}; candidatas verificadas: ${verifiedCount}; em auditoria: ${reviewedCount}; sem chave: ${pendingCount}.`);
