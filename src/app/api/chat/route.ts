
import { NextResponse } from 'next/server';
import { ConversationManager } from '@/app/lib/ConversationManager';
import { IAssistantAction, ISlots } from '@/app/lib/types';

// NOTA: Em uma aplicação real, o estado da conversa (slots) precisaria ser gerenciado
// entre as requisições (ex: via sessão, cache ou no próprio cliente).
// Para simplificar, a cada nova mensagem do usuário, reiniciamos o processo,
// mas a lógica de conclusão rápida pode finalizar a conversa em uma única chamada.

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userInput: string = body.message;
    // No futuro, poderíamos receber os slots da requisição anterior
    // const previousSlots: Partial<ISlots> = body.slots || {};

    // Cria uma nova instância do gerenciador para cada requisição.
    const conversation = new ConversationManager(/* previousSlots */);

    const currentNode = await conversation.processInput(userInput);

    let action: IAssistantAction;

    if (currentNode.type === 'final') {
      action = {
        type: 'final',
        answer: `${currentNode.title}\n\n${currentNode.description}`,
        decision: currentNode.outcome_type || 'info',
      };
    } else {
      action = {
        type: 'question',
        answer: currentNode.text || 'O que você gostaria de fazer?',
        options: currentNode.options?.map(opt => opt.text) || [],
      };
    }

    const updatedSlots = conversation.getSlots();

    return NextResponse.json({ action, slots: updatedSlots });

  } catch (error) {
    console.error('Error processing chat message:', error);
    const action: IAssistantAction = {
      type: 'error',
      answer: "Desculpe, ocorreu um erro inesperado ao processar sua mensagem. Por favor, tente novamente."
    };
    return NextResponse.json({ action, slots: {} as ISlots }, { status: 500 });
  }
}
