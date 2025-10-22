// app/page.tsx
// Este é um Server Component (NÃO use 'use client' aqui).
// Ele pode acessar 'fs' e 'path'.

import { loadEntities } from '@/app/lib/configReader'; // Verifique o caminho
import { ISlots } from '@/app/lib/types'; // Verifique o caminho
import ChatClient from '@/components/ChatClient'; // Importe o componente que acabamos de criar

export default function Page() {

  // 1. Lemos o arquivo YAML no servidor (isso funciona!)
  const entidades = loadEntities();
  
  // 2. Geramos a lista de nomes dinamicamente (a sua pergunta)
  const allSlotNames = entidades.map(e => e.name);

  // 3. Geramos o estado inicial aqui no servidor
  // As propriedades devem ser explícitas para satisfazer a interface ISlots.
  const initialSlots: ISlots = {
    age: null,
    type_travel: null,
    type_companion_nacional_bellow_16: null,
    comarca_vizinha: null,
    parentesco_nacional_menor_16: null,
    nacionalidade_reside_exterior: null,
    tipo_acompanhante_internacional: null,
    autorizacao_outro_genitor: null,
  };

  // 4. Renderizamos o componente de CLIENTE e passamos
  //    os dados como props.
  return (
    <ChatClient 
      allSlotNames={allSlotNames} 
      initialSlots={initialSlots} 
    />
  );
}