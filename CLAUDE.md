# CLAUDE.md — Proyecto Hydrocell

> Este archivo documenta todo el trabajo realizado en el proyecto.
> **Convención:** cada vez que se hagan cambios, se deben registrar aquí (ver sección **Changelog** al final).

---

## 1. Negocio

**Hydrocell** — empresa de **descarbonización de motores** con tecnología de hidrógeno.
- Fundada en **Medellín en 2013**.
- Sedes: **Medellín (Conquistadores, Castilla, Norte), Rionegro, Itagüí y Bogotá**.
- Contacto principal: **WhatsApp +57 314 703 0001**.
- Paleta de marca: **blanco predominante + turquesa `#00b9b5` + verde `#4ebd8d`**.

## 2. Regla de contenido (CRÍTICA)

Todo el texto (títulos, subtítulos, descripciones, CTAs) debe mantenerse **IDÉNTICO** al de `home.md`.
No resumir, no editar, no inventar. Solo se reorganiza visualmente.

- La sección de **FAQ** se construyó reutilizando descripciones de servicios existentes como respuestas (aprobado por el usuario).
- Detalles verbatim que se conservan tal cual (incluidos dobles espacios): `su vehículo  mediante`, `Calle 50 n 20- 48  Galerias, Bogotá D.C.`

## 3. Origen del contenido: `home.md`

`home.md` **no es markdown**: es un export SSR de un page builder (nowsite / uplinenetworks, Angular).
El copy real vive dentro de un JSON en `<script id="server-landing-page-state">`, bajo
`https://api.inigoapp.com/landingPage/50486677` → `subPages[0]` ("Home", 15 sectionBlocks).
Se extrae con Python + json.

## 4. Imágenes

- **Fotos de servicio originales** (URLs cloudfront `d264tuzfk424fk...` / blob `inigoappdata...`): **ya no existen** (devuelven `BlobNotFound`/404). Eran temporales.
- Por eso se usan **fotos de stock profesionales de Unsplash** (aprobado como fallback).
- Imágenes locales usables: **`logo.png`** e **`image1.jpeg`** (propietario trabajando sobre un auto → sección "¿Quiénes somos?").
- **Hero (React):** auto deportivo veloz en movimiento — Unsplash `photo-1503736334956-4c8f8e92946d` (pedido explícito del usuario: "la primera imagen que se vea sea de un carro veloz de alta calidad corriendo").
- Si el usuario entrega fotos reales, reemplazar las URLs de Unsplash en `hydrocell-app/src/data/content.js` (o en `index.html`).

## 5. Entregables

### A) `index.html` (raíz) — página estática
Primera versión: HTML/CSS/JS autocontenido, premium, estructura AIDA, sin dependencias.

### B) `hydrocell-app/` — app React (versión avanzada, actual)
Segunda versión, "más avanzada": **React 19 + Vite 8 + Tailwind v4 (`@tailwindcss/vite`) + framer-motion**.

**Estructura:**
- `src/data/content.js` — **todo el contenido verbatim del Home** + URLs de imágenes + constantes (WhatsApp) + `nav` (con dropdown de servicios).
- `src/data/pages.js` — **contenido verbatim de las 6 páginas internas** (extraído de `pagina_web_original` → JSON `server-landing-page-state` → `subPages[1..6]`).
- `src/components/` — `Header` (con dropdown "Servicios"), `Hero`, `Stats`, `Services`, `Benefits`, `About`, `Faq`, `CtaBand`, `Contact`, `Footer`, `WhatsAppFloat`, `ui.jsx` (iconos SVG, `Reveal`, botones, `Eyebrow`), `PageBlocks.jsx` (bloques de páginas internas: `PageHero`, `SplitSection`, `SectionHeading`, `NumberedList`, `FeatureGrid`, `DataTable`, `VideoEmbed`, `PageCta`).
- `src/pages/` — `Home` (secciones AIDA originales), `QuienesSomos`, `Descarbonizacion`, `AnalisisGases`, `LimpiezaAceleracion`, `DesinfeccionInterna`, `Precios`.
- `src/App.jsx` — **react-router-dom** (`BrowserRouter`): rutas `/`, `/quienes-somos`, `/descarbonizacion`, `/analisis-de-gases`, `/limpieza-aceleracion`, `/desinfeccion-interna`, `/precios` + `ScrollManager` (scroll-top al navegar, soporte de hash `/#contacto`). Home mantiene el orden **AIDA**: Hero (A) → Stats → Services (I) → Benefits + About (D) → Faq → CtaBand + Contact (A).
- `src/index.css` — Tailwind v4 con `@theme` (colores/fuentes de marca) y utilidades `gradient-brand` / `text-gradient-brand`.

