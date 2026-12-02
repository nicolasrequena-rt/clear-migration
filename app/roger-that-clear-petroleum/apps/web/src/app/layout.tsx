import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import "@rt/ui/tokens.css";
import { Providers } from "@/components/Providers";

const archivo = Archivo({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--ff-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ff-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono", display: "swap" });
// Montserrat solo se usa dentro del visor de gráficas con el brand kit de Clear Petroleum.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--ff-montserrat", display: "swap" });

export const metadata: Metadata = {
  title: "Roger Studio",
  description: "App de producción de video con IA · Roger That",
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${archivo.variable} ${inter.variable} ${mono.variable} ${montserrat.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
