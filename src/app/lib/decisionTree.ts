import { loadDecisionTree, DecisionTree, DecisionNode } from './decision-tree-loader';
import { extractEntities } from './nluService';
import { ISlots } from './types';

export class DecisionTreeConversation {
  private tree: DecisionTree;
  private currentNode: DecisionNode;
  private slots: Partial<ISlots> = {};

  constructor() {
    this.tree = loadDecisionTree();
    this.currentNode = this.tree.nodes[this.tree.startNode];
  }

  public async processInput(userInput: string): Promise<DecisionNode> {
    const options = this.currentNode.options?.map(o => o.text) || [];
    const extracted = await extractEntities(userInput, this.getExpectedEntities(), options);
    
    const { intent, ...extractedSlots } = extracted;
    this.slots = { ...this.slots, ...extractedSlots };

    let nextNodeId: string | null = null;

    if (intent) {
        const option = this.currentNode.options?.find(o => o.text === intent);
        if (option) {
            nextNodeId = option.next;
        }
    }

    if (nextNodeId) {
        this.currentNode = this.tree.nodes[nextNodeId];
    }

    return this.traverseTree();
  }

  private traverseTree(): DecisionNode {
    while (this.currentNode.type === 'question') {
      const nextNodeId = this.findNextNodeFromSlots();
      if (nextNodeId) {
        this.currentNode = this.tree.nodes[nextNodeId];
      } else {
        return this.currentNode;
      }
    }
    return this.currentNode;
  }

  private findNextNodeFromSlots(): string | null {
    if (!this.currentNode.options) {
      return null;
    }

    const slotKey = this.getSlotKeyForNode(this.currentNode.id);
    if (slotKey && this.slots[slotKey]) {
      const slotValue = this.slots[slotKey];
      const optionText = this.getOptionForSlotValue(this.currentNode.id, slotValue);
      if (optionText) {
        const option = this.currentNode.options.find(o => o.text === optionText);
        if (option) {
          return option.next;
        }
      }
    }

    return null;
  }

  private getSlotKeyForNode(nodeId: string): keyof ISlots | null {
    const nodeToSlotMap: { [key: string]: keyof ISlots } = {
      '01-destino-geral': 'type_travel',
      '11-qual-idade': 'age',
      '14-nac-sozinho-ou-acompanhado': 'type_companion_nacional_bellow_16',
      '17-nacional-acompanhado': 'parentesco_nacional_menor_16',
      '27-mora-brasil-ou-exterior': 'reside_exterior',
      '02-exterior': 'tipo_acompanhante_internacional',
      '05-exterior-acompanhado': 'tipo_acompanhante_internacional',
      '28-vai-viajar-de-volta': 'nacionalidade_reside_exterior',
      '29-viaja-volta-acomp': 'tipo_acompanhante_internacional',
      '04-exterior-sozinho': 'autorizacao_outro_genitor',
      '14-nac-passaporte': 'autorizacao_outro_genitor',
    };
    return nodeToSlotMap[nodeId] || null;
  }

  private getOptionForSlotValue(nodeId: string, slotValue: any): string | null {
    const slotToOptionMap: { [key: string]: { [key: string]: string } } = {
        '01-destino-geral': {
            'nacional': 'Outra cidade no Brasil (viagem nacional)',
            'internacional': 'Viagem para o exterior',
            'vizinha': 'Cidade vizinha (na mesma UF ou região metropolitana)',
        },
        '11-qual-idade': {
            'maior_16': '16 a 18 anos',
            'menor_16': '0 a 15 anos',
        },
        '14-nac-sozinho-ou-acompanhado': {
            'sozinho': 'Sozinho(a)',
            'acompanhado': 'Acompanhado(a)',
        },
        '17-nacional-acompanhado': {
            'pais': 'Pai ou mãe',
            'tutor': 'Guardião ou tutor',
            'avos': 'Avô ou avó',
            'irmao_tio': 'Irmão(ã) ou tio(a) (+18 anos)',
            'outro': 'Outra pessoa (+18 anos)',
        },
        '27-mora-brasil-ou-exterior': {
            'brasil': 'No Brasil',
            'exterior': 'No Exterior',
        },
        '02-exterior': {
            'sozinho': 'Sozinho(a)',
            'acompanhado': 'Acompanhado(a)',
        },
        '05-exterior-acompanhado': {
            'ambos_pais': 'Ambos os genitores',
            'um_pai': 'Apenas um dos genitores',
            'tutor': 'Guardião ou tutor',
            'terceiro': 'Terceiro (maior de idade)',
        },
        '28-vai-viajar-de-volta': {
            'sim': 'Sim',
            'nao': 'Não',
        },
        '29-viaja-volta-acomp': {
            'sozinho': 'Sozinho(a)',
            'um_pai': 'Com um dos genitores',
            'outro': 'Com Outra Pessoa',
        },
        '04-exterior-sozinho': {
            'sim': 'Sim',
            'nao': 'Não',
        },
        '14-nac-passaporte': {
            'sim': 'Sim',
            'nao': 'Não',
        },
    };

    if (slotToOptionMap[nodeId] && slotToOptionMap[nodeId][slotValue]) {
        return slotToOptionMap[nodeId][slotValue];
    }

    return null;
  }

  private getExpectedEntities(): (keyof ISlots)[] {
    const allEntities: (keyof ISlots)[] = ['age', 'type_travel', 'type_companion_nacional_bellow_16', 'comarca_vizinha', 'parentesco_nacional_menor_16', 'nacionalidade_reside_exterior', 'tipo_acompanhante_internacional', 'autorizacao_outro_genitor', 'reside_exterior'];
    const filledSlots = Object.keys(this.slots);
    return allEntities.filter(entity => !filledSlots.includes(entity));
  }

  public getCurrentNode(): DecisionNode {
    return this.currentNode;
  }

  public getSlots(): Partial<ISlots> {
    return this.slots;
  }

  public setSlots(slots: Partial<ISlots>) {
    this.slots = slots;
  }
}