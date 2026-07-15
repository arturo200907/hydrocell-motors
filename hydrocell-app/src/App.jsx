import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import QuienesSomos from "./pages/QuienesSomos";
import Descarbonizacion from "./pages/Descarbonizacion";
import AnalisisGases from "./pages/AnalisisGases";
import LimpiezaAceleracion from "./pages/LimpiezaAceleracion";
import DesinfeccionInterna from "./pages/DesinfeccionInterna";
import Precios from "./pages/Precios";

/* Al cambiar de ruta: subir al inicio; si hay hash (/#contacto), ir a esa sección */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/descarbonizacion" element={<Descarbonizacion />} />
          <Route path="/analisis-de-gases" element={<AnalisisGases />} />
          <Route path="/limpieza-aceleracion" element={<LimpiezaAceleracion />} />
          <Route path="/desinfeccion-interna" element={<DesinfeccionInterna />} />
          <Route path="/precios" element={<Precios />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </BrowserRouter>
  );
}
