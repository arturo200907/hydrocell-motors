import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { stats } from "../data/content";

function Counter({ value, prefix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-[clamp(2.2rem,4vw,3rem)] font-semibold tracking-tight text-ink tabular-nums">
      {prefix}
      {display.toLocaleString("es-CO")}
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="Cifras Hydrocell" className="border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-10 sm:py-14 text-center sm:text-left ${i > 0 ? "sm:border-l border-line sm:pl-10" : ""} ${
              i > 0 ? "border-t sm:border-t-0" : ""
            }`}
          >
            <Counter value={s.value} prefix={s.prefix} />
            <div className="mt-2 text-ink-soft text-[0.95rem]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
