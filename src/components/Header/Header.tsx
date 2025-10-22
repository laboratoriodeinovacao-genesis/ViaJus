import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
    return (
        <header>
            <Link href="https://www.tjro.jus.br/">
                <Image
                    src="/logoTJRO.svg" alt="Tribunal de Justiça do Estado de Rondônia"
                    width={500} height={500}
                />
            </Link>
            <Link href="https://emeron.tjro.jus.br/">
                <Image
                    src="/logoEmeron.svg" alt="Escola da Magistratura do Estado de Rondônia"
                    width={500} height={500}
                />
            </Link>
            <Link href="https://emeron.tjro.jus.br/">
                <Image
                    src="/logoGenesis.svg" alt="Labotório de Inovação TJRO"
                    width={500} height={500}
                />
            </Link>
        </header>
    );
}