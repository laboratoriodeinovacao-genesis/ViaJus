"use client"

import { useState, useEffect, useRef, useCallback } from 'react';
import { IMessage, ISlots } from '@/app/lib/types';
import FinalMessageRenderer from './FinalMessageRenderer';

export default function ChatClient() {
  const [messages, setMessages] = useState<IMessage[]>([
    { sender: 'assistant', text: 'Olá! Sou seu assistente de autorização de viagem. Qual sua dúvida?' }
  ]);
  const [isLoading, setIsLoading]                 = useState(false);
  const [inputMessage, setInputMessage]           = useState('');
  const [options, setOptions]                     = useState<{ text: string; value: string; }[]>([]);
  const [slots, setSlots]                         = useState<Partial<ISlots>>({});
  const [questionSlot, setQuestionSlot]           = useState<string | null>(null);
  const [initialSuggestion, setInitialSuggestion] = useState<string | null>(
    "Vou fazer uma viagem nacional com meu filho de 10 anos"
  );
  const [showUnrecognizedSuggestion, setShowUnrecognizedSuggestion] = useState(false);
  const unrecognizedSuggestionText = "Vou viajar para o exterior com meu filho de 5 anos.";
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechRecognitionSupported, setIsSpeechRecognitionSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Load speech preference from localStorage on mount
  useEffect(() => {
    const savedSpeechPreference = localStorage.getItem('isSpeechEnabled');
    if (savedSpeechPreference !== null) {
      setIsSpeechEnabled(JSON.parse(savedSpeechPreference));
    }
  }, []);

    const sendMessage = useCallback(async (messageText: string, answeredSlot?: { name: string; value: string }) => {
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
      setShowUnrecognizedSuggestion(false); // Reset suggestion on new message
  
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
        if (action.type === 'unrecognized') {
          setShowUnrecognizedSuggestion(true);
        }
  
        // Speak the assistant's answer if speech is enabled
        if (isSpeechEnabled && action.answer) {
          const plainTextAnswer = stripMarkdown(action.answer);
          const utterance = new SpeechSynthesisUtterance(plainTextAnswer);
          utterance.lang = 'pt-BR'; // Set language to Portuguese (Brazil)
          speechSynthesis.speak(utterance);
        }
  
      } catch (error) {
        console.error('Error communicating with the assistant:', error);
        setMessages(prev => [...prev, { sender: 'assistant', text: 'Desculpe, houve um erro ao processar sua solicitação.' }]);
      } finally {
        setIsLoading(false);
      }
    }, [slots, initialSuggestion, isSpeechEnabled]);
  
  
    // Initialize Speech Recognition
    useEffect(() => {
      if ('webkitSpeechRecognition' in window) {
              setIsSpeechRecognitionSupported(true);
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const SpeechRecognition = (window as any).webkitSpeechRecognition;        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'pt-BR';
  
        recognition.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript;
          // Directly call sendMessage with the transcript
          sendMessage(transcript);
        };
  
        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };
  
        recognition.onend = () => {
          setIsListening(false);
        };
  
        recognitionRef.current = recognition;
      } else {
        console.warn('Web Speech Recognition is not supported in this browser.');
        setIsSpeechRecognitionSupported(false);
      }
  
      return () => {
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
      };
    }, [sendMessage]);
  
    const startListening = async () => {
      if (recognitionRef.current && !isListening) {
        try {
          // Explicitly request microphone permission
          await navigator.mediaDevices.getUserMedia({ audio: true });
  
          recognitionRef.current.start();
          setIsListening(true);
          setInputMessage(''); // Clear input when starting to listen
        } catch (error) {
          console.error('Microphone permission denied or error:', error);
          setIsListening(false);
          // Optionally, show a user-friendly message about permission denial
        }
      }
    };
  
    const stopListening = () => {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
      }
    };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const toggleSpeech = () => {
    const newState = !isSpeechEnabled;
    setIsSpeechEnabled(newState);
    localStorage.setItem('isSpeechEnabled', JSON.stringify(newState));
    if (!newState && speechSynthesis.speaking) {
      speechSynthesis.cancel(); // Stop speech if disabled
    }
  };

  const stripMarkdown = (markdownText: string): string => {
    let plainText = markdownText;

    // Remove titles (# and ##)
    plainText = plainText.replace(/^#+\s/gm, '');

    // Remove list item markers (* )
    plainText = plainText.replace(/^\*\s/gm, '');

    // Remove bold (**) and italic (*)
    plainText = plainText.replace(/\*\*(.*?)\*\*/g, '$1'); // **bold** -> bold
    plainText = plainText.replace(/\*(.*?)\*/g, '$1');   // *italic* -> italic

    // Handle markdown links [text](url) -> text
    plainText = plainText.replace(/\[(.*?)\]\(.*?\)/g, '$1');

    // Replace multiple newlines with a single space for better speech flow
    plainText = plainText.replace(/\n\n/g, ' ');
    plainText = plainText.replace(/\n/g, ' ');

    return plainText.trim();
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
      <h5 className="text-center" style={{ padding: '0.75rem 1.25rem', marginBottom: '0', borderBottom: '1px solid rgba(0,0,0,.125)', flexShrink: 0 }}>
        Assistente Virtual
        <button 
          onClick={toggleSpeech} 
          style={{
            marginLeft: '10px',
            padding: '5px 10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            backgroundColor: isSpeechEnabled ? '#28a745' : '#dc3545',
            color: 'white',
            cursor: 'pointer',
            fontSize: '0.8rem'
          }}
        >
          {isSpeechEnabled ? 'Voz: ON' : 'Voz: OFF'}
        </button>
      </h5>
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
              {msg.sender === 'assistant' ? (
                <FinalMessageRenderer text={msg.text} />
              ) : (
                msg.text.split('\n').map((line, i) => <div key={i}>{line}</div>)
              )}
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
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', paddingTop: '10px', gap: '10px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#555' }}>Exemplo:</span>
                <button 
                  onClick={() => sendMessage(initialSuggestion!)}
                  style={{
                    backgroundColor: '#e7f3ff',
                    color: '#007bff',
                    border: '2px solid #007bff',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#d0e7ff'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#e7f3ff'}
                >
                    &quot;{initialSuggestion}&quot;
                </button>
            </div>
        )}
        {/* Bolhas de opções da conversa */}
        {options.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', paddingTop: '15px' }}>
            {options.map((option, index) => (
              <button 
                key={index} 
                className="chat-option-button"
                onClick={() => sendMessage(option.text, { name: questionSlot!, value: option.value })}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}
        {/* Bolha de sugestão para input não reconhecido */}
        {showUnrecognizedSuggestion && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', paddingTop: '15px', gap: '10px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#555' }}>Tente clicar:</span>
                <button 
                  onClick={() => sendMessage(unrecognizedSuggestionText)}
                  style={{
                    backgroundColor: '#f8f9fa',
                    color: '#333',
                    border: '2px solid #ccc',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e2e6ea'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                >
                    &quot;{unrecognizedSuggestionText}&quot;
                </button>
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
            disabled={isLoading || isListening}
            autoFocus
            style={{ flex: '1', padding: '0.375rem 0.75rem', border: '1px solid #ced4da', borderRadius: '0.25rem' }}
          />
          <button 
            type="button" 
            onClick={isListening ? stopListening : startListening} 
            disabled={isLoading || !isSpeechRecognitionSupported}
            style={{
              marginLeft: '0.5rem',
              padding: '0.375rem 0.75rem',
              borderRadius: '0.25rem',
              border: '1px solid #007bff',
              backgroundColor: isListening ? '#dc3545' : '#007bff',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            {isListening ? 'Parar' : 'Falar'}
          </button>
          <button type="submit" disabled={isLoading} className="btn btn-primary" style={{ marginLeft: '0.5rem' }}>
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}