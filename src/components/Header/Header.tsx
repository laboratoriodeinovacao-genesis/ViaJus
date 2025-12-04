import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="p-2 gap-4 flex flex-row items-center justify-center text-black bg-[var(--color-dark-blue)] shadow-md">
            <div className="flex-shrink-0">
                <Link href="/">
                    <Image
                        src="/logoBrancaViaJus.svg" alt="ViaJus Logo"
                        width={80} height={40}
                        priority
                    />
                </Link>
            </div>
            <div className="text-white font-bold text-left text-md md:text-xl">
                Autorização de Viagem para Crianças e Adolescentes
            </div>
        </header>
    );
}