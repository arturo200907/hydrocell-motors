import Hero from "../components/Hero";
import Stats from "../components/Stats";
import BrandsMarquee from "../components/BrandsMarquee";
import Services from "../components/Services";
import Benefits from "../components/Benefits";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import CtaBand from "../components/CtaBand";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      {/* A — Attention */}
      <Hero />
      <Stats />
      {/* I — Interest */}
      <Services />
      {/* D — Desire */}
      <Benefits />
      <About />
      <BrandsMarquee />
      <Testimonials />
      <Faq />
      {/* A — Action */}
      <CtaBand />
      <Contact />
    </>
  );
}
