"""Videos de las lecciones: diapositivas animadas (aparecen las ideas una por una) + narración.

Uso: python3 tools/make_video.py media contenido/w1d1.json [contenido/w1d2.json ...]
"""
import json, subprocess, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1280, 720
NAVY = (11, 31, 75); NAVY2 = (19, 48, 107); AC = (224, 17, 95); WH = (255, 255, 255)
MU = (150, 166, 206); DIM = (120, 136, 180); PANEL = (24, 50, 110); LINE = (52, 80, 140)
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
FONTS = {'black': 'RedHatDisplay-Black.ttf', 'bold': 'RedHatDisplay-Bold.ttf',
         'reg': 'RedHatText-Regular.ttf', 'med': 'RedHatText-Medium.ttf'}
_fc = {}
def F(k, s):
    if (k, s) not in _fc:
        _fc[(k, s)] = ImageFont.truetype(os.path.join(FD, FONTS[k]), s)
    return _fc[(k, s)]
XF = 0.35  # duración del fundido entre estados

def wrap(d, t, font, maxw):
    t = t.replace('↔', 'y').replace('→', '-')
    words = t.split(); lines = []; cur = ''
    for w in words:
        tt = (cur + ' ' + w).strip()
        if d.textlength(tt, font=font) <= maxw: cur = tt
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

_bg = None
def background():
    global _bg
    if _bg is None:
        import numpy as np
        xx, yy = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H))
        t = np.clip((xx * 0.6 + yy * 0.4), 0, 1)[..., None]
        arr = (np.array(NAVY) * (1 - t) + np.array(NAVY2) * t).astype('uint8')
        im = Image.fromarray(arr, 'RGB')
        deco = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dd = ImageDraw.Draw(deco)
        for r, a in ((330, 34), (240, 26), (150, 20)):
            dd.ellipse([W - 170 - r, -120 - r, W - 170 + r, -120 + r], outline=AC + (a,), width=3)
        for x in range(W - 330, W - 40, 34):
            for y in range(H - 210, H - 50, 34):
                dd.ellipse([x - 2, y - 2, x + 2, y + 2], fill=(255, 255, 255, 22))
        im = Image.alpha_composite(im.convert('RGBA'), deco).convert('RGB')
        _bg = im
    return _bg.copy()

def frame(tag, idx, total):
    im = background(); d = ImageDraw.Draw(im)
    d.text((80, 52), tag.upper(), font=F('bold', 20), fill=AC)
    x = W - 80
    for i in range(total, 0, -1):
        r = 6 if i == idx else 4
        d.ellipse([x - r, 62 - r, x + r, 62 + r], fill=AC if i == idx else LINE)
        x -= 20
    return im, d

def slide_title(tag, title, sub, idx, total, closing=False):
    im, d = frame(tag, idx, total)
    ft = F('black', 66); lines = wrap(d, title, ft, W - 260)
    y = 380 - (len(lines) * 78 + (110 if sub else 40)) // 2
    d.text((80, y - 46), 'TU TURNO' if closing else 'LECCIÓN DE HOY', font=F('bold', 22), fill=MU)
    for ln in lines: d.text((80, y), ln, font=ft, fill=WH); y += 78
    d.rounded_rectangle([80, y + 18, 200, y + 26], radius=4, fill=AC)
    for ln in (wrap(d, sub, F('reg', 30), W - 260) if sub else []): d.text((80, y + 52), ln, font=F('reg', 30), fill=MU); y += 40
    return [(im, 0.0)]

def split_sentences(t):
    s = [x.strip() for x in re.split(r'(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡(])', t) if x.strip()]
    return s or [t]

