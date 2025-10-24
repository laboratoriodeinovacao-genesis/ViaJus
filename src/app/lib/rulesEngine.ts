// lib/rulesEngine.ts
import { Chela_One } from 'next/font/google';
import { ISlots, IRule, IResult } from './types';


function checkCondition(conditionValue: any, slotValue: any): boolean {
  // Aqui você pode expandir a lógica (ex: 'menor_16' vs 'maior_16')
  // Por enquanto, uma checagem simples:
  return String(conditionValue) === String(slotValue);

}

export function checkRules(slots: ISlots, rules: IRule[]): IResult | null {
  for (const rule of rules) {
    let match = true;

    for (const key in rule.conditions) {
      const conditionValue = rule.conditions[key];
      const slotValue = slots[key];
      
      const conditionChecked = checkCondition(conditionValue, slotValue)

      if (slotValue === null || !conditionChecked) {
        match = false; 
        break;
      }
    }

    if (match) {
      return {
        ruleName: rule.name, 
        decision: rule.result.decision,
        detail: rule.result.detail,
        reasoning: rule.result.reasoning,
      };
    }
  }
  return null; 
}