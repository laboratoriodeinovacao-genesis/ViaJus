"use client"
import { useState } from 'react';
import { DecisionNode } from '@/app/lib/decision-tree-loader';
import FinalMessageRenderer from './FinalMessageRenderer';
import { FaMapMarkedAlt, FaGlobeAmericas } from 'react-icons/fa';

interface DecisionTreeClientProps {
  nodes: { [key: string]: DecisionNode };
  startNode: DecisionNode;
}

export default function DecisionTreeClient({ nodes, startNode }: DecisionTreeClientProps) {
  const [currentNode, setCurrentNode] = useState<DecisionNode>(startNode);
  const [history, setHistory] = useState<DecisionNode[]>([]);

  const handleOptionClick = (nextNodeId: string) => {
    const nextNode = nodes[nextNodeId];
    if (nextNode) {
      setHistory(prevHistory => [...prevHistory, currentNode]);
      setCurrentNode(nextNode);
    }
  };

  const handleBackClick = () => {
    const previousNode = history[history.length - 1];
    if (previousNode) {
      setCurrentNode(previousNode);
      setHistory(prevHistory => prevHistory.slice(0, -1));
    }
  };

  const handleRestartClick = () => {
    setCurrentNode(startNode);
    setHistory([]);
  };

  const getAlertCustomClass = (outcome_type: string | undefined) => {
    switch (outcome_type) {
      case 'success': return 'bg-green-100 border-green-400 text-green-700';
      case 'required': return 'bg-red-100 border-red-400 text-red-700';
      case 'info': return 'bg-blue-100 border-blue-400 text-blue-700';
      default: return 'bg-gray-100 border-gray-400 text-gray-700';
    }
  };

  const getIconForOption = (optionValue: string | undefined) => {
    switch (optionValue) {
      case 'nacional':
        return <FaMapMarkedAlt className="mr-2" />;
      case 'internacional':
        return <FaGlobeAmericas className="mr-2" />;
      default:
        return null;
    }
  };

  const totalSteps = 6;
  const currentStep = history.length + 1;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl text-center">
      <div className="bg-white shadow-md rounded-lg border-0">
        <div className="bg-transparent border-0 flex justify-between items-center p-2">
          <div>
            {currentNode.type !== 'final' && (
              <span className="text-gray-500 text-sm">{`Passo ${currentStep > totalSteps ? totalSteps : currentStep} de ${totalSteps}`}</span>
            )}
          </div>
          {history.length > 0 && (
            <button className="text-gray-500 text-sm" onClick={handleRestartClick}>
              Reiniciar
            </button>
          )}
        </div>

        {currentNode.type !== 'final' && (
          <div className="w-full bg-gray-200 rounded-full h-2.5 px-3">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        )}

        <div className="p-4 md:p-5">
          {currentNode.type === 'question' && (
            <>
              <h2 className="mb-4 text-2xl font-bold text-[var(--color-dark-blue)]">
                {currentNode.text}
              </h2>
              <div className="flex flex-col gap-3">
                {currentNode.options?.map((option) => (
                  <button
                    key={option.next}
                    onClick={() => handleOptionClick(option.next)}
                    className="w-full flex items-center justify-center px-4 py-3 text-lg font-bold text-white bg-[var(--color-dark-blue)] rounded-lg hover:bg-opacity-90 transition-colors"
                  >
                    {getIconForOption(option.value)}
                    {option.text}
                  </button>
                ))}
              </div>
            </>
          )}

          {currentNode.type === 'final' && (
            <div className={`border px-4 py-3 rounded relative ${getAlertCustomClass(currentNode.outcome_type)}`}>
              <h3 className="font-bold">{currentNode.title}</h3>
              <FinalMessageRenderer text={currentNode.description || ''} />
            </div>
          )}
        </div>

        {history.length > 0 && currentNode.type !== 'final' && (
          <div className="bg-transparent border-0 pt-0 pb-4">
            <div className="flex justify-center gap-3">
              <button onClick={handleBackClick} className="px-4 py-2 font-semibold text-gray-600 bg-transparent border border-gray-400 rounded hover:bg-gray-100">
                Voltar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}