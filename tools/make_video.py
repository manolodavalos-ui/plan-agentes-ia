import json,subprocess,os,textwrap,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw,ImageFont
W,H=1280,720;BG=(11,31,75);AC=(224,17,95);WH=(255,255,255);MU=(185,196,228);PANEL=(22,44,98)
FB='/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf';FR='/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
def f(p,s):return ImageFont.truetype(p,s)
def wrap(d,t,font,maxw):
    words=t.split();lines=[];cur=''
    for w in words:
        tt=(cur+' '+w).strip()
        if d.textlength(tt,font=font)<=maxw:cur=tt
        else:lines.append(cur);cur=w
    if cur:lines.append(cur)
    return lines
def base(tag,idx,total):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    d.text((64,40),tag,font=f(FB,24),fill=AC)
    d.text((W-64,40),f'{idx}/{total}',font=f(FR,22),fill=MU,anchor='ra')
    d.rectangle([0,H-10,W,H],fill=PANEL)
    return im,d
def slide_title(tag,title,sub,idx,total,out):
    im,d=base(tag,idx,total)
    y=230
    for ln in wrap(d,title,f(FB,62),W-160):d.text((80,y),ln,font=f(FB,62),fill=WH);y+=74
    d.rectangle([80,y+16,200,y+24],fill=AC)
    for ln in wrap(d,sub,f(FR,30),W-160):d.text((80,y+48),ln,font=f(FR,30),fill=MU);y+=40
    im.save(out)
def slide_text(tag,head,text,idx,total,out):
    im,d=base(tag,idx,total)
    d.text((80,120),head,font=f(FB,40),fill=WH)
    d.rectangle([80,176,160,182],fill=AC)
    y=230;F=f(FR,36)
    for ln in wrap(d,text,F,W-160):d.text((80,y),ln,font=F,fill=WH);y+=52
    im.save(out)
