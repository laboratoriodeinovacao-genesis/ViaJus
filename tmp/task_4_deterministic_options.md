# Tarefa 4: Implementar Opções Determinísticas para o Chatbot

**Objetivo:** Modificar a arquitetura para que as opções de múltipla escolha (botões) não dependam da NLU, tornando as respostas determinísticas e corrigindo o bug de interpretação.

## Subtarefas

### 1. Atualizar Estrutura de Configuração
- **Arquivo:** `config/entidades.yaml`
- **Ação:** Modificar as `options` de uma lista de strings para uma lista de objetos, cada um contendo `text` (para exibição) e `value` (para lógica interna).
- **Exemplo:**
  ```yaml
  - name: type_companion_nacional_bellow_16
    question: Com quem a criança vai viajar?
    options:
      - text: Pais ou responsáveis
        value: pais_responsaveis
      - text: Sozinha
        value: sozinha
  ```

### 2. Atualizar Tipos (TypeScript)
- **Arquivo:** `src/app/lib/types.ts`
- **Ação:**
    - Em `IEntity`, alterar `options?: string[]` para `options?: { text: string; value: string; }[]`.
    - Em `IAssistantAction`, alterar `options?: string[]` para `options?: { text: string; value: string; }[]`.
    - Em `IAssistantAction`, adicionar a propriedade `questionSlot?: string` para rastrear qual slot está sendo perguntado.

### 3. Atualizar Leitor de Configuração
- **Arquivo:** `src/app/lib/configReader.ts`
- **Ação:** Ajustar a função `loadEntities` para que ela consiga ler a nova estrutura de `options` do arquivo YAML.

### 4. Atualizar o Gerenciador da Conversa
- **Arquivo:** `src/app/lib/ConversationManager.ts`
- **Ação:**
    - Modificar `getNextQuestion` para que retorne também o nome do slot que está sendo perguntado (`questionSlot`).
    - Modificar a assinatura de `processInput` para aceitar um parâmetro opcional, `answeredSlot?: { name: string; value: string }`.
    - Dentro de `processInput`, adicionar uma lógica: se `answeredSlot` existir, preencher o slot diretamente com o valor fornecido e **pular** a chamada à NLU (`extractEntities`). Se não, proceder com a NLU como de costume.

### 5. Atualizar a Rota da API
- **Arquivo:** `src/app/api/chat/route.ts`
- **Ação:**
    - Ler o `answeredSlot` opcional do corpo da requisição POST.
    - Passar o `answeredSlot` para o `conversation.processInput`.
    - Na resposta, incluir o `questionSlot` e as `options` estruturadas no objeto `action`.

### 6. Atualizar o Componente do Cliente
- **Arquivo:** `src/components/ChatClient.tsx`
- **Ação:**
    - Criar um novo estado para armazenar o `questionSlot` atual: `const [questionSlot, setQuestionSlot] = useState<string | null>(null);`.
    - Alterar o estado das opções para: `useState<{ text: string; value: string; }[]>([])`.
    - Modificar a função `sendMessage` para aceitar um segundo parâmetro opcional `answeredSlot`.
    - Ao renderizar os botões, usar `option.text` para o texto.
    - O `onClick` do botão deve chamar `sendMessage` passando o texto da opção como primeiro argumento (para exibição no chat) e o objeto `{ name: questionSlot, value: option.value }` como segundo argumento.
