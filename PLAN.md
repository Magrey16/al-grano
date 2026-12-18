# PLAN.md

Plan de trabajo y seguimiento de la PEC 6.

## Estado
- [ ] Pendiente
- [x] Completado

## Tareas

### 1. Preparación y documentación
- [x] Crear `.gitignore` para proyecto web (node_modules, .DS_Store, Thumbs.db, etc.)
- [x] Crear `.gitattributes` para normalizar archivos de texto/binarios
- [x] Crear `AGENTS.md` con roles (Arquitecto HTML, Diseñador CSS, Desarrollador JS)
- [x] Crear `SKILLS.md` con reglas técnicas del proyecto
- [x] Crear `PLAN.md` con checklist de tareas
- [x] Crear `README.md` con plantilla de documentación de la PEC

### 2. Definición del proyecto
- [x] Confirmar tema de la web (landing page sobre el café)
- [ ] Añadir enlace de Figma en `README.md`
- [x] Revisar/recolectar assets (imágenes, iconos, tipografías) en `assets/`

### 3. Maquetación HTML (Arquitecto HTML)
- [x] Crear base de `index.html` con estructura semántica completa
- [x] Añadir `header` con navegación a las 5 páginas y `footer` compartido en `index.html`
- [x] Replicar estructura común (header/footer) en páginas secundarias
- [x] Revisar/crear contenido de páginas secundarias (mínimo 4 páginas navegables en total)
- [x] Verificar navegación, jerarquía de encabezados y accesibilidad básica

### 4. Estilos CSS (Diseñador CSS)
- [x] Crear `css/styles.css` con reset básico y variables `:root` (colores y tipografías)
- [x] Aplicar estilos base mobile-first
- [x] Maquetar componentes compartidos (header y footer)
- [x] Maquetar componentes de contenido de `index.html` (hero, tarjetas, bloque destacado)
- [x] Adaptar diseño responsive (tablet/desktop) para la home
- [x] Ajustar `index.html` para mayor fidelidad con la referencia `pantalla-inicio` (estructura y espaciados)
- [x] Refinar `index.html`/`styles.css` usando la referencia de `assets/prototipos/pantalla-inicio.png` (proporciones, tipografía, espaciados y layout)
- [x] Reconstruir `index.html` y `css/styles.css` fielmente a `assets/prototipos/pantalla-inicio.png` (header, hero full-bleed con badge y CTAs, sección Filosofía & Pureza en 2 columnas, 4 tarjetas métricas y footer claro)
- [x] Maquetar y estilar `beneficios.html` según `pantalla-beneficios-del-cafe.png`
- [x] Maquetar y estilar `tipos.html` según `pantalla-tipos de cafe.png`
- [x] Maquetar y estilar `produccion.html` según `pantalla-produccion.png`
- [x] Maquetar y estilar `contacto.html` según `pantalla-contacto.png`

### 5. Interactividad JS (Desarrollador JS)
- [x] Definir la interacción principal (mínimo 1)
- [x] Implementar la interacción en `js/` (menú responsive accesible y validación de formulario de contacto)
- [x] Probar accesibilidad básica de la interacción (teclado/foco/estados)

### 6. Revisión y entrega
- [ ] Revisar enlaces rotos y errores en consola
- [ ] Probar responsive en móvil, tablet y escritorio
- [ ] Documentar prompts usados en `README.md`
- [ ] Documentar cambios manuales en `README.md`
- [ ] Responder las 5 preguntas de comparación con el proyecto manual
- [ ] Revisión final y entrega

