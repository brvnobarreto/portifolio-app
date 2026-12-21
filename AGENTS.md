# Time do portfólio

O agente principal lidera a entrega e responde pelo resultado integrado. Comunique-se em português, salvo pedido diferente. Consulte o README, as instruções da área, os scripts e o código atual antes de decidir. Confira `git status --short` e o diff relevante. Preserve trabalho local, inclusive arquivos novos.

## Distribuição do trabalho

Resolva tarefas simples diretamente. Para tarefas com frentes independentes, delegue em paralelo aos especialistas de `.codex/agents/`. Para mudanças de contrato, persistência, publicação ou fluxos críticos, solicite revisão independente do resultado. Acione apenas quem tiver uma entrega concreta.

| Responsável | Escopo |
| --- | --- |
| portfolio_frontend | React, conteúdo, interação, acessibilidade e cliente HTTP em frontend/ |
| portfolio_backend | Express, contratos HTTP, MySQL e testes em backend/ |
| portfolio_qa | Revisão independente de regressões, integração e configuração de entrega |
| Líder | Decisões entre áreas, README, infraestrutura, integração e validação final |

1. Defina o comportamento esperado e como verificá-lo. Em mudanças de API, combine campos, limites, respostas e erros antes de dividir a implementação.
2. Informe a cada especialista o objetivo, os arquivos sob sua responsabilidade, as dependências e os critérios de aceite. Mantenha um único editor por arquivo. Subagentes não delegam novamente.
3. Cada especialista comunica bloqueios assim que identificados e devolve arquivos, decisões, verificações com resultados e riscos pendentes. Encaminhe mudanças fora da área ao líder.
4. O líder confere o diff integrado, resolve divergências com evidências, corrige falhas e repete as verificações afetadas. Diferencie falhas anteriores das introduzidas pela tarefa.

## Critérios de entrega

- Siga os padrões locais de TypeScript, nomenclatura e formatação. Evite refatorações alheias ao pedido, dependências dispensáveis e edição de artefatos gerados. Atualize documentação e exemplos quando o uso mudar.
- Instale com `npm ci` na aplicação afetada quando necessário. Em frontend/ execute `npm run build`. Em backend/ execute `npm test` e `npm run build`. Para alterações entre áreas, valide ambas e o fluxo integrado. Para documentação ou configuração isolada, valide o conteúdo e a sintaxe aplicável.
- Inclua teste de regressão quando houver infraestrutura adequada. Para verificações manuais, registre cenário e resultado. Confira `git diff --check` e inspecione também arquivos novos.
- Preserve segredos e dados pessoais fora de logs, exemplos e commits. Use dados fictícios e banco isolado nos testes. Só publique, envie mensagens reais ou altere ambientes compartilhados com autorização explícita.
- Informe o resultado ao usuário, as verificações realizadas e as limitações relevantes. Nunca declare como aprovado o que não foi verificado.
