"use client"
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center flex-grow p-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-6 text-center">
        <h1 className="text-2xl font-bold mb-3 text-[var(--color-dark-blue)]">Assistente Virtual ViaJus</h1>
        <p className="text-lg mb-6">
          Emita a autorização de viagem para crianças e adolescentes de forma rápida e segura.
        </p>
        <Link href="/pages/formulario" className="inline-block w-full px-4 py-3 text-lg font-bold text-white bg-[var(--color-dark-blue)] rounded-lg hover:bg-opacity-90 transition-colors">
            Emitir Autorização Agora
        </Link>
      </div>
    </main>
  );
}