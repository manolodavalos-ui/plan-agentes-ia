"""Voz de los videos: Google Cloud Text-to-Speech, voz Chirp 3 HD (es-US, Orus).
La clave se lee de la variable de entorno GOOGLE_TTS_KEY (nunca se guarda en el repositorio)."""
import os,json,base64,urllib.request
VOZ=os.environ.get('TTS_VOZ','es-US-Chirp3-HD-Orus')
def clave():
    k=os.environ.get('GOOGLE_TTS_KEY')
    if not k:
        p=os.path.expanduser('~/.secrets/gtts_key')
        if os.path.exists(p):k=open(p).read().strip()
    if not k:raise SystemExit('Falta GOOGLE_TTS_KEY')
    return k
def sintetiza(texto,salida):
    body={"input":{"text":texto},"voice":{"languageCode":VOZ[:5],"name":VOZ},"audioConfig":{"audioEncoding":"LINEAR16","sampleRateHertz":24000}}
    req=urllib.request.Request(f"https://texttospeech.googleapis.com/v1/text:synthesize?key={clave()}",json.dumps(body).encode(),{"Content-Type":"application/json"})
    open(salida,'wb').write(base64.b64decode(json.load(urllib.request.urlopen(req))["audioContent"]))
    return salida
