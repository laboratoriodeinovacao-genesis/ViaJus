import { loadDecisionTree } from '@/app/lib/decision-tree-loader';
import DecisionTreeClient from '@/components/DecisionTreeClient';
import ConfigurationError from '@/components/ConfigurationError'; 
import { Container, Row, Col } from 'react-bootstrap'; 

export default async function Formulario() {
  const decisionTree = loadDecisionTree();
  const startNode = decisionTree.nodes[decisionTree.startNode];

  if (!startNode) {
    return <ConfigurationError missingNodeId={decisionTree.startNode} />;
  }

  return (
    <>
      <Container as="section" className="py-5">
        <DecisionTreeClient 
          nodes={decisionTree.nodes} 
          startNode={startNode} 
        />
      </Container>
    </>
  );
}

