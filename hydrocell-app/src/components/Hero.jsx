import { motion, useReducedMotion } from "framer-motion";
import { hero, HERO_IMG, HERO_IMG_MOBILE, WHATSAPP_URL } from "../data/content";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] },
  });

  return (
    <section id="inicio" className="relative min-h-[88vh] flex items-center overflow-hidden bg-ink">
      {/* Imagen principal: "Carro hero" en móvil, carro veloz en escritorio */}
      <img
        src={HERO_IMG_MOBILE}
        alt="Carro Hydrocell"
        fetchpriority="high"
        className="absolute inset-0 w-full h-full object-cover sm:hidden"
      />
      <img
        src={HERO_IMG}
        alt="Automóvil deportivo de alto rendimiento en movimiento"
        fetchpriority="high"
        className="absolute inset-0 w-full h-full object-cover hidden sm:block"
      />
      <div className="absolute inset-0 bg-ink/55" />

      <div className="relative mx-auto max-w-[1200px] w-full px-5 sm:px-8 py-24 sm:py-28">
        <div className="max-w-2xl text-white text-center sm:text-left mx-auto sm:mx-0">
          <motion.div {...fade(0)} className="flex items-center justify-center sm:justify-start gap-2.5 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white/80">
            <span className="w-6 h-px bg-teal" />
            {hero.eyebrow}
          </motion.div>

          <motion.h1
            {...fade(0.08)}
            className="font-semibold text-[clamp(2.6rem,8vw,4rem)] leading-[1.06] mt-6 mb-5"
          >
            {hero.title}
          </motion.h1>

          <motion.p {...fade(0.16)} className="text-[1.1rem] sm:text-[1.15rem] text-white/85 max-w-xl mx-auto sm:mx-0 mb-9">
            {hero.subtitle}
          </motion.p>

          <motion.div {...fade(0.24)} className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="cta-nudge inline-flex items-center justify-center font-medium bg-teal text-white px-6 py-3.5 rounded-[3px] transition-colors hover:bg-teal-dark"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center font-medium text-white border border-white/40 px-6 py-3.5 rounded-[3px] transition-colors hover:bg-white hover:text-ink"
            >
              {hero.secondaryCta}
            </a>
          </motion.div>

          <motion.div {...fade(0.32)} className="flex flex-wrap items-center justify-center sm:justify-start gap-y-2 text-[0.9rem] text-white/70">
            {hero.trust.map((t, i) => (
              <span key={t} className="flex items-center">
                {i > 0 && <span className="mx-4 w-px h-4 bg-white/25" />}
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
