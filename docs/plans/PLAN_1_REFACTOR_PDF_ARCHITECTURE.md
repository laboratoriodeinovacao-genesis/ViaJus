# Plano de Refatoração: Arquitetura de Componentes PDF (DRY)

## Contexto Atual
Atualmente, o projeto possui dois componentes de visualização de PDF praticamente idênticos:
1. `src/components/PDFPreviewInternacional.tsx`
2. `src/components/PDFPreviewNacional.tsx`

Ambos utilizam o hook `usePDF` do `@react-pdf/renderer` e possuem a mesma lógica de tratamento de erro e renderização via tag `<object>`. A única diferença é o componente de documento (`AutorizacaoInternacionalPDF` vs `AutorizacaoNacionalPDF`) passado para o hook.

Além disso, os estilos (fontes, margens) estão definidos localmente em cada arquivo de documento (`src/components/pdf-documents/*.tsx`), gerando duplicação e potencial inconsistência visual.

## Objetivo
Unificar a lógica de visualização em um único componente genérico e centralizar os estilos comuns dos PDFs.

## Arquivos Impactados
- **Novos:**
  - `src/components/PDFPreview.tsx` (Componente unificado)
  - `src/components/pdf-documents/styles.ts` (Estilos compartilhados)
- **Modificados:**
  - `src/app/pages/auto-nacional/page.tsx`
  - `src/app/pages/auto-internacional/page.tsx`
  - `src/components/pdf-documents/AutorizacaoInternacionalPDF.tsx`
  - `src/components/pdf-documents/AutorizacaoNacionalPDF.tsx`
- **Removidos:**
  - `src/components/PDFPreviewNacional.tsx`
  - `src/components/PDFPreviewInternacional.tsx`

## Passo a Passo da Implementação

### 1. Centralização de Estilos
Criar `src/components/pdf-documents/styles.ts`:
- Extrair definições comuns de `StyleSheet.create` dos arquivos de autorização.
- Definir constantes para fontes (Helvetica), tamanhos de fonte padrão e margens de página.

### 2. Componente Genérico `PDFPreview`
Criar `src/components/PDFPreview.tsx`:
- Deve aceitar uma prop `document` do tipo `React.ReactElement`.
- Deve implementar o hook `usePDF`: `const [instance] = usePDF({ document });`.
- Deve manter a lógica de tratamento de `loading` e `error`.
- Deve manter o fallback de download para navegadores sem suporte.

### 3. Atualização dos Documentos PDF
- Importar os estilos comuns em `AutorizacaoInternacionalPDF.tsx` e `AutorizacaoNacionalPDF.tsx` e substituir as definições locais onde aplicável.

### 4. Atualização das Páginas (Consumers)
Nas páginas `auto-nacional/page.tsx` e `auto-internacional/page.tsx`:
- Substituir o import dos componentes específicos pelo novo `PDFPreview`.
- Passar o documento JSX diretamente na prop `document`.
  - Exemplo: `<PDFPreview document={<AutorizacaoNacionalPDF dados={debouncedDados} />} />`

### 5. Limpeza
- Remover os arquivos `PDFPreviewNacional.tsx` e `PDFPreviewInternacional.tsx` após validação.

## Pontos de Atenção (Riscos)
- **Tipagem:** Garantir que a prop `document` seja tipada corretamente para aceitar os componentes do `@react-pdf/renderer`.
- **Regressão Visual:** Ao mover os estilos, verificar se alguma especificidade (ex: tamanho de fonte ligeiramente diferente no Internacional) foi perdida. Manter overrides locais se necessário.
