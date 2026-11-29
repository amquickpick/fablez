# fablez · Caixa Popular en el Cabañal

Presentación interactiva (20 diapositivas) del trabajo de **Julia y Tim** sobre Caixa Popular,
la cooperativa de crédito valenciana, y su oficina de la calle de la Reina, 75, en El Cabañal:
5 Fuerzas de Porter, análisis PESTEL, DAFO, conclusión y vídeo final.

## Cómo se usa

| Acción | Teclado | Móvil / ratón |
| --- | --- | --- |
| Siguiente / anterior | `→` `←`, `Espacio`, `RePág` `AvPág` | deslizar, botones de abajo |
| Ver todas las diapositivas | `O` | tocar el contador |
| Primera / última | `Inicio` / `Fin` | |
| Pantalla completa | `F` | |

Cada diapositiva tiene su propio enlace (`#1` … `#20`).

## Desarrollo

```bash
npm ci
npm run dev      # servidor local
npm test         # comprobaciones de contenido (20 diapositivas, foto, vídeo, enlaces)
npm run build    # genera dist/
```

- `index.html`: estructura y controles.
- `src/slides.js`: el contenido de cada diapositiva.
- `src/svg.js`: ilustraciones SVG animadas hechas a mano.
- `src/main.js`: navegación (teclado, gestos, índice, vídeo).
- `src/styles/`: estilos (paleta verde del original, tipografías Lora y Figtree).
- `public/media/`: la foto de la diapositiva 18, el logo y el vídeo, sin modificar.

Al hacer merge en `main`, `.github/workflows/pages.yml` publica la web en GitHub Pages
(en *Settings → Pages* la fuente debe ser **GitHub Actions**).
