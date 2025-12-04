import { loadDecisionTree } from '@/app/lib/decision-tree-loader';
import DecisionTreeClient from '@/components/DecisionTreeClient';
import ConfigurationError from '@/components/ConfigurationError';
import { Container } from 'react-bootstrap';

export default async function Formulario() {
  const decisionTree = loadDecisionTree();
  // O nó inicial agora é 'tipo-viagem' para começar o formulário diretamente na primeira pergunta.
  const startNode = decisionTree.nodes['tipo-viagem'];

  if (!startNode) {
    return <ConfigurationError missingNodeId='tipo-viagem' />;
  }

  return (
    <Container as="section" className="py-5 d-flex flex-column justify-content-center flex-grow-1">
      <DecisionTreeClient
        nodes={decisionTree.nodes}
        startNode={startNode}
      />
    </Container>
  );
}


