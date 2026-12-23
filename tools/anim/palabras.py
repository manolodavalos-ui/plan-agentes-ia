"""Tiempos por palabra de la narración: python3 palabras.py carpeta_wavs salida.json (requiere faster-whisper, librosa)"""
import soundfile as sf,librosa,json,re,difflib,sys,glob
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
for d,o in zip(sys.argv[1::2],sys.argv[2::2]):
    out=[]
    for p in sorted(glob.glob(d+'/a0?.wav')):
        a,sr=sf.read(p,dtype='float32');a=librosa.resample(a,orig_sr=sr,target_sr=16000);txt=open(p+'.txt').read()
        s,_=m.transcribe(a,language='es',word_timestamps=True,initial_prompt=txt)
        w=[(x.word.strip(),float(x.start),float(x.end)) for g in s for x in g.words]
        n=lambda t:re.sub(r'\W','',t.lower());real=txt.split();R=[n(x) for x in real];H=[n(x[0]) for x in w];t=[None]*len(real)
        for b in difflib.SequenceMatcher(None,R,H,autojunk=False).get_matching_blocks():
            for k in range(b.size):t[b.a+k]=[w[b.b+k][1],w[b.b+k][2]]
        miss=sum(x is None for x in t);dur=len(a)/16000;k=0
        while k<len(t):
            if t[k] is None:
                j=k
                while j<len(t) and t[j] is None:j+=1
                s0=t[k-1][1] if k else 0;e0=t[j][0] if j<len(t) else dur
                for q in range(k,j):t[q]=[s0+(e0-s0)*(q-k)/(j-k),s0+(e0-s0)*(q-k+1)/(j-k)]
                k=j
            else:k+=1
        out.append({'dur':dur,'words':[[real[q],round(t[q][0],2),round(t[q][1],2)] for q in range(len(real))]})
        print(d[-4:],len(out)-1,'dur',round(dur,1),'sin alinear',miss,'|',' '.join(f'{x[0]}@{x[1]:g}' for x in out[-1]['words']))
    json.dump(out,open(o,'w'),ensure_ascii=False)