**Comandos** (dentro de `hydrocell-app/`):
```
npm run dev       # desarrollo con hot reload
npm run build     # producción → dist/
npm run preview   # servir el build (http://localhost:4173)
```

**Tipografía:** **todo Inter** (títulos, cuerpo, UI, botones).

**Sistema visual (rediseño minimalista):** plano y **cuadrado** (radio 3–4px, sin píldoras), sin degradados, sin sombras/glow (solo bordes hairline `--color-line`), un único acento turquesa profundo `#0a8f8a` sobre blanco/`paper` cálido. Se eliminaron los "tells" de IA: tarjetas flotantes del hero, tiles con emoji (beneficios ahora en lista numerada 01–05), pulso del WhatsApp, hovers con escala/glow. Grillas con separadores finos (borde compartido) al estilo tabla.

## 6. Notas técnicas / gotchas

- **Windows + Vite:** un `vite preview` en ejecución **bloquea `dist/`** y hace fallar el siguiente `npm run build` con un error de binding de rolldown. Solución: matar node (`Get-Process node | Stop-Process -Force`) antes de reconstruir.
- **Tailwind v4:** NO genera espaciados fraccionarios arbitrarios como `gap-4.5` / `w-6.5` (solo 0.5/1.5/2.5/3.5). Usar pasos enteros o `-[valor]`. Un build **no falla** por una clase inexistente (solo la omite) → verificar en el CSS compilado si algo no se ve.
- Optimización: preload + `fetchpriority=high` del hero, `preconnect` a fuentes/Unsplash, imágenes `loading="lazy"`, animaciones respetan `prefers-reduced-motion`. Bundle actual ≈ **JS 111 KB gzip · CSS 6.8 KB gzip**.

## 7. Changelog

### 2026-07-12
- **Entregable A:** creada `index.html` estática premium (AIDA, paleta de marca, header sticky, hero, servicios, beneficios, quiénes somos, FAQ, CTA, ubicaciones con mapas, WhatsApp flotante). Textos verbatim de `home.md`. Fotos originales muertas → reemplazadas por stock de Unsplash.
- **Entregable B:** reconstrucción completa como app **React + Vite + Tailwind v4 + framer-motion** en `hydrocell-app/`. Muy dinámica, AIDA, optimizada, orientada a la acción (reservar cita por WhatsApp). Hero a pantalla completa con **auto veloz en movimiento** como primera imagen. Contenido verbatim verificado en el bundle compilado.
- **Fix + tipografía (React):**
  - El header no-scrolleado era semitransparente (`bg-white/70`), dejando pasar el degradado oscuro del hero. Ahora es **opaco (`bg-white`)** al inicio y `bg-white/95` con blur al hacer scroll → el header ya no se ve "filtrado".
  - Tipografía **más elegante**: títulos ahora en **Fraunces** (serif); botones, nav, enlaces y etiquetas del footer pasados a **Inter** para mantener limpieza. Ajustado el tracking de títulos.
