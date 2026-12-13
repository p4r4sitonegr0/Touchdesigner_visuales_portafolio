# Visuales en TouchDesigner

Portafolio de filtros, geometría y generativos en tiempo real hechos en TouchDesigner.

**Ver el sitio:** https://parasitonegr0.github.io/Touchdesigner_visuales_portafolio/

## Contenido

Cada visual vive en `visuals.json` (título, descripción, etiquetas, video y `.tox` opcional).
Los videos van en `assets/` y los componentes `.tox` descargables en `tox/`.

## Cómo agregar un visual

1. Exporta un clip corto (5–10 s, loop, 1280×720, `.mp4` H.264) a `assets/nombre.mp4`.
2. Agrega una entrada en `visuals.json`.
3. (Opcional) Copia el `.tox` a `tox/` y pon su ruta en el campo `"tox"`.
4. `git add . && git commit -m "Agrega nombre" && git push`

## Probar en local

```
python3 -m http.server 8000
```

y abre http://localhost:8000
