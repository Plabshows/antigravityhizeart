import urllib.request
from bs4 import BeautifulSoup
import os
import re
from urllib.parse import urljoin

url = "https://hizeart.com/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read()
except Exception as e:
    print(f"Error fetching {url}: {e}")
    exit(1)

soup = BeautifulSoup(html, 'html.parser')
img_tags = soup.find_all('img')

os.makedirs('downloaded_images', exist_ok=True)

for img in img_tags:
    src = img.get('src')
    if not src:
        src = img.get('data-src')
    if src:
        full_url = urljoin(url, src)
        name = os.path.basename(full_url.split('?')[0])
        print(f"Found image: {full_url}")
        if not name.endswith('.jpg') and not name.endswith('.png') and not name.endswith('.webp'):
            continue
        try:
            img_data = urllib.request.urlopen(urllib.request.Request(full_url, headers={'User-Agent': 'Mozilla/5.0'})).read()
            with open(os.path.join('downloaded_images', name), 'wb') as handler:
                handler.write(img_data)
        except Exception as e:
            print(f"Error downloading {full_url}: {e}")

