
import { NextResponse } from 'next/server';
import { ConversationManager } from '@/app/lib/ConversationManager';
import { IAssistantAction, ISlots } from '@/app/lib/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userInput: string = body.message;
    const previousSlots: Partial<ISlots> = body.slots || {};
    const answeredSlot = body.answeredSlot; // Captura o slot respondido diretamente

    // Cria uma nova instância do gerenciador para cada requisição, com o estado vindo do cliente.
    const conversation = new ConversationManager(previousSlots);

    // Processa a entrada do usuário, passando o slot respondido se houver
    const response = await conversation.processInput(userInput, answeredSlot);

    let action: IAssistantAction;

    if (response.type === 'final') {
      const { result } = response;
      action = {
        type: 'final',
        answer: `# ${result.decision}\n\n## Detalhes:\n${result.detail}\n\n## Fundamentação:\n${result.reasoning.split('\n').map(line => `* ${line}`).join('\n')}`,
        decision: result.decision.includes("NÃO PRECISA") ? 'success' : 'required',
      };
    } else if (response.type === 'unrecognized') {
      action = {
        type: 'unrecognized',
        answer: response.message,
      };
    } else { // type === 'question'
      action = {
        type: 'question',
        answer: response.question,
        options: response.options || [],
        questionSlot: response.questionSlot,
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
