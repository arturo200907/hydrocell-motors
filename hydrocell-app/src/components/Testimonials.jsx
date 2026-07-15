import { testimonials, testimonialsEyebrow, testimonialsHeading } from "../data/content";
import { Reveal, Eyebrow } from "./ui";

function Stars() {
  return (
    <div className="flex gap-1 text-teal" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.86-5-4.87 7.1-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section aria-label="Testimonios de clientes" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16 text-center sm:text-left mx-auto sm:mx-0">
          <Reveal><Eyebrow>{testimonialsEyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mt-5 mb-4">{testimonialsHeading}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-ink-soft text-[1.05rem] max-w-xl mx-auto sm:mx-0">
              Historias reales de conductores que ya sienten la diferencia en su motor.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 border-t border-l border-line">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.06}>
              <figure className="h-full flex flex-col bg-white border-r border-b border-line p-7 transition-colors hover:bg-paper">
                <Stars />
                <blockquote className="text-ink text-[1.02rem] leading-relaxed flex-1 mt-5 m-0">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 pt-5 border-t border-line flex items-center gap-3.5">
                  <span className="grid place-items-center w-11 h-11 rounded-[3px] bg-teal text-white text-[0.85rem] font-semibold shrink-0">
                    {initials(t.name)}
                  </span>
                  <span className="font-semibold text-ink text-[0.98rem] leading-tight">{t.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
