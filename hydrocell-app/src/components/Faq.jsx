import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faq, faqHeading } from "../data/content";
import { Reveal, Eyebrow } from "./ui";

function Item({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left py-6 flex items-center justify-between gap-6 group"
      >
        <span className="text-[1.05rem] font-medium text-ink">{q}</span>
        <span className="relative w-4 h-4 shrink-0 text-teal">
          <span className="absolute top-1/2 left-0 w-4 h-0.5 -translate-y-1/2 bg-current" />
          <span className={`absolute top-1/2 left-0 w-4 h-0.5 -translate-y-1/2 bg-current transition-transform duration-300 ${isOpen ? "rotate-0" : "rotate-90"}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-10 text-ink-soft text-[0.98rem] max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-20 sm:py-28 bg-paper border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
        <div className="text-center lg:text-left">
          <Reveal><Eyebrow>Preguntas frecuentes</Eyebrow></Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[clamp(2.1rem,6vw,2.7rem)] mt-5 mb-4">{faqHeading}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-ink-soft text-[1.02rem] max-w-sm mx-auto lg:mx-0">
              Resolvemos las dudas más comunes sobre nuestros servicios de descarbonización y mantenimiento.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {faq.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
