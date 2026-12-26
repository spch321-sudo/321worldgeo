# -*- coding: utf-8 -*-
# 英文版：由 build.py 最後 exec。譯文在 src/en/parts/*.txt（與中文來源逐行對齊），經文用 World English Bible。
def _en():
    WEB = os.environ.get('WEB321', '/home/claude/web')
    if not os.path.exists(WEB + '/bible.en.law.json'): print('!! 找不到英文聖經（WEB），略過英文版'); return
    P = ROOT + '/src/en/parts/'
    def part(n):
        if not os.path.exists(P + n + '.txt'): return None
        return [l.rstrip('\n') for l in io.open(P + n + '.txt', encoding='utf-8').read().split('\n') if l.strip()]
    CJK = re.compile(u'[\u3400-\u9fff]')
    # 福音與教會
    CHE = {}
    for n in ('af1', 'af2', 'eu1', 'eu2', 'am1', 'am2', 'as1', 'as2', 'oc', 'extra'):
        for l in part(n) or []:
            p = [x.strip() for x in l.split('|')]
            if len(p) != 4 or p[0] not in IDS or CJK.search(l): print('!! 英文 福音與教會', n, l[:30]); continue
            CHE[p[0]] = p[1:]
    miss = [k for k in CH if k not in CHE]
    if miss: print('!! 英文缺', len(miss), miss[:12])
    # 福音腳蹤、聖經地理（逐行對齊）
    g = part('gospel') or []; b = part('bible') or []; e = part('earth') or []
    if len(g) != len(GOS) or len(b) != len(BIB): print('!! 英文 福音腳蹤／聖經地理 行數', len(g), len(b)); return
    GE = []; BE = []
    for i, l in enumerate(g):
        p = [x.strip() for x in l.split('|')]
        if len(p) != 6 or p[2] != GOS[i]['c'] or CJK.search(l): print('!! 英文福音腳蹤', i + 1, l[:30])
        GE.append(dict(GOS[i], pl=p[1], t=p[4], d=p[5]))
    for i, l in enumerate(b):
        p = [x.strip() for x in l.split('|')]
        if len(p) != 5 or p[1] != BIB[i]['c'] or CJK.search(p[0] + p[4]): print('!! 英文聖經地理', i + 1, l[:30])
        BE.append(dict(BIB[i], n=p[0], d=p[4]))
    # 地球篇
    zh = [l for l in lines('src/earth.txt')]
    if len(e) != len(zh): print('!! 英文地球篇行數', len(e), len(zh)); return
    EE = []; cur = None
    for i, l in enumerate(e):
        z = zh[i]
        if z.startswith('## '):
            p = l[3:].split('|'); cur = {'id': p[0].strip(), 't': p[1].strip(), 's': p[2].strip(), 'b': [], 'ask': [], 'pray': ''}; EE.append(cur)
        elif z.startswith('V:'):
            r = z[2:].strip()
            if r in VERSES: cur['b'].append(['v', r])
        elif z.startswith('ASK:'): cur['ask'].append(l[4:].strip())
        elif z.startswith('PRAY:'): cur['pray'] = l[5:].strip()
        else: cur['b'].append(['p', l.strip()])
        if not z.startswith('V:') and CJK.search(l): print('!! 英文地球篇有中文', i + 1)
        if z[:3] in ('## ', 'ASK', 'PRA') and l[:3] != z[:3]: print('!! 英文地球篇對不上', i + 1)
    # 經文
    wb = {}
    for sh in ('law', 'hist', 'poet', 'proph', 'nt'): wb.update(json.load(io.open(WEB + '/bible.en.%s.json' % sh, encoding='utf-8')))
    def wverse(bid, c, v):
        cur = None; out = []
        for para in wb[bid][c - 1]:
            for i in range(1, len(para) - 1, 2):
                if para[i]: cur = para[i]
                if cur == v: out.append(para[i + 1])
        return re.sub(r'\s+', ' ', re.sub(r'\s*\[[^\]]*\]', '', ' '.join(out))).strip() if out else None
    VEN = {}
    for k in VERSES:
        m = REF.match(k); bk = AB[m.group(1)]; c = int(m.group(2)); a = int(m.group(3)); z = int(m.group(4) or a)
        ts = [wverse(bk['id'], c, x) for x in range(a, z + 1)]
        if None in ts: print('!! 英文經文取不到', k); ts = [t for t in ts if t]
        VEN[k] = ['%s %d:%s' % ({'Psalms': 'Psalm'}.get(bk['en'], bk['en']), c, str(a) if a == z else '%d-%d' % (a, z)), ' '.join(ts)]
    # 國家
    src = rd('tools/data.py'); LZ = eval(re.search(r"^LANG = (\{.*?\})\s*$", src, re.M | re.S).group(1))
    LE = {}
    for k, v in LZ.items():
        if v not in LE or k in ('German', 'Romanian', 'Tongan'): LE[v] = k
    T = dict(x.split('=', 1) for x in lines('src/en/terms.txt'))
    NOTE = dict(x.split('|', 1) for x in lines('src/en/relnotes.txt'))
    CE = []
    for c in C:
        d = dict(c); d['n'] = c['en']; d['cap'] = c['cape']; d['ct'] = T[c['ct']]; d['sub'] = T[c['sub']]; d['gov'] = T.get(c['gov'], '')
        if c['gov'] and c['gov'] not in T: print('!! 英文政體', c['gov'])
        d['lang'] = [LE.get(x, '') for x in c['lang']]
        if '' in d['lang']: print('!! 英文語言', c['id'], c['lang'])
        d['rn'] = NOTE.get(c['id'], '') if c['rn'] else ''
        if c['rn'] and c['id'] not in NOTE: print('!! 英文宗教說明', c['id'])
        if c['id'] in CHE: d['ch'] = CHE[c['id']]
        else: d.pop('ch', None)
        CE.append(d)
    E = ROOT + '/en'
    dump(E + '/data', 'countries.json', CE); dump(E + '/data', 'map.json', MAP); dump(E + '/data', 'text.json', {'earth': EE, 'gospel': GE, 'bible': BE, 'verses': VEN})
    # 樣板
    h = re.sub(r'/\* ──.*?── \*/', '', tpl)
    PT = [x for x in rd('src/en/patch.txt').split('\n@@@@\n') if x.strip()]
    for x in PT:
        a, b2 = x.strip('\n').split('\n====\n')
        if a not in h: print('!! 英文樣板找不到', a[:50])
        h = h.replace(a, b2)
    UI = [x.split('\t') for x in rd('src/en/ui.tsv').split('\n') if '\t' in x]
    for a, b2 in sorted(UI, key=lambda x: -len(x[0])): h = h.replace(a, b2)
    for x, y in [('lang="zh-TW"', 'lang="en"'), ('href="favicon.png"', 'href="../favicon.png"'), ('href="apple-touch-icon.png"', 'href="../apple-touch-icon.png"'),
                 ('href="spk.css', 'href="../spk.css'), ('src="tts321.js', 'src="../tts321.js'), ('src="bgm321.js', 'src="../bgm321.js'),
                 ('img/cover-tc.jpg', '../img/cover-en.jpg'), ("icon:'icon-512.png'", "icon:'../icon-512.png'"), ("'version.json?t='", "'../version.json?t='"),
                 ("register('sw.js',", "register('../sw.js',"), ("REF321.init({lang:'tc'})", "REF321.init({lang:'en'})"), ('@@LANG@@', 'en'),
                 ('"PingFang TC","Noto Sans TC","Microsoft JhengHei",', '"Segoe UI",Roboto,"Helvetica Neue",')]:
        if x not in h: print('!! 英文版樣板找不到', x)
        h = h.replace(x, y)
    left = sorted(set(re.findall(u'[^\'"<>+=|,\\[\\]()]*[\u3400-\u9fff\uff00-\uffef\u3000-\u303f][^\'"<>|,\\[\\]()]*', h)) - set([u'繁體中文', u'简体中文', u'徒 1:8', u'語言 · Language', u'＋', u'－']))
    if left: print('!! 英文版還有中文：', left[:40])
    io.open(E + '/index.html', 'w', encoding='utf-8').write(h)
    man = json.load(io.open(ROOT + '/manifest.json', encoding='utf-8'))
    man.update({'name': '321 World Geography', 'short_name': 'World Geography', 'description': "God's earth, the nations, and the footsteps of the gospel", 'lang': 'en'})
    for ic in man['icons']: ic['src'] = '../' + ic['src']
    json.dump(man, io.open(E + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False)
    print('英文版：國家', len(CE), '福音與教會', len(CHE), '經文', len(VEN))
_en()
