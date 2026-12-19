# Banco de perguntas do Volante

## Objetivo

Preparar um banco grande para a categoria B e gerar um simulado aleatório com 30 perguntas, 30 minutos e aprovação com pelo menos 27 respostas certas. A referência de escala é a contagem de 3.910 perguntas B indicada pelo Bom Condutor; esse número descreve a base deles, não uma garantia de que o IMT tenha exatamente o mesmo total.

## Fontes e limites

- O IMT disponibiliza PDFs de perguntas de exame, com enunciados, opções e imagens. O conteúdo é a fonte de partida para este projeto.
- Os PDFs não assinalam o gabarito. Cada resposta correta tem de ser conferida separadamente na legislação; não se deve usar perguntas sem gabarito verificado num teste com correção automática.
- As perguntas selecionadas no Volante vêm dos PDFs públicos do IMT. O gabarito tem de ser conferido separadamente na legislação.
- Se o projeto for publicado para outras pessoas, confirmar as condições de reutilização dos PDFs/imagens do IMT e manter atribuição clara.

## Estado atual

- A aplicação sorteia 30 perguntas entre 250 perguntas com chave de resposta ativa, com imagens, cronómetro de 30 minutos, correção, explicação e resultado de aprovação/reprovação. Destas, 220 estão marcadas como `verified`; 30 do conjunto inicial ainda estão em auditoria de fontes.
- `questions.json`: seleção inicial de 30 perguntas da categoria B, com origem por grupo/página e respostas revistas à luz das fontes legais.
- `questions-imt-b.js`: banco ativo de 250 perguntas com gabarito e explicação.
- `assets/imt-bank/`: 3.912 recortes das páginas oficiais associados às perguntas candidatas.
- Extração em lote: `work/imt-b-candidate-bank.json` contém 3.912 perguntas candidatas, com opções, referência ao grupo/página e caminho para a imagem recortada. Foram produzidos 3.912 recortes em `assets/imt-bank/`.
- Os 3.912 registos são um filtro automático preliminar por categoria B, não um banco confirmado nem equivalente ao Bom Condutor. O conjunto ainda não está ligado ao teste; só entra depois de validação de categoria e gabarito. O filtro precisa de auditoria e pode conter perguntas de outras categorias, faltar perguntas B ou incluir erros de extração.
- 220 candidatos têm gabarito validado por lei ou fonte técnica oficial; 30 perguntas do conjunto inicial têm uma chave revista, mas ainda carecem de completar a auditoria da fonte. Os outros 3662 candidatos continuam sem chave e fora do teste.
- `work/imt-raw-questions.json`: extração textual preliminar dos PDFs, ainda sujeita a revisão.

## Regras para uma pergunta entrar no banco de treino

1. Confirmar que se aplica à categoria B.
2. Conferir enunciado e opções contra a página certa do PDF do IMT; confirmar também a imagem, quando exista.
3. Identificar a opção correta consultando a lei ou regulamento oficial em vigor; para matéria técnica, usar uma fonte oficial ou técnica adequada. Registar o artigo ou referência, o URL e a data da verificação.
4. Escrever uma explicação curta em português claro, coerente com a fonte jurídica.
5. Detetar duplicados e verificar a extração de texto (acentos, símbolos, números e opções partidas entre linhas).
6. Só marcar `answerStatus: "verified"` depois destes passos. Os restantes ficam fora de qualquer teste com correção automática; os 30 registos iniciais ainda estão ativos enquanto concluo a auditoria das fontes.

## Próximas fases

1. Auditar o filtro de categoria e a extração em amostras de cada grupo.
2. Confirmar gabarito e explicação com fontes oficiais, guardando a origem por pergunta.
3. Integrar no Volante apenas itens verificados e imagens recortadas com referência à página de origem.
4. Expandir o banco em lotes até à cobertura completa, mantendo origem e estado de validação por registo.