- Creado este `CLAUDE.md` con toda la documentación y esta convención de changelog.
- **Rediseño minimalista "menos IA" (React):** a petición del usuario. **Toda la tipografía a Inter** (se quitó Fraunces). Estética **plana + cuadrada**: radios 3–4px (sin píldoras), sin degradados ni sombras/glow, bordes hairline, un solo acento turquesa profundo `#0a8f8a`, fondo blanco + `paper` cálido. Reescritos todos los componentes (`ui.jsx`, `Header`, `Hero`, `Stats`, `Services`, `Benefits`, `About`, `Faq`, `CtaBand`, `Contact`, `Footer`, `WhatsAppFloat`) y el tema `index.css`. Hero: se mantiene el auto veloz pero sin tarjetas flotantes; beneficios en lista numerada 01–05 (sin emojis); CTA final como banda sólida turquesa (sin imagen). Contenido de `home.md` intacto (verbatim). Bundle: **CSS 4.98 KB gzip · JS 110 KB gzip**.
- Relacionado: el usuario pidió usar la herramienta **Claude Design** (`DesignSync` + skill `/design-sync`) para gestionar los componentes; el skill es de invocación manual del usuario. Aprobó crear/sincronizar una biblioteca de componentes; se completó el **2026-07-13** (ver changelog). Archivos de previsualización en `design-system/`.
- **Optimización móvil:** títulos principales más grandes y **centrados en móvil** (Hero, Servicios, Beneficios, Quiénes somos, FAQ, Contacto, CTA) usando `text-center sm:text-left` y `clamp()` con mínimo mayor; hero con botones apilados a ancho completo en móvil; stats centradas; padding vertical de secciones reducido en móvil (`py-20 sm:py-28`). Alto del header a `h-[76px]`.
- **WhatsApp + CTAs:** botón flotante de WhatsApp más grande (`w-16 h-16`) y en **verde WhatsApp `#25d366`**. Los botones de agendar (header, hero, card de servicios, banda CTA, contacto) llevan una **sacudida leve** periódica (`.cta-nudge`, keyframes en `index.css`, respeta `prefers-reduced-motion`).

### 2026-07-13
- **Páginas internas completas (6)** a partir de `pagina_web_original` (mirror HTTrack del sitio original). El contenido real se extrajo del JSON `server-landing-page-state` de `pagina_web_original/hydrocell.now.site/index.html` (clave `landingPage/subdomains/hydrocell` → `subPages`): **Quienes somos** (`/quienes-somos`), **Descarbonización** (`/descarbonizacion`), **Análisis de gases** (`/analisis-de-gases`), **Limpieza aceleración** (`/limpieza-aceleracion`), **Desinfección interna** (`/desinfeccion-interna`) y **Precios** (`/precios`). Todo el texto **verbatim** (incluye textos que venían dentro de bloques `codeSnippet` HTML del page builder: misión/visión, valores, tabla comparativa de emisiones, tabla de precios). Verificado en el bundle compilado (28/28 cadenas de control).
  - Contenido en `src/data/pages.js`; bloques visuales compartidos en `src/components/PageBlocks.jsx` (`PageHero`, `SplitSection`, `SectionHeading`, `NumberedList`, `FeatureGrid`, `DataTable`, `VideoEmbed` con carga al clic, `PageCta`), mismo sistema minimalista del home.
  - **Routing:** instalado `react-router-dom`; `App.jsx` con `BrowserRouter` + `ScrollManager`. Home movido a `src/pages/Home.jsx`.
  - **Nav:** Inicio · Quienes somos · Servicios (dropdown con las 4 páginas de servicio) · Precios · Contacto. Menú móvil con sección "Servicios" expandida. Footer con nav aplanada (`Link`).
  - **Enlaces internos:** los "Más información" de las cards de servicios y el CTA de About ahora apuntan a las rutas internas (antes iban a `hydrocell.now.site`, que redirige al builder).
  - **Imágenes:** las fotos originales de las subpáginas (cloudfront `d264tuzfk424fk...`) siguen devolviendo **404** (verificado) → stock de Unsplash verificado visualmente (motor `photo-1486262715619`, auto en movimiento `photo-1605559424843`, mecánico `photo-1619642751034`, lavado `photo-1607860108855`, Tesla `photo-1600661653561`) + se reutilizan las del home para coherencia; `image1.jpeg` (foto real) en el hero de Quienes somos. Los 2 PNG locales del mirror (`inigoappdata...`) son XML de error `BlobNotFound`, no imágenes.
  - **Videos de YouTube** del sitio original embebidos (fachada con miniatura + clic para cargar, `youtube-nocookie`): `2cvxutGLdBU` (Descarbonización) y `6tZRNGB5Iso` (Quienes somos).
  - La página **Precios** (original solo tenía un `codeSnippet`): tabla verbatim Febrero–Diciembre 2025, condiciones (referido, fidelidad, servicios incluidos, extras), teléfonos y 4 direcciones.
  - Nota: la página "Desinfección interna" original no tenía botón CTA final ni la de "Precios" botón alguno; no se inventó texto nuevo (regla de contenido).
  - Bundle: **JS 133.3 KB gzip · CSS 6.18 KB gzip**. `npm run lint` limpio. Rutas verificadas (200) con `vite preview` (fallback SPA).
