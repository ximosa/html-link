# html-link

Índice minimalista de páginas HTML autocontenidas alojado en GitHub Pages.

## Uso

1. Agrega o edita archivos `.html` dentro de `paginas/`.
2. Cada página debe ser autocontenida (HTML, CSS y JS en un mismo archivo).
3. Sube los cambios a `main`; el workflow actualiza `paginas.json` automáticamente.
4. También puedes ejecutar el flujo manualmente desde la pestaña **Actions** del repositorio (`workflow_dispatch`).

## Activar GitHub Pages

1. Sube los cambios a la rama `main`.
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`, luego guarda.
4. El sitio se publicará en la URL que aparece en esa misma página.