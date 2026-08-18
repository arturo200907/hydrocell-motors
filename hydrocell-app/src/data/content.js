// Todo el contenido textual proviene de home.md y se mantiene IDÉNTICO (verbatim).
// Solo se reorganiza visualmente. No modificar títulos, descripciones ni CTAs.

const IMG = "https://images.unsplash.com";

export const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=573147030001&text=%C2%A1Hola!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20los%20servicios%20Hydrocell.";

export const WHATSAPP_FLOAT =
  "https://wa.me/573147030001?text=%C2%A1Hola!%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20Hydrocell.";

// Imagen principal: un carro veloz de alta calidad corriendo (Ferrari en movimiento).
export const HERO_IMG =
  IMG + "/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1920&q=72";
// Hero en móvil: foto local "Carro hero".
export const HERO_IMG_MOBILE = "/carro_hero.jpg";

export const nav = [
  { label: "Inicio", to: "/" },
  { label: "Quienes somos", to: "/quienes-somos" },
  {
    label: "Servicios",
    to: "/#servicios",
    children: [
      { label: "Descarbonización", to: "/descarbonizacion" },
      { label: "Análisis de gases", to: "/analisis-de-gases" },
      { label: "Limpieza aceleración", to: "/limpieza-aceleracion" },
      { label: "Desinfección interna", to: "/desinfeccion-interna" },
    ],
  },
  { label: "Precios", to: "/precios" },
  { label: "Contacto", to: "/#contacto" },
];

export const hero = {
  eyebrow: "Tecnología de hidrógeno · Desde 2013",
  title: "HYDROCELL, Expertos en Descarbonización de Motores",
  subtitle: "Mejoramos tu motor, el planeta y tu bolsillo te lo agradecen",
  primaryCta: "¡Agenda tu servicio ahora!",
  secondaryCta: "Servicios",
  trust: ["Tecnología de hidrógeno", "Seguro y eficaz", "Medellín, Rionegro, Itagüí y Bogotá"],
};

export const stats = [
  { value: 14000, prefix: "+", label: "Vehículos mejorados con nuestros servicios" },
  { value: 13, prefix: "+", label: "Años de experiencia" },
  { value: 6, plain: true, label: "Ubicaciones en Colombia" },
];

// Marcas que han confiado en Hydrocell (carrusel antes de Servicios).
// `logo` = SVG en /public/marcas (descargado con descarga_logos/descargar.py).
export const brandsEyebrow = "Confianza";
export const brandsHeading = "Más de 35 marcas han confiado en nosotros";
export const brands = [
  ["Bentley", "bentley"], ["Mazda", "mazda"], ["Ford", "ford"], ["Lancia", "lancia"],
  ["Cadillac", "cadillac"], ["Nissan", "nissan"], ["Mercedes-Benz", "mercedes-benz"],
  ["Renault", "renault"], ["Porsche", "porsche"], ["Subaru", "subaru"], ["Audi", "audi"],
  ["Chevrolet", "chevrolet"], ["Fiat", "fiat"], ["Lotus", "lotus"], ["Volvo", "volvo"],
  ["Peugeot", "peugeot"], ["Lamborghini", "lamborghini"], ["Honda", "honda"],
  ["Volkswagen", "volkswagen"], ["TVR", "tvr"], ["Dodge", "dodge"], ["Ram", "ram"],
  ["Alfa Romeo", "alfa-romeo"], ["Citroën", "citroen"], ["BMW", "bmw"], ["Chrysler", "chrysler"],
  ["Lexus", "lexus"], ["Buick", "buick"], ["Land Rover", "land-rover"], ["Maserati", "maserati"],
  ["MG", "mg"], ["Mini", "mini"], ["Škoda", "skoda"], ["Toyota", "toyota"],
  ["Mitsubishi", "mitsubishi"], ["Ferrari", "ferrari"], ["Suzuki", "suzuki"],
].map(([name, slug]) => ({ name, logo: `/marcas/${slug}.svg` }));

