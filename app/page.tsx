import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ButtonOrange, ButtonSecondary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Preto Kayser — Candidato a Deputado Estadual no Rio Grande do Sul",
  description:
    "O Rio Grande do Sul precisa de um novo caminho. Acompanhe a campanha de Preto Kayser rumo à Assembleia Legislativa do RS em 2026.",
};

const INSTAGRAM_URL = "https://instagram.com/pretokayser";
const WHATSAPP_URL = "https://chat.whatsapp.com/IIbqy8SO2ui3xOv9JAcLeY";

export default function LandingPage() {
  return (
    <main className="hero-gradient relative flex min-h-dvh flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,0,0,0.15),transparent_55%)]" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <Reveal>
          <Image
            src="/brand/pretokayser-logo-laranja.webp"
            alt="Preto Kayser"
            width={280}
            height={140}
            priority
            className="mx-auto mb-8 h-auto w-[220px] md:w-[280px]"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-label text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-white/90">
            Candidato a Deputado Estadual · RS · 2026
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <h1 className="font-display mt-6 max-w-3xl text-balance text-[2.6rem] leading-[1.05] text-white md:text-6xl">
            O Rio Grande do Sul precisa de um NOVO caminho.
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 max-w-lg text-balance text-sm text-white/85 md:text-base">
            Comerciante, pai de família e ex-candidato a vereador em Novo
            Hamburgo. Agora, um novo capítulo: representar o RS inteiro na
            Assembleia Legislativa.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <ButtonOrange href={INSTAGRAM_URL} className="bg-navy hover:bg-navy-light">
              Acompanhar a campanha →
            </ButtonOrange>
            <ButtonSecondary href={WHATSAPP_URL}>
              Entrar no grupo do WhatsApp
            </ButtonSecondary>
          </div>
        </Reveal>
      </div>

      <footer className="relative z-10 px-6 py-6 text-center">
        <p className="text-xs text-white/70">
          © 2026 Preto Kayser · Candidatura ao Partido NOVO
        </p>
      </footer>
    </main>
  );
}
