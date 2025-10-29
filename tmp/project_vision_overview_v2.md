
# Visão Geral do Projeto v2 (Corrigida): O Chatbot de Conclusão Rápida

**Objetivo:** Evoluir o chatbot para um **Solucionador de Regras Eficiente**. O sistema deve buscar ativamente a **primeira regra que consiga satisfazer** com o mínimo de informação possível, fazendo perguntas apenas quando for impossível chegar a uma conclusão.

---

### O Conceito Central (Revisado)

A ideia central mudou de "preencher um formulário" para "**encontrar uma regra correspondente o mais rápido possível**".

A cada nova informação fornecida pelo usuário, o chatbot irá imediatamente consultar seu livro de regras (`regras.yaml`). Se alguma regra já puder ser aplicada com os dados disponíveis, o chatbot fornecerá a resposta e encerrará o fluxo. Ele só pedirá mais informações se, e somente se, nenhuma regra puder ser resolvida com o que ele já sabe.

-   **Conclusão Antecipada:** O chatbot não espera ter todos os dados. Ele tenta resolver o problema a cada passo.
-   **Mínimo Esforço para o Usuário:** O objetivo é fazer o menor número de perguntas possível.

---

### A Experiência do Usuário Correta

Vamos revisitar o cenário que expôs a falha na visão anterior:

**Cenário Corrigido: O Atalho Inteligente**

1.  **Usuário diz:** "Meu filho de 17 anos vai viajar pelo Brasil."
2.  **Chatbot (nos bastidores):**
    -   Usa o `nluService` para analisar a frase.
    -   Preenche os `slots`:
        -   `idade_menor`: 'maior_16'
        -   `tipo_viagem`: 'nacional'
3.  **Chatbot (ação - Lógica Corrigida):**
    -   O `ConversationManager` **imediatamente** passa `{ idade_menor: 'maior_16', tipo_viagem: 'nacional' }` para o `rulesEngine`.
    -   O `rulesEngine` varre o `regras.yaml` e encontra a `REGRA_08_NACIONAL_MAIOR16_SOZINHO` (ou a 09), que só precisa dessas duas condições.
    -   Uma correspondência é encontrada!
    -   O chatbot exibe o resultado: "**NÃO PRECISA DE AUTORIZAÇÃO**: Maior de 16 anos pode viajar sozinho em território nacional..."
    -   A conversa é concluída com sucesso.

*Resultado: O chatbot não pergunta desnecessariamente com quem o adolescente vai viajar, pois a regra para maiores de 16 anos em viagens nacionais já fornece uma resposta definitiva. A conversa é encerrada em um único passo.*

---

### Arquitetura Planejada (com Papéis Re-clarificados)

-   **`ConversationManager` (O Cérebro):** Seu ciclo de vida agora é: `Preencher Slot -> Consultar o Juiz -> Se não houver veredito, Fazer a Próxima Pergunta`.
-   **`nluService` (O Intérprete):** Continua o mesmo, ouvindo o usuário.
-   **`rulesEngine` (O Juiz):** Seu papel é mais central. Ele é consultado **a cada passo da conversa**, não apenas no final. Ele precisa ser capaz de dizer "sim, encontrei uma regra" ou "não, ainda não tenho o suficiente".
-   **`config/entidades.yaml` (O Mapa de Perguntas):** Continua sendo a fonte de quais perguntas fazer quando o Juiz não consegue chegar a um veredito.
-   **`config/regras.yaml` (O Livro de Leis):** Continua sendo a fonte da verdade para o Juiz.

---

Esta nova visão está alinhada com sua correção. Se você aprovar este documento `v2`, podemos prosseguir com a implementação, que agora seguirá este fluxo de "conclusão rápida".
