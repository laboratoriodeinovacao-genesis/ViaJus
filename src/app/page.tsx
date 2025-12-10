"use client"
import Link from 'next/link';
import { RobotChatIcon } from '@/components/icons/RobotChatIcon';
import { DecisionGuideIcon } from '@/components/icons/DecisionGuideIcon';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-grow p-4 bg-gray-50">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-3 text-[var(--color-dark-blue)]">Bem-vindo ao ViaJus</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Escolha uma das opções abaixo para emitir uma autorização de viagem para crianças e adolescentes.
        </p>
      </div>

      <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 w-full max-w-4xl">
        
        {/* Card para o Assistente Virtual (Chat) */}
        <div className="w-full md:w-1/2 bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center transform transition-transform hover:scale-105 duration-300">
          <RobotChatIcon className="w-20 h-20 mb-5 text-green-600" />
          <h2 className="text-2xl font-bold mb-3 text-[var(--color-dark-blue)]">Assistente Virtual</h2>
          <p className="text-base text-gray-600 mb-6 flex-grow">
            Converse com nosso assistente para tirar dúvidas e ser guiado passo a passo sobre qual autorização você precisa.
          </p>
          <Link 
            href="/pages/chat" 
            className="inline-block w-full px-6 py-3 text-lg font-bold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
          >
            Iniciar Conversa
          </Link>
        </div>

        {/* Card para o Formulário Guiado (Decision Tree) */}
        <div className="w-full md:w-1/2 bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center transform transition-transform hover:scale-105 duration-300">
          <DecisionGuideIcon className="w-20 h-20 mb-5 text-[var(--color-dark-blue)]" />
          <h2 className="text-2xl font-bold mb-3 text-[var(--color-dark-blue)]">Formulário Guiado</h2>
          <p className="text-base text-gray-600 mb-6 flex-grow">
            Responda a algumas perguntas para determinar o tipo de autorização necessária e emita o documento.
          </p>
          <Link 
            href="/pages/formulario" 
            className="inline-block w-full px-6 py-3 text-lg font-bold text-white bg-[var(--color-dark-blue)] rounded-lg shadow-md hover:bg-opacity-90 transition-colors duration-300"
          >
            Começar Perguntas
          </Link>
        </div>

      </div>
    </div>
  );
}