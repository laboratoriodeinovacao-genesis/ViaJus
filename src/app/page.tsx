import { Button } from 'react-bootstrap'
import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className='p-10 flex flex-col items-center justify-center'> 
        <div className='p-2 font-bold text-lg md:text-xl'>Olá! Sou o assistente virtual do Tribunal de Justiça.</div>
        <p className='p-2 pb-5 text-base md:text-lg'>Estou aqui para ajudar você a solicitar a autorização de viagem para crianças e adolescentes.</p>
        <p className='p-2 text-base md:text-lg'>Escolha uma opção:</p>
        <div className='flex flex-row items-center'>
          <Link href="pages/formulario">
            <Button className="m-2">
              Iniciar Formulário
            </Button>
          </Link>
          <Link href="pages/chat">
            <Button className="m-2">
              Conversar comigo
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}

