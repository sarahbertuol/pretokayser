import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Preto Kayser — Candidato a Deputado Estadual no Rio Grande do Sul",
  description:
    "O Rio Grande do Sul precisa de um novo caminho. Acompanhe a campanha de Preto Kayser rumo à Assembleia Legislativa do RS em 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bebasNeue.variable} ${montserrat.variable} ${robotoCondensed.variable}`}
    >
      <body className="bg-ink text-white antialiased">{children}</body>
    </html>
  );
}