- **Claude Design (DesignSync) — completado:** creado el proyecto **"Hydrocell — Sistema de diseño"** (`projectId 6786d407-7c62-4205-8b49-e016c77ee747`) en claude.ai/design y sincronizadas **11 tarjetas**: Fundamentos (Colores, Tipografía) y Componentes (Botones, Eyebrow+título, Tarjeta de servicio, Lista numerada, Tabla de datos, Grilla de tarjetas, Cabecera de página, Banda CTA, Header+nav). Fuentes locales en `design-system/{foundations,components}/*.html` (autocontenidas, con marcador `@dsCard`). Para actualizar: editar el HTML local y repetir `finalize_plan` → `write_files`.

### 2026-07-15
- **Fotos reales del cliente:** se agregó la carpeta `imagenes/` (11 fotos propias de Hydrocell). Se **copiaron a `hydrocell-app/public/`** y **reemplazaron todo el stock de Unsplash** en `content.js` y `pages.js`, mapeadas por su título de archivo:
  - Home/servicios: Descarbonización → `descarbonizacion_motores.png` · Limpieza aceleración → `limpieza_cuerpo_aceleracion.jpeg` · Análisis de gases → `analisis_gases.png` · Desinfección interna → `desinfeccion_interna.png` · Scanner → `servicio_scanner.png` · Beneficios ("¿Por qué elegir Hydrocell?") → `imagen_tecnico_hydrocell_reparando_maquina.jpeg`.
  - Páginas internas: Descarbonización hero/ideal → `imagen_varios_carros.jpg`, intro → `descarbonizacion_2.jpeg`, frecuencia limpieza → `descarbonizacion_motores.png`; Análisis de gases intro → `analisis_de_gases_2.jpeg`; Limpieza intro → `limpieza_cuerpo_aceleracion.jpeg`; Desinfección why → `desinfeccion_interna_vehiculo.jpg`, beneficios → `desinfeccion_interna.png`.
  - `image1.jpeg` (foto real ya existente) se mantiene en About y hero de Quienes somos. Eliminadas las const `q`/`IMG` sin uso (lint limpio). `ctaBand.img` (stock, ya no usado por el componente) quedó sin tocar.
