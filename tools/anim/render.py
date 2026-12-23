"""Video animado: python3 tools/anim/render.py w1d1 words.json carpeta_wavs salida.mp4  |  --fotos 3,20,40 hoja.jpg"""
import sys,os,json,subprocess,base64,asyncio,io
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));F=os.path.join(D,'..','fonts');FPS=30
MONO=os.environ.get('MONO_TTF','/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf')
def html(sid,words):
    ff=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/ttf;base64,{base64.b64encode(open(p,'rb').read()).decode()})}}" for n,w,p in
      [('RHD',900,F+'/RedHatDisplay-Black.ttf'),('RHD',700,F+'/RedHatDisplay-Bold.ttf'),('RHT',500,F+'/RedHatText-Medium.ttf'),('MONO',400,MONO)])
    return f"<!doctype html><meta charset=utf-8><style>{ff}body{{margin:0}}</style><canvas id=c width=1280 height=720></canvas><script>const WORDS={json.dumps(words,ensure_ascii=False)};{open(D+'/base.js').read()}\n{open(D+'/comun.js').read()}\n{open(D+'/'+sid+'.js').read()}</script>"
async def page(p,h):
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERROR JS',e))
    await pg.set_content(h);await pg.evaluate("Promise.all(['900 20px RHD','700 20px RHD','500 20px RHT','400 20px MONO'].map(f=>document.fonts.load(f)))");return b,pg
GET="T=>{render(T);return cv.toDataURL('image/jpeg',.94).slice(23)}"
async def chunk(h,a,b_,out):
    async with async_playwright() as p:
        b,pg=await page(p,h);ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','23',out],stdin=subprocess.PIPE)
        for i in range(a,b_):ff.stdin.write(base64.b64decode(await pg.evaluate(GET,i/FPS)))
        ff.stdin.close();assert ff.wait()==0;await b.close()
async def main():
    sid,wj=sys.argv[1:3];words=json.load(open(wj));h=html(sid,words)
    if sys.argv[3]=='--fotos':
        from PIL import Image
        async with async_playwright() as p:
            b,pg=await page(p,h);print('total',await pg.evaluate('TOT'),await pg.evaluate('SC.map(s=>+s.t0.toFixed(2))'))
            ims=[Image.open(io.BytesIO(base64.b64decode(await pg.evaluate(GET,float(t))))) for t in sys.argv[4].split(',')];await b.close()
        n=len(ims);sh=Image.new('RGB',(1280,360*((n+1)//2)))
        for i,m in enumerate(ims):sh.paste(m.resize((640,360),Image.LANCZOS),((i%2)*640,(i//2)*360))
        sh.save(sys.argv[5],quality=88);return
    wavs,out=sys.argv[3:5]
    async with async_playwright() as p:
        b,pg=await page(p,h);tot=await pg.evaluate('TOT');t0=await pg.evaluate('SC.map(s=>s.t0+LEAD)');await b.close()
    N=int(tot*FPS);n=2;c=[N*i//n for i in range(n+1)];parts=[f'/tmp/{sid}_p{i}.mp4' for i in range(n)]
    await asyncio.gather(*[asyncio.to_thread(lambda i=i:asyncio.run(chunk(h,c[i],c[i+1],parts[i]))) for i in range(n)])
    open(f'/tmp/{sid}_l.txt','w').write(''.join(f"file '{x}'\n" for x in parts))
    inp=[];fl=''
    for i,t in enumerate(t0):inp+=['-i',next(x for e in ('wav','ogg') if os.path.exists(x:=f'{wavs}/a{i:02d}.{e}'))];fl+=f'[{i+1}:a]aresample=48000,adelay={int(t*1000)}:all=1[a{i}];'
    fl+=''.join(f'[a{i}]' for i in range(len(t0)))+f'amix=inputs={len(t0)}:normalize=0,apad,atrim=duration={N/FPS},aformat=channel_layouts=stereo[a]'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'/tmp/{sid}_l.txt',*inp,'-filter_complex',fl,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','112k','-movflags','+faststart',out],check=True);print(out,round(N/FPS,1),os.path.getsize(out)//1024,'KB')
asyncio.run(main())
