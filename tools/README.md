# Herramientas del curso

- `curso.json`: temario (fases, semanas, sesiones con `id` permanente, recursos y novedades).
- `contenido/<id>.json`: material de cada sesión (lección, diagrama, código, quiz, tarjetas, ejercicio, video).
- `media/<id>.mp4` y `media/<id>.jpg`: video de la sesión y su portada.

Regenerar videos (requiere ffmpeg y Pillow; fuentes Liberation Sans):

    python3 tools/make_video.py media contenido/w1d1.json contenido/w1d2.json

Reglas: nunca cambies ni borres el `id` de una sesión; el avance de los alumnos depende de él.

- `extras` en `contenido/<id>.json`: videos complementarios aportados por Manuel (por ejemplo, generados con Gemini), en `media/`. No los borres ni los regeneres; si el tema cambia y el video queda desactualizado, menciónalo en el pull request.
