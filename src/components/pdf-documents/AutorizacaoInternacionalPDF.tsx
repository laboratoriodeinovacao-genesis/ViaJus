import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import type { DadosInternacional } from '@/app/lib/types';
import { commonStyles } from './styles';
import { Campo, Check, getNomeMes } from './PDFPrimitives';

const styles = StyleSheet.create({
  page: {
    ...commonStyles.page,
    // Removido override de fontSize para manter consistência
  },
  obsBox: {
    marginTop: 10,
    fontSize: 8,
    fontStyle: 'italic',
  }
});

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
        </View>

        {/* Validade - Padronizado com Nacional */}
        <View style={[commonStyles.row, { justifyContent: 'center', marginBottom: 15 }]}>
          <Text>Válida até: </Text>
          <Campo valor={dados.validade} placeholder="__/__/____" />
          <Text style={commonStyles.smallText}>(no máximo dois anos a partir da data da emissão)</Text>
        </View>

        {/* --- RESPONSÁVEL 1 --- */}
        <View style={commonStyles.textBlock}>
          <Text style={commonStyles.label}>Eu, </Text>
          <Campo valor={dados.resp1Nome} minWidth={200} />
          <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
          <Campo valor={dados.resp1Doc} minWidth={80} />
          <Text>, expedida(o) pela </Text>
          <Campo valor={dados.resp1Orgao} minWidth={50} />
          <Text>, data de expedição </Text>
          <Campo valor={dados.resp1DataExp} minWidth={60} />
          <Text>, residente à </Text>
          <Campo valor={dados.resp1Endereco} minWidth={200} />
          <Text>, na cidade de </Text>
          <Campo valor={dados.resp1Cidade} minWidth={100} />
          <Text>, UF: </Text>
          <Campo valor={dados.resp1Uf} minWidth={30} />
          <Text>, tel. de contato: </Text>
          <Campo valor={dados.resp1Tel} minWidth={80} />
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
            <Campo valor={dados.resp2Nome} minWidth={200} />
            <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
            <Campo valor={dados.resp2Doc} minWidth={80} />
            <Text>, expedida(o) pela </Text>
            <Campo valor={dados.resp2Orgao} minWidth={50} />
            <Text>, data de expedição </Text>
            <Campo valor={dados.resp2DataExp} minWidth={60} />
            <Text>, residente à </Text>
            <Campo valor={dados.resp2Endereco} minWidth={200} />
            <Text>, na cidade de </Text>
            <Campo valor={dados.resp2Cidade} minWidth={100} />
            <Text>, UF: </Text>
            <Campo valor={dados.resp2Uf} minWidth={30} />
            <Text>, tel. de contato: </Text>
            <Campo valor={dados.resp2Tel} minWidth={80} />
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
          <Campo valor={dados.menorNome} minWidth={200} />
          <Text>, nascido(a) em </Text>
          <Campo valor={dados.menorNasc} minWidth={60} />
          <Text>, sexo: </Text>
          <Check label="Masc." checked={dados.menorSexo === 'masc'} />
          <Check label="Fem." checked={dados.menorSexo === 'fem'} />
          <Text>, natural de </Text>
          <Campo valor={dados.menorNaturalidade} minWidth={100} />
          <Text>. Passaporte/Identidade nº </Text>
          <Campo valor={dados.menorDoc} minWidth={80} />
          <Text>, expedido(a) pela </Text>
          <Campo valor={dados.menorOrgao} minWidth={50} />
          <Text> em </Text>
          <Campo valor={dados.menorDataExp} minWidth={60} />
        </View>
        

        {/* --- DESTINO E ACOMPANHANTE --- */}
        <View style={commonStyles.textBlock}>
          <Text>viaje com destino ao </Text>
          <Text style={{ fontWeight: 'bold' }}> EXTERIOR </Text>
          <Text>, na companhia de </Text>
          <Campo valor={dados.acompanhanteNome} minWidth={200} />
          <Text>, portador(a) do Passaporte/Identidade n. </Text>
          <Campo valor={dados.acompanhanteDoc} minWidth={80} />
          <Text>, expedido(a) pela </Text>
          <Campo valor={dados.acompanhanteOrgao} minWidth={50} />
          <Text> em </Text>
          <Campo valor={dados.acompanhanteDataExp} minWidth={60} />
          <Text>, residente </Text>
          <Campo valor={dados.acompanhanteEndereco} minWidth={200} />
          <Text>, na cidade de </Text>
          <Campo valor={dados.acompanhanteCidade} minWidth={100} />
          <Text>, UF: </Text>
          <Campo valor={dados.acompanhanteUf} minWidth={30} />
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
            <Campo valor={dados.cidadeAssinatura} minWidth={100} />
            <Text>, </Text>
            <Campo valor={dados.dia} minWidth={30} />
            <Text> de </Text>
            <Campo valor={getNomeMes(dados.mes)} minWidth={80} />
            <Text> de </Text>
            <Campo valor={dados.ano} minWidth={30} />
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