import { limpiezaAceleracion as p } from "../data/pages";
import { Reveal, Eyebrow } from "../components/ui";
import {
  PageHero,
  SplitSection,
  NumberedList,
  PageCta,
} from "../components/PageBlocks";

export default function LimpiezaAceleracion() {
  return (
    <>
      <PageHero
        eyebrow="Rendimiento"
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        cta={p.hero.cta}
      />

      <SplitSection
        eyebrow="El servicio"
        heading={p.intro.heading}
        text={p.intro.text}
        img={p.intro.img}
        imgAlt={p.intro.imgAlt}
      />

      <section className="py-20 sm:py-28 bg-paper border-y border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
          <div className="text-center sm:text-left">
            <Reveal><Eyebrow>Beneficios</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-4">{p.benefitsHeading}</h2>
            </Reveal>
          </div>
          <NumberedList items={p.benefits.map((b) => b.text)} />
        </div>
      </section>

      <SplitSection
        eyebrow="Mantenimiento"
        heading={p.frequency.heading}
        text={p.frequency.text}
        img={p.frequency.img}
        imgAlt={p.frequency.imgAlt}
        reverse
      />

      <PageCta heading={p.finalCta.heading} text={p.finalCta.text} cta={p.finalCta.cta} />
    </>
  );
}
