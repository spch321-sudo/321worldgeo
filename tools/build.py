# -*- coding: utf-8 -*-
# 321世界地理：python3 tools/build.py
# 來源：src/gen/*.json（tools/data.py 產生）、src/earth.txt、src/gospel.txt、src/bible.txt、src/church_*.txt
# 產出：data/*.json、index.html、sw.js、version.json、sc/
import json, re, os, io, time, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUV = '/home/claude/cuv'
VER = '1.0.' + time.strftime('%Y%m%d%H%M', time.gmtime(time.time() + 8 * 3600))
def rd(p): return io.open(ROOT + '/' + p, encoding='utf-8').read()
def lines(p): return [l.rstrip('\n') for l in rd(p).split('\n') if l.strip() and not (l.startswith('#') and not l.startswith('##'))]

# ── 經文（和合本）──
toc = json.load(io.open(CUV + '/toc.json', encoding='utf-8'))
AB = {}
for b in toc: AB[b['azh']] = b; AB[b['zh']] = b
SH = {}
def book(b):
    if b['shard'] not in SH: SH[b['shard']] = json.load(io.open(CUV + '/%s.json' % b['shard'], encoding='utf-8'))
    return SH[b['shard']][b['id']]
def clean(t): return re.sub(r'\s+', '', re.sub(u'〔[^〕]*〕', '', t))
def verse(b, c, v):
    chs = book(b)
    if c < 1 or c > len(chs): return None
    out = []; cur = None
    for para in chs[c - 1]:
        i = 1
        while i < len(para) - 1:
            n, t = para[i], para[i + 1]; i += 2
            if n != 0: cur = n
            if cur == v: out.append(t)
    return clean(''.join(out)) if out else None
REF = re.compile(r'^(\S+?) ?(\d+):(\d+)(?:-(\d+))?$')
VERSES = {}; BAD = []
# 經文資料用的是新式譯名；和合本原來的名字加在括號裡
GLOSS = [(u'泰爾', u'推羅'), (u'塞魯士', u'古列'), (u'塞浦路斯', u'居比路'), (u'馬耳他', u'米利大'), (u'底格里斯', u'希底結'), (u'幼發拉底河', u'伯拉河')]
def gloss(t):
    for a, b in GLOSS:
        if a in t and (a + u'（' + b) not in t: t = t.replace(a, a + u'（' + b + u'）', 1)
    return t
def getref(r):
    r = r.strip()
    if r in VERSES: return r
    m = REF.match(r)
    if not m or m.group(1) not in AB: BAD.append(r); return None
    b = AB[m.group(1)]; c = int(m.group(2)); v1 = int(m.group(3)); v2 = int(m.group(4) or v1)
    ts = [verse(b, c, v) for v in range(v1, v2 + 1)]
    if not all(ts): BAD.append(r); return None
    VERSES[r] = [b['zh'] + ' ' + str(c) + ':' + str(v1) + ('-' + str(v2) if v2 != v1 else ''), gloss(''.join(ts))]
    return r

# ── 地球篇 ──
EARTH = []; cur = None
for l in lines('src/earth.txt'):
    if l.startswith('## '):
        p = l[3:].split('|'); cur = {'id': p[0].strip(), 't': p[1].strip(), 's': p[2].strip(), 'b': [], 'ask': [], 'pray': ''}; EARTH.append(cur)
    elif l.startswith('V:'):
        r = getref(l[2:]);
        if r: cur['b'].append(['v', r])
    elif l.startswith('ASK:'): cur['ask'].append(l[4:].strip())
    elif l.startswith('PRAY:'): cur['pray'] = l[5:].strip()
    elif l.startswith('### '): cur['b'].append(['h', l[4:].strip()])
    else: cur['b'].append(['p', l.strip()])

# ── 國家 ──
C = json.load(io.open(ROOT + '/src/gen/countries.json', encoding='utf-8'))
IDS = set(c['id'] for c in C); NAME = dict((c['id'], c['n']) for c in C)
CH = {}
for f in sorted(os.listdir(ROOT + '/src')):
    if f.startswith('church_') and f.endswith('.txt'):
        for l in lines('src/' + f):
            p = [x.strip() for x in l.split('|')]
            if len(p) != 4 or p[0] not in IDS: print('!! 福音與教會格式', f, l[:20]); continue
            if p[0] in CH: print('!! 重複', p[0])
            CH[p[0]] = p[1:]
