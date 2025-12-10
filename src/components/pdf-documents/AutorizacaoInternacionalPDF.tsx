import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import type { DadosInternacional } from '@/app/lib/types';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10, // Fonte menor para caber tudo
    fontFamily: 'Helvetica',
    lineHeight: 1.3,
  },
  headerBox: {
    border: '1px solid black',
    padding: 8,
    marginBottom: 15,
    textAlign: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 9,
    fontStyle: 'italic',
  },
  // Simula o parágrafo de texto corrido
  textBlock: {
    textAlign: 'justify',
    marginBottom: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
  },
  label: {
    marginBottom: 2,
  },
  // Campos preenchidos (negrito) ou linhas (placeholder)
  value: {
    fontSize: 10,
    fontWeight: 'bold',
    textDecoration: 'underline',
    paddingHorizontal: 2,
  },
  checkbox: {
    marginHorizontal: 2,
  },
  signatureArea: {
    marginTop: 30,
    alignItems: 'center',
  },
  signatureLine: {
    width: 450,
    borderBottomWidth: 1,
    marginTop: 25,
    marginBottom: 2,
  },
  obsBox: {
    marginTop: 10,
    fontSize: 8,
    fontStyle: 'italic',
  }
});

// Helper para renderizar campo ou linha
const Campo = ({ val, width }: { val?: string, width?: number }) => {
  const content = val ? ` ${val} ` : '__________________________';
  return <Text style={styles.value}>{content}</Text>;
};

// Helper para checkbox
const Check = ({ label, checked }: { label: string, checked: boolean }) => (
  <Text style={styles.checkbox}>
    [{checked ? 'X' : ' '}] {label}
  </Text>
);

