# Respiro y Renuevo

## Origen y créditos / Origin & credits

**Respiro y Renuevo es una creación de Lillian Robert Pellot (Lilly), su fundadora.** El concepto original, la misión, los valores, las experiencias y la identidad del proyecto provienen de ella y de Respiro y Renuevo.

**Norvak Web** reconstruye su presencia digital desde una perspectiva de diseño y desarrollo web propia, respetando la esencia del proyecto original. Esta versión es una propuesta independiente de portafolio, no el sitio oficial del negocio ni una creación de su concepto de bienestar por Norvak Web.

**English:** Respiro y Renuevo was conceived and founded by Lillian Robert Pellot. The original concept, mission, values, experiences and brand identity originate with her and Respiro y Renuevo. Norvak Web is responsible for this independent website redesign and development, not for creating the wellness project itself.

Sitio original / Original website: https://www.respiroyrenuevo.com/

## Proyecto web
Sitio estático bilingüe (ES principal, EN secundario), sin dependencias de ejecución.

## Abrir y trabajar
Abre `index.html` en Chrome o usa Live Server en VS Code. Las 11 páginas HTML están en la raíz; `styles.css` y `script.js` son compartidos. `assets/curated/` contiene fotografías seleccionadas y adaptaciones visuales y `assets/originals/` conserva los tres originales Wix sin mostrarlos. Las copias JPG idénticas retiradas en Asset Cleanup C2 se documentan abajo. El logo, las dos fuentes y los dos SVG de relieve son recursos de identidad activos.

## Navegación común
Edita `templates/header.html` y `templates/footer.html`; ejecuta `node tools/sync-layout.cjs` para sincronizar las 11 páginas. El HTML estático generado funciona sin JavaScript para navegación y contenido español. El JS añade cambio de idioma y menú móvil.

## Fuentes y pendientes
Textos: informe de investigación 2026-12-03. Fotografías: curaduría visual 2026-12-03. La documentación de investigación y los pendientes editoriales se conservan localmente. Los canales de contacto son directos, no existe formulario ni backend activo.

## Archivo fotográfico / Asset Cleanup C2

Se conservan los originales de Wix y las versiones WebP activas. Las siguientes tres copias JPG se retiraron de la versión actual por ser idénticas byte por byte (SHA-256 verificado):

| Copia retirada | Original conservado | Bytes |
|---|---|---:|
| `assets/curated/inicio-bosque-hero.jpg` | `assets/originals/wix-hero-naturaleza.jpg` | 5,456,487 |
| `assets/curated/privadas-yoga-retiro-privado.jpg` | `assets/originals/wix-yoga-retiro-privado.jpg` | 5,501,023 |
| `assets/originals/alt-naturaleza-follaje-tropical.jpg` | `assets/originals/wix-pxl-20260405.jpg` | 3,851,889 |

Total de copias redundantes: 14,809,399 bytes. Se conserva un respaldo verificado fuera del repositorio y el historial del commit `6d42e1d857ffef0c816fd12b816194423e89dcb9`. Los WebP `assets/curated/inicio-bosque-hero.webp` y `assets/curated/privadas-yoga-retiro-privado.webp` permanecen activos. No se modifican las páginas, los estilos ni el JavaScript. Este ahorro corresponde al árbol de archivos actual, no al tamaño del historial Git.
