
# Tarefa 1: Limpeza da Lógica Antiga da Árvore de Decisão

**Objetivo:** Remover completamente os componentes que controlavam o fluxo de conversa rígido e predefinido, deixando o caminho livre para a implementação do novo `ConversationManager` dinâmico.

---

### Subtarefa 1.1: Excluir o Arquivo de Definição da Árvore

**Ação:** Exclua o arquivo `decision-tree.yaml`.

**Explicação Técnica:**
Este arquivo YAML era o "mapa" da sua conversa. Ele continha uma estrutura de nós (nós) que ditava cada passo que o chatbot poderia dar. Cada nó tinha um texto de pergunta e "opções" que levavam a outros nós de forma predeterminada. Ao remover este arquivo, você está efetivamente eliminando o roteiro fixo que o chatbot era forçado a seguir. A nova abordagem não usará um mapa estático, mas sim decidirá dinamicamente qual pergunta fazer com base nas informações que ainda faltam.

---

### Subtarefa 1.2: Excluir o Carregador da Árvore de Decisão

**Ação:** Exclua o arquivo `src/app/lib/decision-tree-loader.ts`.

**Explicação Técnica:**
O único propósito deste arquivo era ler `decision-tree.yaml` do sistema de arquivos e convertê-lo (deserializá-lo) em um objeto JavaScript que o código pudesse entender. Como o arquivo YAML não existe mais, este carregador se tornou obsoleto. Mantê-lo no projeto apenas adicionaria código morto, o que pode confundir a manutenção futura.

---

### Subtarefa 1.3: Excluir o Motor da Árvore de Decisão

**Ação:** Exclua o arquivo `src/app/lib/decisionTree.ts`.

**Explicação Técnica:**
Este arquivo continha a classe `DecisionTreeConversation`, que era o "cérebro" do sistema antigo. Era aqui que a lógica de "ler o nó atual", "olhar para a entrada do usuário", "escolher a próxima opção" e "avançar para o próximo nó" era executada. Esta classe é a implementação direta do fluxo rígido que você quer remover. Vamos substituí-la completamente por uma nova classe (`ConversationManager`) com uma lógica fundamentalmente diferente, focada em preencher um formulário de maneira flexível em vez de seguir um caminho predefinido.

---

**Verificação:**
Após excluir esses três arquivos, seu projeto estará "quebrado" se você tentar iniciar o chat, o que é esperado. A API em `src/app/api/chat/route.ts` ainda tentará importar e usar `DecisionTreeConversation`, resultando em um erro. Não se preocupe, este é o sinal de que a limpeza foi bem-sucedida. Nossa próxima tarefa será consertar isso, começando a construir a nova lógica.

**Quando estiver pronto e tiver concluído estas etapas, me avise para passarmos para a Tarefa 2.**
