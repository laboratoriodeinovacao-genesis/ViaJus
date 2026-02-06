# Plano de Melhoria: Regras de Negócio e Segurança Jurídica

## Contexto Atual
O formulário de **Autorização Internacional** (`AutorizacaoInternacionalPDF.tsx`) possui estrutura fixa para dois responsáveis ("Responsável 1" e "Responsável 2").
- **Risco:** Quando há apenas um responsável (mãe solo, pai falecido, guardião único), o layout atual deixa o espaço do "Responsável 2" em branco (apenas com linhas `____`). Isso representa um risco de segurança jurídica, pois permite o preenchimento indevido ou fraudulento após a impressão do documento.

Além disso, campos não preenchidos (strings vazias) podem gerar lacunas no texto corrido que comprometem a leitura ou a validade do documento.

## Objetivo
Implementar lógica condicional no documento PDF para se adequar dinamicamente aos dados preenchidos, inutilizando campos vazios críticos e removendo blocos de texto não aplicáveis.

## Arquivos Impactados
- `src/components/pdf-documents/AutorizacaoInternacionalPDF.tsx`
- `src/app/lib/types.ts` (Leitura das interfaces de dados)

## Passo a Passo da Implementação

### 1. Lógica Condicional para "Responsável 2"
- Criar variável de verificação no início do componente:
  ```typescript
  const temResp2 = dados.resp2Nome && dados.resp2Nome.trim().length > 0;
  ```
- **Bloco de Texto:**
  - Envolver o bloco `<View>` que contém os dados do Responsável 2 (texto "e [Nome]...") em uma condicional `{temResp2 && ( ... )}`.
  - Se não houver Responsável 2, o texto deve fluir diretamente do Responsável 1 para a declaração de autorização, ou o conector "e" deve ser removido.
- **Área de Assinatura:**
  - Se `!temResp2`, **não renderizar** a linha de assinatura do Responsável 2.
  - Alternativamente, renderizar a linha mas com um texto sobreposto ou abaixo indicando "EM BRANCO" ou "NÃO APLICÁVEL" para impedir uso. A remoção total é preferível esteticamente e juridicamente.

### 2. Validação Visual de Campos Vazios
- Revisar o helper `Campo` (já existente).
- Para campos críticos não preenchidos (como Validade), garantir que seja renderizada uma linha pontilhada ou contínua longa o suficiente para preenchimento manual, sem quebrar o layout flexbox do `react-pdf`.

### 3. Datas por Extenso
- Verificar a formatação das datas no rodapé.
- Se o formulário passar apenas números, implementar formatação (ex: `date-fns` ou `Intl.DateTimeFormat`) para garantir que o mês seja escrito por extenso, conforme praxe jurídica ("aos cinco dias do mês de fevereiro...").

## Pontos de Atenção (Riscos)
- **Reflow de Texto:** O `react-pdf` tem comportamento específico para quebra de linha e texto justificado. Ao remover o bloco do Responsável 2, verificar se o alinhamento do texto restante ("AUTORIZO...") não fica estranho ou colado ao bloco anterior.
- **Conformidade CNJ:** A Resolução 131/2011 exige autorização de ambos os pais. Em caso de supressão de um, o documento deve ser claro que apenas um está autorizando (ex: em caso de falecimento comprovado, ou autorização judicial anexa). O sistema deve refletir a realidade legal inserida no formulário.
