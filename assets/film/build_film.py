import bpy, math, random, os, sys, time
from mathutils import Vector
from math import sin,cos,pi
ROOT=os.path.dirname(os.path.abspath(__file__))
random.seed(16)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
s=bpy.context.scene
s.render.engine='BLENDER_EEVEE_NEXT';s.eevee.taa_render_samples=16
s.render.resolution_x=1080;s.render.resolution_y=1920;s.render.resolution_percentage=100
s.render.fps=24;s.frame_start=1;s.frame_end=624;s.render.image_settings.file_format='PNG';s.render.film_transparent=False
s.render.image_settings.color_mode='RGB';s.render.image_settings.color_depth='8'
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.25
s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.78,.73,.65,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.45
# Art direction: an original physical invitation set, ivory plaster, brushed champagne metal, silk petals.
def mat(n,color,metallic=0,rough=.5):
 m=bpy.data.materials.new(n);m.diffuse_color=(*color,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metallic;p.inputs['Roughness'].default_value=rough
 return m
ivory=mat('Warm porcelain',(.83,.77,.64),0,.65);paper=mat('Cotton paper',(.94,.89,.78),0,.8);gold=mat('Brushed champagne gold',(.62,.42,.19),.73,.28);wine=mat('Oxblood engraving',(.19,.035,.065),.12,.42);rose=mat('Dusty rose silk',(.65,.28,.32),.08,.42);blush=mat('Porcelain rose',(.88,.66,.59),0,.58);leafmat=mat('Muted olive satin',(.23,.31,.19),.15,.55);stone=mat('Travertine',(.62,.51,.40),0,.72);darkgold=mat('Antique gold',(.39,.24,.09),.7,.4)
for m in [ivory,paper,stone]:
 n=m.node_tree.nodes;p=n.get('Principled BSDF');t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=65;t.inputs['Detail'].default_value=2;b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=.02;b.inputs['Distance'].default_value=.025;m.node_tree.links.new(t.outputs['Fac'],b.inputs['Height']);m.node_tree.links.new(b.outputs['Normal'],p.inputs['Normal'])
def mesh(name,verts,faces,material):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.data.materials.append(material);return ob
def bevel(ob,w=.025,seg=3):
 b=ob.modifiers.new('Soft manufactured edges','BEVEL');b.width=w;b.segments=seg;return ob
def cube(name,loc,scale,ma,bev=.02):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);ob=bpy.context.object;ob.name=name;ob.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);ob.data.materials.append(ma)
 if bev:bevel(ob,bev)
 return ob
def curve(name,pts,r,ma,closed=False):
 cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=16;cu.bevel_depth=r;cu.bevel_resolution=3;sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
 for p,v in zip(sp.points,pts):p.co=(*v,1)
 sp.use_cyclic_u=closed;ob=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(ob);ob.data.materials.append(ma);return ob
def archpath(cx,y,z,w,h):
 # semicircular arch, straight shafts.
 r=w/2;return [(cx-r,y,z),(cx-r,y,z+h-r)]+[(cx+r*cos(pi-pi*j/80),y,z+h-r+r*sin(pi-pi*j/80)) for j in range(81)]+[(cx+r,y,z)]
def archface(name,cx,y,z,w,h,depth,ma):
 path=archpath(cx,y,z,w,h);pts=[(x,y0,z0) for x,y0,z0 in path];n=len(pts);verts=pts+[(x,y+depth,z0) for x,_,z0 in pts];faces=[tuple(range(n-1,-1,-1)),tuple(range(n,n*2))]+[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)];return bevel(mesh(name,verts,faces,ma),.035)
def leaf(name,loc,length,width,rot,ma=leafmat):
 verts=[];faces=[];N=9
 for i in range(N):
  t=i/(N-1);x=length*t;wid=width*sin(pi*t)**.8;curveZ=.16*length*sin(pi*t)
  verts.extend([(x,-wid,curveZ-.05*length*sin(pi*t)),(x,0,curveZ),(x,wid,curveZ-.05*length*sin(pi*t))])
 for i in range(N-1):
  for k in range(2):a=i*3+k;faces.append((a,a+3,a+4,a+1))
 ob=mesh(name,verts,faces,ma);ob.location=loc;ob.rotation_euler=rot
 for p in ob.data.polygons:p.use_smooth=True
 so=ob.modifiers.new('Silk thickness','SOLIDIFY');so.thickness=.006
 return ob
