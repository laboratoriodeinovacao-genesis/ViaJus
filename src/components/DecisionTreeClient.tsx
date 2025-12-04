"use client"
import { useState } from 'react';
import { DecisionNode } from '@/app/lib/decision-tree-loader';
import { Container, Card, Button, Stack, ProgressBar } from 'react-bootstrap';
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
      case 'success': return 'alert-custom-success';
      case 'required': return 'alert-custom-danger';
      case 'info': return 'alert-custom-info';
      default: return '';
    }
  };

  const getIconForOption = (optionValue: string | undefined) => {
    switch (optionValue) {
      case 'nacional':
        return <FaMapMarkedAlt className="me-2" />;
      case 'internacional':
        return <FaGlobeAmericas className="me-2" />;
      default:
        return null;
    }
  };

  const totalSteps = 6;
  const currentStep = history.length + 1;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <Container className="mt-5 mb-5 d-flex justify-content-center">
      <Card className="text-center shadow-md border-0 rounded-lg" style={{ width: '100%', maxWidth: '600px' }}>
        <Card.Header className="bg-transparent border-0 d-flex justify-content-between align-items-center p-2">
          <div>
            {currentNode.type !== 'final' && (
              <span className="text-muted text-sm">{`Passo ${currentStep > totalSteps ? totalSteps : currentStep} de ${totalSteps}`}</span>
            )}
          </div>
          {history.length > 0 && (
            <Button variant="link" size="sm" className="text-muted" onClick={handleRestartClick}>
              Reiniciar
            </Button>
          )}
        </Card.Header>

        {currentNode.type !== 'final' && (
          <ProgressBar
            now={progress}
            variant="info"
            className="px-3"
            style={{ height: '10px' }}
          />
        )}

        <Card.Body className="p-4 p-md-5">
          {currentNode.type === 'question' && (
            <>
              <Card.Title as="h2" className="mb-4" style={{ color: 'var(--color-dark-blue)', fontWeight: '700' }}>
                {currentNode.text}
              </Card.Title>
              <Stack gap={3}>
                {currentNode.options?.map((option) => (
                  <Button
                    key={option.next}
                    variant="primary"
                    onClick={() => handleOptionClick(option.next)}
                    className="w-100 d-flex align-items-center justify-content-center"
                    size="lg"
                  >
                    {getIconForOption(option.value)}
                    {option.text}
                  </Button>
                ))}
              </Stack>
            </>
          )}

          {currentNode.type === 'final' && (
            <div className={`alert-custom ${getAlertCustomClass(currentNode.outcome_type)}`}>
              <h3 style={{ fontWeight: '700' }}>{currentNode.title}</h3>
              <FinalMessageRenderer text={currentNode.description || ''} />
            </div>
          )}
        </Card.Body>

        {history.length > 0 && currentNode.type !== 'final' && (
          <Card.Footer className="bg-transparent border-0 pt-0 pb-4">
            <Stack direction="horizontal" gap={3} className="justify-content-center">
              <Button variant="outline-secondary" onClick={handleBackClick}>
                Voltar
              </Button>
            </Stack>
          </Card.Footer>
        )}
      </Card>
    </Container>
  );
}
