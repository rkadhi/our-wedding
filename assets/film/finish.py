"""Finish and package the three edits after all 260 genuine 3D frames have rendered."""
import time,subprocess,os,shutil,json
from pathlib import Path
r=Path(__file__).resolve().parent
last=r/'frames/0259.png'
while not last.exists() or time.time()-last.stat().st_mtime < 5:
 time.sleep(5)
print('All frames ready. Encoding main film.',flush=True)
def run(args):subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*args],check=True)
encode=['-c:v','libx264','-preset','medium','-crf','23','-profile:v','high','-level','4.2','-pix_fmt','yuv420p','-c:a','aac','-b:a','144k','-ar','48000','-movflags','+faststart','-threads','4']
main=r/'royal-romance.mp4'
run(['-framerate','10','-i',str(r/'frames/%04d.png'),'-i',str(r/'original-score.wav'),'-filter_complex','[0:v]hqdn3d=1.6:1.2:3.5:3,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:me=hexbs:mb_size=16:search_param=16:vsbmc=1,scale=1080:1920:flags=lanczos,tpad=stop_mode=clone:stop_duration=0.3,fade=t=in:st=0:d=0.4:color=0xf5eee3,fade=t=out:st=25.2:d=0.8:color=0xf5eee3[v];[1:a]loudnorm=I=-20:TP=-2:LRA=7[a]','-map','[v]','-map','[a]','-t','26',*encode,str(main)])
print('Main film complete.',flush=True)
short=r/'save-the-date.mp4'
run(['-i',str(main),'-i',str(r/'original-score.wav'),'-filter_complex','[0:v]split=3[a][b][c];[a]trim=start=0:end=3,setpts=PTS-STARTPTS,fps=24,settb=AVTB[a1];[b]trim=start=5.8:end=13.8,setpts=PTS-STARTPTS,fps=24,settb=AVTB[b1];[c]trim=start=20:end=25.2,setpts=PTS-STARTPTS,fps=24,settb=AVTB[c1];[a1][b1]xfade=transition=fade:duration=0.6:offset=2.4,fps=24,settb=AVTB[x];[x][c1]xfade=transition=fade:duration=0.6:offset=9.8,fade=t=out:st=14.4:d=0.6:color=0xf5eee3[v];[1:a]atrim=start=0:end=15,asetpts=PTS-STARTPTS,afade=t=out:st=13.8:d=1.2,loudnorm=I=-20:TP=-2:LRA=7[aud]','-map','[v]','-map','[aud]','-t','15',*encode,str(short)])
print('Save-the-date cut complete.',flush=True)
warm=r/'golden-evening.mp4'
run(['-i',str(main),'-i',str(r/'original-score.wav'),'-filter_complex','[0:v]setpts=PTS*20/26,fps=24,colorbalance=rs=.018:bs=-.015:rm=.018:bm=-.018:rh=.006:bh=-.012,eq=saturation=.96:contrast=1.012[v];[1:a]atrim=start=6:end=26,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.4,afade=t=out:st=18.8:d=1.2,loudnorm=I=-20:TP=-2:LRA=7[aud]','-map','[v]','-map','[aud]','-t','20',*encode,str(warm)])
print('Golden-hour cut complete.',flush=True)
run(['-ss','22','-i',str(main),'-frames:v','1','-q:v','2',str(r/'poster.jpg')])
run(['-ss','3','-i',str(main),'-frames:v','1','-q:v','2',str(r/'opening.jpg')])
run(['-i',str(r/'original-score.wav'),'-af','loudnorm=I=-20:TP=-2:LRA=7','-c:a','aac','-b:a','128k','-ar','48000',str(r/'original-score.m4a')])
# Repository artifacts only; frames stay scratch.
dest=r/'exports';dest.mkdir(parents=True,exist_ok=True)
for name in ['royal-romance.mp4','save-the-date.mp4','golden-evening.mp4','poster.jpg','opening.jpg','original-score.m4a','Raj-Juhi-Royal-Romance.blend','build_film.py','render.py','score.py','finish.py','CREDITS.md','LICENSE-AUDIO.txt','FONT-LICENSES.txt','pack_source.py']:
 shutil.copy2(r/name,dest/name)
manifest=[]
for f in [main,short,warm]:
 info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_name,width,height,r_frame_rate','-of','json',str(f)]));manifest.append({'file':f.name,**info})
(r/'validation.json').write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest,indent=2),flush=True)
print('ALL_FILMS_COMPLETE',str(dest),flush=True)
