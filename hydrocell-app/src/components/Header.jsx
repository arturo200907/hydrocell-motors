import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { nav, WHATSAPP_URL } from "../data/content";

const ChevronIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Cerrar el menú móvil al navegar
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] bg-white transition-colors duration-200 border-b ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 flex items-center justify-between h-[76px]">
        <Link to="/" className="flex items-center" aria-label="HYDROCELL inicio">
          <img
            src="/logo.png"
            alt="HYDROCELL — Descarbonización de motores"
            width={738}
            height={201}
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
          {nav.map((n) =>
            n.children ? (
              <div key={n.label} className="relative group">
                <Link
                  to={n.to}
                  className="inline-flex items-center gap-1.5 text-[0.9rem] text-ink-soft transition-colors hover:text-ink py-2"
                >
                  {n.label}
                  <ChevronIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="absolute left-0 top-full pt-1 invisible opacity-0 translate-y-1 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0">
                  <div className="min-w-[230px] bg-white border border-line rounded-[3px] py-2">
                    {n.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block px-5 py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:text-ink hover:bg-paper"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={n.label}
                to={n.to}
                className="text-[0.9rem] text-ink-soft transition-colors hover:text-ink"
              >
                {n.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="cta-nudge hidden sm:inline-flex items-center font-medium text-[0.9rem] bg-teal text-white px-5 py-2.5 rounded-[3px] transition-colors hover:bg-teal-dark"
          >
            Agendar cita
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 -mr-2"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-ink transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="lg:hidden fixed inset-0 bg-ink/30 z-[105]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="lg:hidden fixed top-0 right-0 bottom-0 w-[min(82vw,320px)] bg-white z-[110] pt-24 px-7 pb-10 flex flex-col gap-1 border-l border-line overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
              aria-label="Navegación móvil"
            >
              {nav.map((n) =>
                n.children ? (
                  <div key={n.label} className="border-b border-line py-3">
                    <span className="block text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-teal mb-1">
                      {n.label}
                    </span>
                    {n.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        onClick={() => setOpen(false)}
                        className="block text-[1rem] text-ink py-2 transition-colors hover:text-teal"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={n.label}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="text-[1.05rem] text-ink py-3 border-b border-line transition-colors hover:text-teal"
                  >
                    {n.label}
                  </Link>
                )
              )}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="cta-nudge mt-5 inline-flex items-center justify-center font-medium bg-teal text-white px-6 py-3 rounded-[3px]"
              >
                Agendar cita
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
