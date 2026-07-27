import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ButtonOrange, ButtonSecondary, Eyebrow } from "@/components/ui";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-gradient relative overflow-hidden md:h-[calc(100dvh-6rem)]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:h-full md:grid-cols-2 md:items-stretch md:gap-8 md:px-10 md:py-0">
        <div className="flex flex-col justify-center">
          <Reveal>
            <Eyebrow light>Preto Kayser 2026</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-4 text-balance text-[2.4rem] leading-[1.05] text-white md:text-5xl lg:text-6xl">
              Pré-candidato a Deputado Estadual pelo Rio Grande do Sul.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-balance text-white/95 md:text-base lg:text-lg">
              Depois de levar votação real às urnas em Novo Hamburgo, é hora
              de levar o mesmo trabalho, a mesma transparência e o mesmo
              compromisso para a Assembleia Legislativa do RS.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <ButtonOrange href="#apoie" className="bg-navy hover:bg-navy-light">
                Quero apoiar essa campanha
              </ButtonOrange>
              <ButtonSecondary href="#trajetoria">
                Ver a trajetória
              </ButtonSecondary>
            </div>
          </Reveal>
        </div>
        <Reveal
          delay={0.2}
          className="relative mx-auto flex w-full max-w-sm items-end justify-center md:max-w-none"
        >
          <p className="font-sans absolute left-[6%] top-[22%] z-10 hidden max-w-[170px] -translate-x-full text-right text-sm leading-snug text-balance text-white italic md:block lg:top-[20%] lg:max-w-[200px] lg:text-base">
            &ldquo;Quando os bons não participam, os ruins tomam
            conta.&rdquo;
          </p>
          <Image
            src="/brand/preto-kayser-photo.webp"
            alt="Preto Kayser"
            width={640}
            height={800}
            priority
            className="h-auto max-h-full w-auto max-w-full object-contain object-bottom md:h-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
