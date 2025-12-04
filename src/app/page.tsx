"use client"
import { Button, Card } from 'react-bootstrap';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center flex-grow-1">
      <Card style={{ width: '100%', maxWidth: '500px' }} className="p-4 p-md-5 shadow-sm border-0 rounded-lg">
        <Card.Body className="text-center">
          <h1 className='font-bold text-xl md:text-2xl mb-3'>Assistente Virtual ViaJus</h1>
          <p className='text-base md:text-lg mb-4'>
            Emita a autorização de viagem para crianças e adolescentes de forma rápida e segura.
          </p>
          <Link href="/pages/formulario" passHref>
            <Button variant="primary" size="lg" className="w-100">
              Emitir Autorização Agora
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </div>
  );
}