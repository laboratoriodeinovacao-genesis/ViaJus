'use client';

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
    
// Opcional: Registrar uma fonte mais "oficial" como Times New Roman se quiser
// Font.register({ family: 'Times-Roman', src: '...' });

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: 'Helvetica', // Helvetica é padrão e parece oficial
    lineHeight: 1.5,
  },
  headerBox: {
    border: '1px solid black',
    padding: 10,
    marginBottom: 20,
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold', // No Helvetica padrão, bold às vezes exige registrar fonte específica, mas o renderer tenta simular
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 10,
    marginTop: 5,
    fontStyle: 'italic',
  },
  section: {
    marginBottom: 10,
    textAlign: 'justify',
  },
  // Classe para simular linhas de preenchimento (________________)
  inputLine: {
    borderBottomWidth: 1,
    borderBottomColor: 'black',
    paddingHorizontal: 2,
    marginHorizontal: 2,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Importante para quebrar linha se o nome for longo
    alignItems: 'flex-end',
    marginBottom: 5,
  },
  bold: {
    fontWeight: 'bold', // Nota: Para bold real, registre a fonte Helvetica-Bold
    fontSize: 12, 
  },
  signatureArea: {
    marginTop: 50,
    alignItems: 'center',
  },
  signatureLine: {
    width: 400,
    borderBottomWidth: 1,
    marginBottom: 5,
  },
});

// Interface dos dados (TypeScript)
interface DadosFormulario {
  responsavelNome: string;
  responsavelRg: string;
  responsavelCpf: string;
  responsavelTipo: 'pai' | 'mae' | 'tutor';
  menorNome: string;
  menorNascimento: string;
  cidadeOrigem: string;
  cidadeDestino: string;
}

export const AutorizacaoPDF = ({ dados }: { dados: DadosFormulario }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* Cabeçalho igual ao modelo */}
      <View style={styles.headerBox}>
        <Text style={styles.title}>AUTORIZAÇÃO DE VIAGEM NACIONAL</Text>
        <Text style={styles.title}>PARA CRIANÇAS E ADOLESCENTES</Text>
        <Text style={styles.subtitle}>Fundamento: Resolução CNJ 295/2019</Text>
      </View>

      {/* Corpo do Texto - Montado dinamicamente */}
      <View style={styles.section}>
        <View style={styles.row}>
          <Text>Eu, </Text>
          <Text style={styles.bold}>{dados.responsavelNome || '____________________________________'}</Text>
          <Text>, portador(a) do RG nº </Text>
          <Text>{dados.responsavelRg || '__________'}</Text>
          <Text> e CPF nº </Text>
          <Text>{dados.responsavelCpf || '__________'}</Text>
          <Text>, residente na cidade de </Text>
          <Text>{dados.cidadeOrigem || '__________'}</Text>
          <Text>.</Text>
        </View>

        <View style={styles.row}>
          <Text>Na qualidade de: </Text>
          {/* Lógica simples para marcar o X */}
          <Text>{dados.responsavelTipo === 'mae' ? '[ X ] Mãe  [   ] Pai  [   ] Tutor' : 
                 dados.responsavelTipo === 'pai' ? '[   ] Mãe  [ X ] Pai  [   ] Tutor' : 
                 '[   ] Mãe  [   ] Pai  [ X ] Tutor'}</Text>
        </View>
      </View>

      <View style={{ marginVertical: 20, alignItems: 'center' }}>
         <Text style={{ fontSize: 14, fontWeight: 'bold', textDecoration: 'underline' }}>
            AUTORIZO A VIAJAR DESACOMPANHADO(A)
         </Text>
      </View>

      <View style={styles.section}>
        <View style={styles.row}>
          <Text>A criança / adolescente </Text>
          <Text style={styles.bold}>{dados.menorNome || '____________________________________'}</Text>
          <Text>, nascido(a) em </Text>
          <Text>{dados.menorNascimento || '__/__/____'}</Text>
          <Text>.</Text>
        </View>

        <View style={styles.row}>
          <Text>Para a cidade de destino: </Text>
          <Text style={styles.bold}>{dados.cidadeDestino || '_______________________'}</Text>
          <Text> (ida e volta).</Text>
        </View>
      </View>

      <View style={styles.section}>
         <Text style={{ marginTop: 10 }}>
           Esta autorização é válida por ________________ (prazo), a contar da data de emissão.
         </Text>
      </View>

      {/* Área de Assinatura */}
      <View style={styles.signatureArea}>
        <View style={styles.row}>
           <Text>{dados.cidadeOrigem}, _____ de _________________ de 20____.</Text>
        </View>
        
        <View style={{ height: 40 }} /> {/* Espaço em branco */}
        
        <View style={styles.signatureLine} />
        <Text style={styles.bold}>{dados.responsavelNome}</Text>
        <Text style={{ fontSize: 10 }}>Assinatura (Reconhecer Firma em Cartório)</Text>
      </View>

    </Page>
  </Document>
);