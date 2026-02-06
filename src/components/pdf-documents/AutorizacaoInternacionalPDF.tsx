import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import type { DadosInternacional } from '@/app/lib/types';
import { commonStyles } from './styles';

const styles = StyleSheet.create({
  page: {
    ...commonStyles.page,
    fontSize: 10, // Fonte menor para caber tudo
    lineHeight: 1.3,
  },
  obsBox: {
    marginTop: 10,
    fontSize: 8,
    fontStyle: 'italic',
  }
});

// Helper para renderizar campo ou linha
const Campo = ({ val, minWidth = 100 }: { val?: string, minWidth?: number }) => {
  const content = val && val.trim().length > 0 ? ` ${val} ` : '_'.repeat(Math.floor(minWidth / 4));
  return <Text style={[commonStyles.fieldValue, commonStyles.fieldUnderline]}>{content}</Text>;
};

// Helper para checkbox
const Check = ({ label, checked }: { label: string, checked: boolean }) => (
  <Text style={commonStyles.checkbox}>
    [{checked ? 'X' : ' '}] {label}
  </Text>
);

// Helper para obter nome do mês
const getNomeMes = (mesNumerico: string) => {
  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];
  const index = parseInt(mesNumerico, 10) - 1;
  return meses[index] || mesNumerico;
};

