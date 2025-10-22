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
  entityNames: string[]
): Promise<Partial<ISlots>> {

  const prompt = `
    Você é um assistente de extração de dados para autorização de viagem de menores.
    Analise a frase do usuário e extraia as seguintes entidades em formato JSON:
    ${JSON.stringify(entityNames)}

    Se uma entidade não for mencionada, use 'null'.
    Normalize as respostas para os seguintes valores:
    - idade_menor: 'menor_16' ou 'maior_16'
    - tipo_viagem: 'nacional' ou 'internacional'
    - tipo_acompanhante...: 'sozinho', 'pais', 'parentes', 'terceiro'
    - ... (continue com suas normalizações) ...

    Retorne APENAS o JSON.
    Frase do usuário: "${userInput}"
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    return JSON.parse(text) as Partial<ISlots>;
  } catch (e) {
    console.error("Erro na NLU Service:", e);
    return {}; 
  }
}