
import { GoogleGenerativeAI } from '@google/generative-ai';
import { IEntity, NluResponse } from './types';
import { loadEntities } from './configReader'; // Importar o loader

const apiKey = process.env.GEMINI_API_KEY;

export const isNluConfigured = !!apiKey;

if (!isNluConfigured) {
  console.warn("AVISO: GEMINI_API_KEY não definida. O chat funcionará apenas via botões.");
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: "models/gemini-flash-lite-latest" }) : null;

// Carrega as entidades uma vez quando o módulo é inicializado
const allEntities: IEntity[] = loadEntities();
const entitySchema = allEntities.map(e => ({
  name: e.name,
  question: e.question,
  options: e.options ? e.options.map(opt => opt.value) : undefined
}));

export async function extractEntities(
  userInput: string,
  options: string[] = []
): Promise<NluResponse> {
  if (!model) {
    return {}; // Retorna vazio se a IA estiver offline
  }

  const prompt = `
    Você é um assistente NLU (Natural Language Understanding) especialista em extrair informações para um chatbot de autorização de viagem de menores.
    Sua tarefa é analisar a frase do usuário e preencher um objeto JSON com as informações que conseguir extrair.

    Este é o esquema de todas as entidades possíveis que você pode extrair. Use a "question" para entender o que cada "name" significa. A propriedade "options" mostra os valores possíveis para a entidade.
    ${JSON.stringify(entitySchema, null, 2)}

    **Exemplos:**
    - Frase do Usuário: "Vou viajar com meu filho de 12 anos para o Rio de Janeiro."
    - JSON de Saída: { "age": "menor_16", "type_travel": "nacional", "type_companion_nacional_bellow_16": "pais" }

    - Frase do Usuário: "minha filha tem 17 anos e vai para a argentina sozinha"
    - JSON de Saída: { "age": "maior_16", "type_travel": "internacional", "type_companion_internacional_above_16": "sozinho" }


    Analise a frase do usuário abaixo. Extraia qualquer entidade do esquema que corresponda à informação fornecida.
    Além disso, determine a intenção principal do usuário com base na seguinte lista de opções: ${JSON.stringify(options)}. A intenção DEVE corresponder estritamente a uma das opções. Se a frase do usuário for apenas para fornecer informações e não para escolher uma opção, retorne 'null' para a chave "intent".

    **REGRAS IMPORTANTES:**
    1.  **Normalização:** Normalize os valores extraídos para que correspondam a um dos valores listados nas "options" da entidade, como mostrado nos exemplos.
    2.  **JSON Válido:** Retorne APENAS um objeto JSON válido. Não inclua explicações, markdown, ou qualquer outro texto fora do JSON.
    3.  **Não preencha tudo:** Se uma entidade não for mencionada na frase do usuário, simplesmente não a inclua no JSON de resposta.

    **Frase do Usuário:** "${userInput}"

    **JSON de Saída:**
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    // Adiciona um fallback para o caso de o modelo retornar um JSON vazio ou malformado
    if (!text || text === '{}') return {};
    return JSON.parse(text) as NluResponse; // Cast to NluResponse
  } catch (e) {
    console.error("Erro na NLU Service:", e);
    console.error("Prompt que causou o erro:", prompt);
    return {};
  }
}
