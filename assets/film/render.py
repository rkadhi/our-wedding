import bpy,time,os,sys
ROOT=os.path.dirname(os.path.abspath(__file__))
s=bpy.context.scene;s.eevee.taa_render_samples=8;s.render.resolution_x=720;s.render.resolution_y=1280;s.render.resolution_percentage=100;s.render.use_persistent_data=True;s.eevee.shadow_step_count=4
for o in bpy.data.objects:
 if o.type=='LIGHT' and o.name!='Large silk key':o.data.use_shadow=False
os.makedirs(ROOT+'/frames',exist_ok=True)
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
start=int(args[0]) if args else 0;end=int(args[1]) if len(args)>1 else 260
for i in range(start,end):
 fn=ROOT+f'/frames/{i:04d}.png'
 if os.path.exists(fn):continue
 f=1+623*i/259;s.frame_set(int(f),subframe=f%1);s.render.filepath=fn;t=time.time();bpy.ops.render.render(write_still=True);print('DONE',i,round(time.time()-t,2),flush=True)