export const testimonialsEyebrow = "Testimonios";
export const testimonialsHeading = "Lo que dicen nuestros clientes";
export const testimonials = [
  {
    name: "Ana María López",
    quote:
      "excelente recomendado, se notó el cambio inmediato en ahorro de combustible y mejoro la potencia. 100%",
  },
  {
    name: "Juan José Yepes Posada",
    quote:
      "Son muy atentos, dan una explicación clara del procedimiento y resuelven cualquier inquietud relacionada con la descarbonizacion. Se la realicé a un Nissan March Automático 2016, estoy evaluando el cambio para poder determinar la mejoria en los aspectos que ellos indican.",
  },
  {
    name: "Carlos Andrés Restrepo",
    quote:
      "Excelente experiencia de principio a fin. Le hice la descarbonización a mi Mazda 3 2018 y noté el motor más suave y con mejor respuesta al acelerar desde el primer día. Personal profesional, puntual y honesto. Totalmente recomendados.",
  },
];

export const servicesHeading = "Servicios";

export const services = [
  {
    tag: "Hidrógeno",
    title: "Descarbonización de Motores",
    desc: "Ofrecemos una descarbonización efectiva del motor de su vehículo  mediante tecnología de hidrógeno, aumentando su eficiencia y reduciendo las emisiones contaminantes. Confíe en nosotros para hacer de su motor una opción más sostenible y amigable con el medio ambiente. ",
    link: "/descarbonizacion",
    img: "/descarbonizacion_motores.png",
    alt: "Descarbonización de motores",
  },
  {
    tag: "Rendimiento",
    title: "Limpieza del cuerpo de aceleración",
    desc: "Ofrecemos una limpieza profesional del cuerpo de aceleración, mejorando la respuesta del motor, el consumo de combustible y el ralentí. Confíe en nosotros para mantener su vehículo en óptimas condiciones con un servicio preciso, eficaz y pensado para alargar la vida útil del motor.",
    link: "/limpieza-aceleracion",
    img: "/limpieza_cuerpo_aceleracion.jpeg",
    alt: "Limpieza del cuerpo de aceleración",
  },
  {
    tag: "Emisiones",
    title: "Análisis de gases (solo vehículos a gasolina)",
    desc: "Evaluamos las emisiones de gases de su vehículo a gasolina para verificar su estado ambiental y detectar posibles fallas en el sistema de combustión, ayudándole a cumplir con la normatividad y cuidar el medio ambiente.",
    link: "/analisis-de-gases",
    img: "/analisis_gases.png",
    alt: "Análisis de gases",
  },
  {
    tag: "Higiene H3",
    title: "Desinfección interna de la cojinería",
    desc: "Realizamos una desinfección profunda de la cojinería utilizando hidrógeno ionizado (H3), renovando el interior de su vehículo y mejorando su apariencia y frescura sin el uso de químicos agresivos.",
    link: "/desinfeccion-interna",
    img: "/desinfeccion_interna.png",
    alt: "Desinfección interna de la cojinería",
  },
  {
    tag: "Diagnóstico",
    title: "Servicio de scanner y diagnóstico de fallas",
    desc: "Detectamos rápidamente fallas electrónicas y mecánicas en su vehículo mediante tecnología de escáner avanzada. Obtenga un diagnóstico preciso para ahorrar tiempo, dinero y mantener su auto en óptimas condiciones.",
    link: null,
    img: "/servicio_scanner.png",
    alt: "Servicio de scanner y diagnóstico de fallas",
  },
];

export const benefitsHeading = "¿Por qué elegir Hydrocell?";
export const benefitsImg = "/imagen_tecnico_hydrocell_reparando_maquina.jpeg";
export const benefits = [
  { emoji: "⚡", text: "Más potencia y respuesta del motor" },
  { emoji: "⛽", text: "Ahorro en combustible" },
  { emoji: "🍃", text: "Menos emisiones contaminantes" },
  { emoji: "🛠️", text: "Menor desgaste interno" },
  { emoji: "✅", text: "Servicio rápido y seguro" },
];

export const about = {
  heading: "¿Quiénes somos?",
  paragraphs: [
    "Hydrocell nació en Medellín en 2013 como una iniciativa para mejorar la eficiencia del motor y reducir el impacto ambiental.",
    "Hoy nos especializamos en la descarbonización con hidrógeno, ofreciendo un servicio seguro, eficaz y comprometido con el cuidado del vehículo y del planeta. ",
  ],
  cta: "Más información",
  ctaLink: "/quienes-somos",
  img: "/image1.jpeg",
};

