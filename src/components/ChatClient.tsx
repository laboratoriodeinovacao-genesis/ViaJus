'use client'; // Continua sendo um Client Component

import { useState } from 'react';
import { ISlots, IAssistantAction, IMessage} from '@/app/lib/types'; // Verifique seus caminhos de import

// 1. Defina as props que este componente receberá
interface ChatClientProps {
  allSlotNames: string[];
  initialSlots: ISlots;
}

// 2. Receba as props
export default function ChatClient({ allSlotNames, initialSlots }: ChatClientProps) {
  
  // 3. Use as props para inicializar o estado
  const [messages, setMessages] = useState<IMessage[]>([
    { sender: 'assistant', text: 'Olá! Sou seu assistente de autorização de viagem. Qual sua dúvida?' }
  ]);
  const [slots, setSlots] = useState<ISlots>(initialSlots);
  const [isLoading, setIsLoading] = useState(false);

  // O JSX do seu componente virá aqui. Este é um placeholder.
  return (
    <div>
      <h1>Chat Assistente</h1>
      {/* O restante da sua interface de chat virá aqui */}
    </div>
  );
}