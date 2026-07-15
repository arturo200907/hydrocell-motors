import { ctaBand, WHATSAPP_URL } from "../data/content";
import { Reveal } from "./ui";

export default function CtaBand() {
  return (
    <section className="bg-teal text-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 flex flex-col items-center text-center lg:flex-row lg:items-end lg:justify-between lg:text-left gap-8">
        <div className="max-w-2xl">
          <Reveal>
            <h2 className="text-white text-[clamp(2.1rem,7vw,3rem)] leading-tight mb-4">{ctaBand.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="text-[1.1rem] text-white/85 max-w-xl mx-auto lg:mx-0">{ctaBand.text}</p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="cta-nudge inline-flex items-center font-medium bg-white text-ink px-7 py-3.5 rounded-[3px] transition-colors hover:bg-paper whitespace-nowrap"
          >
            {ctaBand.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
