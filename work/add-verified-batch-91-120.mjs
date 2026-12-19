import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const rstSignals = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/1998-169035729';
const reviewed = {
  'imt-g1-p14-q1': ['a', 'Ao mudar de direção à esquerda, quando ambas as vias têm trânsito nos dois sentidos, devo passar à esquerda do centro da interseção. CE, artigo 44.º, n.º 2.', ce],
  'imt-g1-p14-q2': ['b', 'A imagem mostra uma ponte. É proibido inverter o sentido de marcha nas pontes. CE, artigo 45.º, n.º 1, alínea c).', ce],
  'imt-g1-p14-q3': ['b', 'A marca longitudinal contínua não pode ser transposta; por isso, impede a inversão do sentido de marcha que exigiria atravessá-la. RST, artigo 60.º.', rst],
  'imt-g1-p14-q5': ['a', 'O sinal de perigo alerta para curvas e o Código manda moderar especialmente a velocidade em locais assinalados com sinais de perigo. CE, artigo 25.º, n.º 1, alínea l).', ce],
  'imt-g1-p14-q6': ['b', 'É proibido inverter o sentido de marcha numa passagem de nível. CE, artigo 45.º, n.º 1, alínea c).', ce],
  'imt-g1-p14-q7': ['b', 'O sinal C11b proíbe virar à esquerda na próxima interseção. RST, artigo 21.º.', rst],
  'imt-g1-p15-q1': ['b', 'O sinal visível proíbe estacionar, não virar à esquerda. A posição à esquerda é a adequada para mudar de direção à esquerda numa via com várias vias no mesmo sentido. CE, artigo 14.º.', ce],
  'imt-g1-p15-q3': ['a', 'Uma condução preventiva ajuda a evitar acidentes. O CE exige que se regule a velocidade e a condução considerando os outros utentes, a via, o veículo e as condições de circulação, para poder parar em segurança. CE, artigo 24.º.', ce],
  'imt-g1-p15-q4': ['a', 'A atitude e o comportamento dos utentes influenciam a segurança: o CE obriga a não praticar atos que comprometam a segurança ou a comodidade dos demais. CE, artigo 3.º, n.º 2.', ce],
  'imt-g1-p15-q5': ['a', 'As condições meteorológicas são relevantes para regular a velocidade e podem reduzir a aderência, aumentando a distância necessária para parar. CE, artigos 24.º e 25.º.', ce],
  'imt-g1-p15-q7': ['a', 'Em caso de acidente, o condutor interveniente deve fornecer aos restantes a sua identificação, a do proprietário, a da seguradora e o número da apólice. CE, artigo 89.º, n.º 1.', ce],
  'imt-g1-p16-q1': ['b', 'Ao cruzar um veículo pesado numa via estreita, devo moderar a velocidade e manter distância lateral suficiente para evitar acidentes. CE, artigos 18.º, n.º 2, e 24.º.', ce],
  'imt-g1-p16-q2': ['a', 'Se o veículo da frente aumentar a velocidade, manter a minha permite que a distância entre nós aumente. Se ele abrandar, acelerar reduziria a distância e seria inseguro. CE, artigo 18.º, n.º 1.', ce],
  'imt-g1-p16-q3': ['b', 'Devo adequar a velocidade à sinalização que se aplica à via onde circulo; a imagem mostra uma sinalização de limite na via de saída. CE, artigos 24.º e 27.º.', ce],
  'imt-g1-p16-q4': ['a', 'As luzes avisadoras de perigo devem ser usadas quando há uma redução súbita da velocidade provocada por obstáculo imprevisto ou por condições meteorológicas ou ambientais especiais. CE, artigo 63.º, n.º 2.', ce],
  'imt-g1-p16-q5': ['b', 'A distância de segurança tem de permitir parar com segurança perante uma paragem ou diminuição súbita da velocidade do veículo da frente; deve, portanto, ser adequada à velocidade. CE, artigo 18.º, n.º 1.', ce],
  'imt-g1-p16-q6': ['b', 'Se a velocidade aumentar, também deve ser ajustada a distância necessária para conseguir parar em segurança. CE, artigo 18.º, n.º 1.', ce],
  'imt-g1-p16-q7': ['a', 'O Código manda moderar especialmente a velocidade nas curvas. CE, artigo 25.º, n.º 1, alínea h).', ce],
  'imt-g1-p17-q1': ['a', 'A imagem mostra um motociclo à direita na interseção sem sinalização de prioridade visível. Na regra geral, devo ceder passagem aos veículos que se apresentem pela direita. CE, artigo 30.º, n.º 1.', ce],
  'imt-g1-p17-q2': ['b', 'A placa azul com “80” é o sinal H6, de velocidade recomendada; não indica que a curva esteja a 80 metros. RST, secção dos sinais de informação, sinal H6.', rstSignals],
  'imt-g1-p17-q4': ['b', 'Todo o condutor deve ceder passagem aos veículos que saiam de uma passagem de nível. CE, artigo 31.º, n.º 2.', ce],
  'imt-g1-p17-q5': ['b', 'Quem sai de um parque de estacionamento deve sempre ceder passagem. CE, artigo 31.º, n.º 1, alínea a).', ce],
  'imt-g1-p17-q6': ['a', 'O agente está de frente para mim com o braço estendido horizontalmente: esse sinal manda parar o trânsito que vem da retaguarda, pelo que posso avançar, respeitando as restantes indicações. As ordens do agente prevalecem sobre semáforos e sinais. RST, artigo 103.º; CE, artigo 7.º.', rst],
  'imt-g1-p17-q7': ['b', 'O sinal alerta para um cruzamento. Na ausência de sinalização de prioridade, devo ceder passagem aos veículos que se apresentem pela direita. CE, artigo 30.º, n.º 1.', ce],
  'imt-g1-p18-q1': ['a', 'Fora das localidades, devo circular pela via mais à direita e utilizar a imediatamente à esquerda para ultrapassar ou mudar de direção, com as exceções legais. CE, artigo 14.º.', ce]
};

