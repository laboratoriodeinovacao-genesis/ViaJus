import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';


export interface DecisionNodeOption{
  text: string; 
  next: string;
}

export interface DecisionNode{
  id: string;
  type : 'question' | 'final';
  text?: string;
  options?: DecisionNodeOption[];
  outcome_type?: 'success' | 'required' | 'info';
  title?: string;
  description?: string; 
} 

export interface DecisionTree{
  startNode: string;
  nodes: {
    [key: string] : DecisionNode;
  };
}


/**
 * Carrega e parseia o arquivo decision-tree.yaml.
 * Esta função roda apenas no servidor.
 * @returns O objeto da árvore de decisão, com tipos definidos.
 */
export function loadDecisionTree(): DecisionTree {

  const filePath = path.join(process.cwd(), 'decision-tree.yaml');
  // console.log('--- DEBUG: Tentando carregar o arquivo de:', filePath);
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  // console.log('--- DEBUG: Conteúdo do arquivo lido ---\\n', fileContents);
  
  const data = yaml.load(fileContents) as DecisionTree;
  // console.log('--- DEBUG: Objeto parseado ---\\n', JSON.stringify(data, null, 2));
  
  return data;
}








