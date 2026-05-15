import codecs
with codecs.open('assets/js/origin-data.js', 'r', 'utf-8') as f:
    text = f.read()

replacements = {
    "'Vinamit'": "'Vinamit', website: 'https://vinamit.com.vn/'",
    "'Vina T&T Group'": "'Vina T&T Group', website: 'https://vinatt.com/'",
    "'Nafoods Group'": "'Nafoods Group', website: 'https://nafoods.com/'",
    "'Kim Nhung Dong Thap'": "'Kim Nhung Dong Thap', website: 'https://kimnhung.com/'",
    "'Queen Farm'": "'Queen Farm', website: 'https://queenfarm.vn/'",
    "'Betrimex'": "'Betrimex', website: 'https://betrimex.com.vn/'",
    "'Dalat GAP Store'": "'Dalat GAP Store', website: 'https://dalatgapstore.com/'",
    "'Green Import Co.'": "'Green Import Co.', website: 'https://www.zespri.com/'"
}

for k, v in replacements.items():
    text = text.replace(k, v)

with codecs.open('assets/js/origin-data.js', 'w', 'utf-8') as f:
    f.write(text)