# Stage: nested arches with substantial, softly bevelled geometry.
cube('Infinity floor',(0,1,-.15),(200,200,.25),ivory,.03)
archface('Far arched wall',0,2.3,0,6.2,8.0,.4,ivory)
archface('Recessed blush niche',0,1.8,.15,4.65,7.15,.2,blush)
archface('Cotton invitation in niche',0,1.5,.52,3.60,6.0,.16,paper)
for w,h,y in [(6.0,7.86,2.2),(4.5,6.99,1.70),(3.46,5.88,1.42)]:curve('Inlaid champagne arch',archpath(0,y,.18 if w>4 else .57,w,h),.018 if w<4 else .027,gold)
for width,depth,z,h in [(6.3,3.9,0,.16),(5.6,3.3,.16,.16),(4.7,2.5,.32,.16)]:cube('Floating limestone step',(0,1.8-depth/2,z+h/2),(width,depth,h),ivory,.06)
# Gate columns, fluted and capped.
for x in [-2.55,2.55]:
 for z,rad,dep in [(.22,.46,.20),(.45,.36,.13),(6.25,.36,.15),(6.47,.48,.2)]:
  bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=rad,depth=dep,location=(x,.0,z));o=bpy.context.object;o.name='Turned column capital';o.data.materials.append(ivory);bevel(o,.035)
 bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.25,depth=5.7,location=(x,0,3.35));o=bpy.context.object;o.data.materials.append(ivory)
 for j in range(14):
  a=j*2*pi/14;curve('Fine column flute',[(x+.255*cos(a),.255*sin(a),.58),(x+.255*cos(a),.255*sin(a),6.15)],.009,stone)
# Two real hinges and doors. Rectilinear doors framed by the full arched portal.
curve('Gate outer gilded arch',archpath(0,-.42,.45,4.28,6.0),.085,ivory)
curve('Gate fine gold rim',archpath(0,-.52,.45,4.12,5.9),.023,gold)
gates=[]
for side in [-1,1]:
 hinge=bpy.data.objects.new('Left hinged door' if side==-1 else 'Right hinged door',None);bpy.context.collection.objects.link(hinge);hinge.location=(side*2.0,-.42,.55);bpy.context.view_layer.update()
 # Local origin hinge; top uses symmetric arch half.
 x0=side*2.0;inner=0;outer=x0;pts=[(inner,-.42,.55),(outer,-.42,.55),(outer,-.42,4.4)]
 angles=[pi-j*pi/2/50 for j in range(51)] if side==-1 else [j*pi/2/50 for j in range(51)]
 arc=[(2*cos(a),-.42,4.4+2*sin(a)) for a in angles]
 pts+=arc;pts.append((0,-.42,.55))
 n=len(pts);verts=pts+[(x,y+.15,z) for x,y,z in pts];faces=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)]
 ob=bevel(mesh('Ivory carved door',verts,faces,paper),.025);ob.parent=hinge;ob.matrix_parent_inverse=hinge.matrix_world.inverted()
 def parent(ob):ob.parent=hinge;ob.matrix_parent_inverse=hinge.matrix_world.inverted();return ob
 # slim beveled panel trim, raised relief rather than repetitive crude shapes.
 for xx in [side*.13,side*1.84]:parent(curve('Gold door stile',[(xx,-.52,.75),(xx,-.52,4.45)],.016,gold))
 for zz in [.78,1.06,4.42]:parent(curve('Gold door rail',[(side*.13,-.52,zz),(side*1.84,-.52,zz)],.016,gold))
 # Art deco fan rays in arch.
 for j in range(9):
  a=(pi/2)+(j/8)*(pi/2)*(-side)
  if side==-1:a=pi/2+j/8*pi/2
  else:a=pi/2-j/8*pi/2
  parent(curve('Fine curved fan',[(side*.10,-.515,4.40),(1.8*cos(a),-.515,4.4+1.8*sin(a))],.008,gold))
 # Stylized botanical bas-relief within each door.
 for j in range(5):
  zz=1.3+j*.50;xx=side*(.75+.22*sin(j*.8));parent(curve('Botanical branch',[(side*.96,-.54,1.2),(xx,-.54,zz+.4)],.011,gold))
  for sg in [-1,1]:parent(leaf('Gilded olive leaf',(xx,-.55,zz),.35,.085,(pi/2,0,sg*.85+(pi if side==-1 else 0)),gold))
 gates.append(hinge)
 hinge.rotation_euler.z=0;hinge.keyframe_insert('rotation_euler',frame=1);hinge.keyframe_insert('rotation_euler',frame=155);hinge.rotation_euler.z=-side*math.radians(103);hinge.keyframe_insert('rotation_euler',frame=265);hinge.keyframe_insert('rotation_euler',frame=624)
