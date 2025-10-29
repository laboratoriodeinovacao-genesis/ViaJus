import { ISlots, IRule, IResult } from './types';

export function checkRules(slots: Partial<ISlots>, rules: IRule[]): IResult | null {
  console.log('[RulesEngine] Verificando regras com os slots:', slots);
  // Não execute regras se nenhum slot foi preenchido ainda.
  if (Object.keys(slots).length === 0) {
    return null;
  }

  for (const rule of rules) {
    console.log(`\n[RulesEngine] --- Verificando Regra: ${rule.name} ---`);
    // Pula regras malformadas ou que não têm condições.
    if (!rule.conditions || Object.keys(rule.conditions).length === 0) {
      console.log('[RulesEngine] Regra pulada (sem condições).');
      continue;
    }

    let allConditionsMet = true;

    for (const key in rule.conditions) {
      const conditionKey = key as keyof ISlots;
      const conditionValue = rule.conditions[conditionKey];
      const slotValue = slots[conditionKey];
      
      console.log(`[RulesEngine] Condição: ${conditionKey} === '${conditionValue}'`);
      console.log(`[RulesEngine] Valor do Slot: '${slotValue}'`);

      // Se um slot exigido pela condição da regra NÃO estiver nos slots coletados
      if (!slots.hasOwnProperty(conditionKey)) {
        console.log('[RulesEngine] Resultado: FALHOU (Slot não encontrado)');
        allConditionsMet = false;
        break;
      }

      // Se o slot existe, mas o valor não corresponde
      if (String(conditionValue) !== String(slotValue)) {
        console.log('[RulesEngine] Resultado: FALHOU (Valores não correspondem)');
        allConditionsMet = false;
        break;
      }
      
      console.log('[RulesEngine] Resultado: OK');
    }

    if (allConditionsMet) {
      console.log(`[RulesEngine] --- REGRA ACIONADA: ${rule.name} ---`);
      return {
        ruleName: rule.name,
        decision: rule.result.decision,
        detail: rule.result.detail,
        reasoning: rule.result.reasoning,
      };
    }
  }

  console.log('\n[RulesEngine] --- Nenhuma regra foi acionada. ---');
  // Se nenhuma regra foi aplicável com os slots atuais, retorna null.
  return null;
}
