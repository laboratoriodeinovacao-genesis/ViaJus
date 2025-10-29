
# Análise Técnica Detalhada do Chatbot ViaJus

## 1. Visão Geral da Arquitetura

O chatbot é construído com uma arquitetura de árvore de decisão, onde a conversa é guiada por um fluxo predefinido em um arquivo YAML. Ele combina essa árvore com um serviço de Processamento de Linguagem Natural (NLU) para extrair informações da entrada do usuário e um motor de regras para determinar o resultado final com base nas informações coletadas.

A arquitetura pode ser dividida em três partes principais:

1.  **Frontend (Cliente):** A interface do chat com a qual o usuário interage. Construída em React (Next.js), é responsável por exibir mensagens e capturar a entrada do usuário.
2.  **Backend (Servidor):** Uma API route do Next.js que recebe as mensagens do usuário, processa a lógica da conversa e retorna a resposta do assistente.
3.  **Módulos de Lógica:** Um conjunto de módulos no lado do servidor que lidam com a árvore de decisão, NLU e o motor de regras.

---

## 2. Fluxo de Execução Detalhado

Aqui está o passo a passo do que acontece quando um usuário envia uma mensagem:

1.  **Captura da Mensagem (Frontend):**
    *   O usuário digita uma mensagem na interface do chat e clica em "Enviar".
    *   O componente `src/components/ChatClient.tsx` captura a mensagem.
    *   O estado do componente é atualizado para exibir a mensagem do usuário na tela.
    *   Uma requisição `POST` é enviada para a API em `/api/chat` com a mensagem do usuário no corpo da requisição.

2.  **Processamento da Requisição (Backend):**
    *   O arquivo `src/app/api/chat/route.ts` recebe a requisição `POST`.
    *   Uma nova instância de `DecisionTreeConversation` (de `src/app/lib/decisionTree.ts`) é criada. **Importante:** como a conversa é sem estado (stateless) no backend, cada mensagem do usuário inicia uma nova instância, recomeçando a conversa.
    *   O método `processInput` da instância `DecisionTreeConversation` é chamado com a mensagem do usuário.

3.  **Lógica da Conversa (Módulos de Lógica):**
    *   **Extração de Entidades (NLU):**
        *   Dentro de `processInput`, o `nluService` (`src/app/lib/nluService.ts`) é chamado.
        *   Este serviço usa a API do Google Gemini para analisar a mensagem do usuário e extrair "entidades" (informações relevantes como idade, tipo de viagem, etc.) e a "intenção" do usuário (com base nas opções disponíveis no nó atual da árvore).
    *   **Navegação na Árvore de Decisão:**
        *   O `DecisionTreeConversation` usa a intenção extraída para determinar qual é o próximo nó na árvore de decisão.
        *   A árvore de decisão é carregada do arquivo `decision-tree.yaml` pelo `decision-tree-loader.ts`.
        *   A classe `DecisionTreeConversation` avança para o próximo nó.
    *   **Verificação de Regras (se aplicável):**
        *   Se o nó atual for do tipo `final`, o `rulesEngine` (`src/app/lib/rulesEngine.ts`) é acionado.
        *   O motor de regras carrega as regras de `config/regras.yaml` e as entidades de `config/entidades.yaml`.
        *   Ele compara as informações coletadas do usuário (os "slots") com as condições das regras para encontrar uma correspondência.
        *   Se uma regra correspondente for encontrada, o resultado final (a "decisão") é determinado.

4.  **Geração da Resposta (Backend):**
    *   Com base no nó atual da árvore de decisão (seja uma pergunta ou um resultado final), a API `/api/chat` formata uma resposta.
    *   Se o nó for uma pergunta, a resposta inclui o texto da pergunta e as opções.
    *   Se o nó for final, a resposta inclui o título e a descrição do resultado.
    *   A resposta é enviada de volta para o frontend em formato JSON.

5.  **Exibição da Resposta (Frontend):**
    *   O `ChatClient.tsx` recebe a resposta da API.
    *   O estado do componente é atualizado para exibir a resposta do assistente na tela.
    *   Se a resposta incluir opções, elas são exibidas como botões.

---

## 3. Arquivos Chave e Suas Funções

*   `src/app/pages/chat/page.tsx`:
    *   **Função:** A página que renderiza o componente de chat. É o ponto de entrada para a interface do chat.

*   `src/components/ChatClient.tsx`:
    *   **Função:** O coração do frontend do chat. Gerencia o estado da conversa no lado do cliente (mensagens, entrada do usuário, estado de carregamento), lida com o envio de mensagens para o backend e exibe as respostas.

