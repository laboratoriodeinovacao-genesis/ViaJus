import { loadDecisionTree } from '@/app/lib/decision-tree-loader';
import DecisionTreeClient from '@/components/DecisionTreeClient';
import ConfigurationError from '@/components/ConfigurationError';

export default async function Formulario() {
  const decisionTree = loadDecisionTree();
  const startNode = decisionTree.nodes['tipo-viagem'];

  if (!startNode) {
    return <ConfigurationError missingNodeId='tipo-viagem' />;
  }

  return (
    <main className="flex flex-col items-center justify-center flex-grow p-4">
      <DecisionTreeClient
        nodes={decisionTree.nodes}
        startNode={startNode}
      />
    </main>
  );
}


