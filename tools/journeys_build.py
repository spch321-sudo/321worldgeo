# -*- coding: utf-8 -*-
# 行蹤地圖：由 build.py 最後 exec。來源 src/journeys.txt；產出 data/journeys.json、sc/、en/。加 --sea 會列出海路壓到陸地、陸路走進海裡的路段。
def _journeys():
    PP = dict((p['k'], p) for p in json.load(io.open(ROOT + '/data/places.json', encoding='utf-8')))
    BIX = dict((b['azh'], i) for i, b in enumerate(toc))
    xy = lambda la, lo: [(lo + 180) / 360.0 * 1000, (90 - la) / 180.0 * 500]
    def curve(P):   # 只有兩點就微彎；有經過的點就用平滑曲線（向心 Catmull-Rom）
        if len(P) == 2:
            (a, b), (c, d) = P; mx, my = (a + c) / 2 - (d - b) * .10, (b + d) / 2 + (c - a) * .10
            return [[(1 - t) ** 2 * a + 2 * t * (1 - t) * mx + t * t * c, (1 - t) ** 2 * b + 2 * t * (1 - t) * my + t * t * d] for t in [i / 12.0 for i in range(13)]]
        Q = [[2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]]] + P + [[2 * P[-1][0] - P[-2][0], 2 * P[-1][1] - P[-2][1]]]; o = [P[0]]
        for i in range(1, len(Q) - 2):
            p0, p1, p2, p3 = Q[i - 1:i + 3]; T = [0]
            for u, v in ((p0, p1), (p1, p2), (p2, p3)): T.append(T[-1] + max(1e-6, ((u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2) ** .25))
            L = lambda A, B, a, b, t: [(b - t) / (b - a) * A[j] + (t - a) / (b - a) * B[j] for j in (0, 1)]
            for s in range(1, 7):
                t = T[1] + (T[2] - T[1]) * s / 6.0
                A1, A2, A3 = L(p0, p1, T[0], T[1], t), L(p1, p2, T[1], T[2], t), L(p2, p3, T[2], T[3], t)
                o.append(L(L(A1, A2, T[0], T[2], t), L(A2, A3, T[1], T[3], t), T[1], T[2], t))
        return o
    Z = []; E = []; J = K = None
    for l in lines('src/journeys.txt'):
        if l.startswith('## '):
            p = [x.strip() for x in l[3:].split('|')] + ['']
            b = {'id': p[0], 'g': p[1], 'c': p[2], 'b': p[9], 'st': []}
            J = dict(b, t=p[3], y=p[4], s=p[5], st=[]); K = dict(b, t=p[6], y=p[7], s=p[8], st=[]); Z.append(J); E.append(K); prev = None; continue
        p = [x.strip() for x in l.split('|')]
        if len(p) != 10: print('!! 行蹤格式', len(p), l[:40]); continue
        if ',' in p[0]: la, lo = [float(x) for x in p[0].split(',')]; k = ''
        elif p[0] in PP and 'l' in PP[p[0]]: la, lo = PP[p[0]]['l']; k = p[0]
        else: print('!! 行蹤地點', p[0]); continue
        m = REF.match(p[3])
        if not m or m.group(1) not in BIX or not verse(AB[m.group(1)], int(m.group(2)), int(m.group(3))) or not verse(AB[m.group(1)], int(m.group(2)), int(m.group(4) or m.group(3))): print('!! 行蹤經文', p[3]); continue
        pt = xy(la, lo); r = [BIX[m.group(1)], int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3))]
        dg = 5 if J['b'] else 3; s = {'x': [round(v, dg) for v in pt], 'r': r}
        if k: s['k'] = k
        if p[4]: s['m'] = p[4]
        if prev: s['l'] = [[round(v, dg) for v in q] for q in curve([prev] + [xy(*[float(x) for x in w.split(',')]) for w in p[5].split(';') if w] + [pt])]
        prev = pt; J['st'].append(dict(s, n=p[1], t=p[6], d=p[7])); K['st'].append(dict(s, n=p[2], t=p[8], d=p[9]))
        if re.search(u'[\u3400-\u9fff]', p[2] + p[8] + p[9]): print('!! 行蹤英文有中文', l[:30])
    dump(ROOT + '/data', 'journeys.json', Z); dump(ROOT + '/en/data', 'journeys.json', E)
    try: dump(ROOT + '/sc/data', 'journeys.json', Z, sc)
    except NameError: print('!! 沒有 opencc，略過簡體行蹤')
    print('行蹤', ' '.join('%s:%d' % (j['id'], len(j['st'])) for j in Z))
    if '--sea' in sys.argv:
        from shapely.geometry import shape, LineString
        from shapely.ops import unary_union
        land = unary_union([shape(f['geometry']).buffer(0) for f in json.load(io.open('/home/claude/ext/ne/geojson/ne_10m_land.geojson'))['features']]); ll = lambda q: (q[0] / 1000 * 360 - 180, 90 - q[1] / 500 * 180)
        for j in Z:
            if j['b']: continue
            for i, s in enumerate(j['st'][1:], 2):
                L = LineString([ll(q) for q in s['l']]); d = L.intersection(land).length if s.get('m') else L.difference(land).length
                if d > .12: print('  ', j['id'], i, s['n'], '海路壓陸地' if s.get('m') else '陸路進海', round(d, 2), '/', round(L.length, 2))
_journeys()
