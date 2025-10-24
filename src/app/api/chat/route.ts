
import { NextResponse } from 'next/server';
import { DecisionTreeConversation } from '@/app/lib/ConversationManager';
import { IAssistantAction, ISlots } from '@/app/lib/types';

// NOTA: Em uma aplicação real, você precisaria de uma forma de gerenciar o estado da conversa
// para cada usuário. Por exemplo, usando sessões, um banco de dados ou um cache.
// Para este exemplo, vamos criar uma nova instância a cada requisição, o que significa
// que a conversa recomeça a cada mensagem.

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userInput: string = body.message;

    // Como a conversa não tem estado, criamos uma nova instância a cada vez.
    const conversation = new DecisionTreeConversation();

    // Opcional: Se o front-end estivesse mantendo o estado dos slots, poderíamos carregá-los aqui.
    // conversation.setSlots(body.slots);

    const currentNode = await conversation.processInput(userInput);

    let action: IAssistantAction;

    if (currentNode.type === 'final') {
      action = {
        type: 'final',
        answer: `${currentNode.title}: ${currentNode.description}`,
        decision: currentNode.outcome_type || 'info',
      };
    } else {
      action = {
        type: 'question',
        answer: currentNode.text || 'O que você gostaria de fazer?',
        options: currentNode.options?.map(opt => opt.text),
      };
    }

    // Opcional: Retornar os slots atualizados para o front-end, se ele precisar.
    // const updatedSlots = conversation.getSlots();

    return NextResponse.json({ action, slots: {} as ISlots }); // Slots vazios por enquanto

  } catch (error) {
    console.error(error);
    const action: IAssistantAction = {
      type: 'error',
      answer: "Desculpe, ocorreu um erro interno. Por favor, tente novamente."
    };
    return NextResponse.json({ action, slots: {} as ISlots }, { status: 500 });
  }
}
