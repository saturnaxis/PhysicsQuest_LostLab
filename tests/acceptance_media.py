"""Reduce assets in a test-only copy, preserving real application code and image aspect ratios."""
from pathlib import Path
import base64,io,re
from PIL import Image

def reduced_media(html):
    cache={}
    def reduce(m):
        data=m.group()
        if data not in cache:
            if data.startswith('data:audio/'): cache[data]='data:audio/mpeg;base64,'
            else:
                im=Image.open(io.BytesIO(base64.b64decode(data.split(',',1)[1])));im.thumbnail((240,240));buf=io.BytesIO();im.save(buf,format='WEBP',quality=55);cache[data]='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
        return cache[data]
    return re.sub(r'data:(?:image/webp|audio/mpeg);base64,[A-Za-z0-9+/=]+',reduce,html)
