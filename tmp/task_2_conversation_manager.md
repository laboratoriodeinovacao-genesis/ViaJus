
# Tarefa 2: Criação do `ConversationManager`

**Objetivo:** Implementar a classe `ConversationManager`, o novo "cérebro" do chatbot, responsável por gerenciar o estado da conversa de forma dinâmica e flexível.

---

### Subtarefa 2.1: Criar o Arquivo

**Ação:** Crie um novo arquivo no seguinte caminho: `src/app/lib/conversationManager.ts`.

**Explicação Técnica:**
Estamos criando este arquivo dentro do diretório `src/app/lib` para manter a consistência da arquitetura do projeto. Este diretório já contém outros módulos de lógica de negócios do chatbot (como `nluService.ts` e `rulesEngine.ts`). O `ConversationManager` é uma peça fundamental dessa lógica e, portanto, pertence a este local. Ele atuará como o orquestrador que utiliza os outros serviços.

---

### Subtarefa 2.2: Implementar a Classe `ConversationManager`

**Ação:** Copie e cole o código abaixo no arquivo `src/app/lib/conversationManager.ts` que você acabou de criar.

```typescript
// src/app/lib/conversationManager.ts

import { loadEntities, loadRules } from './configReader';
import { checkRules } from './rulesEngine';
import { ISlots, IEntity, IResult } from './types';

export class ConversationManager {
    private slots: Partial<ISlots> = {};
    private entities: IEntity[];
    private questionHistory: string[] = [];

    constructor(initialSlots: Partial<ISlots> = {}) {
        this.entities = loadEntities();
        this.slots = initialSlots;
    }

    public getSlots(): Partial<ISlots> {
        return this.slots;
    }

    public fillSlots(extractedData: Partial<ISlots>) {
        for (const key in extractedData) {
            const typedKey = key as keyof ISlots;
            if (extractedData[typedKey] !== null && extractedData[typedKey] !== undefined) {
                this.slots[typedKey] = extractedData[typedKey];
            }
        }
    }

    public getNextQuestion(): { question: string; options: string[] } | null {
        const nextEntity = this.entities.find(entity => {
            const isMissing = !this.slots.hasOwnProperty(entity.name);
            const notAsked = !this.questionHistory.includes(entity.name);
            return isMissing && notAsked;
        });

        if (nextEntity) {
            this.questionHistory.push(nextEntity.name);
            const options = (nextEntity as any).options || [];
            return { question: nextEntity.question, options };
        }

        return null;
    }

    public getResult(): IResult | null {
        const isFormComplete = this.entities.every(entity => this.slots.hasOwnProperty(entity.name));

        if (isFormComplete) {
            const rules = loadRules();
            return checkRules(this.slots as ISlots, rules);
        }

        return null;
    }

    public getRemainingEntityNames(): string[] {
        return this.entities
            .filter(entity => !this.slots.hasOwnProperty(entity.name))
            .map(entity => entity.name);
    }
}
```

### Explicação Técnica Detalhada do Código

-   **`import`**: Importamos os utilitários para ler os arquivos de configuração (`loadEntities`, `loadRules`), o motor de regras (`checkRules`) e os tipos de dados (`ISlots`, `IEntity`, `IResult`).

-   **`ConversationManager`**: A classe principal.

-   **`slots: Partial<ISlots>`**: Este é o coração do estado da conversa. É um objeto que armazena as informações que já coletamos do usuário (ex: `{ "idade_menor": "menor_16" }`). `Partial<ISlots>` significa que ele pode conter apenas algumas das chaves definidas em `ISlots`, representando um formulário parcialmente preenchido.

-   **`entities: IEntity[]`**: Uma lista de todas as perguntas/campos possíveis que nosso formulário pode ter. É carregada do arquivo `config/entidades.yaml`.

-   **`questionHistory: string[]`**: Um array simples para rastrear as perguntas que já fizemos. Isso evita que o chatbot entre em um loop, fazendo a mesma pergunta repetidamente se o NLU não conseguir extrair a entidade.

-   **`constructor(initialSlots: ...)`**: O construtor permite que a gente inicie uma conversa já com alguns dados. Isso será crucial para manter o estado entre as requisições do usuário. Ele carrega a definição de todas as entidades (`loadEntities()`) e inicializa os `slots`.

-   **`fillSlots(extractedData: ...)`**: Este método atualiza o estado da conversa. Ele pega os dados extraídos pelo NLU e os mescla com os `slots` existentes, garantindo que não sobrescreva um valor já existente com `null`.

-   **`getNextQuestion(): ...`**: Esta é a lógica principal para um chat dinâmico. Em vez de seguir um caminho fixo, ele simplesmente procura pela **primeira entidade** na lista (`this.entities`) que **ainda não está nos `slots`** e que **ainda não foi perguntada**. Se encontrar uma, retorna a pergunta associada a ela. Se não, retorna `null`, indicando que não há mais perguntas a fazer.

-   **`getResult(): IResult | null`**: Este método verifica se o formulário está completo, checando se **todas as entidades** definidas em `entidades.yaml` agora têm um valor correspondente nos `slots`. Se o formulário estiver completo, ele aciona o `rulesEngine` para obter a decisão final. Caso contrário, retorna `null`.

-   **`getRemainingEntityNames(): string[]`**: Um método utilitário que retorna uma lista com os nomes de todas as entidades que ainda faltam ser preenchidas. Passaremos isso para o nosso serviço de NLU para que ele saiba exatamente o que procurar na frase do usuário.

---

**Verificação:**
Após criar este arquivo e colar o código, nada visível mudará no seu aplicativo ainda, e ele continuará "quebrado". Isso é normal. Agora temos o cérebro, mas ele ainda não está conectado a nada. A próxima tarefa será refatorar a rota da API para usar este novo `ConversationManager`.

**Quando estiver pronto, me avise para prosseguirmos para a Tarefa 3.**
