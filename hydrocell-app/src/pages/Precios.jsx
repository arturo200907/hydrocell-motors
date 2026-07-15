import { precios as p } from "../data/pages";
import { Reveal, Eyebrow, PinIcon } from "../components/ui";
import { DataTable } from "../components/PageBlocks";

export default function Precios() {
  return (
    <>
      <section className="pt-[76px] bg-paper border-b border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24 text-center">
          <Reveal><Eyebrow>Tarifas 2025</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h1 className="text-[clamp(2.2rem,6.5vw,3.4rem)] mt-5 mb-4">{p.heading}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-ink-soft text-[1.1rem] m-0">{p.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <DataTable
            caption={p.subtitle}
            headers={p.table.headers}
            rows={p.table.rows}
            highlightCols={[3]}
          />

          {/* Condiciones y extras */}
          <div className="grid sm:grid-cols-2 border-t border-l border-line mt-12">
            {p.info.map((it, i) => (
              <Reveal key={it.label} delay={(i % 2) * 0.05}>
                <div className="h-full bg-white border-r border-b border-line p-6">
                  <h3 className="text-[1rem] mb-1.5">{it.label}</h3>
                  {it.text && <p className="text-ink-soft text-[0.95rem] m-0">{it.text}</p>}
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.05}>
              <div className="h-full bg-white border-r border-b border-line p-6 sm:col-span-2">
                <h3 className="text-[1rem] mb-1.5">{p.extras.label}</h3>
                <ul className="m-0 p-0 list-none">
                  {p.extras.items.map((x) => (
                    <li key={x} className="text-ink-soft text-[0.95rem] py-0.5">• {x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contacto y sedes */}
      <section className="py-20 sm:py-28 bg-paper border-t border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl mx-auto mb-12 text-center">
            <Reveal><Eyebrow>Contacto</Eyebrow></Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-3">{p.phones.label}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-ink text-[1.15rem] font-medium m-0">{p.phones.text}</p>
            </Reveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
            {p.addresses.map((addr, i) => (
              <Reveal key={addr} delay={i * 0.05}>
                <div className="h-full bg-white border-r border-b border-line p-6 flex items-start gap-3">
                  <PinIcon className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <p className="text-ink-soft text-[0.95rem] m-0">{addr}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
