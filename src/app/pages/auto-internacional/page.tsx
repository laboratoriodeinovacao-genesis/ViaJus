'use client';

import React, { useState, useEffect } from 'react';
import type { DadosInternacional } from '@/app/lib/types';
import PDFPreview from '@/components/PDFPreview';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { AutorizacaoInternacionalPDF } from '@/components/pdf-documents/AutorizacaoInternacionalPDF';


export default function PaginaAutorizacaoInternacional() {
  const [dadosFormulario, setDadosFormulario] = useState<DadosInternacional>({
    validade: '',
    resp1Nome: '',
    resp1Doc: '',
    resp1Orgao: '',
    resp1DataExp: '',
    resp1Endereco: '',
    resp1Cidade: '',
    resp1Uf: '',
    resp1Tel: '',
    resp1Tipo: 'pai',
    resp2Nome: '',
    resp2Doc: '',
    resp2Orgao: '',
    resp2DataExp: '',
    resp2Endereco: '',
    resp2Cidade: '',
    resp2Uf: '',
    resp2Tel: '',
    resp2Tipo: 'mae',
    menorNome: '',
    menorNasc: '',
    menorSexo: 'masc',
    menorNaturalidade: '',
    menorDoc: '',
    menorOrgao: '',
    menorDataExp: '',
    acompanhanteNome: 'Desacompanhado(a)',
    acompanhanteDoc: '---',
    acompanhanteOrgao: '---',
    acompanhanteDataExp: '---',
    acompanhanteEndereco: '---',
    acompanhanteCidade: '---',
    acompanhanteUf: '---',
    cidadeAssinatura: '',
    dia: new Date().getDate().toString(),
    mes: new Date().toLocaleString('pt-BR', { month: 'long' }),
    ano: new Date().getFullYear().toString().substring(2),
  });

  const [debouncedDados, setDebouncedDados] = useState<DadosInternacional>(dadosFormulario);
  const [isClient, setIsClient] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    const checkFormCompleteness = () => {
      // Campos obrigatórios para todos
      const requiredFields: (keyof DadosInternacional)[] = [
        'validade', 'resp1Nome', 'resp1Doc', 'resp1Orgao', 'resp1DataExp', 'resp1Endereco',
        'resp1Cidade', 'resp1Uf', 'resp1Tel', 'menorNome', 'menorNasc', 'menorNaturalidade',
        'menorDoc', 'menorOrgao', 'menorDataExp', 'cidadeAssinatura'
      ];

      for (const field of requiredFields) {
        const value = dadosFormulario[field];
        if (!value || String(value).trim() === '') {
          return false;
        }
      }

      // Se o acompanhante não for 'Desacompanhado(a)', seus campos são obrigatórios
      if (dadosFormulario.acompanhanteNome.trim().toLowerCase() !== 'desacompanhado(a)') {
        const acompanhanteFields: (keyof DadosInternacional)[] = [
          'acompanhanteNome', 'acompanhanteDoc', 'acompanhanteOrgao', 'acompanhanteDataExp',
          'acompanhanteEndereco', 'acompanhanteCidade', 'acompanhanteUf'
        ];
        for (const field of acompanhanteFields) {
          const value = dadosFormulario[field];
          if (!value || String(value).trim() === '' || String(value).trim() === '---') {
            return false;
          }
        }
      }
      
      // Lógica para o segundo responsável (se o nome for preenchido, os outros campos se tornam obrigatórios)
      if (dadosFormulario.resp2Nome && dadosFormulario.resp2Nome.trim() !== '') {
        const resp2Fields: (keyof DadosInternacional)[] = [
          'resp2Doc', 'resp2Orgao', 'resp2DataExp', 'resp2Endereco', 'resp2Cidade', 'resp2Uf', 'resp2Tel'
        ];
        for (const field of resp2Fields) {
          const value = dadosFormulario[field];
          if (!value || String(value).trim() === '') {
            return false;
          }
        }
      }

      return true;
    };

    setFormIsValid(checkFormCompleteness());
  }, [dadosFormulario]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedDados(dadosFormulario);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [dadosFormulario]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Lógica para limpar campos do acompanhante se voltar para "Desacompanhado"
    if (name === 'acompanhanteNome' && (value.trim().toLowerCase() === 'desacompanhado' || value.trim().toLowerCase() === 'desacompanhado(a)' || value.trim() === '')) {
       setDadosFormulario({
        ...dadosFormulario,
        acompanhanteNome: 'Desacompanhado(a)',
        acompanhanteDoc: '---',
        acompanhanteOrgao: '---',
        acompanhanteDataExp: '---',
        acompanhanteEndereco: '---',
        acompanhanteCidade: '---',
        acompanhanteUf: '---',
      });
    } else {
      setDadosFormulario({ ...dadosFormulario, [name]: value });
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full flex-grow bg-gray-50 md:overflow-hidden">

      {/* PAINEL ESQUERDO: Formulário */}
      <div className="w-full md:w-1/2 p-8 bg-white shadow-lg md:overflow-y-auto">
        <div className="max-w-xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 text-gray-900 border-b pb-4">Gerador de Autorização de Viagem Internacional</h1>
          <div className="flex flex-col gap-6 mt-6">

            {/* === VALIDADE === */}
            <h2 className="text-lg font-bold text-gray-800 mt-2 bg-gray-100 p-2 rounded">1. Validade do Documento</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Válida até (Data Limite)</label>
              <input name="validade" type="text" placeholder="Ex: 30/12/2025" value={dadosFormulario.validade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            {/* === DADOS DO RESPONSÁVEL 1 === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">2. Dados do Responsável 1</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
              <input name="resp1Nome" value={dadosFormulario.resp1Nome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">RG/Passaporte</label>
                <input name="resp1Doc" value={dadosFormulario.resp1Doc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="resp1Orgao" value={dadosFormulario.resp1Orgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Data Exp.</label>
                <input name="resp1DataExp" placeholder="00/00/0000" value={dadosFormulario.resp1DataExp} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Endereço (Rua, Nº, Comp.)</label>
              <input name="resp1Endereco" value={dadosFormulario.resp1Endereco} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Cidade</label>
                <input name="resp1Cidade" value={dadosFormulario.resp1Cidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">UF</label>
                <input name="resp1Uf" maxLength={2} value={dadosFormulario.resp1Uf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
             <div>
                <label className="text-sm font-semibold text-gray-700">Telefone de Contato</label>
                <input name="resp1Tel" placeholder="(DDD) 99999-9999" value={dadosFormulario.resp1Tel} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Qualidade do Responsável</label>
              <select name="resp1Tipo" value={dadosFormulario.resp1Tipo} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full bg-white">
                <option value="pai">Pai</option>
                <option value="mae">Mãe</option>
                <option value="tutor">Tutor(a)</option>
                <option value="guardiao">Guardião(ã)</option>
              </select>
            </div>

            {/* === DADOS DO RESPONSÁVEL 2 === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">3. Dados do Responsável 2 (se houver)</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
              <input name="resp2Nome" value={dadosFormulario.resp2Nome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">RG/Passaporte</label>
                <input name="resp2Doc" value={dadosFormulario.resp2Doc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="resp2Orgao" value={dadosFormulario.resp2Orgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Data Exp.</label>
                <input name="resp2DataExp" placeholder="00/00/0000" value={dadosFormulario.resp2DataExp} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Endereço (Rua, Nº, Comp.)</label>
              <input name="resp2Endereco" value={dadosFormulario.resp2Endereco} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Cidade</label>
                <input name="resp2Cidade" value={dadosFormulario.resp2Cidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">UF</label>
                <input name="resp2Uf" maxLength={2} value={dadosFormulario.resp2Uf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
             <div>
                <label className="text-sm font-semibold text-gray-700">Telefone de Contato</label>
                <input name="resp2Tel" placeholder="(DDD) 99999-9999" value={dadosFormulario.resp2Tel} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Qualidade do Responsável</label>
              <select name="resp2Tipo" value={dadosFormulario.resp2Tipo} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full bg-white">
                <option value="mae">Mãe</option>
                <option value="pai">Pai</option>
                <option value="tutor">Tutor(a)</option>
                <option value="guardiao">Guardião(ã)</option>
              </select>
            </div>

            {/* === DADOS DO MENOR === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">4. Dados da Criança/Adolescente</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
              <input name="menorNome" value={dadosFormulario.menorNome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Data de Nascimento</label>
                <input name="menorNasc" placeholder="00/00/0000" value={dadosFormulario.menorNasc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Sexo</label>
                <select name="menorSexo" value={dadosFormulario.menorSexo} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full bg-white">
                  <option value="masc">Masculino</option>
                  <option value="fem">Feminino</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Passaporte/RG</label>
                <input name="menorDoc" value={dadosFormulario.menorDoc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="menorOrgao" value={dadosFormulario.menorOrgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Data Exp.</label>
                <input name="menorDataExp" placeholder="00/00/0000" value={dadosFormulario.menorDataExp} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
            <div>
                <label className="text-sm font-semibold text-gray-700">Naturalidade (Cidade/UF)</label>
                <input name="menorNaturalidade" value={dadosFormulario.menorNaturalidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            
            {/* === ACOMPANHANTE === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">5. Acompanhante</h2>
            <p className="text-sm text-gray-600 -mt-4 mb-2">Preencha se o menor for viajar acompanhado. Se for viajar desacompanhado, pode deixar os campos seguintes em branco.</p>
            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo do Acompanhante</label>
              <input name="acompanhanteNome" value={dadosFormulario.acompanhanteNome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">RG/Passaporte</label>
                <input name="acompanhanteDoc" value={dadosFormulario.acompanhanteDoc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="acompanhanteOrgao" value={dadosFormulario.acompanhanteOrgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Data Exp.</label>
                <input name="acompanhanteDataExp" placeholder="00/00/0000" value={dadosFormulario.acompanhanteDataExp} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Endereço do Acompanhante</label>
              <input name="acompanhanteEndereco" value={dadosFormulario.acompanhanteEndereco} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Cidade</label>
                <input name="acompanhanteCidade" value={dadosFormulario.acompanhanteCidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">UF</label>
                <input name="acompanhanteUf" maxLength={2} value={dadosFormulario.acompanhanteUf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            {/* === ASSINATURA === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">6. Local de Assinatura</h2>
            <div>
               <label className="text-sm font-semibold text-gray-700">Cidade da Assinatura</label>
               <input name="cidadeAssinatura" value={dadosFormulario.cidadeAssinatura} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="mt-8">
              {isClient ? (
                <PDFDownloadLink
                  document={<AutorizacaoInternacionalPDF dados={dadosFormulario} />}
                  fileName="autorizacao_viagem_internacional.pdf"
                  className={`w-full block text-center px-4 py-3 rounded-md text-white font-semibold ${
                    formIsValid
                      ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                  style={{
                    pointerEvents: formIsValid ? 'auto' : 'none',
                  }}
                >
                  {({ loading }) =>
                    loading ? 'Gerando PDF...' : 'Baixar Autorização em PDF'
                  }
                </PDFDownloadLink>
              ) : (
                <div className="w-full text-center px-4 py-3 rounded-md text-white font-semibold bg-gray-400 cursor-not-allowed">
                  Baixar Autorização em PDF
                </div>
              )}
            </div>

            {/* Espaçador Mobile */}
            <div className="h-16 md:h-0"></div>
          </div>
        </div>
      </div>

      {/* PAINEL DIREITO: Preview do PDF */}
      <div className="w-full md:w-1/2 bg-gray-100 flex flex-col justify-center items-center p-4">
        <div className="shadow-2xl w-full max-w-2xl md:max-w-none aspect-[210/297] md:aspect-auto md:h-full bg-white border rounded-lg">
          {isClient ? (
            <PDFPreview 
              key={JSON.stringify(debouncedDados)} 
              document={<AutorizacaoInternacionalPDF dados={debouncedDados} />} 
              fileName="autorizacao_viagem_internacional.pdf"
            />
          ) : (
            <div className="flex justify-center items-center h-full text-gray-500">
              Carregando preview...
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}
