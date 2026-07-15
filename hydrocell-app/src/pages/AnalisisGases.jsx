import { analisisGases as p } from "../data/pages";
import { Reveal, Eyebrow } from "../components/ui";
import {
  PageHero,
  SplitSection,
  SectionHeading,
  NumberedList,
  FeatureGrid,
  PageCta,
} from "../components/PageBlocks";

export default function AnalisisGases() {
  return (
    <>
      <PageHero
        eyebrow="Diagnóstico ambiental"
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        cta={p.hero.cta}
      />

      {/* Imagen destacada */}
      <section className="border-b border-line">
        <Reveal>
          <img
            src={p.heroImg}
            alt={p.heroImgAlt}
            width={1200}
            height={480}
            className="w-full h-[340px] sm:h-[560px] object-cover"
          />
        </Reveal>
      </section>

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
          <NumberedList items={p.benefits} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading eyebrow="Qué recibes" heading={p.includedHeading} />
          <FeatureGrid items={p.included.map((s) => ({ title: s.title, text: s.text }))} />
        </div>
      </section>

      <PageCta heading={p.finalCta.heading} cta={p.finalCta.cta} />
    </>
  );
}
