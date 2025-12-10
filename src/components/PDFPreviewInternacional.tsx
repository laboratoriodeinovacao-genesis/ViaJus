'use client';

import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import { AutorizacaoInternacionalPDF } from './pdf-documents/AutorizacaoInternacionalPDF';
import type { DadosInternacional } from '@/app/lib/types';

// Este componente é um Client Component que renderiza o PDF no navegador.
const PDFPreviewInternacional = ({ dados }: { dados: DadosInternacional }) => (
  <PDFViewer style={{ width: '100%', height: '100%' }} showToolbar={true}>
    <AutorizacaoInternacionalPDF dados={dados} />
  </PDFViewer>
);

export default PDFPreviewInternacional;
