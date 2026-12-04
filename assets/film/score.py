"""Original 26-second wedding cue. Freely reusable composition, rendered with GPL TimGM soundfont."""
import ctypes as C, ctypes.util, numpy as np, wave, math, random
from pathlib import Path
root=Path(__file__).parent
f=C.CDLL(ctypes.util.find_library('fluidsynth'))
def func(name,restype,args):
 p=getattr(f,name);p.restype=restype;p.argtypes=args;return p
ptr=C.c_void_p;I=C.c_int;D=C.c_double;S=C.c_char_p
settings=func('new_fluid_settings',ptr,[])();func('fluid_settings_setnum',I,[ptr,S,D])(settings,b'synth.sample-rate',44100.0);func('fluid_settings_setnum',I,[ptr,S,D])(settings,b'synth.gain',.42)
syn=func('new_fluid_synth',ptr,[ptr])(settings)
func('fluid_synth_sfload',I,[ptr,S,I])(syn,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
program=func('fluid_synth_program_change',I,[ptr,I,I]);on=func('fluid_synth_noteon',I,[ptr,I,I,I]);off=func('fluid_synth_noteoff',I,[ptr,I,I]);write=func('fluid_synth_write_float',I,[ptr,I,ptr,I,I,ptr,I,I])
# Acoustic piano, soft string ensemble and harp. Original harmonic and melodic phrase.
program(syn,0,0);program(syn,1,48);program(syn,2,46)
func('fluid_synth_cc',I,[ptr,I,I,I])(syn,0,7,90);func('fluid_synth_cc',I,[ptr,I,I,I])(syn,1,7,34);func('fluid_synth_cc',I,[ptr,I,I,I])(syn,2,7,44)
events=[];random.seed(16)
chords=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]
for bar in range(8):
 t=bar*3.0+.1;ch=chords[bar%4]
 for n in ch[1:]:events.extend([(t,1,n,35,'on'),(t+2.9,1,n,0,'off')])
 # Three gently varied arpeggiated notes per bar, not a repetitive alarm pattern.
 pattern=[0,2,1,3,2,1] if bar%2==0 else [0,1,3,2,1,3]
 for k,idx in enumerate(pattern):
  nt=t+k*.48+random.uniform(-.025,.025);note=ch[idx]+12;vel=51+random.randint(-7,7)
  events.extend([(nt,0,note,vel,'on'),(nt+1.25,0,note,0,'off')])
# A restrained lyrical line across the door reveal, newly composed.
melody=[(6.2,78,1.2),(7.6,76,.7),(8.6,74,1.4),(10.1,73,1.1),(11.7,74,1.5),(13.6,69,1.0),(15.1,71,1.7),(17.1,74,1.8),(20.0,73,1.3),(22.0,74,2.0)]
for t,n,d in melody:events.extend([(t,2,n,42,'on'),(t+d,2,n,0,'off')])
events.sort();sr=44100;duration=26.;audio=np.zeros((int(sr*duration),2),dtype=np.float32);cursor=0
for j in range(0,len(audio),256):
 t=j/sr
 while cursor<len(events) and events[cursor][0]<=t:
  _,ch,n,v,a=events[cursor];(on(syn,ch,n,v) if a=='on' else off(syn,ch,n));cursor+=1
 length=min(256,len(audio)-j);l=np.zeros(length,dtype=np.float32);r=np.zeros(length,dtype=np.float32);write(syn,length,l.ctypes.data,0,1,r.ctypes.data,0,1);audio[j:j+length,0]=l;audio[j:j+length,1]=r
# A quiet stereo tail, smooth boundaries. No copyrighted recording or melody used.
t=np.arange(len(audio))/sr;audio*=np.minimum(1,t/.7)[:,None]*np.minimum(1,(duration-t)/1.7)[:,None]
peak=np.max(np.abs(audio));audio*=.64/max(peak,.0001)
with wave.open(str(root/'original-score.wav'),'wb') as w:w.setparams((2,2,sr,0,'NONE','not compressed'));w.writeframes((np.clip(audio,-1,1)*32767).astype('<i2').tobytes())
print('Original 26-second cue rendered')
