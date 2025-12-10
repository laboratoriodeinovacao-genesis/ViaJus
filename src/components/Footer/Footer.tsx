import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-white p-4 mt-auto">
            <div className="h-1 bg-[var(--color-teal-accent)] mb-4"></div>
            <div className="container mx-auto text-center text-sm text-gray-500">
                <div className="flex justify-center items-center gap-6 mb-3">
                    <a href="https://www.tjro.jus.br/" target="_blank" rel="noopener noreferrer">
                        <Image
                            src="/logoTJRO.svg"
                            alt="Logo TJRO"
                            width={40}
                            height={40}
                            className="grayscale hover:grayscale-0 transition-all"
                        />
                    </a>
                    <a href="https://emeron.tjro.jus.br/" target="_blank" rel="noopener noreferrer">
                        <Image
                            src="/logoEmeron.svg"
                            alt="Logo Emeron"
                            width={40}
                            height={40}
                            className="grayscale hover:grayscale-0 transition-all"
                        />
                    </a>
                    <a href="https://sites.google.com/tjro.jus.br/genesislab/" target="_blank" rel="noopener noreferrer">
                        <Image
                            src="/logoGenesis.svg"
                            alt="Logo Genesis"
                            width={40}
                            height={40}
                            className="grayscale hover:grayscale-0 transition-all"
                        />
                    </a>
                </div>
                <p>Desenvolvido pelo Laboratório de Inovação Gênesis - TJRO</p>
                <p>&copy; {new Date().getFullYear()} ViaJus. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}