*   `src/app/api/chat/route.ts`:
    *   **Função:** O endpoint da API do backend. Orquestra o processo de conversação no lado do servidor, chamando os serviços de NLU e a lógica da árvore de decisão.

*   `src/app/lib/decisionTree.ts`:
    *   **Função:** Contém a classe `DecisionTreeConversation`, que gerencia o fluxo da conversa. Ele mantém o controle do nó atual, processa a entrada do usuário e navega na árvore de decisão.

*   `src/app/lib/decision-tree-loader.ts`:
    *   **Função:** Responsável por carregar e analisar o arquivo `decision-tree.yaml`, transformando-o em um objeto JavaScript que a lógica da árvore de decisão pode usar.

*   `src/app/lib/nluService.ts`:
    *   **Função:** O serviço de Processamento de Linguagem Natural. Ele se comunica com a API do Google Gemini para extrair informações estruturadas (entidades e intenções) do texto não estruturado do usuário.

*   `src/app/lib/rulesEngine.ts`:
    *   **Função:** O motor de regras. Ele pega as informações coletadas do usuário e as compara com um conjunto de regras predefinidas para chegar a uma conclusão ou decisão final.

*   `src/app/lib/configReader.ts`:
    *   **Função:** Um utilitário para ler os arquivos de configuração YAML (`entidades.yaml` e `regras.yaml`).

---

## 4. Alimentando o Sistema: Os Arquivos de Configuração

O comportamento do chatbot é amplamente definido por três arquivos YAML:

*   `decision-tree.yaml`:
    *   **O que faz:** Define a estrutura e o fluxo da conversa. Cada "nó" na árvore representa um passo na conversa (uma pergunta ou um resultado final). As "opções" em cada nó definem os caminhos possíveis que a conversa pode seguir.
    *   **Como modificar:** Para alterar o fluxo da conversa, adicionar novas perguntas ou mudar as opções, você deve editar este arquivo.

*   `config/entidades.yaml`:
    *   **O que faz:** Define as "entidades" ou os pedaços de informação que o chatbot precisa coletar do usuário (por exemplo, `idade_menor`, `tipo_viagem`). Essencialmente, define o "formulário" que o chatbot está tentando preencher.
    *   **Como modificar:** Se você precisar que o chatbot colete um novo tipo de informação, você deve adicionar uma nova entidade aqui.

*   `config/regras.yaml`:
    *   **O que faz:** Define as regras que determinam o resultado final. Cada regra tem uma "condição" (um conjunto de valores de entidade) e um "resultado" (a decisão a ser tomada se a condição for atendida).
    *   **Como modificar:** Para alterar as decisões finais ou adicionar novas condições para resultados diferentes, você deve editar este arquivo.

---

## 5. Como Modificar Profundamente o Sistema

Com base na sua solicitação, aqui estão os pontos de partida para modificações profundas:

*   **Para alterar o fluxo da conversa:**
    *   **Arquivo principal:** `decision-tree.yaml`.
    *   **Ações:** Adicione, remova ou modifique os nós e suas conexões (`next`). Você pode criar novos ramos na conversa ou alterar as perguntas feitas ao usuário.

*   **Para coletar novas informações do usuário:**
    *   **Arquivos:** `config/entidades.yaml` e `decision-tree.yaml`.
    *   **Ações:**
        1.  Adicione a nova entidade em `config/entidades.yaml`.
        2.  Adicione um novo nó de pergunta em `decision-tree.yaml` para fazer a pergunta correspondente ao usuário.
        3.  Atualize o `nluService.ts` para garantir que o modelo Gemini esteja instruído a extrair essa nova entidade.

*   **Para mudar as decisões finais:**
    *   **Arquivo principal:** `config/regras.yaml`.
    *   **Ações:** Modifique as condições ou os resultados das regras existentes, ou adicione novas regras para cobrir mais cenários.

*   **Para implementar uma conversa com estado (stateful):**
    *   **Desafio:** Atualmente, o backend não se lembra do histórico da conversa.
    *   **Solução:** Você precisaria de uma maneira de armazenar o estado da conversa (os "slots" coletados) entre as requisições. Isso pode ser feito usando:
        *   **Sessões do Next.js:** Armazene o estado da conversa na sessão do usuário.
        *   **Banco de dados ou cache (como Redis):** Associe um ID de sessão a um objeto de estado da conversa.
    *   **Mudanças necessárias:**
        *   Em `src/app/api/chat/route.ts`, em vez de criar uma `new DecisionTreeConversation()` a cada vez, você recuperaria o estado da conversa da sessão/banco de dados e o carregaria na instância.
        *   O frontend precisaria enviar um ID de sessão com cada requisição.

Espero que esta análise técnica detalhada seja útil para você entender e modificar o sistema do chatbot.
