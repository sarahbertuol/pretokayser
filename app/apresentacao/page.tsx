import type { Metadata } from "next";
import { Navbar } from "@/components/apresentacao/Navbar";
import { Hero } from "@/components/apresentacao/Hero";
import { Numeros } from "@/components/apresentacao/Numeros";
import { AcoesRealizacoes } from "@/components/apresentacao/AcoesRealizacoes";
import { Time } from "@/components/apresentacao/Time";
import { Planejamento } from "@/components/apresentacao/Planejamento";
import { ConviteInvestir } from "@/components/apresentacao/ConviteInvestir";
import { Contato } from "@/components/apresentacao/Contato";
import { Footer } from "@/components/apresentacao/Footer";

export const metadata: Metadata = {
  title: "Preto Kayser — Apresentação da Campanha 2026 | Partido NOVO",
  description:
    "Resultados da primeira campanha, plano de ação e cronograma da candidatura de Preto Kayser a Deputado Estadual pelo Rio Grande do Sul.",
  robots: { index: false, follow: false },
};

export default function ApresentacaoPage() {
  return (
    <div className="bg-ink">
      <Navbar />
      <Hero />
      <Numeros />
      <AcoesRealizacoes />
      <Time />
      <Planejamento />
      <ConviteInvestir />
      <Contato />
      <Footer />
    </div>
  );
}
