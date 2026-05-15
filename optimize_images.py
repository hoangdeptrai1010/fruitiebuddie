import os
from PIL import Image

image_dir = 'assets/images/'
max_width = 600

for filename in os.listdir(image_dir):
    if filename.endswith('.png') or filename.endswith('.jpg'):
        if filename.startswith('qr'):
            continue  # skip qr codes
            
        filepath = os.path.join(image_dir, filename)
        try:
            with Image.open(filepath) as img:
                # Convert RGBA to RGB for webp if necessary, though webp supports RGBA
                
                width_percent = (max_width / float(img.size[0]))
                if width_percent < 1.0:
                    hsize = int((float(img.size[1]) * float(width_percent)))
                    img = img.resize((max_width, hsize), Image.Resampling.LANCZOS)
                
                new_filename = os.path.splitext(filename)[0] + '.webp'
                new_filepath = os.path.join(image_dir, new_filename)
                
                img.save(new_filepath, 'WEBP', quality=85)
                print(f"Converted {filename} to {new_filename}")
        except Exception as e:
            print(f"Failed to convert {filename}: {e}")