def slide_text(tag, head, text, idx, total, dur):
    sents = split_sentences(text)
    im0, d0 = frame(tag, idx, total)
    d0.rounded_rectangle([80, 118, 86, 168], radius=3, fill=AC)
    d0.text((104, 116), head, font=F('bold', 40), fill=WH)
    size = 36
    while True:
        fnt = F('reg', size); blocks = [wrap(d0, s, fnt, W - 260) for s in sents]
        hgt = sum(len(b) * int(size * 1.42) for b in blocks) + 22 * (len(blocks) - 1)
        if hgt <= H - 300 or size <= 26: break
        size -= 2
    lh = int(size * 1.42)
    total_chars = sum(len(s) for s in sents); states = []; acc = 0
    usable = max(dur - 1.4, 1.0)
    for k in range(len(sents)):
        im = im0.copy(); d = ImageDraw.Draw(im); y = 200 + max(0, (H - 250 - hgt) // 2)
        for j, b in enumerate(blocks[:k + 1]):
            col = WH if j == k else DIM
            fn = F('med', size) if j == k else F('reg', size)
            if j == k: d.rounded_rectangle([104, y + 6, 110, y + len(b) * lh - 10], radius=3, fill=AC)
            for ln in b: d.text((128, y), ln, font=fn, fill=col); y += lh
            y += 22
        start = 0.0 if k == 0 else 0.4 + usable * acc / total_chars
        states.append((im, start)); acc += len(sents[k])
    return states

def slide_diag(tag, dg, idx, total, dur):
    im0, d0 = frame(tag, idx, total)
    d0.rounded_rectangle([80, 118, 86, 168], radius=3, fill=AC)
    d0.text((104, 116), dg['titulo'].replace('↔', 'y'), font=F('bold', 40), fill=WH)
    n = dg['nodos']; k = len(n); fn = F('med', 25)
    draws = []  # una función de dibujo por nodo (incluye su flecha de entrada)
    if dg['tipo'] == 'lista':
        h = min(80, (H - 250) // k - 14); y = 200 + max(0, (H - 250 - k * (h + 14)) // 2)
        for i, t in enumerate(n):
            def dr(d, i=i, t=t, y=y):
                d.rounded_rectangle([104, y, W - 104, y + h], radius=16, fill=PANEL, outline=AC if i == 0 else LINE, width=2)
                d.ellipse([124, y + h / 2 - 16, 156, y + h / 2 + 16], fill=AC)
                d.text((140, y + h / 2), str(i + 1), font=F('bold', 18), fill=WH, anchor='mm')
                d.text((176, y + h / 2), t, font=F('med', 27), fill=WH, anchor='lm')
            draws.append(dr); y += h + 14
    else:
        cols = k if dg['tipo'] == 'ciclo' and k <= 4 else min(k, 3)
        bw = (W - 208 - (cols - 1) * 56) // cols; bh = 112; rows = (k + cols - 1) // cols
        gh = rows * bh + (rows - 1) * 66 + (90 if dg['tipo'] == 'ciclo' else 0)
        y0 = 200 + max(0, (H - 250 - gh) // 2); rects = []
        for i in range(k):
            r, c = divmod(i, cols)
            if r % 2 == 1 and dg['tipo'] != 'ciclo': c = cols - 1 - c
            x = 104 + c * (bw + 56); y = y0 + r * (bh + 66); rects.append((x, y, x + bw, y + bh))
        for i, t in enumerate(n):
            def dr(d, i=i, t=t):
                x0, y0_, x1, y1 = rects[i]
                if i > 0:
                    a, b = rects[i - 1], rects[i]
                    if abs(a[1] - b[1]) < 5:
                        if b[0] > a[0]: xa, xb = a[2] + 8, b[0] - 8
                        else: xa, xb = a[0] - 8, b[2] + 8
                        ym = (a[1] + a[3]) / 2; s_ = 1 if xb > xa else -1
                        d.line([xa, ym, xb, ym], fill=MU, width=4)
                        d.polygon([(xb, ym), (xb - 14 * s_, ym - 9), (xb - 14 * s_, ym + 9)], fill=MU)
                    else:
                        xm = (b[0] + b[2]) / 2; ya, yb = a[3] + 8, b[1] - 8
                        d.line([xm, ya, xm, yb], fill=MU, width=4)
                        d.polygon([(xm, yb), (xm - 9, yb - 14), (xm + 9, yb - 14)], fill=MU)
                d.rounded_rectangle([x0, y0_, x1, y1], radius=18, fill=PANEL, outline=AC, width=3)
                d.ellipse([x0 + 14, y0_ + 14, x0 + 46, y0_ + 46], fill=AC)
                d.text((x0 + 30, y0_ + 30), str(i + 1), font=F('bold', 18), fill=WH, anchor='mm')
                sz = 25
                while sz > 16:
                    fz = F('med', sz); ls = wrap(d, t, fz, bw - 76)
                    if len(ls) <= 3 and all(d.textlength(l, font=fz) <= bw - 72 for l in ls): break
                    sz -= 1
                lh_ = int(sz * 1.3); ly = y0_ + bh / 2 - len(ls) * lh_ / 2
                for ln in ls: d.text((x0 + 60, ly), ln, font=fz, fill=WH); ly += lh_
            draws.append(dr)
        if dg['tipo'] == 'ciclo':
            def cyc(d):
                a, b = rects[-1], rects[0]; yb = a[3] + 44; xa = (a[0] + a[2]) / 2; xb = (b[0] + b[2]) / 2
                d.line([xa, a[3] + 8, xa, yb], fill=AC, width=4); d.line([xa, yb, xb, yb], fill=AC, width=4)
                d.line([xb, yb, xb, b[3] + 8], fill=AC, width=4)
                d.polygon([(xb, b[3] + 8), (xb - 9, b[3] + 22), (xb + 9, b[3] + 22)], fill=AC)
                d.text(((rects[0][0] + rects[-1][2]) / 2, yb + 38), 'Y se repite hasta lograr el resultado', font=F('reg', 26), fill=MU, anchor='mm')
            last = draws[-1]
            draws[-1] = lambda d, last=last: (last(d), cyc(d))
    states = []; usable = max(dur - 1.6, 1.0)
    for j in range(k):
        im = im0.copy(); d = ImageDraw.Draw(im)
        for dr in draws[:j + 1]: dr(d)
        states.append((im, 0.0 if j == 0 else 0.3 + usable * j / k))
    return states

def probe(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                capture_output=True, text=True).stdout)

def render_segment(states, dur, wav, seg, tmp, i):
    pngs = []
    for j, (im, _) in enumerate(states):
        p = f'{tmp}/s{i:02d}_{j}.png'; im.save(p); pngs.append(p)
    ts = [st for _, st in states]; n = len(states); args = []; fl = []
    for j, p in enumerate(pngs):
        L = (ts[j + 1] - ts[j] + XF) if j < n - 1 else (dur - ts[j])
        args += ['-framerate', '24', '-i', p]
        fl.append(f'[{j}:v]format=yuv420p,loop=-1:1,trim=duration={L:.3f},setpts=PTS-STARTPTS[v{j}]')
    cur = 'v0'
    for j in range(1, n):
        fl.append(f'[{cur}][v{j}]xfade=transition=fade:duration={XF}:offset={ts[j]:.3f}[x{j}]'); cur = f'x{j}'
    fl.append(f'[{cur}]fade=in:0:8,fade=out:st={dur - 0.35:.3f}:d=0.35[bg]')
    fl.append(f'color=c=0xE0115F:s=1280x8:d={dur}:r=24[bar]')
    fl.append(f"[bg][bar]overlay=x='-W+W*t/{dur}':y=H-8:shortest=1,format=yuv420p[v]")
    a = n
    if wav:
        args += ['-i', wav]
        fl.append(f'[{a}:a]adelay=450|450,apad,atrim=duration={dur},aresample=48000,aformat=channel_layouts=stereo[a]')
    else:
        args += ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo']; fl.append(f'[{a}:a]atrim=duration={dur}[a]')
    part = seg[:-4] + '.part.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args, '-filter_complex', ';'.join(fl), '-map', '[v]', '-map', '[a]',
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-r', '24', '-c:a', 'aac', '-b:a', '96k',
                    '-t', f'{dur:.3f}', part], check=True)
    os.replace(part, seg)

