# Al Grano — Proyecto Web con IA (PEC 6)

Segunda versión completa del sitio web **Al Grano**, desarrollada en el marco de la **PEC 6: Proyecto con IA** de la asignatura Diseño Web (CEI).

## Descripción
**Al Grano** es un sitio web informativo y editorial dedicado a la cultura del café: sus diferentes tipos y preparaciones, el proceso de producción, los beneficios para la salud y un canal de contacto. El objetivo de esta versión es construir una web completa, navegable y responsive apoyándome en herramientas de inteligencia artificial, partiendo del diseño visual realizado previamente en Figma (PEC 3), para compararla críticamente con el desarrollo manual.

- **Público objetivo:** Amantes del café, personas curiosas por conocer su origen, preparación y propiedades, y usuarios que buscan una experiencia visual limpia y clara.

## Enlace a Figma
- (https://www.figma.com/design/36Ge33UnOJAXmFZRUjRy5U/AlGranoia?node-id=0-1&p=f&t=i6o6FBBYY7n3KynH-0)

## Herramientas utilizadas
- **OpenCode** en Visual Studio Code (modelos empleados: `Gemini 4 Hydrogen`, `Gemini 3.8 Flash` y `Big Pickle`).
- **HTML5** semántico.
- **CSS3** (variables `:root`, diseño responsive y animaciones).
- **JavaScript** (vanilla, sin librerías externas).
- **Git / GitHub** (control de versiones con `.gitignore` y `.gitattributes`).
- **Figma** (prototipos y referencias visuales de la PEC 3).
- **Live Server** (extensión de VS Code para previsualización en local).

## Estructura del proyecto
```text
al-grano/
├── index.html
├── tipos.html
├── produccion.html
├── beneficios.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── portada-home.png
│   │   ├── americano-tipo1.png
│   │   ├── mocca-tipo1.png
│   │   ├── irlandes-tipo1.png
│   │   ├── ristretto-tipo1.png
│   │   ├── produccion1.png
│   │   ├── produccion2.png
│   │   ├── beneficios1.png
│   │   ├── beneficios2.png
│   │   └── contacto.png
│   └── prototipos/
│       ├── pantalla-inicio.png
│       ├── pantalla-tipos de cafe.png
│       ├── pantalla-produccion.png
│       ├── pantalla-beneficios-del-cafe.png
│       └── pantalla-contacto.png
├── .gitignore
├── .gitattributes
├── AGENTS.md
├── SKILLS.md
├── PLAN.md
└── README.md

Páginas del sitio
index.html — Página de inicio con presentación de la marca, hero principal, bloques destacados y navegación general.

tipos.html — Catálogo de variedades y preparaciones de café (Americano, Mocca, Irlandés y Ristretto).

produccion.html — Información sobre el proceso y las etapas de producción del café.

beneficios.html — Principales beneficios y propiedades del café.

contacto.html — Página de contacto con formulario y validación en cliente.

Documentación del proceso
Prompts utilizados (OpenCode)
Configuración inicial y documentación (AGENTS.md, SKILLS.md, PLAN.md, README.md, Git):

Se solicitó crear primero los archivos de configuración de Git (.gitignore y .gitattributes) y los archivos Markdown de planificación, roles de agentes y reglas técnicas antes de maquetar.

Resultado / decisión: Se estableció una base ordenada y documentada para mantener la coherencia durante todo el proyecto.

Maquetación de index.html, beneficios.html, tipos.html, produccion.html y contacto.html:

Se le proporcionó a OpenCode la ruta a cada prototipo en assets/prototipos/ junto con las rutas reales de assets/images/, pidiendo respetar AGENTS.md, SKILLS.md, HTML5 semántico, diseño responsive y actualización de PLAN.md.

Resultado / decisión: Inicialmente el modelo Big Pickle no admitía lectura de imágenes, por lo que se cambió a un modelo multimodal (Gemini 4 Hydrogen) para interpretar los prototipos de Figma.

Animaciones, pantalla de carga, Open Graph y favicon:

Se solicitó implementar animaciones al hacer scroll (IntersectionObserver), microinteracciones suaves, un preloader temático, etiquetas Open Graph / Twitter Card personalizadas en cada página y el favicon con assets/images/logo.png.

Resultado / decisión: Al alcanzar el límite diario de peticiones gratuitas en los modelos de Google, se completaron los ajustes finales de código, metadatos y favicon con Big Pickle mediante prompts directos y específicos.

Cambios manuales realizados
Organización y preparación de la estructura de carpetas (assets/images/ y assets/prototipos/) y exportación de imágenes desde Figma.

Revisión visual de cada página en el navegador mediante Live Server para comprobar la fidelidad con el diseño, el comportamiento responsive y las animaciones.

Corrección de rutas de imágenes (ajuste de assets/img/ a la ruta real assets/images/).

Cambio y gestión de modelos dentro de OpenCode según soporte multimodal y límites de uso diario.

Verificación de la inclusión de metadatos Open Graph, favicon en las 5 páginas HTML y actualización del historial de Git.

Interacción JavaScript implementada
Funcionalidades:

Menú hamburguesa responsive para navegación en dispositivos móviles.

Validación básica del formulario de contacto (comprobación de campos obligatorios y feedback en pantalla sin recargar).

Animaciones de aparición al hacer scroll (Scroll Reveal) usando IntersectionObserver y cambios suaves en el header al hacer scroll.

Pantalla de carga (preloader) con desaparición suave (fade-out) y respeto a la preferencia prefers-reduced-motion.

Archivo: js/main.js (enlazado en las 5 páginas HTML).

Comparación con el proyecto manual
1. ¿Qué ha sido más rápido con IA?
Generar la estructura base de las 5 páginas HTML, organizar las variables CSS y media queries del diseño responsive, añadir metadatos repetitivos (Open Graph, Twitter Card y favicon en todos los archivos) y programar interacciones estándar en JavaScript como el menú móvil o las animaciones con IntersectionObserver.

2. ¿Qué ha sido más difícil de controlar?
Lograr que la IA respetara con precisión milimétrica los detalles visuales del diseño de Figma (espaciados exactos, proporciones y jerarquía), además de las limitaciones técnicas de los modelos (como los que no admiten imágenes o los límites de cuota diaria).

3. ¿Qué partes del código has tenido que corregir o supervisar?
Hubo que revisar y corregir rutas de carpetas de imágenes (assets/images/ en lugar de assets/img/), asegurarse de que OpenCode no omitiera peticiones cuando se le pedían varias tareas a la vez (como ocurrió con los metadatos Open Graph), y comprobar visualmente cada pantalla en Live Server.

4. ¿Qué resultado visual es más fiel al diseño de la PEC 3?
El proyecto manual ofrece un control más directo y fiel sobre cada píxel, margen y detalle exacto del diseño en Figma. El proyecto con IA consigue un resultado muy limpio, coherente y rápido de prototipar, pero requiere iteraciones y revisiones manuales para acercarse al diseño original.

5. ¿Qué has aprendido al comparar ambos procesos?
Que la IA es una herramienta muy potente para acelerar el trabajo repetitivo y estructurar el proyecto, pero no sustituye el criterio de diseño ni la revisión técnica. Trabajar con archivos de contexto (AGENTS.md, SKILLS.md, PLAN.md) y dividir los prompts por pasos pequeños y claros mejora mucho la calidad del resultado final.

Cómo ver el proyecto
Descarga o clona el repositorio desde GitHub.

Abre la carpeta al-grano en Visual Studio Code.

Haz clic derecho en index.html y selecciona Open with Live Server (o ábrelo directamente en tu navegador).

Nota para GitHub Pages: Cuando el sitio esté publicado, actualiza las URLs provisionales https://github.com/Magrey16/al-grano en las etiquetas og:url y og:image de los archivos HTML por la URL definitiva del repositorio publicado.

Autor
Nombre: Magrey Tousaintte

Asignatura / Curso: Diseño Web — CEI Sevilla (2025/2026)

Fecha: Diciembre 2026