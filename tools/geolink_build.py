# -*- coding: utf-8 -*-
# 經文地名連結的對照表：python3 tools/geolink_build.py [--review]
# 產出 geolink/geo321.zh.json、.zs.json、.en.json；geolink/geo321.js 是執行檔（手寫）。這四個檔複製到 bible、321biblemusic 的根目錄。
# 每一節只連 OpenBible 指明「這一節講的是這個地方」的名字，所以同名的人、同名的不同城不會連錯。
# 資料：{"n":[[字串,地名代號,連結起點,連結長度],…],"v":{"書":{"章":"節:名字編號,…;…"}}}；書從 0 起、章節從 1 起。後兩欄只有單字地名才有（字串是上下文）。
import json, re, io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('GEOSRC', '/home/claude/ext'); CUV = '/home/claude/cuv'; B = os.environ.get('BIBLE321', '/home/claude/bible')
REV = '--review' in sys.argv
from opencc import OpenCC
cc = OpenCC('tw2s').convert
toc = json.load(io.open(CUV + '/toc.json', encoding='utf-8'))
G = json.load(io.open(ROOT + '/src/gen/places.json', encoding='utf-8'))
NM = {}; MG = {}
for l in io.open(ROOT + '/src/places/names.txt', encoding='utf-8'):
    if not l.strip() or l[0] == '#': continue
    p = l.rstrip('\n').split('|')
    if p[1][0] == '>': MG.setdefault(p[1][1:], []).append(p[0])
    elif p[1][0] != '-': NM[p[0]] = (p[1], p[2].split(u'、') if len(p) > 2 else [])
OB = dict((a['friendly_id'], a) for a in (json.loads(l) for l in io.open(SRC + '/obg/data/ancient.jsonl', encoding='utf-8')))
slug = lambda k: re.sub(r'-+', '-', re.sub(r"[^a-z0-9]+", '-', k.lower().replace(u'’', ''))).strip('-')
def flat(lang):
    T = {}; sh = {}
    for i, b in enumerate(toc):
        if b['shard'] not in sh: sh[b['shard']] = json.load(io.open(B + '/bible.%s.%s.json' % (lang, b['shard']), encoding='utf-8'))
        for c, paras in enumerate(sh[b['shard']][b['id']], 1):
            cur = None
            for p in paras:
                for k in range(1, len(p) - 1, 2):
                    if p[k]: cur = p[k]
                    T[(i, c, cur)] = T.get((i, c, cur), '') + ('' if lang != 'en' else ' ') + p[k + 1]
    return T
nz = lambda s: re.sub(u'[‧·•\\s]', '', re.sub(u'（.*?）|〔[^〕]*〕', '', s))
SUF = re.compile(u'(的水源|的樹林|曠野|平原|[山河城谷泉溪海坡門島洞])$')
# 去掉尾字以後不是地名、或太容易誤連的
NOT = set(u'神的 流淚 柳樹 滅亡 漂布 皂莢 泉門 高原 河西 哈米 欣嫩子 比拉 清除 大海 曠野 西海 東海 地中海 伯示麥人'.split()) - set(u'高原 大海 河西 泉門'.split())
EXTRA = {'City of David': [u'大衛的城'], 'Benjamin Gate': [u'便雅憫高門'], 'Thebes': [u'挪亞們'], 'Sea of Galilee': [u'加利利的海'], 'Mount of Olives': [u'橄欖樹山']}
# 單字地名「但」：支派（但人）和先祖的名字不連
SKIP1 = lambda n, l, r: n == u'但' and (r in u'人雅' or l in u'子祖威')
def names_zh(k):
    n, al = NM[k]; c = [nz(n)] + [nz(x) for x in al]
    s = SUF.sub('', c[0]);
    if s != c[0] and len(s) > 1 and s not in NOT and k not in ('City of David', 'Benjamin Gate', 'Horesh'): c.append(s)
    c += EXTRA.get(k, [])
    return [x for x in dict.fromkeys(c) if x]
def names_en(k):
    out = {}
    for x in [k] + MG.get(k, []):
        out[re.sub(r' \d+$', '', x)] = 1
        for t in OB[x].get('translation_name_counts', {}): out[re.sub(r'<[^>]+>', '', t)] = 1
    return [t for t in out if okk(t, k) and t not in ('Sea', 'River', 'The River', 'Valley', 'City', 'Gate', 'Pul', 'Lake', 'Spring', 'Hill', 'Mount', 'Angle', 'Ephraim Gate Gate') and re.match(r"^[A-Z]", t) and len(t) > 1]
PAT = {}
def pat_en(n):
    if n not in PAT: PAT[n] = re.compile(r"(?<![A-Za-z])" + re.sub(r"[-\s’']+", lambda m: u"[-\\\\s’']*", re.sub(r"([.()])", r"\\\1", n)) + r"(?![a-z])")
    return PAT[n]
ALLN = [(x, slug(k)) for k in NM for x in names_zh(k)]
LONG = {}; BACK = {}
for n, _ in ALLN:
    BACK[cc(n)] = n
    if n not in LONG: LONG[n] = [(L, sl) for L, sl in ALLN if len(L) > len(n) and n in L and not L.startswith(n)]
