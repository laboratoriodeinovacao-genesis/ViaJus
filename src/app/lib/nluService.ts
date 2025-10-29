
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ISlots, IEntity } from './types';
import { loadEntities } from './configReader'; // Importar o loader

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("A variável de ambiente GEMINI_API_KEY não está definida.");
}

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "models/gemini-flash-lite-latest", // Usando um modelo mais recente
});

// Carrega as entidades uma vez quando o módulo é inicializado
const allEntities: IEntity[] = loadEntities();
const entitySchema = allEntities.map(e => ({ name: e.name, question: e.question }));

export async function extractEntities(
  userInput: string,
  options: string[] = []
): Promise<Partial<ISlots> & { intent?: string }> {

  const prompt = `
    Você é um assistente NLU (Natural Language Understanding) especialista em extrair informações para um chatbot de autorização de viagem de menores.
    Sua tarefa é analisar a frase do usuário e preencher um objeto JSON com as informações que conseguir extrair.

    Este é o esquema de todas as entidades possíveis que você pode extrair. Use a "question" para entender o que cada "name" significa:
    ${JSON.stringify(entitySchema, null, 2)}

    Analise a frase do usuário abaixo. Extraia qualquer entidade do esquema que corresponda à informação fornecida.
    Além disso, determine a intenção principal do usuário com base na seguinte lista de opções: ${JSON.stringify(options)}. A intenção DEVE corresponder estritamente a uma das opções. Se a frase do usuário for apenas para fornecer informações e não para escolher uma opção, retorne 'null' para a chave "intent".

    **REGRAS IMPORTANTES:**
    1.  **Normalização:** Normalize os valores extraídos sempre que possível.
        - Para idade: use 'menor_16' ou 'maior_16'.
        - Para tipo de viagem: use 'nacional' ou 'internacional'.
        - Para acompanhantes: use 'sozinho', 'pais', 'parentes', 'terceiro', 'ambos_pais', 'um_dos_pais'.
        - Para respostas sim/não ('autorizacao_outro_genitor', 'comarca_vizinha', 'reside_exterior'): use 'sim' ou 'nao'.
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
    return JSON.parse(text) as Partial<ISlots> & { intent?: string };
  } catch (e) {
    console.error("Erro na NLU Service:", e);
    console.error("Prompt que causou o erro:", prompt);
    return {};
  }
}
