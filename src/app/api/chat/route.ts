// /app/api/chat/route.ts
import { NextResponse } from 'next/server';
import { ISlots, IAssistantAction } from '@/app/lib/types';
import { loadEntities, loadRules } from '@/app/lib/configReader';
import { checkRules } from '@/app/lib/rulesEngine';
import { extractEntities } from '@/app/lib/nluService';
import { Island_Moments } from 'next/font/google';

const entities = loadEntities();
const rules = loadRules();
const entityNames = entities.map(e => e.name);
const entityQuestions = new Map(entities.map(e => [e.name, e.question]));

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userInput: string = body.message;
    const currentSlots: ISlots = body.slots;

    const extracted: Partial<ISlots> = await extractEntities(userInput, entityNames);

    // Usamos .reduce() para construir um novo objeto de forma type-safe
    const filteredExtracted = Object.entries(extracted).reduce(
    (acc: { [key: string]: string | number | null }, [key, value]) => {
        // Só adicionamos ao acumulador se o valor NÃO for undefined
        if (value !== undefined) {
        acc[key] = value;
        }
        return acc;
    },
    {} // O valor inicial é um objeto vazio que corresponde à nossa tipagem
    );

    const updatedSlots: ISlots = { ...currentSlots, ...filteredExtracted };
    
    const decision = checkRules(updatedSlots, rules);

    if (decision) {
      const action: IAssistantAction = {
        type: 'final',
        answer: `${decision.decision}: ${decision.detail}`,
        decision: decision.decision
      };
      return NextResponse.json({ action, slots: updatedSlots });
    }

    // 4. Slot-Filling: Se não há decisão, encontra a próxima pergunta
    for (const entity of entities) {
      if (updatedSlots[entity.name] === null) {
        const action: IAssistantAction = {
          type: 'question',
          answer: entityQuestions.get(entity.name)!
        };
        return NextResponse.json({ action, slots: updatedSlots });
      }
    }

    // 5. Fallback: Se não há regras e nem perguntas
    const action: IAssistantAction = {
      type: 'error',
      answer: "Desculpe, não consegui chegar a uma conclusão. Vamos tentar novamente?"
    };

    // Reseta os slots para um novo começo
    const initialSlots = { ...Object.fromEntries(entityNames.map(n => [n, null]))};
    return NextResponse.json({ action, slots: initialSlots as ISlots });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}