"use client";

import React from 'react';
import { usePDF } from '@react-pdf/renderer';
import { AutorizacaoNacionalPDF } from '@/components/pdf-documents/AutorizacaoNacionalPDF'; 
import type { DadosFormularioNacional } from '@/app/lib/types';

interface PDFPreviewProps {
  dados: DadosFormularioNacional;
}

export default function PDFPreviewNacional({ dados }: PDFPreviewProps) {
  const [instance] = usePDF({ document: <AutorizacaoNacionalPDF dados={dados} /> });

  if (instance.loading) {
    return <div className="flex justify-center items-center h-full text-gray-500">Gerando preview...</div>;
  }

  if (instance.error) {
    return <div className="flex justify-center items-center h-full text-red-500 text-center p-4">Erro ao gerar PDF: {instance.error.toString()}</div>;
  }

  return (
    <div className="relative w-full h-full bg-gray-100 shadow-inner">
      {instance.url ? (
        <object 
          data={`${instance.url}#toolbar=0`}
          type="application/pdf"
          className="w-full h-full border-none"
        >
          <div className="p-4 text-center text-gray-700">
            <p className="mb-4">Seu navegador não suporta a pré-visualização de PDF neste local.</p>
            <a 
              href={instance.url} 
              download="autorizacao-nacional.pdf"
              className="text-blue-600 hover:text-blue-800 underline font-semibold"
            >
              Clique aqui para baixar o PDF
            </a>
          </div>
        </object>
      ) : (
        <div className="flex justify-center items-center h-full text-gray-500">Carregando documento...</div>
      )}
    </div>
  );
}
