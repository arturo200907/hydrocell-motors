import { motion } from "framer-motion";

/* ---------- Iconos SVG (línea, minimalistas) ---------- */
export const WhatsappIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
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
