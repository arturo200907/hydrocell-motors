import { motion } from "framer-motion";

/* ---------- Iconos SVG (línea, minimalistas) ---------- */
export const WhatsappIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.2-4.9-4.4-.1-.2-1.1-1.5-1.1-2.9 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.2.4-.3.5-.2.2-.3.4-.2.6.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1.1-.2.6-.7.8-.9.2-.3.3-.2.6-.1.2.1 1.5.7 1.7.9.3.1.4.2.5.3 0 .2 0 .8-.2 1.3Z" />
  </svg>
);
export const ArrowIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const PinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
export const PlusIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/* ---------- Aparición sutil (respeta reduced-motion) ---------- */
export function Reveal({ children, delay = 0, y = 16, className = "", as = "div", ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  );
}

/* ---------- Botones planos y cuadrados ---------- */
const base =
  "inline-flex items-center justify-center gap-2 font-medium text-[0.95rem] rounded-[3px] transition-colors duration-200 whitespace-nowrap";

export function BtnPrimary({ className = "", children, ...rest }) {
  return (
    <a className={`${base} bg-teal text-white px-6 py-3 hover:bg-teal-dark ${className}`} {...rest}>
      {children}
    </a>
  );
}
export function BtnOutline({ className = "", children, ...rest }) {
  return (
    <a className={`${base} bg-white text-ink border border-line-strong px-6 py-3 hover:border-ink ${className}`} {...rest}>
      {children}
    </a>
  );
}
export function BtnWhite({ className = "", children, ...rest }) {
  return (
    <a className={`${base} bg-white text-ink px-6 py-3 hover:bg-paper ${className}`} {...rest}>
      {children}
    </a>
  );
}

/* ---------- Eyebrow minimalista (línea + texto) ---------- */
export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-teal">
      <span className="w-6 h-px bg-teal" />
      {children}
    </span>
  );
}
