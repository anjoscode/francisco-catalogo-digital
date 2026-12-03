# Prepara fotografias de fontes públicas, sem recriar rótulos ou embalagens.
import base64, io, json, pathlib, re, urllib.request, urllib.parse
from PIL import Image, ImageOps, ImageDraw

ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=pathlib.Path('/tmp/fotos-francisco')
OUT.mkdir(exist_ok=True)
manifest=json.loads((ROOT/'backend/src/config/demoCatalog.json').read_text())
allowed={'s3.amazonaws.com','like-prd.nyc3.digitaloceanspaces.com'}
def get(url):
    u=urllib.parse.urlsplit(url)
    if u.scheme!='https' or u.hostname not in allowed: raise ValueError('Fonte não autorizada')
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'FRANCISCO catalog photo audit'}),timeout=15) as r:
        if urllib.parse.urlsplit(r.geturl()).hostname not in allowed: raise ValueError('Redirecionamento não autorizado')
        data=r.read(8_000_001)
    if len(data)>8_000_000: raise ValueError('Imagem muito grande')
    im=ImageOps.exif_transpose(Image.open(io.BytesIO(data)))
    if im.width*im.height>25_000_000: raise ValueError('Resolução excessiva')
    im=im.convert('RGBA')
    canvas=Image.new('RGBA',im.size,'white')
    canvas.alpha_composite(im)
    return canvas.convert('RGB')
def save(name,img):
    img.thumbnail((900,900),Image.Resampling.LANCZOS)
    dest=OUT/(name+'.webp')
    img.save(dest,'WEBP',quality=88,method=6)
    data=dest.read_bytes()
    print('PHOTO_OK',name,len(data),img.size)
    encoded=base64.b64encode(data).decode()
    for i in range(0,len(encoded),3000): print('PHOTO_B64',name,i//3000,encoded[i:i+3000])
for i,p in enumerate(manifest['products']):
    url=p.get('original_image_url') or p.get('image_url')
    if not url or not url.startswith('https://'): continue
    try: save(f'demo-{i+1:02}',get(url))
    except Exception as exc: print('PHOTO_FAIL',f'demo-{i+1:02}',type(exc).__name__,str(exc)[:120])
# Composição lado a lado de três fotografias oficiais, sem gerar embalagens.
try:
    urls=['https://s3.amazonaws.com/atlanticafiles/produtos/df878829-c5b5-4a7d-939b-be7d178b1568.jpg','https://s3.amazonaws.com/atlanticafiles/produtos/7b1aff15-0ed0-412a-a284-fae160f80fca.jpg','https://s3.amazonaws.com/atlanticafiles/produtos/cfe0a273-a5bb-4f4d-a2c6-47ea95b43518.jpg']
    tiles=[get(url) for url in urls]
    sheet=Image.new('RGB',(900,600),'white')
    for i,tile in enumerate(tiles):
        tile.thumbnail((296,520),Image.Resampling.LANCZOS)
        sheet.paste(tile,(i*300+(300-tile.width)//2,(560-tile.height)//2))
    save('demo-02',sheet)
except Exception as exc: print('PHOTO_FAIL','demo-02',type(exc).__name__,str(exc)[:120])