def ymd(s):
    s = s.strip(); a = s.startswith('~'); return [int(s.lstrip('~')), 1 if a else 0]
GOS = []
for l in lines('src/gospel.txt'):
    p = [x.strip() for x in l.split('|')]
    if len(p) != 6 or p[2] not in IDS: print('!! 福音腳蹤格式', l[:20]); continue
    la, lo = [float(x) for x in p[3].split(',')]
    GOS.append({'y': ymd(p[0]), 'pl': p[1], 'c': p[2], 'xy': [round((lo + 180) / 360.0 * 1000, 1), round((90 - la) / 180.0 * 500, 1)], 't': p[4], 'd': p[5]})
BIB = []
BKEY = dict(x.split('=') for x in u'兩河流域=mesopotamia|亞拉臘山=ararat|巴別=babel|吾珥=ur-1|哈蘭=haran|示劍=shechem|歌珊=goshen-1|西奈山=mount-sinai|耶利哥=jericho-1|伯利恆=bethlehem-1|耶路撒冷=jerusalem|拿撒勒=nazareth|加利利海=sea-of-galilee|尼尼微=nineveh|巴比倫=babylon-1|書珊=susa|泰爾（推羅）=tyre|大馬士革=damascus|安提阿=antioch-1|塞浦路斯（居比路）=cyprus|以弗所=ephesus|腓立比=philippi|雅典=athens|哥林多=corinth|馬爾他（米利大）=malta|羅馬=rome|拔摩島=patmos'.split('|'))
for l in lines('src/bible.txt'):
    p = [x.strip() for x in l.split('|')]
    if len(p) != 5 or p[1] not in IDS: print('!! 聖經地理格式', l[:20]); continue
    la, lo = [float(x) for x in p[2].split(',')]
    BIB.append({'n': p[0], 'c': p[1], 'xy': [round((lo + 180) / 360.0 * 1000, 1), round((90 - la) / 180.0 * 500, 1)], 'r': getref(p[3]), 'd': p[4], 'k': BKEY.get(p[0], '')})
# 政體只寫制度的名稱，不加評語
GOVFIX = {'ERI': u'總統制共和國（一黨制）', 'TKM': u'總統制共和國', 'UZB': u'總統制共和國', 'BLR': u'總統制共和國',
          'CUB': u'社會主義共和國（共產黨領導）', 'CHN': u'社會主義共和國（共產黨領導）', 'LAO': u'社會主義共和國（人民革命黨領導）', 'VNM': u'社會主義共和國（共產黨領導）',
          'PRK': u'社會主義共和國（勞動黨領導）', 'AFG': u'伊斯蘭酋長國', 'IRN': u'伊斯蘭共和國'}
for c in C:
    if c['id'] in CH: c['ch'] = CH[c['id']]
    if c['id'] in GOVFIX: c['gov'] = GOVFIX[c['id']]
    elif c['gov'] == u'君主專制': c['gov'] = u'絕對君主制'
    if c.get('hp'): c['hp'] = c['hp'][1]
    if c['id'] in ('VAT', 'PSE'): c['un'] = 2   # 聯合國觀察員國
    if c['id'] == 'VAT': c['area'] = 0.44
    c['un'] = 1 if c['un'] is True else (0 if c['un'] is False else c['un'])
MAP = json.load(io.open(ROOT + '/src/gen/map.json', encoding='utf-8'))

def dump(d, name, obj, conv=None):
    s = json.dumps(obj, ensure_ascii=False, separators=(',', ':'))
    if conv: s = conv(s)
    if not os.path.isdir(d): os.makedirs(d)
    io.open(d + '/' + name, 'w', encoding='utf-8').write(s)
TEXT = {'earth': EARTH, 'gospel': GOS, 'bible': BIB, 'verses': VERSES}
dump(ROOT + '/data', 'countries.json', C); dump(ROOT + '/data', 'map.json', MAP); dump(ROOT + '/data', 'text.json', TEXT)
tpl = rd('tools/index.html').replace('@@VER@@', VER)
io.open(ROOT + '/index.html', 'w', encoding='utf-8').write(tpl.replace('@@LANG@@', 'tc'))
io.open(ROOT + '/sw.js', 'w', encoding='utf-8').write(rd('tools/sw.js').replace('@@VER@@', VER))
io.open(ROOT + '/version.json', 'w', encoding='utf-8').write(json.dumps({'v': VER}))