- **Hero móvil:** en móvil se muestra la foto local `carro_hero.jpg` (`HERO_IMG_MOBILE`, `sm:hidden`); en escritorio se conserva el carro veloz de Unsplash (`hidden sm:block`).
- **Contacto:** la banda "¿Agendamos tu descarbonización?" (texto + botón WhatsApp) ahora va **antes** de la grilla de mapas (se movió de `mt-10` al final → `mb-10` arriba).
- **Servicios (home):** cada tarjeta lleva ahora un botón **"Agendar cita"** (WhatsApp) junto al "Más información", en una fila `flex-wrap`.
- **WhatsApp flotante más grande:** `w-16 h-16` → `w-[72px] h-[72px] sm:w-24 sm:h-24`; icono `w-9 h-9` → `w-11 h-11 sm:w-14 sm:h-14`.
- Build OK: **JS 133.14 KB gzip · CSS 6.24 KB gzip**. `npm run lint` limpio.
- **Contacto (orden):** el título "UBICACIONES" + subtítulo se movieron **debajo** de la banda "¿Agendamos tu descarbonización?" y **encima** de los mapas. El eyebrow "Contacto" queda solo arriba.
- **Typo:** "Luis Eduardo HIguita" → "Higuita" en la historia de Quienes somos (corrección aprobada por el usuario, excepción a la regla verbatim).
- **Footer — rectángulo blanco eliminado:** `logo.png` es un PNG de **paleta indexada SIN transparencia** (solo PLTE+IDAT, sin tRNS) → con `brightness-0 invert` sobre el footer oscuro se volvía una caja blanca. Reemplazado por un **wordmark de texto "HYDROCELL"** en blanco.
- **Análisis de gases — más imágenes:** se añadió `heroImg` (`/analisis_gases.png`, banda destacada bajo el hero) e `includedImg` (`/servicio_scanner.png`, imagen sobre la grilla "Servicios incluidos"). Ahora la página tiene 3 imágenes como las demás.
- **Nota (imágenes que "no cargaban"):** los archivos de `public/` son válidos (verificado magic bytes) y responden **HTTP 200** en build fresco; el síntoma se debía a un `npm run dev` iniciado **antes** de copiar las imágenes a `public/`. **Reiniciar el dev server** las carga. Vite en Windows: matar node antes de reconstruir si `dist/` queda bloqueado.
- **Ajustes por página (imágenes + CTAs):**
  - **Descarbonización:** la imagen destacada (1ª) pasó de `imagen_varios_carros.jpg` a `descarbonizacion_2.jpeg`; el intro quedó **sin imagen** (2ª posición vacía). `SplitSection` ahora renderiza **una sola columna centrada** (`max-w-3xl`) cuando no recibe `img`.
  - **Análisis de gases:** se quitó la imagen de la sección "Servicios incluidos" (`includedImg`); queda la banda destacada + la del intro.
  - **Limpieza aceleración:** CTA en el hero (`hero.cta` = "¡Solicita tu cita ahora!"); la última imagen (frequency) pasó a `descarbonizacion_2.jpeg`.
  - **Desinfección interna:** la 2ª imagen (`desinfeccion_interna.png`) se movió a **banda destacada bajo el header, sobre "El problema"**; se eliminó la sección `secondary` ("Desinfección Profunda de Cojinería y Tapicería" + subtítulo) y su texto se pasó como **subtítulo del PageHero** (3 líneas, sin perder verbatim); la sección de beneficios quedó en una sola columna; se agregó **CTA final** (`finalCta.cta` = "Reserva tu cita hoy"), que el original no tenía (aprobado por el usuario).
  - Todos los CTAs (hero, banda, PageCta) usan `WHATSAPP_URL`/`WHATSAPP_FLOAT` → **573147030001 (314 703 0001)**. Confirmado.
- **Máxima legibilidad (global):** subida la base tipográfica a `html { font-size: 112.5% }` (≈18px) en `index.css` → toda la tipografía y los espaciados definidos en `rem`/`clamp` escalan ~12.5%. `line-height` del body 1.6 → 1.65. Nav del header `gap-8 → gap-6` para que no se apriete con la letra mayor (el header sigue en `h-[76px]`, `scroll-padding-top` y `pt-[76px]` intactos). **Imágenes más grandes** (alturas en px no escalan solas): About `540→640` (lg), Benefits `520→620`, SplitSection/hero Quienes somos `420→540`, bandas destacadas de páginas `440→560` (sm), mapas de contacto `220→280`. Bundle sin cambios relevantes.
- **Homepage — carrusel de marcas + testimonios:**
  - `BrandsMarquee.jsx` (nuevo): sección **justo antes de Servicios** ("Más de 35 marcas han confiado en nosotros"). Carrusel infinito de **2 filas en direcciones opuestas** (CSS `@keyframes marquee-left/right` en `index.css`, pausa al hover, respeta `prefers-reduced-motion`, máscara de degradado en los bordes). **37 marcas** en `content.js` como `{ name, logo:null }`: por ahora se muestran como **wordmarks de texto** (no se dispusieron logos reales; ver nota). Si se agregan imágenes a `/public/marcas` y se rellena `logo`, el componente las renderiza en escala de grises con hover a color.
  - `Testimonials.jsx` (nuevo): sección en la zona de **Deseo** (tras About, antes de FAQ). 3 tarjetas (grilla con hairlines, 5 estrellas, avatar con iniciales en cuadro teal). Textos: los 2 de Ana María López y Juan José Yepes Posada **verbatim** + 1 inventado (Carlos Andrés Restrepo, Mazda 3), aprobado por el usuario.
  - Nota (logos de marcas): no fue posible obtener 37 logos reales de forma fiable (sin archivos locales; hotlinking externo poco fiable y el proyecto ya perdió imágenes externas). Entregado como **logo-wall tipográfico** (patrón legítimo) con swap a imágenes preparado.
