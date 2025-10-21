"use client";

// Este arquivo re-exporta componentes de cliente do react-bootstrap.
// Ao criar este arquivo "de fronteira", podemos importar estes componentes
// de forma segura em Server Components sem quebrar a aplicação.

export { Container, Row, Col, Alert } from 'react-bootstrap';
