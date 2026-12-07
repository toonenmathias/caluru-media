# caluru-media

Motor de render de las animaciones de Caluru (Remotion) y alojamiento de los vídeos del día en GitHub Pages.

- `remotion/`: plantilla del Reel (personaje Calu, escenas, subtítulos). Ilustraciones: Fluent Emoji (Microsoft, licencia MIT).
- Rama `cola`: guiones con tiempos + audio del día (los envía el repo privado `caluru-animaciones`).
- Rama `gh-pages`: los mp4 de los 2 últimos días → `https://toonenmathias.github.io/caluru-media/v/<fecha>/<id>.mp4`.
- `.github/workflows/render.yml`: renderiza lo pendiente y lo publica.
