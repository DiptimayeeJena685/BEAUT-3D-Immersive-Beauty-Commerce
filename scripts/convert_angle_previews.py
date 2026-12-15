from PIL import Image
from pathlib import Path
for f in (Path(__file__).resolve().parents[1]/"public/images/views").glob("*.png"):
    Image.open(f).save(f.with_suffix(".webp"),quality=90,method=6)
    f.unlink()
