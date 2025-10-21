"use client";

import { Container, Alert } from 'react-bootstrap';

interface ConfigurationErrorProps {
  missingNodeId: string;
}

/**
 * Um Client Component dedicado a exibir a mensagem de erro de configuração.
 */
export default function ConfigurationError({ missingNodeId }: ConfigurationErrorProps) {
  return (
    <Container className="py-5">
      <Alert variant="danger">
        <Alert.Heading>Erro de Configuração</Alert.Heading>
        <p>
          O nó inicial definido em <code>decision-tree.yaml</code> (ID: "<strong>{missingNodeId}</strong>") não foi encontrado na lista de nós. 
          Por favor, verifique o arquivo de configuração.
        </p>
      </Alert>
    </Container>
  );
}