export const faqHeading = "Preguntas frecuentes";
export const faq = [
  {
    q: "¿Qué es la descarbonización de motores?",
    a: "Ofrecemos una descarbonización efectiva del motor de su vehículo  mediante tecnología de hidrógeno, aumentando su eficiencia y reduciendo las emisiones contaminantes. Confíe en nosotros para hacer de su motor una opción más sostenible y amigable con el medio ambiente. ",
  },
  {
    q: "¿En qué consiste la limpieza del cuerpo de aceleración?",
    a: "Ofrecemos una limpieza profesional del cuerpo de aceleración, mejorando la respuesta del motor, el consumo de combustible y el ralentí. Confíe en nosotros para mantener su vehículo en óptimas condiciones con un servicio preciso, eficaz y pensado para alargar la vida útil del motor.",
  },
  {
    q: "¿Qué incluye el análisis de gases?",
    a: "Evaluamos las emisiones de gases de su vehículo a gasolina para verificar su estado ambiental y detectar posibles fallas en el sistema de combustión, ayudándole a cumplir con la normatividad y cuidar el medio ambiente.",
  },
  {
    q: "¿Qué es la desinfección interna de la cojinería?",
    a: "Realizamos una desinfección profunda de la cojinería utilizando hidrógeno ionizado (H3), renovando el interior de su vehículo y mejorando su apariencia y frescura sin el uso de químicos agresivos.",
  },
  {
    q: "¿Ofrecen diagnóstico de fallas?",
    a: "Detectamos rápidamente fallas electrónicas y mecánicas en su vehículo mediante tecnología de escáner avanzada. Obtenga un diagnóstico preciso para ahorrar tiempo, dinero y mantener su auto en óptimas condiciones.",
  },
  {
    q: "¿Por qué elegir Hydrocell?",
    a: "⚡ Más potencia y respuesta del motor · ⛽ Ahorro en combustible · 🍃 Menos emisiones contaminantes · 🛠️ Menor desgaste interno · ✅ Servicio rápido y seguro",
  },
];

export const ctaBand = {
  heading: "¿Listo para devolverle la vida a tu motor?",
  text: "Agenda hoy mismo tu servicio de descarbonización con hidrógeno y siente la diferencia desde la primera conducción.",
  cta: "¡Agenda por whatsapp!",
  img: IMG + "/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=70",
};

export const contactHeading = "UBICACIONES";
export const locations = [
  {
    name: "Conquistadores, Medellín",
    address:
      "Cl. 34 #N° 65C -05, Laureles - Estadio, Medellín, Laureles, Medellín, Antioquia",
    map: "Cl. 34 #65c-1, Laureles - Estadio, Medellín, Antioquia, Colombia",
  },
  {
    name: "Castilla, Medellín",
    address:
      "Cra. 72b #N° 94 - 21, Castilla, Medellín, Doce de Octubre, Medellín, Antioquia",
    map: "Cra. 72b #94 - 21, Castilla, Medellín, Doce de Octubre, Antioquia, Colombia",
  },
  {
    name: "Norte de Medellín",
    address: "Cl. 103g #64d-49, Girardot, Medellín, Antioquia",
    map: "Cl. 103g #64d-49, Girardot, Medellín, Castilla, Antioquia, Colombia",
  },
  {
    name: "Bogotá",
    address: "Calle 50 n 20- 48  Galerias, Bogotá D.C.",
    map: "Cl. 50 # 20 48, Bogotá, Colombia",
  },
  {
    name: "Hydrocell Rionegro",
    address: "Cra. 47 #64a-125, EDS Primax, Rionegro, Antioquia",
    // Punto que Google resuelve para la EDS Primax de esa dirección en
    // Rionegro; se fija por coordenadas para que el mapa muestre el pin sobre
    // la estación (buscando solo la dirección, Google cae en el centro del
    // municipio). `zoom` acerca el mapa al ir por coordenadas.
    map: "6.1627559,-75.3676006",
    zoom: 17,
  },
  {
    name: "Hydrocell del sur",
    address: "Cra. 50A #45-46, Itagüí, Antioquia",
    map: "Cra. 50A #45-46, Itagüí, Antioquia, Colombia",
  },
];
