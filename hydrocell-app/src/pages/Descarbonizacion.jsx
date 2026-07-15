import { descarbonizacion as d } from "../data/pages";
import { Reveal, Eyebrow } from "../components/ui";
import {
  PageHero,
  SplitSection,
  SectionHeading,
  NumberedList,
  DataTable,
  VideoEmbed,
  PageCta,
} from "../components/PageBlocks";

export default function Descarbonizacion() {
  return (
    <>
      <PageHero
        eyebrow="Servicio principal"
        title={d.hero.title}
        subtitle={d.hero.subtitle}
        cta={d.hero.cta}
      />

      {/* Imagen destacada */}
      <section className="border-b border-line">
        <Reveal>
          <img
            src={d.heroImg}
            alt={d.heroImgAlt}
            width={1200}
            height={480}
            className="w-full h-[340px] sm:h-[560px] object-cover"
          />
        </Reveal>
      </section>

      <SplitSection
        eyebrow="El servicio"
        heading={d.intro.heading}
        text={d.intro.text}
      />

      <section className="py-20 sm:py-28 bg-paper border-y border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
          <div className="text-center sm:text-left">
            <Reveal><Eyebrow>Beneficios</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-4">{d.benefitsHeading}</h2>
            </Reveal>
          </div>
          <NumberedList items={d.benefits} />
        </div>
      </section>

      <SplitSection
        eyebrow="Aplicaciones"
        heading={d.idealFor.heading}
        img={d.idealFor.img}
        imgAlt={d.idealFor.imgAlt}
        reverse
      >
        <NumberedList items={d.idealFor.items} />
      </SplitSection>

      <section className="py-20 sm:py-28 bg-paper border-y border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading eyebrow="Nuestra diferencia" heading={d.whyHeading} />
          <div className="max-w-3xl mx-auto">
            <NumberedList items={d.why.map((w) => w.text)} />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Resultados medidos"
            heading={d.tableHeading}
            subtitle={d.table.caption}
          />
          <DataTable
            caption={d.table.caption}
            headers={d.table.headers}
            rows={d.table.rows}
            highlightCols={[1, 4, 5]}
          />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <VideoEmbed url={d.video} title="Descarbonización de motores Hydrocell" />
        </div>
      </section>

      <PageCta heading={d.finalCta.heading} text={d.finalCta.text} cta={d.finalCta.cta} />
    </>
  );
}
