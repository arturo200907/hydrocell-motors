import { Link } from "react-router-dom";
import { about } from "../data/content";
import { Reveal, Eyebrow, ArrowIcon } from "./ui";

export default function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-[3px] border border-line">
            <img
              src={about.img}
              alt="Propietario de Hydrocell realizando el servicio sobre un automóvil"
              loading="lazy"
              width={600}
              height={560}
              className="w-full h-[460px] lg:h-[640px] object-cover"
            />
            <div className="absolute left-0 bottom-0 bg-ink text-white px-5 py-4">
              <span className="text-2xl font-semibold leading-none block">2013</span>
              <span className="text-[0.75rem] text-white/70 tracking-wide">Desde Medellín</span>
            </div>
          </div>
        </Reveal>

        <div className="text-center sm:text-left">
          <Reveal><Eyebrow>Quiénes somos</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mt-5 mb-5">{about.heading}</h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.12 + i * 0.05}>
              <p className="text-ink-soft text-[1.05rem] mb-4 text-left sm:text-left">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <div className="mt-7">
              <Link
                to={about.ctaLink}
                className="inline-flex items-center justify-center gap-2 font-medium text-[0.95rem] rounded-[3px] transition-colors duration-200 whitespace-nowrap bg-teal text-white px-6 py-3 hover:bg-teal-dark"
              >
                {about.cta}
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