## Historial de cambios
- **2026-12-17:** Creación inicial de archivos de documentación y configuración (`.gitignore`, `.gitattributes`, `AGENTS.md`, `SKILLS.md`, `PLAN.md`, `README.md`).
- **2026-12-17:** Creada la base visual de la web: `css/styles.css` (reset, variables `:root`, estilos mobile-first de header/footer y componentes base) e `index.html` completo enlazado al CSS con navegación a 5 páginas y estructura semántica.
- **2026-12-17:** Maquetada la home (`index.html`) con mayor fidelidad a la referencia `assets/images/pantalla-inicio.png`: hero en dos columnas, tarjetas con imagen/enlace, bloque destacado con imagen y ajustes responsive de espaciado en `css/styles.css`.
- **2026-12-17:** Ajuste fino de la home según `assets/prototipos/pantalla-inicio.png` (1440x1563): reescalado de contenedor/espaciados, tipografía del hero, tarjetas sin borde tipo editorial y bloque destacado oscuro en dos columnas con imagen.
- **2026-12-17:** Maquetación fiel de `index.html` y `css/styles.css` siguiendo `assets/prototipos/pantalla-inicio.png`: header crema con marca `Al grano` y 4 enlaces, hero full-bleed con `portada-home.png`, badge `Tueste artesanal fresco`, titular serif, 2 CTAs tipo píldora, sección `Filosofía & Pureza` a 2 columnas con divisor y 4 tarjetas de métricas, y footer claro en una fila.
- **2026-12-18:** Maquetación de `beneficios.html`, estilos en `css/styles.css` y menú móvil en `js/main.js` siguiendo `assets/prototipos/pantalla-beneficios-del-cafe.png`.
  - **Prompt usado:** "Actúa siguiendo estrictamente las reglas de `AGENTS.md` y `SKILLS.md`. Necesito que crees/rehagas la página de beneficios (`beneficios.html`) y añadas los estilos necesarios en `css/styles.css` basándote en el diseño real de mi prototipo de Figma que está en: `assets/prototipos/pantalla-beneficios-del-cafe.png`..."
  - **Archivos modificados:** `beneficios.html`, `css/styles.css`, `js/main.js`, `PLAN.md`.
  - **Cambios en `beneficios.html`:** Estructura HTML5 semántica con header y footer idénticos a `index.html` (marcando `Beneficios del café` como enlace activo con `is-active` y `aria-current="page"`), botón hamburguesa accesible para móvil, sección introductoria (`ESPECIALIDAD · SALUD · EVIDENCIA`, `h1` `Beneficios de café`, divisor con punto central y dos párrafos informativos), sección `Noticias` (`ARTÍCULOS Y DIVULGACIÓN CIENTÍFICA`) con grid de 3 tarjetas (`beneficios1.png`, `beneficios2.png` y tarjeta editorial de cita `DIGESTIÓN & PH`), y carga de `js/main.js` con `defer`.
  - **Cambios en `css/styles.css`:** Añadidos estilos para el botón hamburguesa responsive (`.header-top`, `.nav-toggle`, `.js-nav-ready`) y para toda la página de beneficios (`.benefits-page`, `.benefits-intro`, `.benefits-divider`, `.benefits-copy`, `.benefits-news`, `.news-grid`, `.news-card`, `.news-quote-card` y media queries para 768px y 1024px) reutilizando las variables `:root`.
- **2026-12-18:** Maquetación de `tipos.html` y estilos en `css/styles.css` siguiendo `assets/prototipos/pantalla-tipos de cafe.png`.
  - **Prompt usado:** "Actúa siguiendo estrictamente las reglas de `AGENTS.md` y `SKILLS.md`. Necesito que crees/rehagas la página de tipos de café (`tipos.html`) y añadas los estilos necesarios en `css/styles.css` basándote en el diseño real de mi prototipo de Figma que está en: `assets/prototipos/pantalla-tipos de cafe.png`..."
  - **Archivos modificados:** `tipos.html`, `css/styles.css`, `PLAN.md`.
  - **Cambios en `tipos.html`:** Estructura HTML5 semántica con header y footer compartidos (marcando `Tipos de café` como activo con `is-active` y `aria-current="page"`), cabecera centrada con `h1` `Tipos de café`, barra roja de acento y subtítulo, catálogo de 4 tarjetas (`Café ristretto`, `Café mocca`, `Café irlandes`, `Café americano`) con imágenes `ristretto-tipo1.png`, `mocca-tipo1.png`, `irlandes-tipo1.png` y `americano-tipo1.png`, badges superiores/volumen, especificaciones (`dl` con puntos de intensidad accesibles, notas de cata y temperatura ideal), pie de tarjeta con maridaje/etiqueta y enlace a `js/main.js` con `defer`.
  - **Cambios en `css/styles.css`:** Añadidos estilos para `.types-page`, `.types-intro`, `.types-accent-bar`, `.coffee-grid` (1 col móvil, 2 cols tablet, 3 cols escritorio centrando la 4.ª tarjeta en la columna central), `.coffee-card`, `.coffee-media`, `.coffee-badge`, `.coffee-volume`, `.coffee-specs`, `.intensity-dots` y `.coffee-card-footer`.
