import fs from 'node:fs';
const candidatePath='work/imt-b-candidate-bank.json';
const candidate=JSON.parse(fs.readFileSync(candidatePath,'utf8'));
const ce='https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2013-116041830';
const rst='https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-regulamentar/2019-182650687';
const portaria='https://diariodarepublica.pt/dr/detalhe/portaria/851-1994-604454';
const reviewed={
'imt-g1-p9-q5':['a','A sinalização e a imagem mostram uma passagem para peões, por isso devo estar atento à travessia. CE, artigo 103.º.',ce],
'imt-g1-p9-q6':['b','A placa “veículo longo” assinala veículos ou conjuntos com comprimento total superior a 12 m. Portaria n.º 851/94, n.º 20.',portaria],
'imt-g1-p9-q7':['a','A imagem mostra uma linha longitudinal contínua na zona da curva. Não posso ultrapassar transpondo essa linha. RST, artigo 60.º; CE, artigo 41.º.',rst],
'imt-g1-p10-q1':['b','As bandas sonoras também podem alertar para outros perigos ou situações que exigem atenção; não se destinam apenas a assinalar escolas. CE, artigo 25.º, sobre moderação da velocidade perante perigos e utilizadores vulneráveis.',ce],
'imt-g1-p10-q2':['a','A linha longitudinal contínua não pode ser transposta para efetuar a ultrapassagem. RST, artigo 60.º; CE, artigo 41.º.',rst],
'imt-g1-p10-q3':['b','O sinal B2 (STOP) obriga a parar antes de entrar no cruzamento e a ceder passagem. RST, artigo 21.º; CE, artigo 29.º.',rst],
'imt-g1-p10-q4':['a','O sinal B2 (STOP) colocado na entrada que devo seguir obriga a parar e a ceder passagem. RST, artigo 21.º.',rst],
'imt-g1-p10-q5':['a','O sinal STOP obriga-me a parar e a ceder passagem aos veículos que circulam na via em que vou entrar, incluindo o veículo de tração animal. CE, artigo 29.º; RST, artigo 21.º.',ce],
'imt-g1-p10-q6':['a','O sinal STOP obriga-me a parar e a ceder passagem aos veículos que circulam na via em que vou entrar, incluindo o velocípede. CE, artigo 29.º; RST, artigo 21.º.',ce],
'imt-g1-p10-q7':['a','Um veículo estacionado abusivamente pode ser removido pelas autoridades nas condições previstas na lei; não é sempre apreendido. CE, artigo 164.º.',ce],
'imt-g1-p11-q1':['b','Não devo aumentar a velocidade durante a ultrapassagem. O condutor ultrapassado deve facilitar a manobra e não aumentar a velocidade. CE, artigo 38.º.',ce],
'imt-g1-p11-q2':['a','O estacionamento em segunda fila constitui estacionamento proibido e pode originar remoção do veículo, nos termos legais. CE, artigos 49.º e 164.º.',ce],
'imt-g1-p11-q3':['b','À noite, as luzes de presença, por si só, não substituem as luzes de cruzamento exigidas para circular. CE, artigo 61.º.',ce],
'imt-g1-p11-q4':['a','A imagem mostra uma autoestrada. É proibido estacionar nas autoestradas e nos respetivos acessos, salvo nos locais especialmente destinados a esse fim. CE, artigo 72.º.',ce],
'imt-g1-p11-q5':['b','A imagem mostra uma autoestrada, onde o estacionamento só é permitido nos locais especialmente destinados a esse fim. CE, artigo 72.º.',ce],
'imt-g1-p11-q6':['b','O automóvel está a sair de uma propriedade. Quem sai de um prédio ou caminho particular deve sempre ceder passagem. CE, artigo 31.º.',ce],
'imt-g1-p12-q1':['b','A linha amarela contínua junto ao passeio proíbe parar e estacionar naquele lado da via; a entrada de passageiros não afasta essa proibição. RST, artigo 61.º.',rst],
'imt-g1-p12-q2':['a','A marca longitudinal contínua não pode ser pisada ou transposta, salvo as exceções regulamentares. RST, artigo 60.º.',rst],
'imt-g1-p12-q3':['a','A placa de informação mostra “SOS” e a distância de 300 m até ao telefone de emergência. RST, artigo 33.º, sinal H35.',rst],
'imt-g1-p12-q4':['a','O local permite estacionar desde que o veículo fique fora da faixa de rodagem, como exige a regra geral fora das localidades. CE, artigo 48.º.',ce],
'imt-g1-p12-q5':['a','Fora das localidades, devo parar do lado direito e, sempre que possível, fora da faixa de rodagem. CE, artigo 48.º.',ce],
'imt-g1-p12-q7':['b','O sinal C16 proíbe parar e estacionar a partir do local em que está colocado, pelo que não posso parar logo depois dele. RST, artigo 2.º.',rst],
'imt-g1-p13-q1':['a','A imagem mostra visibilidade insuficiente por nevoeiro. É proibido parar ou estacionar em lugares de visibilidade insuficiente. CE, artigo 49.º.',ce],
'imt-g1-p13-q2':['b','Uma linha longitudinal contínua não pode ser pisada ou transposta, pelo que a afirmação é falsa. RST, artigo 60.º.',rst],
'imt-g1-p13-q4':['a','A via tem mais de uma via no mesmo sentido: devo usar a mais à direita, mas posso ocupar a imediatamente à esquerda para ultrapassar ou mudar de direção. CE, artigo 14.º.',ce],
'imt-g1-p13-q5':['b','O sinal B5 manda ceder passagem ao trânsito que se aproxima em sentido contrário no estreitamento. RST, artigo 21.º.',rst],
'imt-g1-p13-q6':['a','Se for necessário fazer marcha atrás num estreitamento, recua o condutor que está mais próximo do local onde o cruzamento é possível. CE, artigo 33.º, n.º 2.',ce]
};
const byId=new Map(candidate.questions.map(q=>[q.id,q]));
for(const [id,[letter,explanation,url]] of Object.entries(reviewed)){
 const q=byId.get(id);if(!q)throw new Error('Pergunta ausente: '+id);
 q.correctOptionId=letter;q.explanation=explanation;q.answerStatus='verified';q.categoryStatus='reviewed-category-B';q.answerSource={publisher:'Diário da República',url};q.answerCheckedOn='2026-12-17';
}
fs.writeFileSync(candidatePath,JSON.stringify(candidate),'utf8');
const canonicalPath='questions.json';const canonical=JSON.parse(fs.readFileSync(canonicalPath,'utf8'));const existing=new Map(canonical.questions.map(q=>[q.id,q]));
for(const id of Object.keys(reviewed)){if(existing.has(id))continue;const q=byId.get(id),g=q.questionSource.group,p=q.questionSource.page;existing.set(id,{id,category:'B',topic:`Grupo IMT ${g}`,prompt:q.prompt,options:q.options,correctOptionId:q.correctOptionId,explanation:q.explanation,answerStatus:q.answerStatus,questionSource:q.questionSource,answerSource:q.answerSource,image:q.image,imageAlt:`Imagem associada à pergunta ${id} no PDF oficial do IMT.`,imageCredit:`Imagem original do IMT — Grupo ${g}, página ${p}.`,checkedOn:q.answerCheckedOn});}
canonical.questions=[...existing.values()];canonical.status='expanded-verified-selection';canonical.description=`${canonical.questions.length} perguntas do IMT com gabarito e explicação revistos com base na legislação. O restante banco candidato continua em validação.`;fs.writeFileSync(canonicalPath,JSON.stringify(canonical,null,2)+'\n','utf8');
const runtime=canonical.questions.map(q=>({id:q.id,topic:q.topic,q:q.prompt,a:q.options.map(o=>o.text),ok:q.options.findIndex(o=>o.id===q.correctOptionId),why:q.explanation,image:q.image,imageAlt:q.imageAlt,imageCredit:q.imageCredit,questionSource:q.questionSource.url,answerSource:q.answerSource?.url??null}));fs.writeFileSync('questions-imt-b.js',`window.VOLANTE_BANK = ${JSON.stringify(runtime)};\n`,'utf8');
console.log(`Validadas ${Object.keys(reviewed).length} perguntas adicionais; banco ativo: ${runtime.length}.`);
