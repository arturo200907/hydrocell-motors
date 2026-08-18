import { Link } from "react-router-dom";
import { nav, locations } from "../data/content";

const flatNav = nav.flatMap((n) => (n.children ? [{ label: n.label, to: n.to }, ...n.children] : [n]));

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70 pt-16 pb-8">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <span className="block text-white text-[1.35rem] font-semibold tracking-[0.02em] mb-5">
              HYDROCELL
            </span>
            <p className="text-white/50 text-[0.92rem] max-w-sm leading-relaxed">
              Expertos en descarbonización de motores con tecnología de hidrógeno. Mejoramos tu motor,
              el planeta y tu bolsillo te lo agradecen.
            </p>
          </div>

          <div>
            <h4 className="text-white text-[0.72rem] tracking-[0.16em] uppercase mb-5 font-semibold">Navegación</h4>
            {flatNav.map((n) => (
              <Link key={n.label} to={n.to} className="block text-white/60 py-1.5 text-[0.92rem] transition-colors hover:text-teal">
                {n.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="text-white text-[0.72rem] tracking-[0.16em] uppercase mb-5 font-semibold">Ubicaciones</h4>
            {locations.map((l) => (
              <Link key={l.name} to="/#contacto" className="block text-white/60 py-1.5 text-[0.92rem] transition-colors hover:text-teal">
                {l.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-wrap justify-between gap-3 text-white/40 text-[0.82rem]">
          <span>© {year} HYDROCELL. Todos los derechos reservados.</span>
          <span>Descarbonización de Motores · Medellín · Rionegro · Itagüí · Bogotá</span>
        </div>
      </div>
    </footer>
  );
}
