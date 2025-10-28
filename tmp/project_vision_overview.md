
# Visão Geral do Projeto: O Chatbot Dinâmico

**Objetivo:** Evoluir o chatbot de um assistente com fluxo fixo para um **Gerente de Formulário Inteligente e Flexível**. O sistema deve ser capaz de entender a linguagem natural do usuário para preencher as informações de que precisa, em qualquer ordem, e só fazer perguntas quando for estritamente necessário.

---

### O Conceito Central

A ideia é que o chatbot tenha um objetivo claro: preencher um "formulário" virtual (os `slots` definidos em `config/entidades.yaml`). Ele não se importará com a *ordem* em que o formulário é preenchido, apenas que ele *seja* preenchido.

-   **Flexibilidade:** Se o usuário fornecer várias informações de uma só vez, o chatbot irá capturar todas elas.
-   **Inteligência:** Se faltarem informações, o chatbot saberá exatamente qual é a próxima peça do quebra-cabeça que precisa e fará a pergunta correspondente.
-   **Conclusão Baseada em Regras:** Uma vez que o formulário esteja completo, o `rulesEngine` (que mantivemos) entrará em ação para fornecer a resposta final e definitiva, com base nas regras em `config/regras.yaml`.

---

### A Experiência do Usuário Desejada

Para ilustrar, vamos imaginar dois cenários de usuário:

**Cenário 1: O Usuário Direto e Informativo**

1.  **Usuário diz:** "Olá, meu filho de 10 anos vai viajar para fora do país com a mãe dele. O pai não vai junto."
2.  **Chatbot (nos bastidores):**
    -   Usa o `nluService` para analisar a frase.
    -   Preenche múltiplos `slots` de uma só vez:
        -   `idade_menor`: 'menor_16'
        -   `tipo_viagem`: 'internacional'
        -   `tipo_acompanhante_internacional`: 'um_dos_pais'
3.  **Chatbot (ação):**
    -   O `ConversationManager` vê que a única informação que falta é se o pai autorizou a viagem (`autorizacao_outro_genitor`).
    -   Ele faz a **única pergunta que falta**: "O outro genitor (que não irá viajar junto) autorizou a viagem por escrito?"

*Resultado: O chatbot pulou várias perguntas desnecessárias, tornando a conversa rápida e eficiente.*

**Cenário 2: O Usuário Indireto**

1.  **Usuário diz:** "Preciso de uma autorização de viagem."
2.  **Chatbot (nos bastidores):**
    -   O `nluService` não encontra nenhuma entidade na frase.
    -   O `ConversationManager` vê que todos os `slots` estão vazios.
3.  **Chatbot (ação):**
    -   Ele pega a **primeira pergunta** da lista de entidades que ainda não foi respondida: "Qual a idade do menor?"
4.  **Usuário diz:** "12 anos."
5.  **Chatbot (nos bastidores):**
    -   Preenche o `slot` `idade_menor`: 'menor_16'.
    -   O `ConversationManager` verifica novamente e vê que o próximo `slot` vazio é `tipo_viagem`.
6.  **Chatbot (ação):**
    -   Faz a próxima pergunta necessária: "A viagem é nacional ou internacional?"

*Resultado: O chatbot guia o usuário passo a passo, mas de forma dinâmica, sempre perguntando a próxima informação logicamente necessária, sem depender de um caminho fixo.*

---

### Arquitetura Planejada

-   **`ConversationManager` (O Cérebro):** Orquestra a conversa. Sabe quais informações (`slots`) já tem e qual a próxima a ser buscada.
-   **`nluService` (O Intérprete):** Ouve o usuário e traduz a linguagem natural em dados estruturados (`slots`).
-   **`rulesEngine` (O Juiz):** Recebe o formulário preenchido do `ConversationManager` e aplica as regras para dar o veredito final.
-   **`config/entidades.yaml` (O Formulário):** A lista de todas as informações que o Cérebro precisa coletar.
-   **`config/regras.yaml` (O Livro de Leis):** As regras que o Juiz usa para tomar sua decisão.

---

Se esta visão estiver alinhada com o que você imagina, por favor, confirme. Assim, podemos prosseguir com confiança para as próximas tarefas de implementação, sabendo que estamos construindo o sistema certo.
