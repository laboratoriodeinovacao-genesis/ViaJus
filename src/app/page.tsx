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
      <Container as="section" className="py-5">
        <DecisionTreeClient 
          nodes={decisionTree.nodes} 
          startNode={startNode} 
        />
      </Container>
    </>
  );
}