# Seal at the meeting of the doors, floats away as doors open.
bpy.ops.object.empty_add(location=(0,-.66,3.4));sealgroup=bpy.context.object;sealgroup.name='Porcelain monogram seal'
bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=.56,depth=.11,location=(0,-.66,3.4),rotation=(pi/2,0,0));o=bpy.context.object;o.data.materials.append(ivory);bevel(o,.035);o.parent=sealgroup;o.matrix_parent_inverse=sealgroup.matrix_world.inverted()
for r in [.50,.53]:
 ob=curve('Seal fine foil edge',[(r*cos(j*2*pi/96),-.736,3.4+r*sin(j*2*pi/96)) for j in range(96)],.009,gold,True);ob.parent=sealgroup;ob.matrix_parent_inverse=sealgroup.matrix_world.inverted()
fontpath='/usr/share/fonts/opentype/urw-base35/P052-Roman.otf';font=bpy.data.fonts.load(fontpath);italic=bpy.data.fonts.load('/usr/share/fonts/opentype/urw-base35/P052-Italic.otf');sans=bpy.data.fonts.load('/usr/share/fonts/opentype/urw-base35/NimbusSans-Regular.otf')
def text(n,body,x,y,z,size,ma=wine,f=None,spacing=1,extr=.001):
 cu=bpy.data.curves.new(n,'FONT');cu.body=body;cu.font=f or font;cu.size=size;cu.align_x='CENTER';cu.align_y='CENTER';cu.space_character=spacing;cu.extrude=extr;cu.bevel_depth=.0007;cu.bevel_resolution=2;ob=bpy.data.objects.new(n,cu);bpy.context.collection.objects.link(ob);ob.location=(x,y,z);ob.rotation_euler=(pi/2,0,0);cu.materials.append(ma);return ob
ob=text('Embossed RJ','R & J',0,-.746,3.42,.39,gold,italic);ob.parent=sealgroup;ob.matrix_parent_inverse=sealgroup.matrix_world.inverted()
sealgroup.scale=(1,1,1);sealgroup.keyframe_insert('scale',frame=1);sealgroup.keyframe_insert('scale',frame=150);sealgroup.scale=(.001,.001,.001);sealgroup.keyframe_insert('scale',frame=187)
# Actual typography living in the set.
texts=[]
texts.append(text('Together with our families','T O G E T H E R   W I T H   O U R   F A M I L I E S',0,1.29,4.95,.105,gold,sans))
texts.append(text('Raj name','Raj',0,1.25,4.25,.93,wine,italic))
texts.append(text('Ampersand','&',0,1.24,3.55,.41,gold,italic))
texts.append(text('Juhi name','Juhi',0,1.25,2.88,.93,wine,italic))
texts.append(text('Wedding date','16  JANUARY  2027',0,1.27,1.94,.215,wine,font))
texts.append(text('Poetic invitation','The beginning of forever',0,1.27,1.48,.175,wine,italic))
curve('Date rule',[(-.58,1.26,2.28),(.58,1.26,2.28)],.008,gold)
text('Venue line','King Water Park & Resort',0,1.27,1.02,.16,wine,font)
text('Venue location','JETPUR, GUJARAT',0,1.27,.73,.10,gold,sans,1.12)
# Individual silk petals and foliage, fully modelled, moving in 3D.
for side in [-1,1]:
 for k in range(5):
  x=side*(1.9+.16*sin(k*1.1));z=.6+k*.4;y=.15+.1*sin(k)
  curve('Organic stem',[(side*1.9,.3,.5),(x,y,z+.45)],.012,leafmat)
  leaf('Olive leaf',(x,y,z),.5,.10,(pi/2+.2*side,.1,side*1.0),leafmat)
  leaf('Olive leaf',(x,y,z+.18),.43,.08,(pi/2-.2*side,-.15,side*2.3),leafmat)
 # Sculpted open peony, many layered curved petal surfaces.
 for floweridx in range(3):
  fx=side*(1.85+.13*sin(floweridx*1.7));fy=-.1+.07*floweridx;fz=.70+floweridx*.47
  for ring,count in [(0,9),(1,7),(2,5)]:
   for j in range(count):
    ang=j*2*pi/count+ring*.5;ob=leaf('Sculptural rose petal',(fx,fy,fz),.38-ring*.06,.19-ring*.03,(pi/2+.3+ring*.20,ang,ang),blush if (j+ring)%2 else rose)