def slide_diag(tag,dg,idx,total,out):
    im,d=base(tag,idx,total)
    d.text((80,110),dg['titulo'],font=f(FB,40),fill=WH)
    n=dg['nodos'];k=len(n);F=f(FB,24)
    if dg['tipo']=='lista':
        y=190;h=min(84,(H-230)//k-14)
        for i,t in enumerate(n):
            d.rounded_rectangle([80,y,W-80,y+h],radius=14,fill=PANEL,outline=AC if i==0 else (60,84,140),width=2)
            d.text((110,y+h/2),t,font=f(FR,28),fill=WH,anchor='lm');y+=h+14
    else:
        cols=k if dg['tipo']=='ciclo' and k<=4 else min(k,3);rows=(k+cols-1)//cols;bw=(W-160-(cols-1)*60)//cols;bh=110
        y0=200;rects=[]
        for i,t in enumerate(n):
            r,c=divmod(i,cols)
            if r%2==1 and dg['tipo']!='ciclo':c=cols-1-c
            x=80+c*(bw+60);y=y0+r*(bh+70)
            rects.append((x,y,x+bw,y+bh))
            d.rounded_rectangle([x,y,x+bw,y+bh],radius=16,fill=PANEL,outline=AC,width=3)
            d.ellipse([x+14,y+14,x+46,y+46],fill=AC);d.text((x+30,y+30),str(i+1),font=f(FB,20),fill=WH,anchor='mm')
            ly=y+38;ls=wrap(d,t,F,bw-70)[:3];ly=y+bh/2-len(ls)*15
            for ln in ls:d.text((x+60,ly),ln,font=F,fill=WH);ly+=30
        for a,b in zip(rects,rects[1:]):
            if abs(a[1]-b[1])<5:
                if b[0]>a[0]:x1,x2=a[2]+8,b[0]-8
                else:x1,x2=a[0]-8,b[2]+8
                ym=(a[1]+a[3])/2;d.line([x1,ym,x2,ym],fill=MU,width=4);s_=1 if x2>x1 else -1
                d.polygon([(x2,ym),(x2-14*s_,ym-9),(x2-14*s_,ym+9)],fill=MU)
            else:
                xm=(b[0]+b[2])/2;y1,y2=a[3]+8,b[1]-8;d.line([xm,y1,xm,y2],fill=MU,width=4)
                d.polygon([(xm,y2),(xm-9,y2-14),(xm+9,y2-14)],fill=MU)
        if dg['tipo']=='ciclo':
            a,b=rects[-1],rects[0];yb=a[3]+50;xa=(a[0]+a[2])/2;xb=(b[0]+b[2])/2
            d.line([xa,a[3]+8,xa,yb],fill=AC,width=4);d.line([xa,yb,xb,yb],fill=AC,width=4);d.line([xb,yb,xb,b[3]+8],fill=AC,width=4)
            d.polygon([(xb,b[3]+8),(xb-9,b[3]+22),(xb+9,b[3]+22)],fill=AC)
            d.text((W/2,yb+40),'Y se repite hasta lograr el resultado',font=f(FR,26),fill=MU,anchor='mm')
    im.save(out)
def build(c,outdir):
    sid=c['id'];tmp=f'/tmp/v_{sid}';os.makedirs(tmp,exist_ok=True)
    tag='Plan de agentes IA · '+c.get('semana','Semana 1')
    slides=[('t',c['titulo'],'Lección de hoy')]
    for i,p in enumerate(c['leccion']):slides.append(('x','Idea '+str(i+1),p))
    if c.get('diagrama'):slides.append(('d',c['diagrama']))
    slides.append(('t','Ahora te toca','Haz el quiz y el ejercicio práctico en la app.'))
    total=len(slides);files=[];nar=c.get('narracion')
    if nar and len(nar)!=total:raise SystemExit(f"{sid}: narracion tiene {len(nar)} textos y hay {total} diapositivas")
    for i,s in enumerate(slides):
        out=f'{tmp}/s{i:02d}.png';wav=None
        if s[0]=='t':slide_title(tag,s[1],s[2],i+1,total,out);dur=4.5
        elif s[0]=='x':slide_text(tag,s[1],s[2],i+1,total,out);dur=max(6,min(14,len(s[2].split())/2.6))
        else:slide_diag(tag,s[1],i+1,total,out);dur=4+len(s[1]['nodos'])*1.4
        if nar:
            from tts import sintetiza
            wav=sintetiza(nar[i],f'{tmp}/a{i:02d}.wav')
            ad=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav],capture_output=True,text=True).stdout)
            dur=round(ad+1.1,2)
        files.append((out,dur,wav))
    segs=[]
    for i,(png,dur,wav) in enumerate(files):
        seg=f'{tmp}/seg{i:02d}.mp4';part=seg[:-4]+'.part.mp4'
        fl=(f"[0:v]format=yuv420p,loop=-1:1,trim=duration={dur},fade=in:0:9,fade=out:st={dur-0.4}:d=0.4[bg];"
            f"color=c=0xE0115F:s=1280x10:d={dur}:r=24[bar];[bg][bar]overlay=x='-W+W*t/{dur}':y=H-10:shortest=1,format=yuv420p[v]")
        if wav:ain=['-i',wav];fa=f";[1:a]adelay=500|500,apad,atrim=duration={dur},aresample=48000,aformat=channel_layouts=stereo[a]"
        else:ain=['-f','lavfi','-i','anullsrc=r=48000:cl=stereo'];fa=f";[1:a]atrim=duration={dur}[a]"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','24','-i',png,*ain,'-filter_complex',fl+fa,'-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','30','-r','24','-c:a','aac','-b:a','96k','-t',str(dur),part],check=True)
        os.replace(part,seg);segs.append(seg)
    lst=f'{tmp}/list.txt';open(lst,'w').write(''.join(f"file '{s}'\n" for s in segs))
    out=f'{outdir}/{sid}.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy','-movflags','+faststart',out],check=True)
    return out,sum(f[1] for f in files)
if __name__=='__main__':
    outdir=sys.argv[1]
    for p in sys.argv[2:]:
        c=json.load(open(p));o,d=build(c,outdir);print(o,round(d),os.path.getsize(o)//1024,'KB')