const byId = new Map(candidate.questions.map((q) => [q.id, q]));
for (const [id, [letter, explanation, url]] of Object.entries(reviewed)) {
  const q = byId.get(id);
  if (!q) throw new Error(`Pergunta ausente: ${id}`);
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
const existing = new Map(canonical.questions.map((q) => [q.id, q]));
for (const id of Object.keys(reviewed)) {
  if (existing.has(id)) continue;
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

const validatedCount = candidate.questions.filter((q) => q.answerStatus === 'verified').length;
const docPath = 'BANCO-DE-PERGUNTAS.md';
let docs = fs.readFileSync(docPath, 'utf8');
docs = docs.replace(/entre as \d+ perguntas atualmente validadas/, `entre as ${runtime.length} perguntas atualmente validadas`);
docs = docs.replace(/banco ativo de \d+ perguntas/, `banco ativo de ${runtime.length} perguntas`);
docs = docs.replace(/\d+ candidatos têm resposta e explicação validadas/, `${validatedCount} candidatos têm resposta e explicação validadas`);
docs = docs.replace(/## Próximas fases[\s\S]*$/, `## Próximas fases\n\n1. Auditar o filtro de categoria e a extração em amostras de cada grupo.\n2. Confirmar gabarito e explicação com fontes oficiais, guardando a origem por pergunta.\n3. Integrar no Volante apenas itens verificados e imagens recortadas com referência à página de origem.\n4. Expandir o banco em lotes até à cobertura completa, mantendo origem e estado de validação por registo.\n`);
fs.writeFileSync(docPath, docs, 'utf8');

console.log(`Validadas ${Object.keys(reviewed).length} perguntas adicionais; total ativo: ${runtime.length}; candidatas com gabarito: ${validatedCount}.`);
