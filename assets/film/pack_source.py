import bpy,os
root=os.path.dirname(os.path.abspath(__file__))
for font in bpy.data.fonts:
 if font.filepath and not font.filepath.startswith('<'):
  try:font.pack()
  except Exception as e:print('Font packing note:',font.name,str(e))
bpy.ops.wm.save_as_mainfile(filepath=root+'/Raj-Juhi-Royal-Romance-packed.blend')
print('PACKED_SOURCE_READY')
