# -*- coding: utf-8 -*-
# 聖經地名的位置、出處：python3 tools/places_data.py → src/gen/places.json、src/gen/holymap.json（資料來源更新、或改了 src/places/names.txt 才需要跑）
# 來源（放在 GEOSRC，預設 /home/claude/ext）：
#   obg/  OpenBible.info Bible-Geocoding-Data（CC BY 4.0），github.com/openbibleinfo/Bible-Geocoding-Data
#   ne/   Natural Earth 1:10m（公有領域），github.com/nvkelso/natural-earth-vector
import json, re, io, os, sys
from shapely.geometry import shape, Point, box
from shapely.ops import unary_union
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('GEOSRC', '/home/claude/ext')
OS_ = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
OI = dict((o, i) for i, o in enumerate(OS_))
NAMES = {}
for l in io.open(ROOT + '/src/places/names.txt', encoding='utf-8'):
    if l.strip() and l[0] != '#': p = l.rstrip('\n').split('|'); NAMES[p[0]] = p[1]
A = dict((a['friendly_id'], a) for a in (json.loads(l) for l in io.open(SRC + '/obg/data/ancient.jsonl', encoding='utf-8')))
IDS = set(c['id'] for c in json.load(io.open(ROOT + '/src/gen/countries.json', encoding='utf-8')))
NE = json.load(io.open(SRC + '/ne/geojson/ne_10m_admin_0_countries.geojson', encoding='utf-8'))
CS = []
for f in NE['features']:
    p = f['properties']; c = p['ISO_A3_EH'] if p['ISO_A3_EH'] in IDS else p['ADM0_A3']
    c = {'PSX': 'PSE', 'CYN': 'CYP'}.get(c, c)
    CS.append((c, shape(f['geometry'])))
DS = json.load(io.open(SRC + '/ne/geojson/ne_10m_admin_0_disputed_areas.geojson', encoding='utf-8'))
GOLAN = unary_union([shape(f['geometry']) for f in DS['features'] if 'Golan' in (f['properties'].get('BRK_NAME') or f['properties'].get('NAME') or '')])
def country(lon, lat):
    pt = Point(lon, lat)
    if GOLAN.contains(pt): return '-'   # 戈蘭高地：有爭議，不標國名
    if 35.22 <= lon <= 35.26 and 31.76 <= lat <= 31.80: return 'ISR'   # 耶路撒冷舊城一帶，與「聖經地理」原有寫法一致
    for c, g in CS:
        if g.contains(pt): return c if c in IDS else ''
    best = min(((g.distance(pt), c) for c, g in CS), key=lambda x: x[0])
    return best[1] if best[0] < 0.12 and best[1] in IDS else ''
TM = {'settlement': 'city', 'district in settlement': 'city', 'fortification': 'city', 'region': 'land', 'natural area': 'land', 'forest': 'land', 'people group': 'land', 'field': 'land', 'garden': 'land', 'mine': 'land',
      'mountain': 'hill', 'mountain range': 'hill', 'hill': 'hill', 'mountain ridge': 'hill', 'mountain pass': 'hill', 'cliff': 'hill', 'rock': 'hill', 'promontory': 'hill',
      'valley': 'vall', 'wadi': 'water', 'river': 'water', 'canal': 'water', 'spring': 'water', 'well': 'water', 'pool': 'water', 'body of water': 'water', 'ford': 'water',
      'island': 'isle', 'campsite': 'camp', 'gate': 'bldg', 'structure': 'bldg', 'hall': 'bldg', 'room': 'bldg', 'altar': 'bldg', 'road': 'bldg', 'tree': 'land', 'stone heap': 'hill'}
def refs(a):
    out = {}
    for v in a.get('verses', []):
        b, c, n = v['osis'].split('.'); out[(OI[b], int(c), int(n))] = len(v.get('translations', []))
    return out
