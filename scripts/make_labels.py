"""Create original label artwork for the simplified educational 3D models."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
out=ROOT/'public'/'models'/'labels'; out.mkdir(parents=True,exist_ok=True)
serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def label(name, bg, ink, lines):
    im=Image.new('RGBA',(1024,1024),bg); d=ImageDraw.Draw(im)
    for txt,y,size,style in lines:
        font=ImageFont.truetype(serif if style=='serif' else sans,size)
        box=d.textbbox((0,0),txt,font=font); d.text(((1024-box[2])/2,y),txt,font=font,fill=ink)
    im.save(out/f'{name}.png')
label('anr',(0,0,0,0),'#f7d891',[('ESTÉE LAUDER',90,77,'serif'),('Advanced Night',290,65,'serif'),('Repair',378,76,'serif'),('SYNCHRONIZED',581,42,'sans'),('MULTI-RECOVERY COMPLEX',649,38,'sans'),('30 mL',845,48,'serif')])
label('renergie',(0,0,0,0),'#262239',[('LANCÔME',70,108,'serif'),('PARIS',220,53,'sans'),('RÉNERGIE',376,85,'serif'),('H.P.N. 300-PEPTIDE CREAM',545,44,'sans'),('50 mL',793,53,'serif')])
label('dior',(0,0,0,0),'#743c50',[('DIOR',190,185,'serif'),('ADDICT',450,86,'sans'),('LIP GLOW',615,61,'sans')])
label('olaplex',(0,0,0,0),'#211d1d',[('OLAPLEX',80,112,'sans'),('Nº.3',270,130,'serif'),('HAIR PERFECTOR',490,68,'sans'),('HAIR TREATMENT',625,44,'sans'),('100 mL',850,50,'sans')])
label('jo-malone','#f8f2e6','#292421',[('JO MALONE',110,91,'serif'),('LONDON',278,66,'sans'),('ENGLISH PEAR',490,67,'serif'),('& FREESIA',590,67,'serif'),('COLOGNE · 30 mL',820,40,'sans')])
label('pillow-talk',(0,0,0,0),'#522a2a',[('CT',110,220,'serif'),('PILLOW TALK',580,64,'serif')])