- **2026-12-18:** Maquetación de `produccion.html` y estilos en `css/styles.css` siguiendo `assets/prototipos/pantalla-produccion.png`.
  - **Prompt usado:** "Actúa siguiendo estrictamente las reglas de `AGENTS.md` y `SKILLS.md`. Necesito que crees/rehagas la página de producción (`produccion.html`) y añadas los estilos necesarios en `css/styles.css` basándote en el diseño real de mi prototipo de Figma que está en: `assets/prototipos/pantalla-produccion.png`..."
  - **Archivos modificados:** `produccion.html`, `css/styles.css`, `PLAN.md`.
  - **Cambios en `produccion.html`:** Estructura HTML5 semántica con header y footer compartidos (marcando `Producción` como activo con `is-active` y `aria-current="page"`), cabecera con píldora `DEL CAMPO A LA TAZA`, `h1` `Producción`, subtítulo y tira de 3 métricas (`+88 Puntaje SCA`, `10.5% Humedad óptima`, `100% Origen trazable`), dos bloques alternados en zig-zag (`Fase 01 — Cosecha & Beneficio` con `produccion1.png` y `Fase 02 — Tueste & Empaque` con `produccion2.png`), pies de foto sobre degradado oscuro y enlace a `js/main.js` con `defer`.
  - **Cambios en `css/styles.css`:** Añadidos estilos para `.production-page`, `.production-intro`, `.production-pill`, `.production-metrics` (con divisores verticales en tablet/escritorio), `.production-phases`, `.production-phase` (grid de 2 columnas en escritorio con inversión de orden en `.is-reversed`), `.phase-eyebrow`, `.phase-highlights` y `.phase-media` con degradado y `.phase-caption`.
- **2026-12-18:** Maquetación de `contacto.html`, estilos en `css/styles.css` y validación de formulario en `js/main.js` siguiendo `assets/prototipos/pantalla-contacto.png`.
  - **Prompt usado:** "Actúa siguiendo estrictamente las reglas de `AGENTS.md` y `SKILLS.md`. Necesito que crees/rehagas la página de contacto (`contacto.html`), añadas los estilos necesarios en `css/styles.css` y una validación básica en `js/main.js` basándote en el diseño real de mi prototipo de Figma que está en: `assets/prototipos/pantalla-contacto.png`..."
  - **Archivos modificados:** `contacto.html`, `css/styles.css`, `js/main.js`, `PLAN.md`.
  - **Cambios en `contacto.html`:** Estructura HTML5 semántica con header y footer compartidos (marcando `Contacto` como activo con `is-active` y `aria-current="page"`), cabecera crema (`h1` `Contacto`, subtítulo y lema destacado `Un café y hablamos.`), bloque en 2 columnas en escritorio (`.contact-grid`): tarjeta de formulario a la izquierda (`Escríbenos`, campos para email, asunto y mensaje con etiquetas asociadas `label for`, mensaje de feedback accesible `role="status"` y botón `Enviar`) y tarjeta de información a la derecha (`assets/images/contacto.png` con badge `Tostaduría & Bar de Café`, titular sobre imagen y datos de Dirección física, Horarios de cata/barra y Teléfono & WhatsApp con iconos SVG).
  - **Cambios en `css/styles.css`:** Añadidos estilos para `.contact-page`, `.contact-intro`, `.contact-tagline`, `.contact-section`, `.contact-grid`, `.contact-form-card`, `.contact-form`, `.form-group`, `.btn-submit`, `.form-feedback` (estados `.is-error` y `.is-success`), `.contact-info-card`, `.contact-media`, `.contact-media-badge`, `.contact-details` y `.contact-icon`.
  - **Cambios en `js/main.js`:** Añadida lógica de validación accesible en cliente para el formulario `#contact-form`: comprobación de formato de email con regex, campos obligatorios no vacíos, marcado visual con `.is-invalid`, foco automático en el campo erróneo y mensajes dinámicos de éxito o error en `#contact-feedback` sin recargar la página.
- **2026-12-18:** Animaciones sutiles y microinteracciones en todo el sitio (`index.html`, `tipos.html`, `produccion.html`, `beneficios.html`, `contacto.html`).
  - **Prompt usado:** "Actúa siguiendo las reglas de `AGENTS.md` y `SKILLS.md`. Quiero añadir animaciones sutiles, fluidas y modernas con JavaScript (`js/main.js`) y CSS (`css/styles.css`) a todo el sitio web, manteniendo la coherencia visual y el rendimiento..."
  - **Archivos modificados:** `css/styles.css`, `js/main.js`, `PLAN.md`.
  - **Cambios en `css/styles.css`:** Nuevas variables `--reveal-duration`, `--reveal-delay-step`, `--reveal-distance` y `--preloader-fade`; clases `.reveal` / `.is-visible` / `.reveal-stagger` (fade-in + desplazamiento vertical con escalonado por `nth-child`), `.site-header.is-scrolled` (fondo semitransparente + sombra + blur al hacer scroll), zoom suave de imágenes en hover (`.news-card`, `.coffee-card`, `.production-phase` y `.contact-info-card`) y bloque `@media (prefers-reduced-motion: reduce)` que desactiva animaciones/transiciones.
  - **Cambios en `js/main.js`:** `IntersectionObserver` sin librerías para revelar secciones, tarjetas, textos e imágenes; clases añadidas dinámicamente con fallback que revela todo a los 2,5 s; actualización de `.is-scrolled` en el header con listener `passive`; todo omitido si `prefers-reduced-motion` está activo o si el navegador no soporta `IntersectionObserver` (nada queda con `opacity: 0` si JS falla).
