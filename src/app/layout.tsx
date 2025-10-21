import type { Metadata } from "next";
import { Inter } from "next/font/google"; // 1. Import the new font
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

import AppNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 2. Configure the font with desired subsets and a CSS variable
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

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
    <html lang="pt-BR">
      {/* 3. Apply the font's variable to the body */}
      <body
        className={`${inter.variable} d-flex flex-column min-vh-100`}
      >
        <AppNavbar />
        <main className="flex-grow-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

