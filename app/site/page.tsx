import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { QuemEPreto } from "@/components/site/QuemEPreto";
import { Trajetoria } from "@/components/site/Trajetoria";
import { GaleriaCampanha } from "@/components/site/GaleriaCampanha";
import { Propostas } from "@/components/site/Propostas";
import { Investidores } from "@/components/site/Investidores";
import { Redes } from "@/components/site/Redes";
import { Doacao } from "@/components/site/Doacao";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Preto Kayser — Pré-candidato a Deputado Estadual pelo RS | Partido NOVO",
  description:
    "Comerciante, pai de família e ex-candidato a vereador em Novo Hamburgo. Preto Kayser é pré-candidato a Deputado Estadual pelo Partido NOVO, com uma pauta de menos impostos, mais liberdade e resultado prático para o Rio Grande do Sul.",
  robots: { index: false, follow: false },
};

export default function SitePage() {
  return (
    <div className="bg-ink">
      <Navbar />
      <Hero />
      <QuemEPreto />
      <Trajetoria />
      <GaleriaCampanha />
      <Propostas />
      <Investidores />
      <Redes />
      <Doacao />
      <Footer />
    </div>
  );
}
