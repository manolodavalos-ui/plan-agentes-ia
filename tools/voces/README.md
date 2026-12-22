# Voces Piper (español de México)

Descargadas el 2026-12-22 de huggingface.co/rhasspy/piper-voices.

| Archivo | Licencia del dataset | SHA-256 |
|---|---|---|
| es_MX-ald-medium.onnx | Unlicense | 6ca4b9bc22b3fa19792c212822186fa0f34cb73c1bdced6be83e4038aa946e10 |
| es_MX-claude-high.onnx | Apache-2.0 | 3ef40a71ea63852cd8ab7e6fa7d2ecdcfa67a0b47c9c48e3f10e02ee02083ea0 |

Uso: `pip install piper-tts` y luego
`echo "texto" | python3 -m piper -m tools/voces/<voz>.onnx -f salida.wav`
