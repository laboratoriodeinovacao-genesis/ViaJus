"use client"

import { useState, useEffect, useRef } from 'react';
import { IMessage, ISlots } from '@/app/lib/types';

export default function ChatClient() {
  const [messages, setMessages] = useState<IMessage[]>([
    { sender: 'assistant', text: 'Olá! Sou seu assistente de autorização de viagem. Qual sua dúvida?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [options, setOptions] = useState<{ text: string; value: string; }[]>([]);
  const [slots, setSlots] = useState<Partial<ISlots>>({});
  const [questionSlot, setQuestionSlot] = useState<string | null>(null);
  const [initialSuggestion, setInitialSuggestion] = useState<string | null>(
    "Vou fazer uma viagem nacional com meu filho de 10 anos"
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (messageText: string, answeredSlot?: { name: string; value: string }) => {
    if (!messageText.trim()) return;

    if (initialSuggestion) {
      setInitialSuggestion(null);
    }

    const newUserMessage: IMessage = { sender: 'user', text: messageText.trim() };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setOptions([]);
    setQuestionSlot(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageText, slots, answeredSlot }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const { action, slots: updatedSlots } = data;

      setSlots(updatedSlots);
      setMessages(prev => [...prev, { sender: 'assistant', text: action.answer }]);
      
      if (action.options) {
        setOptions(action.options);
      }
      if (action.questionSlot) {
        setQuestionSlot(action.questionSlot);
      }

    } catch (error) {
      console.error('Error communicating with the assistant:', error);
      setMessages(prev => [...prev, { sender: 'assistant', text: 'Desculpe, houve um erro ao processar sua solicitação.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  return (
    <div style={{
      maxWidth: '700px',
      margin: 'auto',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      border: '1px solid #dee2e6',
      borderRadius: '0.25rem',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(85vh - 110px)' // Altura calculada para preencher a tela
    }}>
      <h5 className="text-center" style={{ padding: '0.75rem 1.25rem', marginBottom: '0', borderBottom: '1px solid rgba(0,0,0,.125)', flexShrink: 0 }}>Assistente Virtual</h5>
      <div className="messages-list" style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start', marginBottom: '0.5rem' }}>
            <div 
              className={`message-bubble ${msg.sender}`}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '1rem',
                color: msg.sender === 'user' ? 'white' : 'black',
                backgroundColor: msg.sender === 'user' ? '#007bff' : '#f1f0f0',
                maxWidth: '75%',
              }}
            >
              {msg.text.split('\n').map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex' }}>
            <div className="message-bubble assistant" style={{ padding: '0.5rem 1rem', borderRadius: '1rem', backgroundColor: '#f1f0f0' }}>...</div>
          </div>
        )}
        {/* Bolha de sugestão inicial */}
        {initialSuggestion && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ marginRight: '0.5rem', fontSize: '0.9rem', color: '#6c757d' }}>Exemplo:</span>
                <button className="btn btn-outline-secondary m-1" onClick={() => sendMessage(initialSuggestion!)}>
                    &quot;{initialSuggestion}&quot;
                </button>
            </div>
        )}
        {/* Bolhas de opções da conversa */}
        {options.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', paddingTop: '0.5rem' }}>
            {options.map((option, index) => (
              <button 
                key={index} 
                className="btn btn-outline-primary m-1" 
                onClick={() => sendMessage(option.text, { name: questionSlot!, value: option.value })}>
                {option.text}
              </button>
            ))}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid rgba(0,0,0,.125)', flexShrink: 0 }}>
        <form id="chat-form" onSubmit={handleSubmit} style={{ display: 'flex' }}>
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Digite sua mensagem..."
            disabled={isLoading}
            autoFocus
            style={{ flex: '1', padding: '0.375rem 0.75rem', border: '1px solid #ced4da', borderRadius: '0.25rem' }}
          />
          <button type="submit" disabled={isLoading} className="btn btn-primary" style={{ marginLeft: '0.5rem' }}>
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}