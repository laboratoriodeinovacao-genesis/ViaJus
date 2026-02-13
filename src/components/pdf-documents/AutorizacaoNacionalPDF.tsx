import React from 'react';
import { Page, Text, View, Document } from '@react-pdf/renderer';
import type { DadosFormularioNacional } from '@/app/lib/types';
import { commonStyles } from './styles';
import { Campo, Check } from './PDFPrimitives';

export const AutorizacaoNacionalPDF = ({ dados }: { dados: DadosFormularioNacional }) => {
  const formatTelefone = (tel?: string) => {
    if (!tel) return { ddd: '', numero: '' };
    const limpo = tel.replace(/\D/g, '');
    return {
      ddd: limpo.substring(0, 2),
      numero: limpo.substring(2)
    };
  };

  const tel = formatTelefone(dados.responsavelTelefone);

  return (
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
            <Campo valor={dados.responsavelNome} minWidth={200} />
          </View>
          
          <View style={commonStyles.row}>
            <Text>Portador(a) do RG: </Text>
            <Campo valor={dados.responsavelRg} minWidth={60} />
            <Text> / </Text>
            <Campo valor={dados.responsavelOrgao} minWidth={40} />
            <Text> CPF </Text>
            <Campo valor={dados.responsavelCpf} minWidth={80} />
            <Text>, residente na</Text>
          </View>

          <View style={commonStyles.row}>
            <Campo valor={dados.responsavelEndereco} minWidth={300} />
          </View>

          <View style={commonStyles.row}>
            <Text>Bairro: </Text>
            <Campo valor={dados.responsavelBairro} minWidth={100} />
            <Text>; Cidade/Estado: </Text>
            <Campo valor={dados.responsavelCidade} minWidth={80} />
            <Text>/</Text>
            <Campo valor={dados.responsavelUf} minWidth={30} />
          </View>

          <View style={commonStyles.row}>
            <Text>Celular: (</Text>
            <Campo valor={tel.ddd} placeholder="__" />
            <Text>) </Text>
            <Campo valor={tel.numero} placeholder="_________" />
            <Text>; E-mail: </Text>
            <Campo valor={dados.responsavelEmail} minWidth={150} />
          </View>

          <View style={[commonStyles.row, { marginTop: 5 }]}>
            <Text>Na qualidade de: </Text>
            <Check label="Mãe" checked={dados.responsavelTipo === 'mae'} />
            <Check label="Pai" checked={dados.responsavelTipo === 'pai'} />
            <Check label="Tutor(a)" checked={dados.responsavelTipo === 'tutor'} />
            <Check label="Guardião(ã)" checked={dados.responsavelTipo === 'guardiao'} />
            <Check label="Rep. Legal" checked={dados.responsavelTipo === 'representante'} />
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
            <Campo valor={dados.cidadeDestino} minWidth={150} />
            <Text>/</Text>
            <Campo valor={dados.ufDestino} minWidth={30} />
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
            <Campo valor={dados.menorNome} minWidth={200} />
            <Text>,</Text>
          </View>

          <View style={commonStyles.row}>
            <Text>nascido(a) no dia </Text>
            <Campo valor={dados.menorNascimento} placeholder="__/__/____" />
            <Text>, na cidade </Text>
            <Campo valor={dados.menorCidadeNasc} minWidth={100} />
            <Text> Estado </Text>
            <Campo valor={dados.menorUfNasc} minWidth={30} />
          </View>

          <View style={commonStyles.row}>
            <Text>Portador(a) do RG: </Text>
            <Campo valor={dados.menorRg} minWidth={60} />
            <Text> / </Text>
            <Campo valor={dados.menorOrgao} minWidth={40} />
            <Text>, CPF </Text>
            <Campo valor={dados.menorCpf} minWidth={80} />
            <Text>, residente na</Text>
          </View>

          <View style={commonStyles.row}>
            <Campo valor={dados.menorEndereco} minWidth={300} />
          </View>

          <View style={commonStyles.row}>
            <Text>Bairro: </Text>
            <Campo valor={dados.menorBairro} minWidth={100} />
            <Text>; Cidade/Estado: </Text>
            <Campo valor={dados.menorCidade} minWidth={80} />
            <Text>/</Text>
            <Campo valor={dados.menorUf} minWidth={30} />
          </View>
        </View>

        {/* Assinatura */}
        <View style={commonStyles.signatureArea}>
          <View style={commonStyles.row}>
            <Campo valor={dados.responsavelCidade} minWidth={100} />
            <Text>, </Text>
            <Campo valor={dados.dataEmissaoDia} placeholder="___" />
            <Text> de </Text>
            <Campo valor={dados.dataEmissaoMes} minWidth={80} />
            <Text> de </Text>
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
};