export const AutorizacaoInternacionalPDF = ({ dados }: { dados: DadosInternacional }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* --- CABEÇALHO (QUADRO) --- */}
      <View style={styles.headerBox}>
        <Text style={styles.title}>FORMULÁRIO PADRÃO DE AUTORIZAÇÃO DE VIAGEM INTERNACIONAL</Text>
        <Text style={styles.title}>PARA CRIANÇAS OU ADOLESCENTES</Text>
        <Text style={styles.subtitle}>Fundamento: Resolução CNJ nº 131/2011</Text>
        
        <View style={{ position: 'absolute', right: 10, top: 35, flexDirection: 'row' }}>
           <Text style={{ fontSize: 9 }}>Válida até: </Text>
           <Text style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{dados.validade || '__/__/____'}</Text>
        </View>
      </View>

      {/* --- RESPONSÁVEL 1 --- */}
      <View style={styles.textBlock}>
        <Text style={styles.label}>Eu, </Text>
        <Campo val={dados.resp1Nome} />
        <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
        <Campo val={dados.resp1Doc} />
        <Text>, expedida(o) pela </Text>
        <Campo val={dados.resp1Orgao} />
        <Text>, data de expedição </Text>
        <Campo val={dados.resp1DataExp} />
        <Text>, residente à </Text>
        <Campo val={dados.resp1Endereco} />
        <Text>, na cidade de </Text>
        <Campo val={dados.resp1Cidade} />
        <Text>, UF: </Text>
        <Campo val={dados.resp1Uf} />
        <Text>, tel. de contato: </Text>
        <Campo val={dados.resp1Tel} />
        <Text>, na qualidade de: </Text>
        <Check label="PAI" checked={dados.resp1Tipo === 'pai'} />
        <Check label="MÃE" checked={dados.resp1Tipo === 'mae'} />
        <Check label="TUTOR(A)" checked={dados.resp1Tipo === 'tutor'} />
        <Check label="GUARDIÃ(O)" checked={dados.resp1Tipo === 'guardiao'} />
      </View>

      {/* --- RESPONSÁVEL 2 (CONECTOR 'E') --- */}
      <View style={styles.textBlock}>
        <Text>e </Text>
        <Campo val={dados.resp2Nome} />
        <Text>, portador(a) da Cédula de Identidade/Passaporte n. </Text>
        <Campo val={dados.resp2Doc} />
        <Text>, expedida(o) pela </Text>
        <Campo val={dados.resp2Orgao} />
        <Text>, data de expedição </Text>
        <Campo val={dados.resp2DataExp} />
        <Text>, residente à </Text>
        <Campo val={dados.resp2Endereco} />
        <Text>, na cidade de </Text>
        <Campo val={dados.resp2Cidade} />
        <Text>, UF: </Text>
        <Campo val={dados.resp2Uf} />
        <Text>, tel. de contato: </Text>
        <Campo val={dados.resp2Tel} />
        <Text>, na qualidade de: </Text>
        <Check label="PAI" checked={dados.resp2Tipo === 'pai'} />
        <Check label="MÃE" checked={dados.resp2Tipo === 'mae'} />
        <Check label="TUTOR(A)" checked={dados.resp2Tipo === 'tutor'} />
        <Check label="GUARDIÃ(O)" checked={dados.resp2Tipo === 'guardiao'} />
      </View>

      <Text style={{ textAlign: 'center', fontWeight: 'bold', marginVertical: 10 }}>
        AUTORIZO(AMOS) que o(a) menor
      </Text>

      {/* --- MENOR --- */}
      <View style={styles.textBlock}>
        <Campo val={dados.menorNome} />
        <Text>, nascido(a) em </Text>
        <Campo val={dados.menorNasc} />
        <Text>, sexo: </Text>
        <Check label="Masc." checked={dados.menorSexo === 'masc'} />
        <Check label="Fem." checked={dados.menorSexo === 'fem'} />
        <Text>, natural de </Text>
        <Campo val={dados.menorNaturalidade} />
        <Text>. Passaporte/Identidade nº </Text>
        <Campo val={dados.menorDoc} />
        <Text>, expedido(a) pela </Text>
        <Campo val={dados.menorOrgao} />
        <Text> em </Text>
        <Campo val={dados.menorDataExp} />
      </View>
      

      {/* --- DESTINO E ACOMPANHANTE --- */}
      <View style={styles.textBlock}>
        <Text>viaje com destino ao </Text>
        <Text style={{ fontWeight: 'bold' }}> EXTERIOR </Text>
        <Text>, na companhia de </Text>
        <Campo val={dados.acompanhanteNome} />
        <Text>, portador(a) do Passaporte/Identidade n. </Text>
        <Campo val={dados.acompanhanteDoc} />
        <Text>, expedido(a) pela </Text>
        <Campo val={dados.acompanhanteOrgao} />
        <Text> em </Text>
        <Campo val={dados.acompanhanteDataExp} />
        <Text>, residente </Text>
        <Campo val={dados.acompanhanteEndereco} />
        <Text>, na cidade de </Text>
        <Campo val={dados.acompanhanteCidade} />
        <Text>, UF: </Text>
        <Campo val={dados.acompanhanteUf} />
        <Text>.</Text>
      </View>

      {/* --- OBSERVAÇÃO --- */}
      <View style={styles.obsBox}>
        <Text>Observação: Salvo se expressamente consignado, este documento não constitui autorização para fixação de residência permanente no exterior.</Text>
      </View>

      {/* --- ASSINATURAS --- */}
      <View style={styles.signatureArea}>
        <View style={{ flexDirection: 'row', marginBottom: 20 }}>
          <Text>Local/Data: </Text>
          <Campo val={dados.cidadeAssinatura} />
          <Text>, </Text>
          <Campo val={dados.dia} />
          <Text> de </Text>
          <Campo val={dados.mes} />
          <Text> de 20</Text>
          <Campo val={dados.ano} />
          <Text>.</Text>
        </View>

        <View style={styles.signatureLine} />
        <Text>1) Assinatura do(a) Responsável 1</Text>
        <Text style={{ fontSize: 8 }}>{dados.resp1Nome}</Text>

        <View style={styles.signatureLine} />
        <Text>2) Assinatura do(a) Responsável 2</Text>
        <Text style={{ fontSize: 8 }}>{dados.resp2Nome}</Text>
      </View>

    </Page>
  </Document>
);