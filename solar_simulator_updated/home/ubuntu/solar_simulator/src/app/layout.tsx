import type { Metadata } from "next";
// Ajuste: Importar a fonte Inter
import { Inter } from "next/font/google"; 
import "./globals.css";
import config from "../config.json"; 
import Image from "next/image";

// Ajuste: Configurar a fonte Inter
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Simulador Solar - Rafer Energy",
  description: "Descubra quanto você pode economizar com energia solar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      {/* Ajuste: Aplicar a classe da fonte Inter ao body */}
      <body 
        className={`${inter.className} min-h-screen flex flex-col`}
        style={{ backgroundColor: config.cores.fundoPrincipal, color: config.cores.texto }}
      >
        <header className="w-full flex items-center justify-center p-4 pb-2 lg:p-6 lg:pb-4">
          <div className="max-w-[200px] lg:max-w-[250px] xl:max-w-[300px]">
            <Image 
              src="/rafer_energy_logo_nova.png" 
              alt="Rafer Energy" 
              width={300} 
              height={138} 
              priority
              className="w-full h-auto"
            />
          </div>
        </header>
        
        <main className="flex-grow flex justify-center p-4 pt-2">
          {children}
        </main>
      </body>
    </html>
  );
}
