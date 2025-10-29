"use client"
import { useState } from 'react';
import { DecisionNode } from '@/app/lib/decision-tree-loader';
import { Container, Card, Button, Stack } from 'react-bootstrap';
import FinalMessageRenderer from './FinalMessageRenderer';


//descreve a forma do objeto 
// cria um novo tipo chamado DecisionTreeClientProps
interface DecisionTreeClientProps {
  // define uma propriedade chamada nodes que deve ser um objeto ({...}), que funciona como um mapa
  nodes: { [key: string]: DecisionNode };
  // define uma propriedade startNode que o unico valor deve ser do tipo DecisionNode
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
      case 'success':
        return 'alert-custom-success';
      case 'required':
        return 'alert-custom-danger';
      case 'info':
        return 'alert-custom-info';
      default:
        return '';
    }
  };

  return (
    <Container className="mt-5 mb-5 d-flex justify-content-center">
      <Card className="custom-card text-center" style={{ width: '100%', maxWidth: '600px' }}>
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
                    onClick={() => handleOptionClick(option.next)}
                    className="btn-custom"
                    size="lg"
                  >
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

        {history.length > 0 && (
          <Card.Footer className="bg-transparent border-0 pt-0 pb-4">
            <Stack direction="horizontal" gap={3} className="justify-content-center">
              <Button variant="outline-secondary" onClick={handleBackClick}>
                Voltar
              </Button>
              <Button variant="outline-danger" onClick={handleRestartClick}>
                Reiniciar
              </Button>
            </Stack>
          </Card.Footer>
        )}
      </Card>
    </Container>
  );
}