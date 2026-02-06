import { extractEntities, isNluConfigured } from './nluService';
import { ISlots, IRule, IResult, IEntity, NluResponse } from './types';
import { loadRules, loadEntities } from './configReader';
import { checkRules } from './rulesEngine';

// A resposta do gerenciador pode ser uma pergunta ou um resultado final.
export type ConversationResponse = 
    | { type: 'question'; question: string; options: { text: string; value: string; }[]; questionSlot: string; }
    | { type: 'final'; result: IResult }
    | { type: 'unrecognized'; message: string; };

export class ConversationManager {
  private slots: Partial<ISlots> = {};
  private rules: IRule[];
  private entities: IEntity[];

  constructor(initialSlots: Partial<ISlots> = {}) {
    this.rules = loadRules();
    this.entities = loadEntities();
    this.slots = initialSlots;
  }

  public getSlots(): Partial<ISlots> {
    return this.slots;
  }

  /**
   * Encontra a próxima pergunta a ser feita com base nos slots que faltam para as regras.
   */
  private getNextQuestion(): { question: string; options: { text: string; value: string; }[]; questionSlot: string; } | null {
    // 1. Filtra as regras para encontrar candidatas viáveis.
    const viableRules = this.rules.filter(rule => {
      for (const keyString in rule.conditions) {
        const key = keyString as keyof ISlots;
        // Se um slot já preenchido contradiz a condição da regra, ela não é viável.
        if (this.slots.hasOwnProperty(key) && this.slots[key] !== rule.conditions[key]) {
          return false;
        }
      }
      return true; // A regra é viável se nenhuma contradição foi encontrada.
    });

    // 2. Itera sobre as regras viáveis para encontrar o primeiro slot em falta.
    for (const rule of viableRules) {
      for (const conditionKeyString in rule.conditions) {
        const conditionKey = conditionKeyString as keyof ISlots;
        // Se o slot necessário para esta condição ainda não foi preenchido, faz a pergunta.
        if (!this.slots.hasOwnProperty(conditionKey)) {
          const entity = this.entities.find(e => e.name === conditionKey);
          if (entity) {
            const options = entity.options || [];
            return { question: entity.question, options, questionSlot: entity.name };
          }
        }
      }
    }

    return null; // Não há mais perguntas a serem feitas
  }

  /**
   * Processa a entrada do usuário, preenche slots e determina a próxima ação.
   */
  public async processInput(userInput: string, answeredSlot?: { name: string; value: string }): Promise<ConversationResponse> {
    // 1. Se uma resposta direta foi fornecida (clique de botão), preenche o slot diretamente.
    if (answeredSlot) {
      const slotName = answeredSlot.name as keyof ISlots;
      this.slots[slotName] = answeredSlot.value;
    } 
    // 2. Se não, e houver texto livre, usa a NLU para extrair entidades.
    else if (userInput) {
      if (!isNluConfigured) {
        return { 
          type: 'unrecognized', 
          message: 'O assistente de linguagem natural está desativado no momento. Por favor, utilize as opções (botões) para navegar.' 
        };
      }

      const extracted: NluResponse = await extractEntities(userInput, []);
      
      let pureSlots: Partial<ISlots>;

      // Type guard para lidar com a resposta da NLU de forma segura
      if ('entities' in extracted && extracted.entities) {
        const { ...slots } = extracted.entities;
        pureSlots = slots;
      } else {
        const { ...slots } = extracted as (Partial<ISlots> & { intent?: string });
        pureSlots = slots;
      }

      if (Object.keys(pureSlots).length > 0) {
        this.slots = { ...this.slots, ...pureSlots };
      } else {
        // Se não houver slots extraídos e houver input do usuário, significa que não entendemos.
        return { type: 'unrecognized', message: 'Desculpe, não entendi sua solicitação. Por favor, seja mais específico ou tente reformular sua pergunta.' };
      }
    }

    // 3. Verifica se uma conclusão é possível com os slots atuais.
    const ruleResult = checkRules(this.slots, this.rules);
    if (ruleResult) {
      return { type: 'final', result: ruleResult };
    }

    // 4. Se nenhuma regra foi acionada, obtém a próxima pergunta.
    const nextQuestion = this.getNextQuestion();
    if (nextQuestion) {
      return { type: 'question', ...nextQuestion };
    }

    // 5. Se não há conclusão e nem próximas perguntas, retorna um estado de "não sei".
    return {
        type: 'final',
        result: {
            ruleName: 'Inconclusive',
            decision: 'Não foi possível chegar a uma conclusão',
            detail: 'Com base nas informações fornecidas, não consegui determinar a necessidade da autorização. Por favor, verifique os dados ou entre em contato com um atendente.',
            reasoning: 'Nenhuma regra foi satisfeita com os dados informados.'
        }
    };
  }
}
