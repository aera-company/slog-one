import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display: mesma família usada no EVORK. Eixo de largura para o peso "expandido".
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

// Apresentação privada de discovery: sem indexação. noindex é camada extra,
// não segurança; para compartilhar, publicar atrás de autenticação real.
export const metadata: Metadata = {
  title: "SLOG ONE · Sistema inteligente de operações",
  description:
    "Apresentação de discovery SLOG CLEAN SERVICES × AERA. Protótipo conceitual com dados fictícios.",
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: "/brand/slog-symbol-color.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f4f5f6",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="relative min-h-full">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
