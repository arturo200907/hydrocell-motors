import { Link } from "react-router-dom";
import { services, servicesHeading, WHATSAPP_URL } from "../data/content";
import { Reveal, Eyebrow, ArrowIcon } from "./ui";

export default function Services() {
  return (
    <section id="servicios" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16 text-center sm:text-left mx-auto sm:mx-0">
          <Reveal><Eyebrow>Nuestros servicios</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mt-5 mb-4">{servicesHeading}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-ink-soft text-[1.05rem] max-w-xl mx-auto sm:mx-0">
              Descubre cómo la descarbonización con hidrógeno y nuestros servicios especializados
              devuelven la eficiencia a tu motor.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06}>
              <article className="group h-full flex flex-col bg-white border-r border-b border-line p-7 transition-colors hover:bg-paper">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] mb-6">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    width={380}
                    height={210}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-teal mb-3">
                  {s.tag}
                </span>
                <h3 className="text-[1.2rem] mb-3">{s.title}</h3>
                <p className="text-ink-soft text-[0.95rem] flex-1">{s.desc}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener"
                    className="cta-nudge inline-flex items-center gap-2 font-medium text-[0.9rem] bg-teal text-white px-5 py-2.5 rounded-[3px] transition-colors hover:bg-teal-dark"
                  >
                    Agendar cita
                  </a>
                  {s.link && (
                    <Link
                      to={s.link}
                      className="group/link inline-flex items-center gap-2 font-medium text-[0.9rem] text-ink w-fit"
                    >
                      Más información
                      <ArrowIcon className="w-4 h-4 text-teal transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Celda CTA minimalista */}
          <Reveal delay={0.12}>
            <article className="h-full flex flex-col justify-center bg-ink text-white border-r border-b border-ink p-8">
              <h3 className="text-[1.3rem] text-white mb-3">¿Listo para agendar?</h3>
              <p className="text-white/70 text-[0.95rem] mb-6">
                Reserva tu servicio de descarbonización con hidrógeno hoy mismo.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="cta-nudge inline-flex items-center gap-2 font-medium text-[0.95rem] bg-teal text-white px-6 py-3 rounded-[3px] w-fit transition-colors hover:bg-teal-dark"
              >
                ¡Agenda tu servicio ahora!
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