# Floating petals, varied depth creates parallax. Delicate, not confetti.
for j in range(11):
 x=random.uniform(-2.7,2.7);y=random.uniform(-1.1,.6);z=random.uniform(1.2,6.3)
 ob=leaf('Drifting silk petal',(x,y,z),random.uniform(.11,.19),random.uniform(.05,.085),(random.random()*3,random.random()*3,random.random()*6),blush)
 ob.keyframe_insert('location',frame=1);ob.keyframe_insert('rotation_euler',frame=1);ob.location.x+=random.uniform(-.5,.5);ob.location.z-=random.uniform(.9,1.8);ob.rotation_euler.z+=1.5;ob.rotation_euler.x+=1.0;ob.keyframe_insert('location',frame=624);ob.keyframe_insert('rotation_euler',frame=624)
# Softbox key lights, carefully separated from paper for readable embossing.
for name,loc,energy,color,size,target in [('Large silk key',(-4,-5,9),1100,(1,.88,.69),7,(0,0,3)),('Rose bounce',(4,-1,5),650,(1,.77,.72),5,(0,0,3)),('Roof light',(0,2,10),850,(1,.95,.84),4,(0,0,2))]:
 bpy.ops.object.light_add(type='AREA',location=loc);ob=bpy.context.object;ob.name=name;ob.data.energy=energy;ob.data.color=color;ob.data.shape='DISK';ob.data.size=size;ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.35,-6.4,3.55));cam=bpy.context.object;cam.name='Cinematic dolly';s.camera=cam;cam.data.lens=55;cam.data.sensor_fit='VERTICAL';cam.data.sensor_height=32;cam.data.dof.use_dof=False
for frame,loc,target,lens in [(1,(.40,-6.5,3.65),(0,-.45,3.45),62),(85,(.25,-10.1,3.9),(0,.15,3.38),55),(160,(0,-13.8,4.02),(0,.1,3.35),53),(265,(-.4,-13.6,4.06),(0,.6,3.32),53),(390,(.35,-11.9,3.92),(0,1.1,3.29),55),(480,(0,-11.5,3.80),(0,1.2,3.25),54),(624,(0,-11.1,3.73),(0,1.2,3.20),54)]:
 cam.location=loc;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=lens;cam.keyframe_insert('location',frame=frame);cam.keyframe_insert('rotation_euler',frame=frame);cam.data.keyframe_insert('lens',frame=frame)
# ease all channels naturally.
for ob in bpy.data.objects:
 if ob.animation_data and ob.animation_data.action:
  for fc in ob.animation_data.action.fcurves:
   for kp in fc.keyframe_points:kp.interpolation='BEZIER';kp.handle_left_type='AUTO_CLAMPED';kp.handle_right_type='AUTO_CLAMPED'
# A small soft glare on the bright foil, no excessive bloom.
s.use_nodes=True;tree=s.node_tree;tree.nodes.clear();rl=tree.nodes.new('CompositorNodeRLayers');gl=tree.nodes.new('CompositorNodeGlare');gl.glare_type='FOG_GLOW';gl.quality='MEDIUM';gl.threshold=2.2;gl.mix=-.96;out=tree.nodes.new('CompositorNodeComposite');tree.links.new(rl.outputs['Image'],gl.inputs['Image']);tree.links.new(gl.outputs['Image'],out.inputs['Image'])
bpy.ops.wm.save_as_mainfile(filepath=ROOT+'/Raj-Juhi-Royal-Romance.blend')
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
if 'preview' in args:
 s.render.resolution_percentage=50
 for f in [72,288,450]:
  s.frame_set(f);s.render.filepath=ROOT+f'/preview-{f}.png';t=time.time();bpy.ops.render.render(write_still=True);print('FRAME_SECONDS',f,time.time()-t,flush=True)
else:
 print('SCENE_READY',flush=True)
