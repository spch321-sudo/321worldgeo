# -*- coding: utf-8 -*-
# 聖經地名索引：由 build.py 最後 exec（在英文版之後）。產出 data/places.json、sc/data/places.json、en/data/places.json、data/holymap.json
def _places():
    from pypinyin import pinyin, Style
    G = json.load(io.open(ROOT + '/src/gen/places.json', encoding='utf-8'))
    raw = lambda p: [l for l in rd(p).split('\n') if l.strip() and l[0] != '#']
    NM = {}
    for l in raw('src/places/names.txt'):
        p = l.split('|')
        if p[1][0] not in '->': NM[p[0]] = (p[1], p[2].split(u'、') if len(p) > 2 else [])
    FX = {}
    for l in raw('src/places/fix.txt'):
        p = l.split('|'); FX[p[0]] = p[1:]
        if p[0] not in NM: print('!! 地名更正：沒有這個地名', p[0])
    IN = {}
    for f in sorted(os.listdir(ROOT + '/src/places')):
        if f.startswith('intro'):
            for l in raw('src/places/' + f):
                p = l.split('|')
                if len(p) != 4 or p[0] not in NM: print('!! 地名介紹格式', f, l[:30]); continue
                if p[0] in IN: print('!! 地名介紹重複', p[0])
                IN[p[0]] = p[1:]
    miss = [k for k in NM if k not in G]
    if miss: print('!! 地名沒有位置資料，請重跑 tools/places_data.py', miss[:10])
    def flat(d, pat):
        T = {}; sh = {}
        for i, b in enumerate(toc):
            if b['shard'] not in sh: sh[b['shard']] = json.load(io.open(d + '/' + pat % b['shard'], encoding='utf-8'))
            for c, paras in enumerate(sh[b['shard']][b['id']], 1):
                cur = None
                for p in paras:
                    for k in range(1, len(p) - 1, 2):
                        if p[k]: cur = p[k]
                        T[(i, c, cur)] = T.get((i, c, cur), '') + ' ' + p[k + 1]
        return T
    ZT = flat(CUV, '%s.json'); ET = flat(os.environ.get('WEB321', '/home/claude/web'), 'bible.en.%s.json')
    for k in ZT: ZT[k] = clean(ZT[k])
    for k in ET: ET[k] = re.sub(r'\s+', ' ', re.sub(r'\s*\[[^\]]*\]', '', ET[k])).strip()
    nz = lambda s: re.sub(u'[‧·\\s]', '', re.sub(u'（.*?）', '', s))
    BIX = dict((b['azh'], i) for i, b in enumerate(toc))
    TRZ = [u'猶大', u'以法蓮', u'瑪拿西', u'便雅憫', u'西緬', u'西布倫', u'以薩迦', u'亞設', u'拿弗他利', u'但', u'呂便', u'迦得']
    TRE = ['Judah', 'Ephraim', 'Manasseh', 'Benjamin', 'Simeon', 'Zebulun', 'Issachar', 'Asher', 'Naphtali', 'Dan', 'Reuben', 'Gad']
    def tribe(c, v):
        if c == 15: return 0
        if c == 16: return 1
        if c == 17: return 2
        if c == 18 and v >= 11: return 3
        if c == 19: return 4 if v <= 9 else 5 if v <= 16 else 6 if v <= 23 else 7 if v <= 31 else 8 if v <= 39 else 9 if v <= 48 else None
        if c == 13: return 10 if 15 <= v <= 23 else 11 if 24 <= v <= 28 else 2 if 29 <= v <= 31 else None
        return None
    def ctx(r):
        b, c, v = r[0], r[1], r[2]; k = toc[b]['azh']
        if k == u'書':
            if c == 12: return (u'是約書亞打敗的諸王所在的城之一', 'It was one of the cities whose kings Joshua defeated')
            if c == 21: return (u'是分給利未人的城', 'It was given to the Levites')
            if c in (10, 11): return (u'出現在約書亞征服迦南的記載裡', "It appears in the account of Joshua's conquest")
            return None
        T = [(u'創', 10, 10, u'出現在挪亞後代的列國名單裡', "It appears in the list of nations descended from Noah"), (u'創', 14, 14, u'出現在四王與五王爭戰的記載裡', 'It appears in the account of the war of four kings against five'),
             (u'創', 36, 36, u'和以東早期的君王有關', 'It is linked with the early kings of Edom'), (u'民', 33, 33, u'是以色列人出埃及後在曠野安營的地方', "It was one of Israel's camps in the wilderness after the exodus"),
             (u'民', 34, 34, u'是應許之地邊界上的地方', 'It marked the border of the promised land'), (u'民', 32, 32, u'是約旦河東兩個半支派得地時提到的城', 'It is named when the eastern tribes received their land'),
             (u'民', 21, 21, u'在以色列人繞過以東、摩押的路上', "It was on Israel's route around Edom and Moab"), (u'士', 1, 1, u'是各支派佔領迦南時提到的地方', 'It is named when the tribes settled in Canaan'),
             (u'撒上', 30, 30, u'是大衛分送戰利品的城之一', 'It was one of the towns to which David sent a share of his plunder'), (u'撒下', 23, 23, u'是大衛勇士的家鄉', "It was the home of one of David's mighty men"),
             (u'王上', 4, 4, u'屬於所羅門的行政區', "It belonged to one of Solomon's districts"), (u'代上', 2, 4, u'出現在猶大和西緬的家譜裡', 'It appears in the family records of Judah and Simeon'),
             (u'代上', 6, 6, u'是分給利未人的城', 'It was given to the Levites'), (u'代上', 26, 26, u'是聖殿守門的利未人看守的門', 'It was guarded by the Levite gatekeepers of the temple'), (u'代下', 11, 11, u'是羅波安修築的堅固城', 'It was one of the towns fortified by Rehoboam'), (u'拉', 2, 2, u'出現在被擄歸回之人的名單裡', 'It appears in the list of those who returned from exile'),
             (u'尼', 7, 7, u'出現在被擄歸回之人的名單裡', 'It appears in the list of those who returned from exile'), (u'尼', 3, 3, u'出現在尼希米修造耶路撒冷城牆的記載裡', "It appears in the account of Nehemiah rebuilding Jerusalem's wall"),
             (u'尼', 12, 12, u'在尼希米行奉獻城牆之禮的路線上', "It was on the route when Nehemiah dedicated the wall"), (u'尼', 11, 11, u'是被擄歸回以後有人居住的地方', 'It was resettled after the exile'), (u'賽', 15, 16, u'出現在論摩押的預言裡', 'It appears in the prophecy about Moab'),
             (u'耶', 48, 48, u'出現在論摩押的預言裡', 'It appears in the prophecy about Moab'), (u'賽', 10, 10, u'出現在亞述大軍進攻的預言裡', 'It appears in the prophecy of the Assyrian advance'), (u'結', 27, 27, u'和泰爾通商，出現在以西結為泰爾作的哀歌裡', "It traded with Tyre and appears in Ezekiel's lament"),
             (u'結', 47, 48, u'出現在以西結異象中地界的描述裡', "It appears in the borders of the land in Ezekiel's vision"), (u'彌', 1, 1, u'出現在彌迦為猶大城邑作的哀歌裡', "It appears in Micah's lament for the towns of Judah"), (u'耶', 25, 25, u'出現在耶利米論列國受審判的信息裡', 'It appears in Jeremiah’s message of judgment on the nations'),
             (u'耶', 31, 31, u'出現在耶路撒冷重建的應許裡', 'It appears in the promise that Jerusalem would be rebuilt'), (u'徒', 27, 28, u'在保羅坐船往羅馬的路上', "It was on Paul's sea route to Rome")]
        for bk, c1, c2, z, e in T:
            if k == bk and c1 <= c <= c2: return (z, e)
        return None
    TY = {'city': (u'聖經時代的城鎮', 'A biblical town'), 'land': (u'聖經提到的地區', 'A region named in the Bible'), 'hill': (u'聖經提到的山或山坡', 'A mountain, hill or height named in the Bible'), 'vall': (u'聖經提到的山谷', 'A valley named in the Bible'),
          'water': (u'聖經提到的水源或水域', 'A water source or body of water named in the Bible'), 'isle': (u'聖經提到的海島', 'An island named in the Bible'), 'camp': (u'曠野的營地', 'A wilderness camp'), 'bldg': (u'聖經提到的門、樓或道路', 'A gate, tower or road named in the Bible')}
    OZ = []; OE = []; auto = 0; nov = []; used = {}
    for k in NM:
        if k not in G: continue
        g = dict(G[k]); fx = (FX.get(k) or []) + ['', '', '']
        if fx[0]: g['t'] = fx[0]
        if fx[1]: g['c'] = fx[1]
        if fx[2] != '': g['q'] = int(fx[2])
        n, al = NM[k]; note = re.search(u'（(.*?)）', n); base = re.sub(u'（.*?）', '', n)
        core = [nz(n)] + [nz(x) for x in al] + [re.sub(u'(的水源|的樹林|曠野|平原|樹林|[山河城谷泉溪海坡地門島洞])$', '', nz(n))]
        core = [c for c in core if len(c) > 1 or c in (u'但', u'尋', u'善', u'訓', u'弗', u'均', u'艾', u'挪')]
        hit = lambda r: any(c in nz(ZT.get(tuple(r), '')) for c in core)
        R = [r for r in g['r'] if (r[0], r[1], r[2]) in ZT and (hit(r[:3]) or r[3] >= 6) and not (toc[r[0]]['azh'] == u'詩' and r[2] == 1 and not hit(r[:3]))]
        if not R: R = [r for r in g['r'] if tuple(r[:3]) in ZT]
        kv = None
        if k in IN:
            m = REF.match(IN[k][0])
            if not m or m.group(1) not in BIX: print('!! 地名主要經文', k, IN[k][0])
            else: kv = (BIX[m.group(1)], int(m.group(2)), int(m.group(3)))
            if kv and not ZT.get(kv): print('!! 地名主要經文取不到', k, IN[k][0]); kv = None
        if not kv:
            h = [r for r in R if hit(r[:3])]
            kv = tuple((h or R)[0][:3]) if (h or R) else None
            if not h: nov.append(k)
        if not R and kv: R = [list(kv) + [0]]
        if k in IN: dz, de = IN[k][1], IN[k][2]
        else:
            auto += 1; cz = []; ce = []
            tr = []
            for r in R:
                if toc[r[0]]['azh'] == u'書':
                    t = tribe(r[1], r[2])
                    if t is not None:
                        if t not in tr: tr.append(t)
                        continue
                x = ctx(r)
                if x and x[0] not in cz: cz.append(x[0]); ce.append(x[1])
            if tr:
                cz.insert(0, u'在%s支派的地業境內或邊界上' % u'、'.join(TRZ[t] for t in tr)); ce.insert(0, 'It lay in or on the border of the territory of ' + ' and '.join(TRE[t] for t in tr))
            if g['t'] == 'camp': cz = [x for x in cz if u'安營' not in x]; ce = [x for x in ce if 'camps' not in x]
            dz = TY[g['t']][0] + (u'，' + u'；也'.join(cz[:2]) if cz else '') + u'。'; de = TY[g['t']][1] + '. ' + ' '.join(x + '.' for x in ce[:2])
            if g['t'] == 'camp': dz = u'以色列人出埃及後，在曠野安營的地方' + (u'，' + u'；也'.join(cz[:2]) if cz else '') + u'。'; de = "One of Israel's camps in the wilderness after the exodus. " + ' '.join(x + '.' for x in ce[:2])
        sl = re.sub(r'-+', '-', re.sub(r"[^a-z0-9]+", '-', k.lower().replace(u'’', ''))).strip('-')
        if sl in used: print('!! 地名代號重複', sl)
        used[sl] = 1
        o = {'k': sl, 'n': base, 't': g['t'], 'q': g['q']}
        c = g.get('c') or ''
        if g['q'] and c and c != '-': o['c'] = c
        if g['q'] and g.get('ll'):
            la, lo = g['ll']; o['x'] = [round((lo + 180) / 360.0 * 1000, 3), round((90 - la) / 180.0 * 500, 3)]; o['l'] = [la, lo]
        # 經節：書:章:節,節;章:節|書…
        s = ''; pb = pc = None
        for r in R:
            if r[0] != pb: s += ('|' if s else '') + '%d:%d:%d' % (r[0], r[1], r[2])
            elif r[1] != pc: s += ';%d:%d' % (r[1], r[2])
            else: s += ',%d' % r[2]
            pb, pc = r[0], r[1]
        o['r'] = s; o['z'] = len(R)
        site = g.get('m') or ''
        if g['q'] and re.match(r'^[A-Z][^,]*$', site): o['m'] = site
        en = re.sub(r' \d+$', '', k)
        z = dict(o, d=dz, i=pinyin(base, style=Style.BOPOMOFO)[0][0][0], e=en)
        e = dict(o, n=en, d=de.strip(), i=en[0].upper(), e=base)
        if note: z['o'] = note.group(1)
        if al: z['a'] = u'、'.join(al)
        if kv:
            b = toc[kv[0]]; z['v'] = [u'%s %d:%d' % (b['zh'], kv[1], kv[2]), gloss(ZT[kv])]
            if ET.get(kv): e['v'] = ['%s %d:%d' % ({'Psalms': 'Psalm'}.get(b['en'], b['en']), kv[1], kv[2]), ET[kv]]
        y = pinyin(base, style=Style.NORMAL)[0][0][0].upper()
        OZ.append((z, y)); OE.append(e)
    # 「聖經地理」二十七處和福音腳蹤可以連到詳細介紹
    dump(ROOT + '/data', 'places.json', [z for z, y in OZ])
    HM = json.load(io.open(ROOT + '/src/gen/holymap.json', encoding='utf-8')); dump(ROOT + '/data', 'holymap.json', HM)
    try:
        S = []
        for z, y in OZ:
            w = dict(z); w['i'] = y; w['n0'] = z['n']; S.append(w)
        t = json.dumps(S, ensure_ascii=False, separators=(',', ':'))
        a = cc.convert(t); b2 = sc(t)
        if '--sc' in sys.argv:
            for m in PRE.finditer(a): print('  簡體換詞', m.group(0), PM[m.group(0)], a[max(0, m.start() - 8):m.end() + 8])
        S = json.loads(b2)
        for w, (z, y) in zip(S, OZ):
            w['n'] = cc.convert(z['n']); w.pop('n0')
            if 'a' in z: w['a'] = cc.convert(z['a'])
        dump(ROOT + '/sc/data', 'places.json', S)
    except NameError: print('!! 沒有 opencc，略過簡體地名')
    dump(ROOT + '/en/data', 'places.json', OE)
    print('聖經地名', len(OZ), '有專文介紹', len(IN), '自動介紹', auto, '主要經文沒有直接寫出地名', len(nov), nov[:12])
_places()