def build(c, outdir):
    sid = c['id']; tmp = f'/tmp/v_{sid}'; os.makedirs(tmp, exist_ok=True)
    tag = 'Plan de agentes IA · ' + c.get('semana', 'Semana 1')
    slides = [('t', c['titulo'], c.get('subtitulo', ''))]
    for i, p in enumerate(c['leccion']): slides.append(('x', 'Idea ' + str(i + 1), p))
    if c.get('diagrama'): slides.append(('d', c['diagrama']))
    slides.append(('c', 'Ahora te toca', 'Haz el quiz y el ejercicio práctico en la app.'))
    total = len(slides); nar = c.get('narracion')
    if nar and len(nar) != total: raise SystemExit(f"{sid}: narracion tiene {len(nar)} textos y hay {total} diapositivas")
    segs = []; total_dur = 0
    for i, s in enumerate(slides):
        wav = None
        if s[0] in 'tc': dur = 4.5
        elif s[0] == 'x': dur = max(6, min(14, len(s[2].split()) / 2.6))
        else: dur = 4 + len(s[1]['nodos']) * 1.4
        if nar:
            from tts import sintetiza
            wav = f'{tmp}/a{i:02d}.wav'
            if not (os.path.exists(wav) and open(wav + '.txt').read() == nar[i] if os.path.exists(wav + '.txt') else False):
                sintetiza(nar[i], wav); open(wav + '.txt', 'w').write(nar[i])
            dur = round(probe(wav) + 1.1, 2)
        if s[0] == 't': states = slide_title(tag, s[1], s[2], i + 1, total)
        elif s[0] == 'c': states = slide_title(tag, s[1], s[2], i + 1, total, closing=True)
        elif s[0] == 'x': states = slide_text(tag, s[1], s[2], i + 1, total, dur)
        else: states = slide_diag(tag, s[1], i + 1, total, dur)
        seg = f'{tmp}/seg{i:02d}.mp4'; render_segment(states, dur, wav, seg, tmp, i)
        segs.append(seg); total_dur += dur
    lst = f'{tmp}/list.txt'; open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    out = f'{outdir}/{sid}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy',
                    '-movflags', '+faststart', out], check=True)
    poster = f'{outdir}/{sid}.jpg'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '1.5', '-i', segs[0], '-frames:v', '1', '-q:v', '4', poster], check=True)
    return out, total_dur

if __name__ == '__main__':
    outdir = sys.argv[1]
    for p in [x for x in sys.argv[2:] if x != '--forzar']:
        c = json.load(open(p))
        if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anim', c['id'] + '.js')) and '--forzar' not in sys.argv:
            print(c['id'], 'tiene video animado: usa tools/anim/render.py (ver tools/README.md). No se sobrescribe.'); continue
        o, d = build(c, outdir); print(o, round(d), os.path.getsize(o) // 1024, 'KB')
