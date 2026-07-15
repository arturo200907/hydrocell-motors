import { useState } from "react";
import { WHATSAPP_URL } from "../data/content";
import { Reveal, Eyebrow, BtnPrimary } from "./ui";

/* Bloques reutilizables para las páginas internas.
   Mismo sistema visual del home: plano, cuadrado (3px), bordes hairline,
   un solo acento teal, tipografía Inter. */

const CONTAINER = "mx-auto max-w-[1200px] px-5 sm:px-8";

function Paragraphs({ text, className = "" }) {
  return text
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={`text-ink-soft text-[1.02rem] mb-4 last:mb-0 ${className}`}>
        {p}
      </p>
    ));
}

/* ---------- Cabecera de página (bajo el header fijo) ---------- */
export function PageHero({ eyebrow, title, subtitle, cta }) {
  return (
    <section className="pt-[76px] bg-paper border-b border-line">
      <div className={`${CONTAINER} py-16 sm:py-24 text-center`}>
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <Reveal delay={0.06}>
          <h1 className="text-[clamp(2.2rem,6.5vw,3.4rem)] max-w-4xl mx-auto mt-5 mb-5">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.12}>
            <div className="max-w-2xl mx-auto text-[1.1rem]">
              <Paragraphs text={subtitle} className="text-[1.1rem]" />
            </div>
          </Reveal>
        )}
        {cta && (
          <Reveal delay={0.18}>
            <BtnPrimary
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="cta-nudge mt-8"
            >
              {cta}
            </BtnPrimary>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Texto + imagen en dos columnas ---------- */
export function SplitSection({ eyebrow, heading, text, img, imgAlt, reverse = false, paper = false, children }) {
  return (
    <section className={`py-20 sm:py-28 ${paper ? "bg-paper border-y border-line" : ""}`}>
      <div className={img
        ? `${CONTAINER} grid lg:grid-cols-2 gap-12 lg:gap-20 items-center`
        : "mx-auto max-w-3xl px-5 sm:px-8"}>
        <div className={`text-center sm:text-left ${reverse ? "lg:order-2" : ""}`}>
          {eyebrow && (
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-6">{heading}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="text-left">
              {text && <Paragraphs text={text} />}
              {children}
            </div>
          </Reveal>
        </div>
        {img && (
          <Reveal className={reverse ? "lg:order-1" : ""}>
            <div className="overflow-hidden rounded-[3px] border border-line">
              <img
                src={img}
                alt={imgAlt}
                loading="lazy"
                width={560}
                height={420}
                className="w-full h-[380px] lg:h-[540px] object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Lista numerada 01–0n (estilo Beneficios del home) ---------- */
export function NumberedList({ items }) {
  return (
    <div className="border-t border-line text-left">
      {items.map((item, i) => (
        <Reveal key={i} delay={0.06 + i * 0.04}>
          <div className="flex items-baseline gap-5 py-4 border-b border-line">
            <span className="text-[0.8rem] font-semibold text-teal tabular-nums w-6 shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-[1.02rem] font-medium text-ink m-0">{item}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Sección de encabezado centrado + contenido ---------- */
export function SectionHeading({ eyebrow, heading, subtitle }) {
  return (
    <div className="max-w-2xl mx-auto mb-12 sm:mb-16 text-center">
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="text-[clamp(2rem,5.5vw,2.5rem)] mt-5 mb-4">{heading}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <div>
            <Paragraphs text={subtitle} />
          </div>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Grilla de ítems con separadores (título + descripción) ---------- */
export function FeatureGrid({ items, cols = 2 }) {
  return (
    <div className={`grid sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""} border-t border-l border-line`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % cols) * 0.06}>
          <article className="h-full bg-white border-r border-b border-line p-7 transition-colors hover:bg-paper">
            <span className="text-[0.8rem] font-semibold text-teal tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[1.2rem] mt-3 mb-3">{it.title}</h3>
            <p className="text-ink-soft text-[0.95rem] m-0">{it.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Tabla plana con hairlines ---------- */
export function DataTable({ caption, headers, rows, highlightCols = [] }) {
  return (
    <Reveal>
      <div className="overflow-x-auto border border-line rounded-[3px]">
        <table className="w-full min-w-[640px] border-collapse text-[0.92rem]">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-paper">
              {headers.map((h) => (
                <th
                  key={h}
                  className="text-left font-semibold text-[0.78rem] tracking-[0.08em] uppercase text-ink px-4 py-3.5 border-b border-line whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className="border-b border-line last:border-b-0">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-4 py-3.5 align-top ${
                      ci === 0
                        ? "font-medium text-ink"
                        : highlightCols.includes(ci)
                        ? "font-semibold text-teal tabular-nums"
                        : "text-ink-soft tabular-nums"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/* ---------- Video de YouTube (carga al hacer clic, sin peso inicial) ---------- */
export function VideoEmbed({ url, title = "Video Hydrocell" }) {
  const [play, setPlay] = useState(false);
  const id = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/)?.[1];
  if (!id) return null;
  return (
    <Reveal>
      <div className="relative aspect-video overflow-hidden rounded-[3px] border border-line bg-ink">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <button
            onClick={() => setPlay(true)}
            className="group absolute inset-0 w-full h-full cursor-pointer"
            aria-label={`Reproducir video: ${title}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover opacity-80 transition-opacity group-hover:opacity-60"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-16 h-16 bg-teal text-white rounded-[3px] transition-colors group-hover:bg-teal-dark">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
    </Reveal>
  );
}

/* ---------- Banda CTA final (estilo CtaBand del home) ---------- */
export function PageCta({ heading, text, cta }) {
  return (
    <section className="bg-teal text-white py-20 sm:py-24">
      <div
        className={`${CONTAINER} flex flex-col items-center text-center ${
          cta ? "lg:flex-row lg:items-end lg:justify-between lg:text-left" : ""
        } gap-8`}
      >
        <div className="max-w-2xl">
          <Reveal>
            <h2 className="text-white text-[clamp(2rem,6.5vw,2.9rem)] leading-tight mb-4">
              {heading}
            </h2>
          </Reveal>
          {text && (
            <Reveal delay={0.06}>
              <p className="text-[1.1rem] text-white/85 max-w-xl mx-auto lg:mx-0 m-0">{text}</p>
            </Reveal>
          )}
        </div>
        {cta && (
          <Reveal delay={0.12}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="cta-nudge inline-flex items-center font-medium bg-white text-ink px-7 py-3.5 rounded-[3px] transition-colors hover:bg-paper whitespace-nowrap"
            >
              {cta}
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
