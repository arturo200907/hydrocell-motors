import { contactHeading, locations, WHATSAPP_URL } from "../data/content";
import { Reveal, Eyebrow, PinIcon } from "./ui";

const mapSrc = (q, zoom) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}${zoom ? `&z=${zoom}` : ""}&output=embed`;

export default function Contact() {
  return (
    <section id="contacto" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 text-center sm:text-left mx-auto sm:mx-0">
          <Reveal><Eyebrow>Contacto</Eyebrow></Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mb-12 sm:mb-16 border border-line px-6 sm:px-8 py-8 flex flex-col sm:flex-row sm:flex-wrap items-center sm:justify-between gap-5 text-center sm:text-left">
            <div>
              <h3 className="text-[1.25rem] mb-1">¿Agendamos tu descarbonización?</h3>
              <p className="text-ink-soft">Escríbenos por WhatsApp y te asesoramos al instante.</p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="cta-nudge inline-flex items-center font-medium bg-teal text-white px-6 py-3.5 rounded-[3px] transition-colors hover:bg-teal-dark whitespace-nowrap"
            >
              ¡Agenda tu servicio ahora!
            </a>
          </div>
        </Reveal>

        <div className="max-w-2xl mb-10 sm:mb-12 text-center sm:text-left mx-auto sm:mx-0">
          <Reveal>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mb-4">{contactHeading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="text-ink-soft text-[1.05rem] max-w-xl mx-auto sm:mx-0">
              Encuéntranos en nuestras sedes de Medellín, Rionegro, Itagüí y Bogotá. Agenda tu cita y acércate a la más cercana.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 border-t border-l border-line">
          {locations.map((l, i) => (
            <Reveal key={l.name} delay={(i % 2) * 0.06}>
              <article className="border-r border-b border-line flex flex-col h-full">
                <iframe
                  title={`Mapa ${l.name}`}
                  src={mapSrc(l.map, l.zoom)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[280px] border-0"
                />
                <div className="p-6 flex gap-4 items-start">
                  <PinIcon className="w-5 h-5 text-teal mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-[1.1rem] mb-1">{l.name}</h3>
                    <p className="text-ink-soft text-[0.92rem]">{l.address}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