def strip(s): return re.sub(r'<[^>]+>', '', s or '').strip()
OUT = {}
for k, n in NAMES.items():
    if n[0] in '->': continue
    a = A[k]; R = refs(a)
    for k2, n2 in NAMES.items():
        if n2 == '>' + k:
            for r, c in refs(A[k2]).items(): R[r] = max(c, R.get(r, 0))
    ids = sorted(a['identifications'], key=lambda i: -max(i['score'].get('time_total', 0), 0 if i['score'].get('time_values') else i['score'].get('vote_total', 0)))
    top = None; unk = 0
    for i in ids:
        s = max(i['score'].get('time_total', 0), 0 if i['score'].get('time_values') else i['score'].get('vote_total', 0))
        rs = [r for r in i.get('resolutions', []) if r.get('lonlat')]
        if not rs:
            if not top: unk = max(unk, s)
            continue
        if not top: top = (s, i, rs[0])
    ty = 'city'
    for t in a.get('types', []):
        if t in TM: ty = TM[t]; break
    d = {'t': ty, 'r': [[r[0], r[1], r[2], c] for r, c in sorted(R.items())]}
    if top:
        s, i, r = top; bt = min([1000] + [x.get('best_time_score') or 1000 for x in [r]])
        s = s * bt / 1000.0
        lon, lat = [float(x) for x in r['lonlat'].split(',')]
        d['s'] = int(s); d['u'] = int(unk)
        d['q'] = 3 if s >= 500 else 2 if s >= 230 and s > unk else 1 if s >= 90 else 0
        d['ll'] = [round(lat, 4), round(lon, 4)]; d['c'] = country(lon, lat)
        m = strip(i.get('description')) if i.get('id_source') == 'modern' else strip(r.get('description'))
        d['m'] = m; d['pt'] = 1 if r.get('ancient_geometry') == 'point' and not i.get('geometry_radius_meters') else 0
    else: d['q'] = 0
    OUT[k] = d
json.dump(OUT, io.open(ROOT + '/src/gen/places.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
import collections
print('地名', len(OUT), '確定程度', collections.Counter(d['q'] for d in OUT.values()), '類別', collections.Counter(d['t'] for d in OUT.values()), collections.Counter(d.get('c') for d in OUT.values()).most_common(40))

# ── 聖經世界的細地圖：座標與 map.json 相同（寬 1000、高 500 的經緯度投影），取小數 2 位 ──
def xy(p): return '%.2f %.2f' % ((p[0] + 180) / 360.0 * 1000, (90 - p[1]) / 180.0 * 500)
def path(g, close=True):
    out = []
    gs = list(g.geoms) if hasattr(g, 'geoms') else [g]
    for q in gs:
        if q.is_empty: continue
        rings = [q.exterior] + list(q.interiors) if q.geom_type == 'Polygon' else [q] if q.geom_type == 'LineString' else []
        for r in rings:
            pts = [xy(p) for p in r.coords]; ded = [pts[0]]
            for p in pts[1:]:
                if p != ded[-1]: ded.append(p)
            if len(ded) < (4 if close else 2): continue
            out.append('M' + 'L'.join(ded[:-1] if close else ded) + ('Z' if close else ''))
    return ''.join(out)
WIDE = box(-12, 10, 75, 48); NEAR = box(33.6, 28.8, 37.4, 34.6)
def simp(g, clip, tol, amin):
    g = g.intersection(clip).simplify(tol, preserve_topology=True)
    ps = [q for q in (g.geoms if hasattr(g, 'geoms') else [g]) if q.geom_type == 'Polygon' and q.area > amin]
    return unary_union(ps) if ps else None
H = {'c': [], 'l': [], 'r': []}
for c, g in CS:
    if not g.intersects(WIDE): continue
    parts = []
    if g.intersects(NEAR): q = simp(g, WIDE, 0.008, 0.0003)
    else: q = simp(g, WIDE, 0.05, 0.004)
    if q and not q.is_empty: H['c'].append([c if c in IDS else '', path(q)])
for f in json.load(io.open(SRC + '/ne/geojson/ne_10m_lakes.geojson', encoding='utf-8'))['features']:
    g = shape(f['geometry'])
    if g.intersects(NEAR): g = simp(g, WIDE, 0.004, 0.0002)
    elif g.intersects(WIDE) and g.area > 0.08: g = simp(g, WIDE, 0.04, 0.01)
    else: continue
    if g and not g.is_empty: H['l'].append(path(g))
KEEP = re.compile('Jordan|Nile|Nil|Tigris|Dicle|Dijlah|Euphrates|Firat|Furat|Shatt|Orontes|Asi|Yarm|Zarq|Litani', re.I)
seen = set()
for f in json.load(io.open(SRC + '/ne/geojson/ne_10m_rivers_lake_centerlines.geojson', encoding='utf-8'))['features']:
    if not f['geometry']: continue
    p = f['properties']; nm = ' '.join(str(p.get(k) or '') for k in ('name', 'name_en')); g = shape(f['geometry'])
    if KEEP.search(nm) and g.intersects(box(28, 10, 50, 41)):
        seen.add(nm); g = g.intersection(box(28, 10, 50, 41)).simplify(0.005 if g.intersects(NEAR) else 0.03)
        H['r'].append(path(g, False))
H['r'] = [x for x in H['r'] if x]
s = json.dumps(H, separators=(',', ':')); io.open(ROOT + '/src/gen/holymap.json', 'w').write(s)
print('細地圖', len(s), len(H['c']), len(H['l']), sorted(seen))
