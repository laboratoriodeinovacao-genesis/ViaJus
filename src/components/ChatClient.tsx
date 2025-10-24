"use client"

import { useState } from 'react';
import { IMessage } from '@/app/lib/types';

export default function ChatClient() {
  const [messages, setMessages] = useState<IMessage[]>([
    { sender: 'assistant', text: 'Olá! Sou seu assistente de autorização de viagem. Qual sua dúvida?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [options, setOptions] = useState<string[]>([]);

  const handleOptionClick = (option: string) => {
    setInputMessage(option);
    // handleSubmit is called implicitly by the form
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newUserMessage: IMessage = { sender: 'user', text: inputMessage.trim() };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setOptions([]); // Clear options after sending
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: newUserMessage.text }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const assistantAction = data.action;

      setMessages(prev => [...prev, { sender: 'assistant', text: assistantAction.answer }]);
      
      if (assistantAction.options) {
        setOptions(assistantAction.options);
      }

    } catch (error) {
      console.error('Error communicating with the assistant:', error);
      setMessages(prev => [...prev, { sender: 'assistant', text: 'Sorry, there was an error processing your request.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: 'auto', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', border: '1px solid #dee2e6', borderRadius: '0.25rem' }}>
      <h5 className="text-center" style={{ padding: '0.75rem 1.25rem', marginBottom: '0', borderBottom: '1px solid rgba(0,0,0,.125)' }}>Assistente Virtual</h5>
      <div className="messages-list">
        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            <div className={`message-bubble ${msg.sender}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex' }}>
            <div className="message-bubble assistant">...</div>
          </div>
        )}
        {options.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {options.map((option, index) => (
              <button key={index} className="btn btn-outline-primary m-1" onClick={() => handleOptionClick(option)}>
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid rgba(0,0,0,.125)' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex' }}>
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