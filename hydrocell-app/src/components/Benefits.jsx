import { benefits, benefitsHeading, benefitsImg } from "../data/content";
import { Reveal, Eyebrow } from "./ui";

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 sm:py-28 bg-paper border-y border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <div className="overflow-hidden rounded-[3px] border border-line">
            <img
              src={benefitsImg}
              alt="Beneficios de la descarbonización Hydrocell"
              loading="lazy"
              width={560}
              height={520}
              className="w-full h-[420px] lg:h-[620px] object-cover"
            />
          </div>
        </Reveal>

        <div className="text-center sm:text-left">
          <Reveal><Eyebrow>Beneficios</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mt-5 mb-8">{benefitsHeading}</h2>
          </Reveal>
          <div className="border-t border-line text-left">
            {benefits.map((b, i) => (
              <Reveal key={b.text} delay={0.06 + i * 0.05}>
                <div className="flex items-baseline gap-5 py-4 border-b border-line">
                  <span className="text-[0.8rem] font-semibold text-teal tabular-nums w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="text-[1.05rem] font-medium">{b.text}</h4>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
