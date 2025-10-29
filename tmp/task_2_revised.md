
# Tarefa 2 (Revisada): Implementando a Lógica de Conclusão Rápida

**Objetivo:** Modificar os componentes centrais (`rulesEngine` e `ConversationManager`) para suportar a nova estratégia de tentar resolver uma regra a cada passo da conversa, em vez de esperar o preenchimento completo do formulário.

---

### Subtarefa 2.1: Fortalecer o `rulesEngine` para Lidar com Dados Parciais

**Problema:** A função `checkRules` atual assume que o objeto `slots` está completo. Se uma regra precisa de uma informação que ainda não foi coletada, a função falha em vez de simplesmente ignorar a regra.

**Solução:** Vamos tornar a `checkRules` mais inteligente. Ela deve ignorar uma regra se os `slots` necessários por ela ainda não estiverem disponíveis.

**Ação:** Substitua o conteúdo do arquivo `src/app/lib/rulesEngine.ts` pelo código abaixo.

```typescript
// src/app/lib/rulesEngine.ts

import { ISlots, IRule, IResult } from './types';

export function checkRules(slots: Partial<ISlots>, rules: IRule[]): IResult | null {
  for (const rule of rules) {
    let isRuleApplicable = true;

    // Itera sobre as condições da regra para ver se temos os dados para avaliá-la
    for (const key in rule.conditions) {
      const conditionKey = key as keyof ISlots;

      // Se um slot exigido pela condição da regra NÃO estiver nos slots coletados,
      // esta regra ainda não é aplicável. Pulamos para a próxima regra.
      if (!slots.hasOwnProperty(conditionKey)) {
        isRuleApplicable = false;
        break;
      }

      // Se o slot existe, mas o valor não corresponde, a regra não é aplicável.
      const conditionValue = rule.conditions[conditionKey];
      const slotValue = slots[conditionKey];
      if (String(conditionValue) !== String(slotValue)) {
        isRuleApplicable = false;
        break;
      }
    }

    // Se, após checar todas as condições, a regra ainda for aplicável, encontramos um resultado!
    if (isRuleApplicable) {
      return {
        ruleName: rule.name,
        decision: rule.result.decision,
        detail: rule.result.detail,
        reasoning: rule.result.reasoning,
      };
    }
  }

  // Se nenhuma regra foi aplicável com os slots atuais, retorna null.
  return null;
}
```

**Explicação Técnica da Mudança:**

-   A assinatura da função agora aceita `Partial<ISlots>`, reconhecendo oficialmente que o objeto `slots` pode estar incompleto.
-   A lógica interna foi invertida: em vez de assumir que uma regra corresponde (`match = true`) e procurar por falhas, agora verificamos se a regra é aplicável (`isRuleApplicable`).
-   A verificação `!slots.hasOwnProperty(conditionKey)` é a mudança crucial. Ela permite que o motor de regras ignore elegantemente as regras para as quais ainda não temos dados, em vez de falhar.

---

### Subtarefa 2.2: Simplificar e Adaptar o `ConversationManager`

**Problema:** O `ConversationManager` anterior tinha uma lógica falha em `getResult` que esperava o formulário completo.

**Solução:** Vamos remover essa lógica falha. O `ConversationManager` se tornará um gerenciador de estado mais puro. Sua principal responsabilidade será manter os `slots` e saber qual a próxima pergunta a fazer. A decisão de *quando* chamar o `rulesEngine` será da API, mas o `ConversationManager` não terá mais a premissa errada de "formulário completo".

**Ação:** Substitua o conteúdo do arquivo `src/app/lib/conversationManager.ts` pelo código abaixo.

```typescript
// src/app/lib/conversationManager.ts

import { loadEntities } from './configReader';
import { ISlots, IEntity } from './types';

export class ConversationManager {
    private slots: Partial<ISlots> = {};
    private entities: IEntity[];
    private questionHistory: string[] = [];

    constructor(initialSlots: Partial<ISlots> = {}) {
        this.entities = loadEntities();
        this.slots = initialSlots;
        // Preenche o histórico com as perguntas que já foram respondidas
        this.questionHistory = Object.keys(initialSlots);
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

    public getRemainingEntityNames(): string[] {
        return this.entities
            .filter(entity => !this.slots.hasOwnProperty(entity.name))
            .map(entity => entity.name);
    }
}
```

**Explicação Técnica da Mudança:**

-   Removemos o método `getResult()` que continha a lógica falha. A responsabilidade de chamar o `rulesEngine` será da nossa rota de API, que terá o fluxo de controle principal.
-   O `constructor` agora é um pouco mais inteligente: ele pré-povoa o `questionHistory` com as chaves dos `initialSlots`. Isso evita que, ao recarregar o estado, o chatbot faça uma pergunta que já foi respondida.
-   A classe agora está mais enxuta e alinhada com o princípio de responsabilidade única: ela gerencia o **estado da conversa** (`slots` e `history`), mas não dita mais o **fluxo da conversa**. Ela apenas fornece os métodos (`getNextQuestion`) para que o orquestrador (nossa API) possa decidir o que fazer.

---

**Verificação:**
Após aplicar estas duas mudanças, seu código ainda estará "quebrado", mas agora temos os blocos de construção corretos e robustos. O `rulesEngine` está pronto para qualquer quantidade de dados, e o `ConversationManager` é um gerenciador de estado confiável.

**Quando estiver pronto, me avise para prosseguirmos para a Tarefa 3, onde finalmente conectaremos tudo na rota da API.**
