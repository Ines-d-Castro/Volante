import fs from 'node:fs';

const candidatePath = 'work/imt-b-candidate-bank.json';
const candidate = JSON.parse(fs.readFileSync(candidatePath, 'utf8'));
const ce = 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const rst = 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';

const reviewed = {
  'imt-g1-p35-q5': ['b', 'Para virar à direita, devo aproximar-me com antecedência do limite direito da faixa de rodagem e fazer a manobra pelo trajeto mais curto. Código da Estrada, artigo 43.º.', ce],
  'imt-g1-p35-q6': ['b', 'A mudança de direção à direita faz-se junto ao limite direito da faixa de rodagem e pelo trajeto mais curto; a opção a descreve a posição usada para virar à esquerda. Código da Estrada, artigos 43.º e 44.º.', ce],
  'imt-g1-p35-q7': ['a', 'Sim. Devo usar a via mais conveniente ao destino, respeitando as regras específicas para escolher a via de saída e mudar para a via mais à direita em segurança. Código da Estrada, artigo 14.º-A.', ce],
  'imt-g1-p36-q1': ['a', 'Sim. Mesmo em missão urgente, o condutor tem de suspender a marcha perante o sinal de paragem obrigatória num cruzamento ou entroncamento. Código da Estrada, artigo 64.º, n.º 2, alínea b).', ce],
  'imt-g1-p36-q2': ['a', 'Sim, mantendo distância suficiente do passeio e sem colocar peões em perigo. A posição normal de marcha é pelo lado direito da faixa de rodagem. Código da Estrada, artigos 11.º, n.º 3, e 13.º, n.º 1.', ce],
  'imt-g1-p36-q3': ['b', 'Falso. A condução de animais está sujeita a regras próprias do Código da Estrada, incluindo manter o controlo do animal e evitar perigo ou impedimento para o trânsito. Código da Estrada, artigo 97.º.', ce],
  'imt-g1-p36-q4': ['a', 'Sim. A imagem mostra o veículo a usar a via da esquerda para ultrapassar; concluída a manobra e sendo seguro, deve retomar a via da direita. Código da Estrada, artigos 13.º, n.º 3, e 38.º, n.os 3 e 4.', ce],
  'imt-g1-p36-q5': ['a', 'O sinal de mudança de via deve manter-se durante a manobra e cessar quando esta estiver concluída. A opção a também exige que a conclusão seja segura. Código da Estrada, artigo 21.º, n.º 2.', ce],
  'imt-g1-p36-q6': ['a', 'Verdadeiro. Se o veículo de urgência não tiver os avisadores especiais, pode assinalar a marcha urgente alternando máximos e médios. Código da Estrada, artigo 64.º, n.º 4, alínea a).', ce],
  'imt-g1-p36-q7': ['a', 'Verdadeiro. É punida a marcha tão lenta que cause embaraço injustificado aos restantes utentes. Código da Estrada, artigo 26.º.', ce],
  'imt-g1-p37-q1': ['a', 'Sim. Antes de atravessar uma passagem de nível, devo confirmar que a intensidade do trânsito não me obrigará a parar sobre a linha férrea. Código da Estrada, artigo 67.º, n.º 1.', ce],
  'imt-g1-p37-q2': ['a', 'Sim. Durante o dia, um veículo em missão urgente sem avisadores especiais pode assinalar a marcha urgente usando repetidamente os sinais sonoros. Código da Estrada, artigo 64.º, n.º 4, alínea b).', ce],
  'imt-g1-p37-q3': ['a', 'Sim. A ultrapassagem é feita pela esquerda e devo regressar à direita logo que termine e o possa fazer sem perigo. Código da Estrada, artigos 36.º e 38.º, n.º 4.', ce],
  'imt-g1-p37-q4': ['b', 'Falso. A sinalização temporária também pode ser necessária em atividades desportivas, festivas ou outras que afetem o trânsito, além de obras. Código da Estrada, artigo 8.º, n.º 1.', ce],
  'imt-g1-p37-q5': ['a', 'Verdadeiro. Fora das localidades, quando circulo com as luzes acesas por insuficiência de visibilidade, posso substituir o sinal sonoro por sinais luminosos, alternando máximos e médios sem encandear. Código da Estrada, artigo 23.º, n.º 1.', ce],
  'imt-g1-p37-q6': ['a', 'Verdadeiro. O Código prevê a proibição temporária de certas espécies de veículos em circunstâncias anormais de trânsito e admite condicionamentos temporários ou permanentes da circulação. Código da Estrada, artigo 10.º.', ce],
  'imt-g1-p37-q7': ['b', 'Falso. Os sinais também são usados onde o trânsito está sujeito a precauções ou restrições especiais e para dar indicações úteis; não apenas em locais perigosos. Regulamento de Sinalização do Trânsito, artigo 1.º.', rst],
  'imt-g1-p38-q1': ['a', 'Sim. A descrição corresponde à definição de autoestrada: via destinada a trânsito rápido, com separação física das faixas de rodagem, acessos condicionados e sinalização própria. Código da Estrada, artigo 1.º, alínea a).', ce],
  'imt-g1-p38-q2': ['a', 'Verdadeiro. Quem circula de patins ou trotineta sem motor deve usar a pista destinada a velocípedes quando exista. Código da Estrada, artigos 78.º, n.º 5, e 104.º, alínea d).', ce],
  'imt-g1-p38-q3': ['b', 'Falso. Na imagem, os peões circulam numa pista própria ao lado da faixa de rodagem. A regra de caminhar pelo lado esquerdo aplica-se quando têm de transitar na faixa de rodagem por falta ou impossibilidade de usar os locais destinados a peões. Código da Estrada, artigos 99.º e 100.º.', ce],
  'imt-g1-p38-q4': ['a', 'Os peões devem atravessar sem perigo e o mais rapidamente possível. Usam a passagem assinalada ou, se não houver uma a menos de 50 metros, atravessam perpendicularmente à via. Código da Estrada, artigo 101.º, n.os 1 a 3.', ce],
  'imt-g1-p38-q5': ['b', 'Errado. A imagem assinala o fim da localidade; fora das localidades, os sinais sonoros também podem avisar a intenção de ultrapassar e alertar em curvas, cruzamentos, entroncamentos e lombas de visibilidade reduzida. Código da Estrada, artigo 22.º, n.º 2.', ce],
  'imt-g1-p38-q6': ['b', 'Errado. O sinal termina proibições ou restrições anteriormente impostas por sinalização; não elimina os limites gerais de velocidade que continuam a aplicar-se. Regulamento de Sinalização do Trânsito, artigo 24.º, e Código da Estrada, artigo 27.º.', rst],
  'imt-g1-p38-q7': ['b', 'Errado. O fim de uma restrição sinalizada não permite exceder o limite geral aplicável à estrada; fora das localidades, um automóvel ligeiro não pode ultrapassar 90 km/h numa via comum. Código da Estrada, artigo 27.º.', ce],
  'imt-g1-p39-q1': ['a', 'Não. As ordens dos agentes reguladores do trânsito prevalecem sobre os sinais e as regras de trânsito, inclusive para veículos prioritários. Código da Estrada, artigos 7.º, n.º 3, e 64.º, n.º 1.', ce],
  'imt-g1-p39-q2': ['b', 'Errado. O sinal de pré-sinalização de perigo deve ser colocado a pelo menos 30 metros da retaguarda do veículo ou da carga, e visível a pelo menos 100 metros. Código da Estrada, artigo 88.º, n.º 3.', ce],
  'imt-g1-p39-q3': ['a', 'Verdadeiro. Condutor e passageiros transportados em veículos a motor têm de usar os cintos e os restantes dispositivos de segurança obrigatórios. A infração é sancionada com coima. Código da Estrada, artigos 82.º e 135.º.', ce],
  'imt-g1-p39-q4': ['b', 'O sinal de perigo mostrado indica uma curva perigosa à direita; devo moderar especialmente a velocidade. Regulamento de Sinalização do Trânsito, artigos 19.º e 35.º, sinal A1b; Código da Estrada, artigo 25.º, n.º 1, alínea h).', rst],
  'imt-g1-p39-q5': ['b', 'O sinal mostrado adverte para uma curva perigosa à direita. Regulamento de Sinalização do Trânsito, artigo 19.º, sinal A1b.', rst],
  'imt-g1-p39-q6': ['b', 'A sinalização indica a proximidade de uma passagem de nível, com o painel de distância correspondente a 300 metros. Regulamento de Sinalização do Trânsito, artigo 19.º e quadro dos sinais de perigo.', rst]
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
