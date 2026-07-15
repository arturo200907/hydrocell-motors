import { brands, brandsEyebrow, brandsHeading } from "../data/content";
import { Reveal, Eyebrow } from "./ui";

const half = Math.ceil(brands.length / 2);
const rows = [brands.slice(0, half), brands.slice(half)];

function BrandItem({ brand }) {
  return (
    <span className="shrink-0 flex items-center justify-center px-8 sm:px-10 select-none">
      {brand.logo ? (
        <img
          src={brand.logo}
          alt={brand.name}
          title={brand.name}
          loading="lazy"
          className="h-10 sm:h-12 w-auto max-w-[150px] object-contain opacity-60 grayscale transition-opacity duration-200 hover:opacity-100"
        />
      ) : (
        <span className="text-[1.15rem] sm:text-[1.3rem] font-semibold tracking-wide text-muted whitespace-nowrap transition-colors hover:text-ink">
          {brand.name}
        </span>
      )}
    </span>
  );
}

function Row({ items, reverse }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {loop.map((brand, i) => (
          <BrandItem key={`${brand.name}-${i}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}

export default function BrandsMarquee() {
  return (
    <section aria-label="Marcas que confían en Hydrocell" className="py-16 sm:py-24 bg-paper border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 text-center mb-10 sm:mb-14">
        <Reveal><Eyebrow>{brandsEyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.06}>
          <h2 className="text-[clamp(1.8rem,5vw,2.6rem)] mt-4">{brandsHeading}</h2>
        </Reveal>
      </div>

      <div className="marquee-mask flex flex-col gap-6 sm:gap-8">
        <Row items={rows[0]} reverse={false} />
        <Row items={rows[1]} reverse />
      </div>
    </section>
  );
}