# 英文：譯本裡用來代稱的字，若本身是別處的名字就不連
ENB = {}
for k in NM: ENB.setdefault(re.sub(r' \d+$', '', k), set()).add(k)
STOP = set('Israel Judah Jews Esau Hadadezer Vedan Rahab Babylonian Apharsites Asiarchs Philistines Chaldaeans Syrians'.split())
def okk(t, k):
    w = set(re.findall('[a-z]+', t.lower())); own = set(re.findall('[a-z]+', k.lower()))
    if w & own or (t, k) in (('Zion', 'Jerusalem'),): return True
    if t in STOP: return (t, k) == ('Syrians', 'Syria 1')
    return t not in ENB or k in ENB[t]
R = {}
for k in NM:
    for x in [k]:
        if x in G:
            for r in G[x]['r']: R.setdefault((r[0], r[1], r[2]), []).append(k)
def build(lang):
    T = flat(lang); N = []; NI = {}; V = {}; stat = {}; links = 0
    conv = cc if lang == 'zs' else (lambda s: s)
    for r in sorted(R):
        if r not in T: continue
        raw = T[r]; tx = raw if lang == 'en' else nz(raw); F = []
        for k in R[r]:
            for n in (names_en(k) if lang == 'en' else [conv(x) for x in names_zh(k)]):
                if lang == 'en':
                    for m in pat_en(n).finditer(tx): F.append((m.start(), m.end(), m.group(0), k, None))
                elif len(n) == 1:
                    for m in re.finditer(n, tx):
                        a, b = m.start(), m.end(); L = tx[max(0, a - 1):a]; Q = tx[b:b + 1]
                        if (L and Q) and SKIP1(n, L, Q): continue
                        F.append((a, b, L + n + Q, k, (len(L), 1)))
                else:
                    a = tx.find(n)
                    while a >= 0:
                        # 其實是更長的地名的後半段（巴力毗珥的「毗珥」、隱多珥的「多珥」）就不連
                        if not any(o and any(q >= 0 and q < a < q + len(L) for q in [tx.find(L, max(0, a - len(L) + 1), a + len(L))]) for L, o in ((conv(L), sl != slug(k)) for L, sl in LONG.get(n if lang == 'zh' else BACK.get(n, n), []))): F.append((a, a + len(n), n, k, None))
                        a = tx.find(n, a + len(n))
        F.sort(key=lambda f: (f[0], -(f[1] - f[0]))); last = -1; ids = []
        for a, b, n, k, o in F:
            if a < last: continue
            last = b; links += 1
            key = (n, slug(k), o)
            if key not in NI: NI[key] = len(N); N.append([n, slug(k)] + (list(o) if o else [])); stat[key] = []
            stat[key].append((r, tx[max(0, a - 6):b + 6]))
            if NI[key] not in ids: ids.append(NI[key])
        if ids: V.setdefault(str(r[0]), {}).setdefault(str(r[1]), []).append('%d:%s' % (r[2], ','.join(map(str, ids))))
    for b in V:
        for c in V[b]: V[b][c] = ';'.join(V[b][c])
    return N, V, stat, links
if __name__ == '__main__':
    for lang in ('zh', 'zs', 'en'):
        N, V, stat, links = build(lang)
        s = json.dumps({'n': N, 'v': V}, ensure_ascii=False, separators=(',', ':'))
        if not os.path.isdir(ROOT + '/geolink'): os.makedirs(ROOT + '/geolink')
        io.open(ROOT + '/geolink/geo321.%s.json' % lang, 'w', encoding='utf-8').write(s)
        print(lang, '名字', len(N), '處', links, 'bytes', len(s.encode('utf-8')))
        if REV and lang != 'zs':
            for (n, sl, o), v in stat.items():
                k = [x for x in NM if slug(x) == sl][0]
                full = nz(NM[k][0]) if lang == 'zh' else re.sub(r' \d+$', '', k)
                if o or (lang == 'zh' and n != full and len(n) < 4 and n not in [nz(x) for x in NM[k][1]]): print(' ', n, sl, len(v), ' | '.join(x[1] for x in v[:6]))
                if lang == 'en' and len(n) < 4: print('  EN', n, sl, len(v), v[0][1])

        if REV and lang == 'zh':   # 名字其實是更長的名字的一段？
            T = flat('zh'); allN = sorted(set(x for k in NM for x in names_zh(k) if len(x) > 2), key=lambda x: -len(x))
            for (n, sl, o), v in stat.items():
                for r, _ in v:
                    tx = nz(T[r]); raw = T[r].replace(' ', '')
                    for m in re.finditer(re.escape(n), tx):
                        for L in allN:
                            if len(L) > len(n) and n in L:
                                q = tx.find(L)
                                if 0 <= q <= m.start() and q + len(L) >= m.end(): print('  長名', n, sl, L, r)
                    core = u'‧?'.join(n)
                    for m in re.finditer(core, raw):
                        a = raw[max(0, m.start() - 4):m.end() + 4]
                        if raw[m.start() - 1:m.start()] == u'‧' or raw[m.end():m.end() + 1] == u'‧': print('  ‧', n, sl, a, r)
        if REV and lang == 'en':
            z = {}
            for (n, sl, o), v in stat.items(): z.setdefault(sl, []).append('%s%d' % (n, len(v)))
            print(' ; '.join(sl + '=' + ','.join(x) for sl, x in z.items() if any(re.sub('[^a-z]', '', re.sub(r'\d+$', '', y.lower()))[:4] != re.sub('[^a-z]', '', sl)[:4] for y in x)))
