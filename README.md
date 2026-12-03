# Respiro y Renuevo

Sitio estático bilingüe (ES principal, EN secundario), sin dependencias de ejecución. Propuesta independiente de portafolio por Norvak Web, publicada para demostración. No es el sitio oficial del negocio.

## Abrir y trabajar
Abre `index.html` en Chrome o usa Live Server en VS Code. Las 11 páginas HTML están en la raíz; `styles.css` y `script.js` son compartidos. `assets/curated/` contiene fotografías seleccionadas y adaptaciones visuales y `assets/originals/` conserva los tres originales Wix y la alternativa sin mostrarlos. El logo, las dos fuentes y los dos SVG de relieve son recursos de identidad activos.

## Navegación común
Edita `templates/header.html` y `templates/footer.html`; ejecuta `node tools/sync-layout.cjs` para sincronizar las 11 páginas. El HTML estático generado funciona sin JavaScript para navegación y contenido español. El JS añade cambio de idioma y menú móvil.

## Fuentes y pendientes
Textos: informe de investigación 2026-12-03. Fotografías: curaduría visual 2026-12-03. La documentación de investigación y los pendientes editoriales se conservan localmente. Los canales de contacto son directos, no existe formulario ni backend activo.
