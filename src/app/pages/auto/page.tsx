'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { AutorizacaoPDF } from '@/components/pdf-exam';

// Importação dinâmica para evitar erro de SSR (Server Side Rendering)
const PDFViewer = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFViewer),
  { ssr: false }
);

const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

export default function PaginaAutorizacao() {
  const [dados, setDados] = useState({
    responsavelNome: '',
    responsavelRg: '',
    responsavelCpf: '',
    responsavelTipo: 'mae' as 'mae' | 'pai' | 'tutor',
    menorNome: '',
    menorNascimento: '',
    cidadeOrigem: '',
    cidadeDestino: '',
  });

  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDados({ ...dados, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      
      {/* Formulário (Esquerda) */}
      <div className="w-full md:w-1/3 p-6 bg-white shadow-lg overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Dados da Autorização</h2>
        
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold">Nome do Responsável</label>
          <input name="responsavelNome" value={dados.responsavelNome} onChange={handleChange} className="border p-2 rounded" />

          <div className="flex gap-2">
            <div className="w-1/2">
                <label className="text-sm font-semibold">RG</label>
                <input name="responsavelRg" value={dados.responsavelRg} onChange={handleChange} className="border p-2 rounded w-full" />
            </div>
            <div className="w-1/2">
                <label className="text-sm font-semibold">CPF</label>
                <input name="responsavelCpf" value={dados.responsavelCpf} onChange={handleChange} className="border p-2 rounded w-full" />
            </div>
          </div>

          <label className="text-sm font-semibold">Tipo de Responsável</label>
          <select name="responsavelTipo" value={dados.responsavelTipo} onChange={handleChange} className="border p-2 rounded">
            <option value="mae">Mãe</option>
            <option value="pai">Pai</option>
            <option value="tutor">Tutor</option>
          </select>

          <hr className="my-2" />

          <label className="text-sm font-semibold">Nome da Criança/Adolescente</label>
          <input name="menorNome" value={dados.menorNome} onChange={handleChange} className="border p-2 rounded" />

          <label className="text-sm font-semibold">Data de Nascimento</label>
          <input name="menorNascimento" type="date" value={dados.menorNascimento} onChange={handleChange} className="border p-2 rounded" />

          <label className="text-sm font-semibold">Cidade de Destino</label>
          <input name="cidadeDestino" value={dados.cidadeDestino} onChange={handleChange} className="border p-2 rounded" />
          
          <label className="text-sm font-semibold">Cidade de Origem (Assinatura)</label>
          <input name="cidadeOrigem" value={dados.cidadeOrigem} onChange={handleChange} className="border p-2 rounded" />
        </div>

        <div className="mt-6">
           {isClient && (
             <PDFDownloadLink 
               document={<AutorizacaoPDF dados={dados} />} 
               fileName="autorizacao-viagem.pdf"
               className="block w-full bg-blue-600 text-white text-center py-3 rounded font-bold hover:bg-blue-700 transition"
             >
               {({ loading }) => loading ? 'Gerando Documento...' : 'BAIXAR PDF OFICIAL'}
             </PDFDownloadLink>
           )}
        </div>
      </div>

      {/* Preview (Direita) */}
      <div className="hidden md:block w-2/3 p-4">
        {isClient && (
          <PDFViewer width="100%" height="100%" className="rounded shadow-lg">
             <AutorizacaoPDF dados={dados} />
          </PDFViewer>
        )}
      </div>
    </div>
  );
}