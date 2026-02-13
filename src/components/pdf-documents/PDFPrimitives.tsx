import React from 'react';
import { Text } from '@react-pdf/renderer';
import { commonStyles } from './styles';

interface CampoProps {
  valor?: string;
  placeholder?: string;
  minWidth?: number;
  underline?: boolean;
}

/**
 * Helper para renderizar um campo com valor ou um placeholder (linha) se vazio.
 */
export const Campo = ({ valor, placeholder = '', minWidth = 0, underline = false }: CampoProps) => {
  const hasValue = valor && valor.trim().length > 0;
  
  // Se não tem valor e tem minWidth, gera underscores baseados na largura mínima
  // Caso contrário, usa o placeholder fornecido ou um padrão
  const displayPlaceholder = placeholder || (minWidth > 0 ? '_'.repeat(Math.floor(minWidth / 4)) : '________________');
  const content = hasValue ? ` ${valor} ` : ` ${displayPlaceholder} `;

  return (
    <Text style={[
      commonStyles.fieldValue, 
      underline || !hasValue ? commonStyles.fieldUnderline : {}
    ]}>
      {content}
    </Text>
  );
};

interface CheckProps {
  label?: string;
  checked: boolean;
}

/**
 * Helper para renderizar um checkbox estilo [ X ] ou [   ].
 */
export const Check = ({ label, checked }: CheckProps) => (
  <Text style={commonStyles.checkbox}>
    [{checked ? 'X' : ' '}] {label ? ` ${label}` : ''}
  </Text>
);

/**
 * Converte um número de mês ou string numérica em nome do mês em português.
 */
export const getNomeMes = (mes: string | number) => {
  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];
  const index = typeof mes === 'string' ? parseInt(mes, 10) - 1 : mes - 1;
  return meses[index] || mes.toString();
};
