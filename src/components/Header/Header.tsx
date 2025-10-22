import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="p-4 gap-4 md:gap-8 flex flex-row items-center justify-center text-black bg-[var(--color-dark-blue)]">
            <div className="flex-shrink-0">
                <Link href="/">
                    <Image
                        src="/logoBrancaViaJus.svg" alt="Autorização de Viagens para Criança e Adolescente"
                        width={100} height={100}
                    />
                </Link>
            </div>
            <div className="text-white font-bold text-left text-lg md:text-3xl">
                Autorização de Viagens para Criança e Adolescente
            </div>
        </header>
    );
}