# ── 簡體版：只轉字，另補大陸通行的國名 ──
try:
    from opencc import OpenCC
    cc = OpenCC('tw2s')
    SCN = {}
    for l in lines('src/names_sc.txt'):
        p = [x.strip() for x in l.split('|')]
        SCN[p[0]] = p[1:]
    # 內文裡出現的臺灣譯名 → 大陸通行譯名（長的先換）
    # 內文裡出現的臺灣譯名 → 大陸通行譯名。一次比對完，長的優先；
    # 「哈薩克→哈薩克斯坦」這種只是加字的不換內文（免得「哈薩克族」變成「哈薩克斯坦族」），「馬利」也不換（免得動到「馬利亞」）。
    PM = {}
    for k, v in SCN.items():
        a = cc.convert(NAME[k])
        if a != v[0] and not v[0].startswith(a) and a != u'马利': PM[a] = v[0]
    WORDS = [x.split('=') for x in lines('src/words_sc.txt')]
    for a, b2 in WORDS: PM[a] = b2
    PRE = re.compile('|'.join(sorted((re.escape(x) for x in PM), key=lambda x: -len(x))))
    def sc(s):
        return PRE.sub(lambda m: PM[m.group(0)], cc.convert(s))
    C2 = json.loads(sc(json.dumps(C, ensure_ascii=False)))
    for c in C2:
        if c['id'] in SCN:
            c['n'] = SCN[c['id']][0]
            if len(SCN[c['id']]) > 1 and SCN[c['id']][1]: c['cap'] = SCN[c['id']][1]
    dump(ROOT + '/sc/data', 'countries.json', C2); dump(ROOT + '/sc/data', 'map.json', MAP); dump(ROOT + '/sc/data', 'text.json', TEXT, sc)
    h = sc(tpl)
    for x, y in [('lang="zh-TW"', 'lang="zh-CN"'), ('href="favicon.png"', 'href="../favicon.png"'), ('href="apple-touch-icon.png"', 'href="../apple-touch-icon.png"'),
                 ('href="spk.css', 'href="../spk.css'), ('src="tts321.js', 'src="../tts321.js'), ('src="bgm321.js', 'src="../bgm321.js'),
                 ('img/cover-tc.jpg', '../img/cover-tc.jpg'), ('@@LANG@@', 'sc'), ("icon:'icon-512.png'", "icon:'../icon-512.png'"), ("'version.json?t='", "'../version.json?t='"),
                 ("register('sw.js',", "register('../sw.js',"), ("REF321.init({lang:'tc'})", "REF321.init({lang:'sc'})"), ("script:'tc'", "script:'sc'"), ("STD321='tw'", "STD321='cn'"), (u'「依注音」', u'「依拼音」'), (u"'依注音'", u"'依拼音'"), ("lang:'zh-TW'", "lang:'zh-CN'")]:
        if x not in h: print('!! 簡體版樣板找不到', x)
        h = h.replace(x, y)
    io.open(ROOT + '/sc/index.html', 'w', encoding='utf-8').write(h)
    man = json.load(io.open(ROOT + '/manifest.json', encoding='utf-8'))
    man.update({'name': u'321世界地理', 'short_name': u'321世界地理', 'description': u'认识神所造的地球、世界各国，和福音在全地的脚踪', 'lang': 'zh-CN'})
    for ic in man['icons']: ic['src'] = '../' + ic['src']
    json.dump(man, io.open(ROOT + '/sc/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False)
except ImportError:
    print('!! 沒有 opencc，略過簡體版')
exec(io.open(ROOT + '/tools/en_build.py', encoding='utf-8').read())
exec(io.open(ROOT + '/tools/places_build.py', encoding='utf-8').read())
exec(io.open(ROOT + '/tools/journeys_build.py', encoding='utf-8').read())
print('版本', VER, '地球篇', len(EARTH), '國家', len(C), '福音與教會', len(CH), '福音腳蹤', len(GOS), '聖經地理', len(BIB), '經文', len(VERSES))
if BAD: print('!! 取不到的出處：', BAD)
if '--verses' in sys.argv:
    for k in VERSES: print(k, VERSES[k][1])
