import React from 'react';
import { Page, Text, View, Document } from '@react-pdf/renderer';
import type { DadosFormularioNacional } from '@/app/lib/types';
import { commonStyles } from './styles';

// Helper para renderizar texto ou linha pontilhada se vazio
const Campo = ({ valor, placeholder = '________________' }: { valor?: string, placeholder?: string }) => (
  <Text style={commonStyles.fieldValue}>{valor ? ` ${valor} ` : ` ${placeholder} `}</Text>
);

// Helper para Checkbox
const Check = ({ checked }: { checked: boolean }) => (
  <Text>{checked ? '[ X ]' : '[   ]'}</Text>
);

export const AutorizacaoNacionalPDF = ({ dados }: { dados: DadosFormularioNacional }) => (
  <Document>
    <Page size="A4" style={commonStyles.page}>
      
      {/* Cabeçalho */}
      <View style={commonStyles.headerBox}>
        <Text style={commonStyles.title}>AUTORIZAÇÃO DE VIAGEM NACIONAL DESACOMPANHADO</Text>
        <Text style={commonStyles.title}>PARA CRIANÇAS E ADOLESCENTES COM MENOS DE 16 ANOS</Text>
        <Text style={commonStyles.subtitle}>Fundamento: Resolução CNJ 295/2019</Text>
      </View>

      {/* Validade */}
      <View style={[commonStyles.row, { justifyContent: 'center', marginBottom: 15 }]}>
        <Text>Válida até: </Text>
        <Campo valor={dados.validade} placeholder="__/__/____" />
        <Text style={commonStyles.smallText}>(no máximo dois anos a partir da data da emissão)</Text>
      </View>

      {/* Dados do Responsável */}
      <View style={commonStyles.textBlock}>
        <View style={commonStyles.row}>
          <Text>Eu, </Text>
          <Campo valor={dados.responsavelNome} placeholder="______________________________________________________" />
        </View>
        
        <View style={commonStyles.row}>
          <Text>Portador(a) do RG: </Text>
          <Campo valor={dados.responsavelRg} placeholder="__________" />
          <Text> / </Text>
          <Campo valor={dados.responsavelOrgao} placeholder="______" />
          <Text> CPF </Text>
          <Campo valor={dados.responsavelCpf} placeholder="______________" />
          <Text>, residente na</Text>
        </View>

        <View style={commonStyles.row}>
          <Campo valor={dados.responsavelEndereco} placeholder="_____________________________________________________________________" />
        </View>

        <View style={commonStyles.row}>
          <Text>Bairro: </Text>
          <Campo valor={dados.responsavelBairro} placeholder="___________________" />
          <Text>; Cidade/Estado: </Text>
          <Campo valor={dados.responsavelCidade} placeholder="__________" />
          <Text>/</Text>
          <Campo valor={dados.responsavelUf} placeholder="___" />
        </View>

        <View style={commonStyles.row}>
          <Text>Celular: (</Text>
          <Campo valor={dados.responsavelTelefone?.substring(0,2)} placeholder="__" />
          <Text>) </Text>
          <Campo valor={dados.responsavelTelefone?.substring(2)} placeholder="_________" />
          <Text>; E-mail: </Text>
          <Campo valor={dados.responsavelEmail} placeholder="___________________________________" />
        </View>

        <View style={[commonStyles.row, { marginTop: 5 }]}>
          <Text>Na qualidade de: </Text>
          <Text> <Check checked={dados.responsavelTipo === 'mae'} /> Mãe; </Text>
          <Text> <Check checked={dados.responsavelTipo === 'pai'} /> Pai; </Text>
          <Text> <Check checked={dados.responsavelTipo === 'tutor'} /> Tutor(a); </Text>
          <Text> <Check checked={dados.responsavelTipo === 'guardiao'} /> Guardião(ã); </Text>
          <Text> <Check checked={dados.responsavelTipo === 'representante'} /> Rep. Legal;</Text>
        </View>
      </View>

      {/* Título Central */}
      <View style={{ alignItems: 'center' }}>
        <Text style={commonStyles.centerBold}>AUTORIZO A VIAJAR DESACOMPANHADO(A)</Text>
      </View>

      {/* Tipo de Viagem */}
      <View style={commonStyles.textBlock}>
        <View style={commonStyles.row}>
          <Check checked={dados.tipoViagem === 'especifico'} />
          <Text> especificamente para </Text>
          <Campo valor={dados.cidadeDestino} placeholder="__________________________________" />
          <Text>/</Text>
          <Campo valor={dados.ufDestino} placeholder="__" />
          <Text> (ida e volta); ou</Text>
        </View>
        <View style={commonStyles.row}>
          <Check checked={dados.tipoViagem === 'livre'} />
          <Text> livremente pelo território nacional</Text>
        </View>
      </View>

      {/* Dados do Menor */}
      <View style={commonStyles.textBlock}>
        <View style={commonStyles.row}>
          <Text>a criança / o adolescente </Text>
          <Campo valor={dados.menorNome} placeholder="__________________________________________________" />
          <Text>,</Text>
        </View>

        <View style={commonStyles.row}>
          <Text>nascido(a) no dia </Text>
          <Campo valor={dados.menorNascimento} placeholder="__/__/____" />
          <Text>, na cidade </Text>
          <Campo valor={dados.menorCidadeNasc} placeholder="_________________" />
          <Text> Estado </Text>
          <Campo valor={dados.menorUfNasc} placeholder="____" />
        </View>

        <View style={commonStyles.row}>
          <Text>Portador(a) do RG: </Text>
          <Campo valor={dados.menorRg} placeholder="__________" />
          <Text> / </Text>
          <Campo valor={dados.menorOrgao} placeholder="______" />
          <Text>, CPF </Text>
          <Campo valor={dados.menorCpf} placeholder="______________" />
          <Text>, residente na</Text>
        </View>

        <View style={commonStyles.row}>
          <Campo valor={dados.menorEndereco} placeholder="_____________________________________________________________________" />
        </View>

        <View style={commonStyles.row}>
          <Text>Bairro: </Text>
          <Campo valor={dados.menorBairro} placeholder="___________________" />
          <Text>; Cidade/Estado: </Text>
          <Campo valor={dados.menorCidade} placeholder="__________" />
          <Text>/</Text>
          <Campo valor={dados.menorUf} placeholder="___" />
        </View>
      </View>

      {/* Assinatura */}
      <View style={commonStyles.signatureArea}>
        <View style={commonStyles.row}>
          <Campo valor={dados.responsavelCidade} placeholder="____________________" />
          <Text>, </Text>
          <Campo valor={dados.dataEmissaoDia} placeholder="___" />
          <Text> de </Text>
          <Campo valor={dados.dataEmissaoMes} placeholder="_______________" />
          <Text> de 20</Text>
          <Campo valor={dados.dataEmissaoAno} placeholder="___" />
          <Text>.</Text>
        </View>
        
        <View style={commonStyles.signatureLine} />
        <Text style={commonStyles.fieldValue}>{dados.responsavelNome}</Text>
        <Text style={commonStyles.smallText}>Assinatura de pai, mãe, tutor, guardião ou rep. legal do menor de 16 anos</Text>
        <Text style={[commonStyles.smallText, commonStyles.italic]}>(Obrigatório o reconhecimento de firma, conforme Resolução CNJ 295/2019)</Text>
      </View>

    </Page>
  </Document>
);
