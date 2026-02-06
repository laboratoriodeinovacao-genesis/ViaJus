"use client";

import React, { useEffect, useState } from 'react';
import { usePDF, DocumentProps } from '@react-pdf/renderer';
import { FaSpinner, FaFilePdf, FaDownload, FaExclamationTriangle } from 'react-icons/fa';

interface PDFPreviewProps {
  document: React.ReactElement<DocumentProps>;
  fileName?: string;
}

export default function PDFPreview({ document, fileName = 'documento.pdf' }: PDFPreviewProps) {
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [instance, updateInstance] = usePDF({ document });

  useEffect(() => {
    setIsClient(true);
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Check initially
    checkMobile();

    // Listen for resize
    window.addEventListener('resize', checkMobile);
    
    updateInstance(document);

    return () => window.removeEventListener('resize', checkMobile);
  }, [updateInstance, document]);

  if (!isClient) {
    return null;
  }

  // Estado de Carregamento
  if (instance.loading) {
    return (
      <div className="flex flex-col justify-center items-center h-full text-gray-500 space-y-3 bg-gray-50 rounded-lg border border-gray-200">
        <FaSpinner className="animate-spin text-4xl text-blue-600" />
        <span className="text-sm font-medium">Gerando documento oficial...</span>
      </div>
    );
  }

  // Estado de Erro
  if (instance.error) {
    return (
      <div className="flex flex-col justify-center items-center h-full text-red-500 text-center p-6 bg-red-50 rounded-lg border border-red-200">
        <FaExclamationTriangle className="text-4xl mb-2" />
        <span className="font-bold">Erro ao gerar PDF</span>
        <span className="text-sm mt-1">{instance.error.toString()}</span>
      </div>
    );
  }

  // Se não houver URL ainda
  if (!instance.url) {
    return (
      <div className="flex justify-center items-center h-full text-gray-500">
        <FaSpinner className="animate-spin text-2xl mr-2" />
        Carregando...
      </div>
    );
  }

  // Visualização Mobile (Card com Botão)
  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 bg-white rounded-lg shadow-sm border border-gray-200 text-center">
        <div className="bg-blue-50 p-4 rounded-full mb-4">
          <FaFilePdf className="text-4xl text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Documento Pronto</h3>
        <p className="text-gray-600 text-sm mb-6">
          Para visualizar o documento em seu dispositivo móvel, clique no botão abaixo.
        </p>
        <a 
          href={instance.url} 
          download={fileName}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md w-full justify-center max-w-xs"
        >
          <FaDownload />
          Baixar / Abrir PDF
        </a>
      </div>
    );
  }

  // Visualização Desktop (Object Tag)
  return (
    <div className="relative w-full h-full bg-gray-100 shadow-inner rounded-lg overflow-hidden border border-gray-300">
      <object 
        data={`${instance.url}#toolbar=0`}
        type="application/pdf"
        className="w-full h-full border-none"
      >
        <div className="flex flex-col items-center justify-center h-full p-4 text-gray-700 bg-white">
          <p className="mb-4">Seu navegador não suporta a pré-visualização direta.</p>
          <a 
            href={instance.url} 
            download={fileName}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 underline font-semibold"
          >
            <FaDownload />
            Clique aqui para baixar o PDF
          </a>
        </div>
      </object>
    </div>
  );
}
