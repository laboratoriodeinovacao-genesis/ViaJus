import { loadDecisionTree, DecisionTree, DecisionNode } from './decision-tree-loader';
import { extractEntities } from './nluService';
import { ISlots, IRule, IResult } from './types';
import { loadRules } from './configReader';
import { checkRules } from './rulesEngine';

export class ConversationManager {
  private tree: DecisionTree;
  private currentNode: DecisionNode;
  private slots: Partial<ISlots> = {};
  private rules: IRule[];

  constructor(initialSlots: Partial<ISlots> = {}) {
    this.tree = loadDecisionTree();
    this.rules = loadRules();
    this.slots = initialSlots;

    // Inicia no começo da árvore
    this.currentNode = this.tree.nodes[this.tree.startNode];

    // Se o nó inicial for o de boas-vindas, avança automaticamente para a primeira pergunta real.
    // Isso evita que as opções redundantes do nó de boas-vindas ("Solicitar autorização")
    // sejam enviadas ao NLU, o que estava causando a extração de intenção errada.
    if (this.currentNode.id === 'boas-vindas') {
      const defaultOption = this.currentNode.options?.find(o => o.next === 'tipo-viagem');
      if (defaultOption && this.tree.nodes[defaultOption.next]) {
        this.currentNode = this.tree.nodes[defaultOption.next];
      }
    }
  }

  public getCurrentNode(): DecisionNode {
    return this.currentNode;
  }

  public getSlots(): Partial<ISlots> {
    return this.slots;
  }

  /**
   * Processa a entrada do usuário, extrai entidades, verifica regras para conclusão rápida
   * e, se nenhuma conclusão for alcançada, avança na árvore de decisão.
   */
  public async processInput(userInput: string): Promise<DecisionNode> {
    console.log('[ConversationManager] Input do usuário:', userInput);

    // 1. Extrai intenção e entidades da entrada do usuário
    const options = this.currentNode.options?.map(o => o.text) || [];
    const extracted = await extractEntities(userInput, options);
    console.log('[ConversationManager] Dados extraídos pelo NLU:', extracted);


    const { intent, ...extractedSlots } = extracted;
    this.slots = { ...this.slots, ...extractedSlots };
    console.log('[ConversationManager] Slots acumulados:', this.slots);


    // 2. Verifica se uma conclusão rápida é possível com os slots atuais
    console.log('[ConversationManager] Verificando regras com os slots atuais...');
    const ruleResult = checkRules(this.slots, this.rules);
    
    console.log(ruleResult);

    if (ruleResult) {
      console.log('[ConversationManager] Regra acionada:', ruleResult.ruleName);
      // Cria um nó final dinâmico com base no resultado da regra
      const finalNode: DecisionNode = {
        id: `final-rule-${ruleResult.ruleName}`,
        type: 'final',
        outcome_type: ruleResult.decision.includes("NÃO PRECISA") ? 'success' : 'required',
        title: ruleResult.decision,
        description: `${ruleResult.detail}\n\nFundamentação: ${ruleResult.reasoning}`,
      };
      this.currentNode = finalNode;
      return this.currentNode;
    }

    // 3. Se nenhuma regra foi acionada, continua a navegação na árvore
    


    let nextNodeId: string | null = null;
    if (intent) {
        const chosenOption = this.currentNode.options?.find(o => o.text === intent);
        if (chosenOption) {
            nextNodeId = chosenOption.next;
        }
    }

    // 4. Atualiza o nó atual com base na navegação
    if (nextNodeId && this.tree.nodes[nextNodeId]) {
        this.currentNode = this.tree.nodes[nextNodeId];
    }

    return this.currentNode;
  }
}
