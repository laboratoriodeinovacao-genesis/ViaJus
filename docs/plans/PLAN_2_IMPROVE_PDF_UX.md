# Plano de Melhoria: Experiência do Usuário (UX) e Mobile

## Contexto Atual
A visualização do PDF é feita utilizando a tag HTML `<object data={url} ... />`.
- **Problema Crítico:** Navegadores móveis (especialmente iOS Safari e Chrome Android) têm suporte limitado ou inexistente para renderizar PDFs diretamente via `<object>` ou `<iframe>`. Isso resulta em uma tela em branco ou cinza para o usuário.
- **Feedback:** O estado de carregamento é indicado apenas por um texto simples ("Gerando preview..."), o que pode parecer pouco polido para um sistema institucional.

## Objetivo
Melhorar a compatibilidade com dispositivos móveis e fornecer feedback visual mais rico durante a geração do documento.

## Arquivos Impactados
- `src/components/PDFPreview.tsx` (Se o Plano 1 for executado)
- OU `src/components/PDFPreviewNacional.tsx` e `src/components/PDFPreviewInternacional.tsx` (Se o Plano 1 não for executado)

## Passo a Passo da Implementação

### 1. Detecção de Dispositivo/Tamanho
- Implementar verificação de largura de tela (`window.innerWidth`) dentro de um `useEffect` para determinar se o usuário está em mobile (breakpoint sugerido: `< 768px`).
- **Importante:** A verificação deve ocorrer apenas no lado do cliente (dentro do `useEffect`) para evitar erros de *Hydration Mismatch* no Next.js.

### 2. Renderização Condicional (Mobile First)
- **Cenário Desktop:** Manter a renderização via tag `<object>` para visualização imediata.
- **Cenário Mobile:**
  - Ocultar ou não renderizar a tag `<object>`.
  - Exibir um container estilizado (Card) com um botão de ação primária (Call-to-Action) claro.
  - Texto sugerido do botão: "📲 Baixar PDF para Visualizar" ou "Abrir PDF".
  - Usar a `instance.url` fornecida pelo `usePDF` como o link do botão.

### 3. Melhoria no Feedback de Loading
- Substituir o texto estático por um componente visual de *Spinner* ou *Skeleton*.
- Sugestão visual: Ícone de "loading" circular do Tailwind (`animate-spin`) acompanhado do texto "Gerando documento oficial...".

## Pontos de Atenção (Riscos)
- **Next.js Hydration:** Não usar `window` diretamente no corpo do componente. Sempre inicializar um estado (ex: `isMobile`) como `false` e atualizá-lo no `useEffect`.
- **Blob URLs:** O `usePDF` gera URLs do tipo `blob:`. Garantir que o botão de download funcione corretamente com esses links em mobile (o atributo `download` na tag `<a>` geralmente resolve).