- **Logos de marcas reales (37/37) — descarga automatizada:** `descarga_logos/` con venv + `descargar.py` (usa `requests`, User-Agent de navegador, delay 1–3 s, try/except por marca, progreso en consola). Fuentes **gratuitas y sin API key, sin scraping de buscadores** (que habría dado logos equivocados): **Simple Icons CDN** (28 marcas, SVG) + **Wikimedia Commons / Wikipedia enwiki** (9 restantes, SVG oficial con URLs curadas y verificadas). 4 fallaron con 429 (rate-limit temporal de Wikimedia) y se reintentaron con éxito. SVGs en `descarga_logos/logos_descargados/` → copiados a `hydrocell-app/public/marcas/*.svg`. `content.js`: `brands` ahora `{ name, logo:'/marcas/{slug}.svg' }`. Carrusel: `h-10 sm:h-12 w-auto object-contain`, **grayscale + opacity** uniforme (realce al hover), tamaño homogéneo. Verificado 200 en build.
  - **SVG en vez de PNG** (desviación intencional del prompt): mejor calidad, escalado perfecto y tamaño uniforme por CSS; funcionan igual en `<img>`. Rasterizar a PNG requeriría tooling extra (cairosvg) sin beneficio.
  - **Credenciales de Google del usuario:** se pegaron en el chat (client_secret) → **NO se usaron** (el método no requiere OAuth) y deben **rotarse/revocarse**. No se guardaron en el repo.
  - Revisar visualmente: **Alfa Romeo** usa el archivo `Alfa Romeo Giulia (2015) wordmark.svg` (única opción libre hallada); confirmar que se ve bien. **Mercedes-Benz** SVG pesa ~305 KB (detallado); se puede sustituir por uno más liviano si se desea.
- **Reordenamiento homepage:** `BrandsMarquee` (carrusel de marcas) se movió de "antes de Servicios" a **justo antes de Testimonials** (después de About), consolidando toda la prueba social (marcas + reseñas) en un solo bloque antes de FAQ/CTA. Orden actual: Hero → Stats → Services → Benefits → About → BrandsMarquee → Testimonials → Faq → CtaBand → Contact.
- **Deploy en Vercel:** creado `vercel.json` en la raíz (build/output apuntando a `hydrocell-app/`, rewrite SPA). Causa del problema: el `index.html` de la raíz del repo **no es la página del sitio** — es el índice autogenerado por HTTrack (herramienta usada para el mirror `pagina_web_original`) listando los "proyectos" locales (`hydrocell-app`, `pagina_web_original`). Vercel, sin config, construía la raíz y servía ese archivo. Repo en GitHub: `arturo200907/hydrocell-motors` (privado).
- **Favicon nuevo:** logo "HYDROCELL" (burbujas azul/verde, provisto por el usuario en `imagenes/favicon.jpg`). Procesado con Pillow: recorte del margen blanco sobrante + centrado en lienzo cuadrado (sin alterar el contenido del logo) → `hydrocell-app/public/favicon.png` (512×512) y `apple-touch-icon.png` (180×180). `index.html`: `<link rel="icon">` actualizado de `/logo.png` a `/favicon.png` + `<link rel="apple-touch-icon">` nuevo. `logo.png` se mantiene (lo sigue usando el Header como logo de marca, no es el favicon).
- **WhatsApp flotante — tamaño ajustado en escritorio:** `sm:w-24 sm:h-24` (96px) → `sm:w-20 sm:h-20` (80px), ícono `sm:w-14 sm:h-14` → `sm:w-12 sm:h-12`. Tamaño en móvil sin cambios (72px).
- **Fix ícono de WhatsApp:** el `WhatsappIcon` en `ui.jsx` usaba un path SVG hecho a mano con curvas mal formadas (el auricular se veía deformado, sobre todo al agrandar el botón flotante). Reemplazado por el glyph oficial verificado de **Simple Icons** (`cdn.simpleicons.org/whatsapp`, misma fuente que los logos de marcas). Verificado visualmente con Playwright (`npx playwright`, ya que `chromium-cli` no estaba disponible en este entorno): screenshot del botón confirma el logo correcto, sin errores de consola.
- **Stats actualizadas:** "2013 Año de fundación en Medellín" → **"+13 Años de experiencia"**; "5 Servicios especializados" → **"+14.000 Vehículos mejorados con nuestros servicios"**. "4 Ubicaciones en Colombia" sin cambios. `Stats.jsx`: `Counter` ahora acepta `prefix` (antepone "+") y formatea el número con `toLocaleString("es-CO")` (separador de miles "14.000").

