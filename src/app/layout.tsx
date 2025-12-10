import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const inter = Inter({
  subsets: ['latin'], 
  weight: ['400', '700'],
  style: ['normal'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "ViaJus",
  description: "Consulta e geração de autorização de viagem",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} font-sans`}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

