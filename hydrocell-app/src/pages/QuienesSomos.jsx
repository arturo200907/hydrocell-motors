import { quienesSomos as p } from "../data/pages";
import { Reveal, Eyebrow } from "../components/ui";
import {
  SectionHeading,
  FeatureGrid,
  VideoEmbed,
  PageCta,
} from "../components/PageBlocks";

export default function QuienesSomos() {
  return (
    <>
      {/* Cabecera con la foto real del taller */}
      <section className="pt-[76px] bg-paper border-b border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center sm:text-left">
            <Reveal><Eyebrow>Hydrocell S.A.S · Desde 2013</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-[clamp(2.1rem,6vw,3rem)] mt-5">{p.hero.title}</h1>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[3px] border border-line">
              <img
                src={p.heroImg}
                alt={p.heroImgAlt}
                width={560}
                height={420}
                className="w-full h-[380px] lg:h-[540px] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="text-center sm:text-left">
            <Reveal><Eyebrow>La empresa</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-6">{p.who.heading}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-ink-soft text-[1.02rem] text-left m-0">{p.who.text}</p>
            </Reveal>
          </div>
          <div className="text-center sm:text-left lg:border-l lg:border-line lg:pl-16">
            <Reveal><Eyebrow>Nuestro origen</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-6">{p.history.heading}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="text-left">
                {p.history.text.split("\n\n").map((par, i) => (
                  <p key={i} className="text-ink-soft text-[1.02rem] mb-4 last:mb-0">{par}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-20 sm:py-28 bg-paper border-y border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 border-t border-l border-line">
            {[p.mission, p.vision].map((card, i) => (
              <Reveal key={card.heading} delay={i * 0.06}>
                <article className="h-full bg-white border-r border-b border-line p-8 sm:p-10">
                  <span className="text-[0.8rem] font-semibold text-teal tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[1.5rem] mt-3 mb-4">{card.heading}</h3>
                  <p className="text-ink-soft text-[0.98rem] m-0">{card.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading eyebrow="Lo que nos guía" heading={p.valuesHeading} />
          <FeatureGrid items={p.values.map((v) => ({ title: v.title, text: v.text }))} cols={3} />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <VideoEmbed url={p.video} title="Conoce Hydrocell" />
        </div>
      </section>

      <PageCta heading={p.finalCta.heading} cta={p.finalCta.cta} />
    </>
  );
}
