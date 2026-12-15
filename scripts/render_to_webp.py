"""Convert generated Blender renders to web-friendly previews."""
from pathlib import Path
from PIL import Image
for png in (Path(__file__).resolve().parents[1]/"public/images").glob("*.png"):
    Image.open(png).convert("RGB").save(png.with_suffix(".webp"),quality=88,method=6)
    png.unlink()
