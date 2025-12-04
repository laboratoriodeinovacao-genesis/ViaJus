import { NextRequest, NextResponse } from 'next/server'; // Importação nova
import { PDFDocument, rgb } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

// O nome da função DEVE ser o método HTTP (POST, GET, etc)
export async function POST(req: NextRequest) {
  try {
    // 1. Ler os dados enviados pelo frontend
    // No App Router, usamos req.json() em vez de req.body
    const body = await req.json();
    const { nome, data } = body;

    // 2. Achar o arquivo PDF na pasta public
    // process.cwd() garante que pegamos a raiz do projeto mesmo no servidor
    const pdfPath = path.join(process.cwd(), 'public', 'contrato-simples.pdf');
    
    // Verificação de segurança
    if (!fs.existsSync(pdfPath)) {
        return NextResponse.json(
            { error: 'Template PDF não encontrado na pasta public' }, 
            { status: 404 }
        );
    }

    // 3. Carregar e editar o PDF
    const existingPdfBytes = fs.readFileSync(pdfPath);
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    const pages = pdfDoc.getPages();
    const firstPage = pages[0];
    const { height } = firstPage.getSize();

    // Desenhando (usando "|| ''" para evitar erro se vier nulo)
    firstPage.drawText(nome || '', {
      x: 86,
      y: height - 176,
      size: 12,
      color: rgb(0, 0, 0),
    });

    firstPage.drawText(data || '', {
      x: 400,
      y: height - 50,
      size: 10,
      color: rgb(0, 0, 0),
    });

    // 4. Salvar o novo PDF
    const pdfBytes = await pdfDoc.save();

    // 5. Retornar a resposta
    // No App Router, retornamos um objeto NextResponse com o arquivo binário
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=contrato-preenchido.pdf',
      },
    });

  } catch (error) {
    console.error('Erro na API:', error);
    return NextResponse.json(
        { error: 'Erro interno ao gerar PDF' }, 
        { status: 500 }
    );
  }
}