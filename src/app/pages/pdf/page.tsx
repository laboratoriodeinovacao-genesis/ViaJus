'use client'; // Obrigatório para componentes que têm interação (onClick)

export default function MinhaPagina() {
  
  const handleDownload = async () => {
    try {
      const response = await fetch('/api/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: 'Maria da Silva',
          data: '25/12/2025'
        }),
      });

      if (!response.ok) throw new Error('Falha ao gerar');

      // Transforma a resposta em um link de download invisível e clica nele
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'meu-contrato.pdf';
      document.body.appendChild(link);
      link.click();
      
      // Limpeza
      link.remove();
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error(error);
      alert('Erro ao baixar PDF');
    }
  };

  return (
    <div className="p-10">
      <h1>Teste de PDF</h1>
      <button 
        onClick={handleDownload}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        Baixar PDF Preenchido
      </button>
    </div>
  );
}
