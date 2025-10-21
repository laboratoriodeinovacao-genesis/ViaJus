# Roadmap do Projeto ViaJus

Este arquivo documenta o plano de desenvolvimento para a aplicação ViaJus. A abordagem central é a criação de um questionário dinâmico e interativo, alimentado por uma árvore de decisão definida em `decision-tree.yaml`, garantindo máxima manutenibilidade e uma excelente experiência de usuário.

---

### Fase 1: Construção do Questionário Dinâmico (Frontend)

O objetivo desta fase é ter uma interface web funcional que lê a árvore de decisão e guia o usuário através das perguntas até um resultado final.

- **Passo 1.1:** Limpar a página inicial padrão do Next.js.
- **Passo 1.2:** Criar um componente de `Navbar` (cabeçalho) reutilizável.
- **Passo 1.3:** **(Novo)** Instalar a biblioteca `js-yaml` e criar uma função utilitária para carregar e "parsear" o arquivo `decision-tree.yaml` no lado do servidor.
- **Passo 1.4:** **(Novo)** Implementar o "motor" do questionário na página principal (`src/app/page.tsx`):
    - Carregar os dados da árvore de decisão.
    - Usar o hook `useState` do React para controlar o nó atual (`currentNodeId`).
    - Renderizar dinamicamente o conteúdo do nó atual (seja uma pergunta com opções ou um resultado final).
    - Implementar a lógica de clique nos botões de opção para atualizar o estado e avançar para o próximo nó.
- **Passo 1.5:** **(Novo)** Estilizar os diferentes tipos de resultado (`success`, `required`, `info`) para que fiquem visualmente claros para o usuário.
- **Passo 1.6:** **(Novo)** Adicionar um botão para "Reiniciar" o questionário.

**Resultado esperado:** Uma aplicação web completamente funcional que permite ao usuário navegar pela árvore de decisão do início ao fim. A funcionalidade de preencher formulários e gerar PDF será adicionada posteriormente.

---

### Fase 2: Integração do Formulário e Geração de PDF

O objetivo é adicionar a funcionalidade de geração de documentos para os casos em que a autorização é necessária.

- **Passo 2.1:** Criar um componente de formulário React (`AuthorizationForm.tsx`) com todos os campos necessários para o documento.
- **Passo 2.2:** Modificar o motor do questionário para, nos nós finais do tipo `required`, exibir este formulário em vez de apenas o texto de resultado.
- **Passo 2.3:** Configurar o **Prisma** e o banco de dados **SQLite** para a tabela de métricas.
- **Passo 2.4:** Criar a **API Route** (`/api/generate-pdf`) no Next.js.
- **Passo 2.5:** Instalar a biblioteca `pdf-lib`.
- **Passo 2.6:** Implementar a lógica na API Route para:
    - Receber os dados do formulário.
    - Registrar a métrica no banco de dados via Prisma.
    - Gerar o PDF com os dados recebidos.
    - Retornar o PDF para o usuário.
- **Passo 2.7:** Conectar o formulário do frontend à API Route.

**Resultado esperado:** O projeto completo. O usuário pode responder ao questionário e, se necessário, preencher um formulário para receber um PDF com a autorização preenchida.

---

### Fase 3: Refinamentos e Melhorias (Opcional)

- Adicionar testes automatizados.
- Melhorar a acessibilidade (ARIA).
- Otimizar o desempenho.