### 2026-08-17
- **Dos sedes nuevas (6 en total):** agregadas a `locations` en `content.js`, con lo que aparecen automáticamente en los mapas de **Contacto** (home) y en la columna **Ubicaciones** del footer:
  - **EDS Primax, Medellín** — `Cra. 47 #64a-125`.
  - **Itagüí** — `Cra. 50A #45-46`.
- **Mapa con zoom opcional:** `Contact.jsx` → `mapSrc(q, zoom)` añade `&z=` solo si la sede trae `zoom`. Necesario porque la sede Primax se ubica **por coordenadas**: Google geocodifica mal `Cra. 47 #64a-125` (la manda al barrio Andalucía, interpretándola como "Cra. 47 #106-64"), así que el punto va fijo en `6.2599,-75.5588` — Carrera 47 entre calles 64 y 65, la cuadra que corresponde a esa nomenclatura. Las demás sedes siguen resolviéndose por dirección. **Pendiente:** confirmar con el negocio el pin exacto de la Primax (y si la dirección es de Medellín, que es lo que se asumió al no venir la ciudad).
- **Textos derivados actualizados:** stat "4 Ubicaciones en Colombia" → **6**; chip del hero "Medellín y Bogotá" → "Medellín, Itagüí y Bogotá"; subtítulo de Contacto y línea inferior del footer, igual. Ninguna de esas cadenas viene de `home.md` (verificado), así que no toca la regla verbatim.
- **Página Precios:** las 2 direcciones nuevas se añadieron a `p.addresses` en `pages.js` (la grilla pasa de 4 a 6 tarjetas) para que no quede desactualizada respecto a Contacto. Es una **adición**, no una edición del texto original del `codeSnippet`.
- Verificado: `npm run lint` (oxlint) limpio, `npm run build` OK (**JS 135.43 KB gzip · CSS 6.54 KB gzip**), los 6 mapas cargan con pin en escritorio (1440px) y móvil (390px), sin overflow horizontal, y la página `/precios` lista las 6 direcciones.
- **Nombres de las sedes nuevas + corrección de ciudad:** "EDS Primax, Medellín" → **Hydrocell Rionegro** y "Itagüí" → **Hydrocell del sur** (nombres dados por el negocio). El nombre destapó que `Cra. 47 #64a-125` **no es de Medellín sino de Rionegro** — por eso Google no la encontraba. Corregidas la dirección (`…, EDS Primax, Rionegro, Antioquia`) y el pin: `6.1627559,-75.3676006`, que es lo que Google resuelve para la EDS Primax de esa dirección (verificado: el mapa cae sobre la estación, en Carrera 47 con Calle 64). Actualizados también el chip del hero, el subtítulo de Contacto, el pie del footer y la dirección en la página Precios.
