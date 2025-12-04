    "use client"; // Necessário se estiver usando App Router (app/...)

import React, { useState, MouseEvent, SyntheticEvent } from 'react';

export default function CacaCoordenadas() {
  const [coords, setCoords] = useState({ x: 0, y: 0, pdfY: 0 });
  const [pageHeight, setPageHeight] = useState(842); // Altura padrão A4 (pontos)
  
  // Caminho da imagem na pasta public
  const imagemDoFormulario = "/exemplo-formulario.jpg"; 

  // Tipagem do evento de Mouse sobre uma Imagem HTML
  const handleMouseMove = (e: MouseEvent<HTMLImageElement>) => {
    // currentTarget garante que estamos pegando as propriedades do elemento <img>
    const rect = e.currentTarget.getBoundingClientRect();
    
    // Calcula X e Y relativos à imagem
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    
    // Inverte o Y para o padrão do PDF (de baixo para cima)
    const pdfY = pageHeight - y;

    setCoords({ x, y, pdfY });
  };

  // Tipagem do evento de Load da Imagem
  const handleImageLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    // Aqui acessamos o elemento de imagem corretamente
    const img = e.currentTarget;
    
    // Agora o TypeScript sabe que 'naturalHeight' existe
    if (img.naturalHeight) {
      setPageHeight(img.naturalHeight);
    }
  };

  const handleClick = () => {
    const msg = `Para o código:\nx: ${coords.x},\ny: height - ${coords.y}`;
    console.log(msg);
  };

  return (
    <div className="flex flex-col items-center p-10 bg-gray-200 min-h-screen">
      <div className="fixed top-5 left-5 bg-black text-white p-4 rounded shadow-lg z-50">
        <p>X: {coords.x}</p>
        <p>Y (Mouse): {coords.y}</p>
        <p className="text-yellow-400 font-bold mt-2">
           No pdf-lib use: <br/> 
           x: {coords.x}, <br/>
           y: height - {coords.y}
        </p>
      </div>

      {/* 
         IMPORTANTE: O width deve ser fixo para simular a largura A4 (595px é comum para 72dpi).
         Se o PDF final tiver uma escala diferente, você terá que ajustar essa largura.
      */}
      <div className="relative border-2 border-red-500 cursor-crosshair" style={{ width: '595px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imagemDoFormulario} 
          alt="Mapa para coordenadas" 
          onMouseMove={handleMouseMove}
          onClick={handleClick}
          onLoad={handleImageLoad}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}