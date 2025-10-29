import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export interface DecisionNodeOption {
  text: string;
  next: string;
  value?: string;
  fills_slot?: string; // Para casos especiais onde a opção preenche um slot diferente do nó pai
}

export interface DecisionNode {
  id: string;
  type: 'question' | 'final';
  text?: string;
  fills_slot?: string; // Qual slot esta pergunta preenche
  options?: DecisionNodeOption[];
  outcome_type?: 'success' | 'required' | 'info';
  title?: string;
  description?: string;
}

export interface DecisionTree {
  startNode: string;
  nodes: {
    [key: string]: DecisionNode;
  };
}

/**
 * Carrega e parseia o arquivo decision-tree.yaml.
 * Esta função roda apenas no servidor.
 * @returns O objeto da árvore de decisão, com tipos definidos.
 */
export function loadDecisionTree(): DecisionTree {
  const filePath = path.join(process.cwd(), 'decision-tree.yaml');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = yaml.load(fileContents) as DecisionTree;
  return data;
}