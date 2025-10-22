import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer>
            <div className="h-2 bg-[var(--color-teal-accent)]"></div>
            <div className="p-4 gap-4 md:gap-8 flex flex-row items-center bg-[var(--color-dark-blue)]">
                <div className="flex-shrink-0">
                    <Image
                        src="/logoBrancaViaJus.svg" alt="Autorização de Viagens para Criança e Adolescente"
                        width={50} height={50}
                    />
                </div>
                <div className="text-white text-sm text-left"> 
                    Autorização de Viagens para Criança e Adolescente
                </div>
            </div>
        </footer>
    );
}