- **2026-12-18:** Preloader temático y metaetiquetas Open Graph/Twitter Card en las 5 páginas.
  - **Prompt usado:** "Actúa siguiendo las reglas de `AGENTS.md` y `SKILLS.md`. Necesito añadir dos mejoras finales en todo mi sitio web: 1. Pantalla de carga (Preloader) acorde a la página... 2. Etiquetas Open Graph (y meta SEO básicas) para compartir en redes... Actualiza `PLAN.md` registrando estas mejoras..."
  - **Archivos modificados:** `index.html`, `tipos.html`, `produccion.html`, `beneficios.html`, `contacto.html`, `css/styles.css`, `js/main.js`, `PLAN.md`.
  - **Cambios en HTML:** Bloque `.preloader` (logo `assets/images/logo.png`, etiqueta `AL GRANO` y barra de progreso animada) justo después de `<body>` en las 5 páginas; metaetiquetas `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`, `og:locale` y `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` personalizadas por página, con URL base provisional `https://tusitio.github.io/al-grano/` e imágenes representativas de `assets/images/`.
  - **Cambios en `css/styles.css`:** Estilos del preloader (`.preloader`, `.preloader-content`, `.preloader-logo`, `.preloader-label`, `.preloader-track`, `.is-hidden`) con animación CSS de seguridad que lo oculta solo incluso si falla el JS, respetando `prefers-reduced-motion`.
  - **Cambios en `js/main.js`:** Constante `PRELOADER_MAX_WAIT = 1800` (ms), ocultado suave con `window.load` + retardo de 250 ms y tiempo máximo de seguridad; se marcan `aria-hidden="true"` y `.is-hidden` al ocultarse.
- **2026-12-18:** Ajuste final de las metaetiquetas Open Graph/Twitter Card en las 5 páginas según la revisión solicitada.
  - **Prompt usado:** "Solo te falta añadir las etiquetas Open Graph y Twitter Card en el `<head>` de mis 5 páginas HTML... Cuándo termines, muéstrame las líneas que añadiste en `index.html` para comprobar que quedaron bien, y actualiza `PLAN.md`."
  - **Archivos modificados:** `index.html`, `tipos.html`, `produccion.html`, `beneficios.html`, `contacto.html`, `PLAN.md`.
  - **Cambios en HTML:** Verificado el bloque completo de metadatos en los 5 `<head>` (`description`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`, `og:locale`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) sin borrar nada existente; `og:url` de `index.html` ajustado a `https://tusitio.github.io/al-grano/index.html`; `og:site_name` unificado como `Al Grano` en las 5 páginas; `og:image` y `twitter:image` de `tipos.html` cambiados a `assets/images/americano-tipo1.png` (el resto de imágenes ya coincidían con la referencia).
- **2026-12-18:** Favicon añadido en las 5 páginas HTML.
  - **Prompt usado:** "Añade el favicon usando mi imagen `assets/images/logo.png` en el `<head>` de mis 5 páginas HTML (`index.html`, `tipos.html`, `produccion.html`, `beneficios.html`, `contacto.html`) para que salga en la pestaña del navegador. Usa la etiqueta `<link rel="icon" type="image/png" href="assets/images/logo.png">` y añade también `apple-touch-icon` con la misma ruta. Actualiza `PLAN.md` con este cambio."
  - **Archivos modificados:** `index.html`, `tipos.html`, `produccion.html`, `beneficios.html`, `contacto.html`, `PLAN.md`.
  - **Cambios en HTML:** Añadidas justo después de `<link rel="stylesheet" href="css/styles.css">` las etiquetas `<link rel="icon" type="image/png" href="assets/images/logo.png">` y `<link rel="apple-touch-icon" href="assets/images/logo.png">` en los 5 `<head>`, sin borrar metadatos existentes.
