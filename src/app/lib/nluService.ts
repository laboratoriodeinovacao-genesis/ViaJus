
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ISlots } from './types';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("A variável de ambiente GEMINI_API_KEY não está definida.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: "models/gemini-flash-lite-latest",
});

export async function extractEntities(
  userInput: string,
  entityNames: string[],
  options: string[] = []
): Promise<Partial<ISlots> & { intent?: string }> {

  const prompt = `
    Você é um assistente de extração de dados para autorização de viagem de menores.
    Analise a frase do usuário e extraia as seguintes entidades em formato JSON:
    ${JSON.stringify(entityNames)}

    Além das entidades, identifique a intenção do usuário com base nas seguintes opções:
    ${JSON.stringify(options)}

    Se uma entidade não for mencionada, use 'null'.
    Se a intenção não corresponder a nenhuma das opções, use 'null' para a intenção.

    Normalize as respostas para os seguintes valores:
    - idade_menor: 'menor_16' ou 'maior_16'
    - tipo_viagem: 'nacional' ou 'internacional'
    - tipo_acompanhante...: 'sozinho', 'pais', 'parentes', 'terceiro'
    - ... (continue com suas normalizações) ...

    Retorne APENAS o JSON com as entidades e a intenção (com a chave 'intent').
    Frase do usuário: "${userInput}"
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    return JSON.parse(text) as Partial<ISlots> & { intent?: string };
  } catch (e) {
    console.error("Erro na NLU Service:", e);
    return {}; 
  }
}
