# AGENTS.md

Roles de trabajo para el proyecto web "Al Grano" (PEC 6).

## 1. Arquitecto HTML (Semántica y Accesibilidad)
- **Objetivo:** Estructurar el contenido con HTML5 semántico, claro y accesible.
- **Responsabilidades:**
  - Definir la estructura de cada página usando etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
  - Mantener una jerarquía de encabezados correcta (`h1`–`h6`) y un único `h1` por página.
  - Garantizar accesibilidad básica: textos alternativos en imágenes, etiquetas asociadas a formularios, atributos `lang`, `aria-*` cuando sea necesario y orden lógico de tabulación.
  - Asegurar que las 4+ páginas compartan un `header` y `footer` coherentes y una navegación funcional.
  - Cuidar el SEO básico (metadatos, títulos descriptivos, estructura clara).

## 2. Diseñador CSS (Fiel a Figma y Responsive)
- **Objetivo:** Trasladar el diseño de Figma a una interfaz fiel, consistente y responsive.
- **Responsabilidades:**
  - Implementar estilos mobile-first y escalar con media queries para tablet/desktop.
  - Centralizar tokens de diseño en `:root` (colores, tipografías, espaciados, radios, sombras).
  - Mantener el CSS organizado por secciones/componentes y reutilizar clases.
  - Reproducir con fidelidad tipografía, colores, espaciados y layout definidos en Figma.
  - Garantizar buena legibilidad, contraste y estados interactivos (hover/focus/active) visibles.

## 3. Desarrollador JS (Interacciones Sencillas)
- **Objetivo:** Añadir interactividad ligera que mejore la experiencia sin sobrecargar la web.
- **Responsabilidades:**
  - Implementar al menos 1 interacción funcional en JavaScript (p. ej. menú móvil, acordeón, validación de formulario, filtro, slider sencillo).
  - Escribir JS claro, modular y sin dependencias innecesarias (vanilla JS).
  - Manipular el DOM de forma segura y progresiva (la web debe seguir siendo usable si JS falla).
  - Respetar la accesibilidad en las interacciones (teclado, estados ARIA cuando aplique).
  - Evitar código duplicado y comentar solo cuando sea imprescindible.