export const AutorizacaoInternacionalPDF = ({ dados }: { dados: DadosInternacional }) => {
  const temResp2 = !!(dados.resp2Nome && dados.resp2Nome.trim().length > 0);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* --- CABEÇALHO (QUADRO) --- */}
        <View style={commonStyles.headerBox}>
          <Text style={commonStyles.title}>FORMULÁRIO PADRÃO DE AUTORIZAÇÃO DE VIAGEM INTERNACIONAL</Text>
          <Text style={commonStyles.title}>PARA CRIANÇAS OU ADOLESCENTES</Text>
          <Text style={commonStyles.subtitle}>Fundamento: Resolução CNJ nº 131/2011</Text>
          
          <View style={{ position: 'absolute', right: 10, top: 35, flexDirection: 'row' }}>
             <Text style={{ fontSize: 9 }}>Válida até: </Text>
             <Text style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{dados.validade || '__/__/____'}</Text>
          </View>
        </View>

        {/* --- RESPONSÁVEL 1 --- */}
        <View style={commonStyles.textBlock}>
          <Text style={commonStyles.label}>Eu, </Text>
          <Campo val={dados.resp1Nome} minWidth={200} />
          <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
          <Campo val={dados.resp1Doc} minWidth={80} />
          <Text>, expedida(o) pela </Text>
          <Campo val={dados.resp1Orgao} minWidth={50} />
          <Text>, data de expedição </Text>
          <Campo val={dados.resp1DataExp} minWidth={60} />
          <Text>, residente à </Text>
          <Campo val={dados.resp1Endereco} minWidth={200} />
          <Text>, na cidade de </Text>
          <Campo val={dados.resp1Cidade} minWidth={100} />
          <Text>, UF: </Text>
          <Campo val={dados.resp1Uf} minWidth={30} />
          <Text>, tel. de contato: </Text>
          <Campo val={dados.resp1Tel} minWidth={80} />
          <Text>, na qualidade de: </Text>
          <Check label="PAI" checked={dados.resp1Tipo === 'pai'} />
          <Check label="MÃE" checked={dados.resp1Tipo === 'mae'} />
          <Check label="TUTOR(A)" checked={dados.resp1Tipo === 'tutor'} />
          <Check label="GUARDIÃ(O)" checked={dados.resp1Tipo === 'guardiao'} />
        </View>

        {/* --- RESPONSÁVEL 2 (CONDICIONAL) --- */}
        {temResp2 && (
          <View style={commonStyles.textBlock}>
            <Text>e </Text>
            <Campo val={dados.resp2Nome} minWidth={200} />
            <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
            <Campo val={dados.resp2Doc} minWidth={80} />
            <Text>, expedida(o) pela </Text>
            <Campo val={dados.resp2Orgao} minWidth={50} />
            <Text>, data de expedição </Text>
            <Campo val={dados.resp2DataExp} minWidth={60} />
            <Text>, residente à </Text>
            <Campo val={dados.resp2Endereco} minWidth={200} />
            <Text>, na cidade de </Text>
            <Campo val={dados.resp2Cidade} minWidth={100} />
            <Text>, UF: </Text>
            <Campo val={dados.resp2Uf} minWidth={30} />
            <Text>, tel. de contato: </Text>
            <Campo val={dados.resp2Tel} minWidth={80} />
            <Text>, na qualidade de: </Text>
            <Check label="PAI" checked={dados.resp2Tipo === 'pai'} />
            <Check label="MÃE" checked={dados.resp2Tipo === 'mae'} />
            <Check label="TUTOR(A)" checked={dados.resp2Tipo === 'tutor'} />
            <Check label="GUARDIÃ(O)" checked={dados.resp2Tipo === 'guardiao'} />
          </View>
        )}

        <Text style={{ textAlign: 'center', fontWeight: 'bold', marginVertical: 10 }}>
          {temResp2 ? 'AUTORIZAM' : 'AUTORIZO'} que o(a) menor
        </Text>

        {/* --- MENOR --- */}
        <View style={commonStyles.textBlock}>
          <Campo val={dados.menorNome} minWidth={200} />
          <Text>, nascido(a) em </Text>
          <Campo val={dados.menorNasc} minWidth={60} />
          <Text>, sexo: </Text>
          <Check label="Masc." checked={dados.menorSexo === 'masc'} />
          <Check label="Fem." checked={dados.menorSexo === 'fem'} />
          <Text>, natural de </Text>
          <Campo val={dados.menorNaturalidade} minWidth={100} />
          <Text>. Passaporte/Identidade nº </Text>
          <Campo val={dados.menorDoc} minWidth={80} />
          <Text>, expedido(a) pela </Text>
          <Campo val={dados.menorOrgao} minWidth={50} />
          <Text> em </Text>
          <Campo val={dados.menorDataExp} minWidth={60} />
        </View>
        

        {/* --- DESTINO E ACOMPANHANTE --- */}
        <View style={commonStyles.textBlock}>
          <Text>viaje com destino ao </Text>
          <Text style={{ fontWeight: 'bold' }}> EXTERIOR </Text>
          <Text>, na companhia de </Text>
          <Campo val={dados.acompanhanteNome} minWidth={200} />
          <Text>, portador(a) do Passaporte/Identidade n. </Text>
          <Campo val={dados.acompanhanteDoc} minWidth={80} />
          <Text>, expedido(a) pela </Text>
          <Campo val={dados.acompanhanteOrgao} minWidth={50} />
          <Text> em </Text>
          <Campo val={dados.acompanhanteDataExp} minWidth={60} />
          <Text>, residente </Text>
          <Campo val={dados.acompanhanteEndereco} minWidth={200} />
          <Text>, na cidade de </Text>
          <Campo val={dados.acompanhanteCidade} minWidth={100} />
          <Text>, UF: </Text>
          <Campo val={dados.acompanhanteUf} minWidth={30} />
          <Text>.</Text>
        </View>

        {/* --- OBSERVAÇÃO --- */}
        <View style={styles.obsBox}>
          <Text>Observação: Salvo se expressamente consignado, este documento não constitui autorização para fixação de residência permanente no exterior.</Text>
        </View>

        {/* --- ASSINATURAS --- */}
        <View style={commonStyles.signatureArea}>
          <View style={{ flexDirection: 'row', marginBottom: 20 }}>
            <Text>Local/Data: </Text>
            <Campo val={dados.cidadeAssinatura} minWidth={100} />
            <Text>, </Text>
            <Campo val={dados.dia} minWidth={30} />
            <Text> de </Text>
            <Campo val={getNomeMes(dados.mes)} minWidth={80} />
            <Text> de 20</Text>
            <Campo val={dados.ano} minWidth={30} />
            <Text>.</Text>
          </View>

          <View style={commonStyles.signatureLine} />
          <Text>1) Assinatura do(a) Responsável 1</Text>
          <Text style={{ fontSize: 8 }}>{dados.resp1Nome}</Text>

          {temResp2 && (
            <>
              <View style={commonStyles.signatureLine} />
              <Text>2) Assinatura do(a) Responsável 2</Text>
              <Text style={{ fontSize: 8 }}>{dados.resp2Nome}</Text>
            </>
          )}
        </View>

      </Page>
    </Document>
  );
};