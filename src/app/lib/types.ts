import { Icon } from "next/dist/lib/metadata/types/metadata-types";

export interface IEntity {
    name: string;
    question: string;
    options?: { text: string; value: string; }[];
}

export interface ICondition {
    // [] -> define type key

    // : string | number -> defines what value is associated with each key, "|" represents a union 
    [key: string]: string | number | null;
}

export interface IResult {
    ruleName: string; // Adicionado para armazenar o nome da regra que disparou este resultado
    decision: string;
    detail: string;
    reasoning: string;
}

export interface IRule {
    name: string;
    conditions: ICondition;
    result: IResult; 
}


//
export type ISlots = {
    [key: string]: string | number | null;
    
    age: string | null;
    type_travel: string | null;
    type_companion_nacional_bellow_16: string | null;
    comarca_vizinha: string | null;
    parentesco_nacional_menor_16: string | null;
    nacionalidade_reside_exterior: string | null;
    tipo_acompanhante_internacional: string | null;
    autorizacao_outro_genitor: string | null;
    reside_exterior: string | null;
}

export interface IAssistantAction {
  type: 'question' | 'final' | 'error';
  answer: string;
  decision?: string; 
  options?: { text: string; value: string; }[];
  questionSlot?: string;
}

export interface IMessage {
  sender: 'user' | 'assistant';
  text: string;
}

export type NluResponse = (Partial<ISlots> & { intent?: string }) | { entities: Partial<ISlots> & { intent?: string } };

export type NluResponse = (Partial<ISlots> & { intent?: string }) | { entities: Partial<ISlots> & { intent?: string } };
