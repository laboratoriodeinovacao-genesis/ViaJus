
# Tarefa 3: Implementando o Novo ConversationManager Guiado pela Árvore

**Objetivo:** Substituir a lógica de formulário sequencial por um gerenciador de conversas (`ConversationManager`) que siga o fluxo lógico definido em `decision-tree.yaml`, mas que ainda permita flexibilidade.

---

### Subtarefa 3.1: Criar o `decision-tree-loader.ts`

**Problema:** Para que o `ConversationManager` possa navegar na árvore de decisão, ele primeiro precisa que a árvore seja carregada e formatada como um objeto JavaScript. A lógica para isso havia sido removida anteriormente.

**Solução:** Reintroduzir um arquivo utilitário, `decision-tree-loader.ts`, cuja única responsabilidade é ler o `decision-tree.yaml` e prepará-lo para uso.

**Ação:** O arquivo `src/app/lib/decision-tree-loader.ts` foi criado/atualizado com o seguinte código:

```typescript
// src/app/lib/decision-tree-loader.ts
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export interface DecisionNodeOption {
  text: string;
  next: string;
}

export interface DecisionNode {
  id: string;
  type: 'question' | 'final';
  text?: string;
  options?: DecisionNodeOption[];
  outcome_type?: 'success' | 'required' | 'info';
  title?: string;
  description?: string;
}

export interface DecisionTree {
  startNode: string;
  nodes: {
    [key: string]: DecisionNode;
  };
}

export function loadDecisionTree(): DecisionTree {
  const filePath = path.join(process.cwd(), 'decision-tree.yaml');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = yaml.load(fileContents) as DecisionTree;
  return data;
}
```

**Explicação Técnica:** Este arquivo exporta a função `loadDecisionTree` e as interfaces de dados (`DecisionNode`, `DecisionTree`). Ele é um componente de infraestrutura essencial para a nova abordagem.

---

### Subtarefa 3.2: Criar o `ConversationManager`

**Problema:** Precisamos de um componente central que orquestre a conversa. Ele deve saber qual é o passo atual, processar a resposta do usuário e decidir para onde ir em seguida, usando a `decision-tree.yaml` como guia.

**Solução:** Criar a nova classe `ConversationManager`, que atua como o navegador da árvore de decisão.

**Ação:** O arquivo `src/app/lib/ConversationManager.ts` foi criado com o seguinte código:

```typescript
// src/app/lib/ConversationManager.ts
import { loadDecisionTree, DecisionTree, DecisionNode } from './decision-tree-loader';
import { extractEntities } from './nluService';
import { ISlots } from './types';

export class ConversationManager {
  private tree: DecisionTree;
  private currentNode: DecisionNode;
  private slots: Partial<ISlots> = {};

  constructor(initialSlots: Partial<ISlots> = {}) {
    this.tree = loadDecisionTree();
    this.currentNode = this.tree.nodes[this.tree.startNode];
    this.slots = initialSlots;
  }

  public getCurrentNode(): DecisionNode {
    return this.currentNode;
  }

  public getSlots(): Partial<ISlots> {
    return this.slots;
  }

  public async processInput(userInput: string): Promise<DecisionNode> {
    const options = this.currentNode.options?.map(o => o.text) || [];
    const extracted = await extractEntities(userInput, [], options);

    const { intent, ...extractedSlots } = extracted;
    this.slots = { ...this.slots, ...extractedSlots };

    let nextNodeId: string | null = null;
    if (intent) {
        const chosenOption = this.currentNode.options?.find(o => o.text === intent);
        if (chosenOption) {
            nextNodeId = chosenOption.next;
        }
    }

    if (nextNodeId && this.tree.nodes[nextNodeId]) {
        this.currentNode = this.tree.nodes[nextNodeId];
    }

    return this.currentNode;
  }
}
```

**Explicação Técnica da Mudança:**

-   **`constructor`**: Ao ser criada, a classe imediatamente carrega a `decision-tree.yaml` usando o `loader` e define o `currentNode` (nó atual) para o `startNode` da árvore. Isso prepara a conversa para começar.
-   **`processInput(userInput)`**: Este é o método principal. Ele executa uma sequência lógica:
    1.  **Extração:** Envia a mensagem do usuário e as opções do nó atual para o `nluService`. O objetivo é descobrir a **intenção** do usuário (qual opção ele escolheu) e quaisquer **entidades/slots** (informações extras).
    2.  **Preenchimento de Slots:** Atualiza o estado interno (`this.slots`) com qualquer nova informação que o usuário tenha fornecido.
    3.  **Navegação:** Se uma `intent` (intenção) foi claramente identificada, ele a usa para encontrar o `nextNodeId` nas opções do nó atual.
    4.  **Avanço:** Se um `nextNodeId` válido for encontrado, ele atualiza o `this.currentNode`, movendo efetivamente a conversa para o próximo passo da árvore.
    5.  **Retorno:** Ele retorna o nó atualizado, que a API usará para formular a resposta ao usuário.

-   **Flexibilidade vs. Estrutura:** Este design equilibra os dois requisitos. Ele segue a **estrutura** da árvore (só avança para os nós definidos em `next`), mas usa a **flexibilidade** do NLU para entender qual caminho seguir, mesmo que o usuário não clique em um botão e apenas digite a opção.

---

**Verificação:**
Com estes arquivos criados, agora temos o motor da conversa pronto. Ele está alinhado com a sua necessidade de seguir a lógica da árvore de decisão.

**O próximo passo (Tarefa 4) será integrar este novo `ConversationManager` na nossa rota de API (`src/app/api/chat/route.ts`), substituindo a lógica antiga.**
