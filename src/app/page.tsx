import { loadDecisionTree } from '@/app/lib/decisionTree';
import DecisionTreeClient from '@/components/DecisionTreeClient';
import ConfigurationError from '@/components/ConfigurationError'; // 1. Import the new error component
import { Container, Row, Col } from 'react-bootstrap'; // Keep these for the layout

export default async function Home() {
  const decisionTree = loadDecisionTree();
  const startNode = decisionTree.nodes[decisionTree.startNode];

  // 2. If startNode is not found, render the dedicated error component
  if (!startNode) {
    return <ConfigurationError missingNodeId={decisionTree.startNode} />;
  }

  // 3. If everything is fine, render the page as before
  return (
    <>
      {/* Hero Section */}
      <Container fluid as="section" className="text-center py-5" style={{ backgroundColor: 'white' }}>
        <Row>
          <Col>
            <h1 className="display-4" style={{ fontWeight: 700, color: 'var(--color-dark-blue)' }}>
              Guia de Autorização de Viagem
            </h1>
            <p className="lead text-muted mt-3">
              Responda às perguntas abaixo para determinar se a autorização de viagem é necessária.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Decision Tree Section */}
      <Container as="section" className="py-5">
        <DecisionTreeClient 
          nodes={decisionTree.nodes} 
          startNode={startNode} 
        />
      </Container>
    </>
  );
}

