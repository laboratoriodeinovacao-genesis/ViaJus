import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import 'bootstrap/dist/css/bootstrap.min.css';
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
      <body
        className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

