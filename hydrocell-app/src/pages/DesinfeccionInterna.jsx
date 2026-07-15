import { desinfeccionInterna as p } from "../data/pages";
import { Reveal, Eyebrow } from "../components/ui";
import {
  PageHero,
  SplitSection,
  NumberedList,
  PageCta,
} from "../components/PageBlocks";

export default function DesinfeccionInterna() {
  return (
    <>
      <PageHero
        eyebrow="Higiene H3"
        title={p.hero.title}
        subtitle={`${p.hero.subtitle}\n${p.secondary.heading}\n${p.secondary.subtitle}`}
        cta={p.hero.cta}
      />

      {/* Segunda imagen: destacada, sobre "El problema" y bajo el header */}
      <section className="border-b border-line">
        <Reveal>
          <img
            src={p.benefitsImg}
            alt={p.benefitsImgAlt}
            width={1200}
            height={480}
            className="w-full h-[340px] sm:h-[560px] object-cover"
          />
        </Reveal>
      </section>

      <SplitSection
        eyebrow="El problema"
        heading={p.why.heading}
        text={p.why.text}
        img={p.why.img}
        imgAlt={p.why.imgAlt}
      />

      <section className="py-20 sm:py-28 bg-paper border-y border-line">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 text-center sm:text-left">
          <Reveal><Eyebrow>Beneficios</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-8">{p.benefitsHeading}</h2>
          </Reveal>
          <NumberedList items={p.benefits.map((b) => b.text)} />
          <Reveal delay={0.12}>
            <div className="mt-10 border-l-2 border-teal pl-5 text-left">
              <h3 className="text-[1.1rem] mb-2">{p.frequency.heading}</h3>
              <p className="text-ink-soft text-[0.98rem] m-0">{p.frequency.text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 text-center">
          <Reveal><Eyebrow>El proceso</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-6">{p.includes.heading}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-ink-soft text-[1.05rem] text-left m-0">{p.includes.text}</p>
          </Reveal>
        </div>
      </section>

      <PageCta heading={p.finalCta.heading} text={p.finalCta.text} cta={p.finalCta.cta} />
    </>
  );
}
