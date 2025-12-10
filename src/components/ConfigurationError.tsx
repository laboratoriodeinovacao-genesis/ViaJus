"use client";

interface ConfigurationErrorProps {
  missingNodeId: string;
}

export default function ConfigurationError({ missingNodeId }: ConfigurationErrorProps) {
  return (
    <div className="p-5">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Erro de Configuração</strong>
        <p className="block sm:inline">
          O nó inicial definido em <code>decision-tree.yaml</code> (ID: &apos;<strong>{missingNodeId}</strong>&apos;) não foi encontrado na lista de nós. 
          Por favor, verifique o arquivo de configuração.
        </p>
      </div>
    </div>
  );
}