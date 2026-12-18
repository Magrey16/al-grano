# SKILLS.md

Reglas técnicas del proyecto.

## HTML
- Usar **HTML5 semántico** (`header`, `nav`, `main`, `section`, `article`, `footer`, etc.).
- Incluir `<!DOCTYPE html>`, atributo `lang="es"` y metadatos básicos (`charset`, `viewport`, `description`).
- Mantener jerarquía de encabezados correcta y un solo `h1` por página.
- Accesibilidad mínima: `alt` en imágenes, `label` en formularios, enlaces/botones con texto claro, foco visible.
- Estructura consistente entre páginas (mismo `header` y `footer`).

## CSS
- **Mobile-first**: estilos base para móvil y mejoras progresivas con `@media`.
- Organizar el CSS por bloques (base/reset, layout, componentes, utilidades, responsive).
- Definir y reutilizar **variables en `:root`** para colores, tipografías, espaciados y otros tokens.
- Diseño **responsive** para móvil, tablet y escritorio.
- Evitar estilos inline; priorizar clases reutilizables y nomenclatura clara.
- Mantener fidelidad visual con el diseño de Figma.

## JavaScript
- Usar **vanilla JS** (sin frameworks) para interacciones sencillas.
- Incluir **al menos 1 interacción** funcional (ej.: menú hamburguesa, validación de formulario, tabs, acordeón).
- Cargar el script con `defer` y mantener el código separado en `js/`.
- No romper la navegación ni el contenido si JS no está disponible.

## Estructura del sitio
- **Mínimo 4 páginas** HTML navegables.
- **Header y footer compartidos** en todas las páginas.
- Navegación clara entre páginas (enlaces relativos).
- Recursos organizados en carpetas: `css/`, `js/`, `assets/` (imágenes, fuentes, etc.).

## Calidad y entrega
- Código limpio, indentado y consistente.
- Comprobar que no haya enlaces rotos ni errores en consola.
- Probar el responsive en anchos móvil, tablet y escritorio.
- Documentar en `README.md` los prompts, cambios manuales y la comparativa solicitada.
