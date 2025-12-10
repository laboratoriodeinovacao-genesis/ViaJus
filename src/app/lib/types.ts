import { Icon } from "next/dist/lib/metadata/types/metadata-types";

export interface IEntity {
    name: string;
    question: string;
    options?: { text: string; value: string; }[];
}

export type ICondition = Partial<ISlots>;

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
  type: 'question' | 'final' | 'error' | 'unrecognized';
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

export interface DadosFormularioNacional {
  // === Validade ===
  validade?: string;

  // === Responsável ===
  responsavelNome: string;
  responsavelRg: string;
  responsavelOrgao?: string; // Novo
  responsavelCpf: string;
  responsavelTelefone?: string; // Novo
  responsavelEmail?: string; // Novo
  responsavelEndereco?: string; // Novo
  responsavelBairro?: string; // Novo
  responsavelCidade?: string; // Novo
  responsavelUf?: string; // Novo
  responsavelTipo: 'mae' | 'pai' | 'tutor' | 'guardiao' | 'representante';

  // === Menor ===
  menorNome: string;
  menorNascimento: string;
  menorCidadeNasc?: string; // Novo
  menorUfNasc?: string; // Novo
  menorRg?: string; // Novo
  menorOrgao?: string; // Novo
  menorCpf?: string; // Novo
  menorEndereco?: string; // Novo
  menorBairro?: string; // Novo
  menorCidade?: string; // Novo
  menorUf?: string; // Novo

  // === Viagem ===
  tipoViagem: 'especifico' | 'livre';
  cidadeOrigem: string; // Usado na assinatura
  cidadeDestino?: string;
  ufDestino?: string; // Novo

  // === Data Emissão (Automático ou Manual) ===
  dataEmissaoDia: string;
  dataEmissaoMes: string;
  dataEmissaoAno: string;
}

export interface DadosInternacional {
  // Cabeçalho
  validade: string;

  // Responsável 1
  resp1Nome: string;
  resp1Doc: string; // Identidade ou Passaporte
  resp1Orgao: string;
  resp1DataExp: string;
  resp1Endereco: string; // Rua, numero, bairro
  resp1Cidade: string;
  resp1Uf: string;
  resp1Tel: string;
  resp1Tipo: 'pai' | 'mae' | 'tutor' | 'guardiao';

  // Responsável 2 (Opcional caso seja apenas um, mas o formulário pede espaço para o segundo)
  resp2Nome: string;
  resp2Doc: string;
  resp2Orgao: string;
  resp2DataExp: string;
  resp2Endereco: string;
  resp2Cidade: string;
  resp2Uf: string;
  resp2Tel: string;
  resp2Tipo: 'pai' | 'mae' | 'tutor' | 'guardiao';

  // Menor
  menorNome: string;
  menorNasc: string;
  menorSexo: 'masc' | 'fem';
  menorNaturalidade: string; // Cidade/País de nascimento
  menorDoc: string; // Passaporte ou RG
  menorOrgao: string;
  menorDataExp: string;

  // Viagem / Acompanhante
  // Se for "Desacompanhado", deixe os campos de acompanhante em branco ou preencha com traços
  acompanhanteNome: string;
  acompanhanteDoc: string;
  acompanhanteOrgao: string;
  acompanhanteDataExp: string;
  acompanhanteEndereco: string;
  acompanhanteCidade: string;
  acompanhanteUf: string;

  // Assinatura
  cidadeAssinatura: string;
  dia: string;
  mes: string;
  ano: string;
}