'use client';

import React, { useState, useEffect } from 'react';
import type { DadosFormularioNacional } from '@/app/lib/types';
import PDFPreview from '@/components/PDFPreview';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { AutorizacaoNacionalPDF } from '@/components/pdf-documents/AutorizacaoNacionalPDF';

export default function PaginaAutorizacaoNacional() {
  // Inicialização do estado com todos os novos campos
  const [dadosFormulario, setDadosFormulario] = useState<DadosFormularioNacional>({
    // Validade
    validade: '',
    
    // Responsável
    responsavelNome: '',
    responsavelRg: '',
    responsavelOrgao: '',
    responsavelCpf: '',
    responsavelTelefone: '',
    responsavelEmail: '',
    responsavelEndereco: '',
    responsavelBairro: '',
    responsavelCidade: '',
    responsavelUf: '',
    responsavelTipo: 'mae',

    // Menor
    menorNome: '',
    menorNascimento: '',
    menorCidadeNasc: '',
    menorUfNasc: '',
    menorRg: '',
    menorOrgao: '',
    menorCpf: '',
    menorEndereco: '',
    menorBairro: '',
    menorCidade: '',
    menorUf: '',

    // Viagem
    tipoViagem: 'especifico',
    cidadeOrigem: '', // Usado na assinatura e endereço do pai se necessário
    cidadeDestino: '',
    ufDestino: '',
    
    // Data (opcional, pode ser automático, mas deixei no state)
    dataEmissaoDia: new Date().getDate().toString(),
    dataEmissaoMes: new Date().toLocaleString('pt-BR', { month: 'long' }),
    dataEmissaoAno: new Date().getFullYear().toString(),
  });

  const [debouncedDados, setDebouncedDados] = useState<DadosFormularioNacional>(dadosFormulario);
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  const [formIsValid, setFormIsValid] = useState(false);

  useEffect(() => {
    const checkFormCompleteness = () => {
      const requiredFields: (keyof DadosFormularioNacional)[] = [
        'validade', 'responsavelNome', 'responsavelRg', 'responsavelOrgao', 'responsavelCpf', 'responsavelTelefone', 'responsavelEmail', 'responsavelEndereco', 'responsavelBairro', 'responsavelCidade', 'responsavelUf', 'menorNome', 'menorNascimento', 'menorCidadeNasc', 'menorUfNasc', 'menorRg', 'menorOrgao', 'menorCpf', 'menorEndereco', 'menorBairro', 'menorCidade', 'menorUf', 'cidadeOrigem'
      ];

      for (const field of requiredFields) {
        const value = dadosFormulario[field];
        if (!value || String(value).trim() === '') {
          return false;
        }
      }

      if (dadosFormulario.tipoViagem === 'especifico') {
        if (!dadosFormulario.cidadeDestino || String(dadosFormulario.cidadeDestino).trim() === '' || !dadosFormulario.ufDestino || String(dadosFormulario.ufDestino).trim() === '') {
          return false;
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
    setDadosFormulario({ ...dadosFormulario, [e.target.name]: e.target.value as string });
  };

  return (
    <div className="flex flex-col md:flex-row w-full flex-grow bg-gray-50 md:overflow-hidden">

      {/* PAINEL ESQUERDO: Formulário */}
      <div className="w-full md:w-1/2 p-8 bg-white shadow-lg md:overflow-y-auto">
        <div className="max-w-xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 text-gray-900 border-b pb-4">Gerador de Autorização</h1>
          <div className="flex flex-col gap-5 mt-6">
            
            {/* === CONFIGURAÇÃO GERAL === */}
            <h2 className="text-lg font-bold text-gray-800 mt-2 bg-gray-100 p-2 rounded">1. Validade</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Válida até (Data Limite)</label>
              <input name="validade" type="text" placeholder="Ex: 30/12/2025" value={dadosFormulario.validade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            {/* === DADOS DO RESPONSÁVEL === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">2. Dados do Responsável</h2>
            
            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
              <input name="responsavelNome" value={dadosFormulario.responsavelNome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">RG</label>
                <input name="responsavelRg" value={dadosFormulario.responsavelRg} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="responsavelOrgao" placeholder="Ex: SSP/RO" value={dadosFormulario.responsavelOrgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">CPF</label>
                <input name="responsavelCpf" value={dadosFormulario.responsavelCpf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                <label className="text-sm font-semibold text-gray-700">Celular</label>
                <input name="responsavelTelefone" placeholder="DDD + Número" value={dadosFormulario.responsavelTelefone} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">E-mail</label>
                <input name="responsavelEmail" type="email" value={dadosFormulario.responsavelEmail} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">Endereço (Rua, Número, Comp.)</label>
              <input name="responsavelEndereco" value={dadosFormulario.responsavelEndereco} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">Bairro</label>
                <input name="responsavelBairro" value={dadosFormulario.responsavelBairro} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">Cidade</label>
                <input name="responsavelCidade" value={dadosFormulario.responsavelCidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">UF</label>
                <input name="responsavelUf" maxLength={2} value={dadosFormulario.responsavelUf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">Tipo de Responsável</label>
              <select name="responsavelTipo" value={dadosFormulario.responsavelTipo} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full bg-white">
                <option value="mae">Mãe</option>
                <option value="pai">Pai</option>
                <option value="tutor">Tutor(a)</option>
                <option value="guardiao">Guardião(ã)</option>
                <option value="representante">Representante Legal</option>
              </select>
            </div>

            {/* === DADOS DA VIAGEM === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">3. Dados da Viagem</h2>

            <div>
              <label className="text-sm font-semibold text-gray-700">Modalidade</label>
              <select name="tipoViagem" value={dadosFormulario.tipoViagem} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full bg-white">
                <option value="especifico">Especificamente para uma cidade</option>
                <option value="livre">Livremente pelo território nacional</option>
              </select>
            </div>

            {dadosFormulario.tipoViagem === 'especifico' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">Cidade Destino</label>
                  <input name="cidadeDestino" value={dadosFormulario.cidadeDestino} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700">UF Destino</label>
                  <input name="ufDestino" maxLength={2} value={dadosFormulario.ufDestino} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
                </div>
              </div>
            )}

            {/* === DADOS DA CRIANÇA === */}
            <h2 className="text-lg font-bold text-gray-800 mt-4 bg-gray-100 p-2 rounded">4. Dados da Criança/Adolescente</h2>

            <div>
              <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
              <input name="menorNome" value={dadosFormulario.menorNome} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Data Nasc.</label>
                <input name="menorNascimento" type="text" placeholder="00/00/0000" value={dadosFormulario.menorNascimento} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Cidade Nasc.</label>
                <input name="menorCidadeNasc" value={dadosFormulario.menorCidadeNasc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">UF Nasc.</label>
                <input name="menorUfNasc" maxLength={2} value={dadosFormulario.menorUfNasc} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">RG (Menor)</label>
                <input name="menorRg" value={dadosFormulario.menorRg} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Órgão Exp.</label>
                <input name="menorOrgao" value={dadosFormulario.menorOrgao} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">CPF (Menor)</label>
                <input name="menorCpf" value={dadosFormulario.menorCpf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">Endereço do Menor (Rua, Nº)</label>
              <input name="menorEndereco" value={dadosFormulario.menorEndereco} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">Bairro</label>
                <input name="menorBairro" value={dadosFormulario.menorBairro} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">Cidade</label>
                <input name="menorCidade" value={dadosFormulario.menorCidade} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm font-semibold text-gray-700">UF</label>
                <input name="menorUf" maxLength={2} value={dadosFormulario.menorUf} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
              </div>
            </div>

            <hr className="my-4" />

            {/* === LOCAL E DATA (Assinatura) === */}
            <div>
               <label className="text-sm font-semibold text-gray-700">Local da Assinatura (Cidade)</label>
               <input name="cidadeOrigem" value={dadosFormulario.cidadeOrigem} onChange={handleChange} className="mt-1 border p-2 rounded-md w-full" />
            </div>

            <div className="mt-8">
              {isClient ? (
                <PDFDownloadLink
                  document={<AutorizacaoNacionalPDF dados={dadosFormulario} />}
                  fileName="autorizacao_viagem_nacional.pdf"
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
              document={<AutorizacaoNacionalPDF dados={debouncedDados} />} 
              fileName="autorizacao_viagem_nacional.pdf"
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
