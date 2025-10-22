import type { Metadata } from "next";
import { Montserrat } from "next/font/google"; 
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import Header from "@/components/Header/Header";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

export const montserrat = Montserrat({
  subsets: ['cyrillic', 'latin'], 
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',  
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
    <html lang="pt-BR" className={`${montserrat.variable} font-sans`}>
      <body
        className="d-flex flex-column min-vh-100">
        <Header />
        <Navbar />
        <main className="flex-grow-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

