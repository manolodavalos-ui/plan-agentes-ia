# Herramientas del curso

- `curso.json`: temario (fases, semanas, sesiones con `id` permanente, recursos y novedades).
- `contenido/<id>.json`: material de cada sesión (lección, diagrama, código, quiz, tarjetas, ejercicio, video).
- `media/<id>.mp4` y `media/<id>.jpg`: video de la sesión y su portada.

Regenerar videos (requiere ffmpeg, Pillow y numpy; fuentes Red Hat en tools/fonts, licencia OFL):

    python3 tools/make_video.py media contenido/w1d1.json contenido/w1d2.json

Reglas: nunca cambies ni borres el `id` de una sesión; el avance de los alumnos depende de él.

- `extras` en `contenido/<id>.json`: videos complementarios aportados por Manuel (por ejemplo, generados con Gemini), en `media/`. No los borres ni los regeneres; si el tema cambia y el video queda desactualizado, menciónalo en el pull request.

## Narración (voz)

- Si `contenido/<id>.json` trae `narracion` (una frase por diapositiva: portada, cada idea de la lección, diagrama y cierre), `make_video.py` genera la voz con Google Cloud Text-to-Speech (Chirp 3 HD, voz `es-US-Chirp3-HD-Orus`, elegida por Manuel) y ajusta la duración de cada diapositiva al audio.
- Requiere la variable de entorno `GOOGLE_TTS_KEY` (clave restringida a Text-to-Speech del proyecto plan-agentes-ia). Nunca la escribas en el repositorio. Sin clave, genera el video sin voz.
- Escribe los nombres como se pronuncian (por ejemplo "Visual Studio Code" en lugar de "VS Code").
- `tools/voces/` guarda voces Piper de respaldo (sin internet), menos naturales.

## Videos animados (tools/anim)

La semana 1 usa animación por código en lugar de diapositivas.

- `base.js`: motor (canvas 1280x720, subtítulos, transiciones). `comun.js`: piezas reutilizables (IA, persona, documento, cierre con teléfono). `<id>.js`: una función por escena, en el mismo orden que `narracion`.
- `audio/<id>/`: narración de cada escena. `words_<id>.json`: segundo exacto de cada palabra; las escenas usan esos tiempos.
- Revisar cuadros: `python3 tools/anim/render.py w1d1 tools/anim/words_w1d1.json --fotos 5,20,40 hoja.jpg`
- Generar: `python3 tools/anim/render.py w1d1 tools/anim/words_w1d1.json tools/anim/audio/w1d1 media/w1d1.mp4` (requiere Playwright con Chromium y ffmpeg).
- Si cambia la narración: genera el audio con `tools/tts.py`, guarda junto a cada `a0N.wav` su texto en `a0N.wav.txt`, corre `palabras.py` y ajusta los tiempos de `<id>.js`. Si no se puede (sin clave o sin faster-whisper), deja el video como está y avísalo en el PR.
- Si solo cambia un dato en pantalla (precio, nombre de modelo), revisa que la narración no lo diga también.
- `make_video.py` no sobrescribe un video que tenga animación aquí, salvo con `--forzar`.
