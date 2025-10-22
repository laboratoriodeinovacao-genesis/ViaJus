import Image from "next/image"
import Link from "next/link"

export default function Navbar () {
    return (
        <nav className="bg-[var(--color-teal-accent)]">
            <div className="flex flex-row justify-center items-center space-x-8 md:space-x-20">
                <Link href="https://www.tjro.jus.br/" 
                    target="_blank" 
                    rel="noopener noreferrer">
                    <Image
                        src="/logoTJRO.svg" alt="Tribunal de Justiça do Estado de Rondônia"
                        width={100} height={100}
                        className="w-[70px] h-[70px] md:w-[100px] md:h-[100px]"
                    />
                </Link>
                <Link href="https://emeron.tjro.jus.br/"
                    target="_blank" 
                    rel="noopener noreferrer">
                    <Image
                        src="/logoEmeron.svg" alt="Escola da Magistratura do Estado de Rondônia"
                        width={100} height={100}
                        className="w-[70px] h-[70px] md:w-[100px] md:h-[100px]"
                    />
                </Link>
                <Link href="https://sites.google.com/tjro.jus.br/genesislab/"
                    target="_blank" 
                    rel="noopener noreferrer">
                    <Image
                        src="/logoGenesis.svg" alt="Labotório de Inovação TJRO"
                        width={100} height={100}
                        className="w-[70px] h-[70px] md:w-[100px] md:h-[100px]"
                    />
                </Link>
            </div>
        </nav>
    );
}