# 由公開資料產生各國基本資料：python3 tools/data.py → src/gen/countries.json、src/gen/map.json
# 來源（放在 GEOSRC，預設 /home/claude/geo_src）：
#   factbook.json/  《世界概況》（CIA World Factbook）最後一版的 JSON（公有領域），github.com/factbook/factbook.json
#   countries/      mledoze/countries（ODbL）：ISO 代碼、座標、面積、官方語言、國旗符號
#   ne110.geojson   Natural Earth 1:110m 國界（公有領域）
import json, glob, os, re, io
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('GEOSRC', '/home/claude/geo_src')
NAMES = [l.rstrip('\n').split('|') for l in io.open(ROOT + '/src/names.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
C = dict((x['cca3'], x) for x in json.load(open(SRC + '/countries/countries.json', encoding='utf-8')))
NE50 = json.load(open(SRC + '/ne50.geojson', encoding='utf-8')); NE110 = json.load(open(SRC + '/ne110.geojson', encoding='utf-8'))
FIPS = {}
for f in NE50['features']: FIPS[f['properties']['ADM0_A3']] = f['properties'].get('FIPS_10')
FIPS.update({'SSD': 'OD', 'ISR': 'IS', 'PSE': 'WE', 'NOR': 'NO', 'UNK': 'KV'})
RELFIX = json.load(open(ROOT + '/src/relfix.json', encoding='utf-8'))
FB = dict((os.path.basename(f)[:-5], f) for f in glob.glob(SRC + '/factbook.json/*/*.json'))
REGION = {'Africa': '非洲', 'Americas': '美洲', 'Asia': '亞洲', 'Europe': '歐洲', 'Oceania': '大洋洲'}
SUB = {'Eastern Africa': '東非', 'Middle Africa': '中非', 'Northern Africa': '北非', 'Southern Africa': '南部非洲', 'Western Africa': '西非',
       'Caribbean': '加勒比海', 'Central America': '中美洲', 'North America': '北美洲', 'South America': '南美洲',
       'Central Asia': '中亞', 'Eastern Asia': '東亞', 'South-Eastern Asia': '東南亞', 'Southern Asia': '南亞', 'Western Asia': '西亞',
       'Central Europe': '中歐', 'Eastern Europe': '東歐', 'Northern Europe': '北歐', 'Southeast Europe': '東南歐', 'Southern Europe': '南歐', 'Western Europe': '西歐',
       'Australia and New Zealand': '澳紐', 'Melanesia': '美拉尼西亞', 'Micronesia': '密克羅尼西亞', 'Polynesia': '玻里尼西亞'}
# 洲別以一般習慣分：美洲拆成北美洲（含中美洲、加勒比海）與南美洲
def continent(x):
    if x['region'] == 'Americas': return '南美洲' if x['subregion'] == 'South America' else '北美洲'
    return REGION[x['region']]
LANG = {'Afrikaans': '南非語', 'Albanian': '阿爾巴尼亞語', 'Amharic': '阿姆哈拉語', 'Arabic': '阿拉伯語', 'Aramaic': '亞蘭語', 'Armenian': '亞美尼亞語', 'Austro-Bavarian German': '德語', 'Aymara': '艾馬拉語',
        'Azerbaijani': '亞塞拜然語', 'Belarusian': '白俄羅斯語', 'Belizean Creole': '貝里斯克里奧語', 'Bengali': '孟加拉語', 'Berber': '柏柏語', 'Bislama': '比斯拉馬語', 'Bosnian': '波士尼亞語', 'Bulgarian': '保加利亞語',
        'Burmese': '緬甸語', 'Catalan': '加泰隆尼亞語', 'Chewa': '齊切瓦語', 'Chibarwe': '巴維語', 'Chinese': '華語', 'Comorian': '葛摩語', 'Croatian': '克羅埃西亞語', 'Czech': '捷克語', 'Danish': '丹麥語', 'Dari': '達利語',
        'Dutch': '荷蘭語', 'Dzongkha': '宗喀語', 'English': '英語', 'Estonian': '愛沙尼亞語', 'Fiji Hindi': '斐濟印地語', 'Fijian': '斐濟語', 'Filipino': '菲律賓語', 'Finnish': '芬蘭語', 'French': '法語', 'Georgian': '喬治亞語',
        'German': '德語', 'Gilbertese': '吉里巴斯語', 'Greek': '希臘語', 'Guaraní': '瓜拉尼語', 'Haitian Creole': '海地克里奧語', 'Hebrew': '希伯來語', 'Herero': '赫雷羅語', 'Hindi': '印地語', 'Hiri Motu': '希里摩圖語',
        'Hungarian': '匈牙利語', 'Icelandic': '冰島語', 'Indonesian': '印尼語', 'Irish': '愛爾蘭語', 'Italian': '義大利語', 'Jamaican Patois': '牙買加方言', 'Japanese': '日語', 'Kalanga': '卡蘭加語', 'Kazakh': '哈薩克語',
        'Khmer': '高棉語', 'Khoekhoe': '科伊科伊語', 'Khoisan': '科伊桑語', 'Kikongo': '剛果語', 'Kinyarwanda': '盧安達語', 'Kirundi': '蒲隆地語', 'Korean': '韓語', 'Kwangali': '寬阿利語', 'Kyrgyz': '吉爾吉斯語', 'Lao': '寮語',
        'Latin': '拉丁語', 'Latvian': '拉脫維亞語', 'Lingala': '林加拉語', 'Lithuanian': '立陶宛語', 'Lozi': '洛齊語', 'Luxembourgish': '盧森堡語', 'Macedonian': '馬其頓語', 'Malagasy': '馬達加斯加語', 'Malay': '馬來語',
        'Maldivian': '迪維希語', 'Maltese': '馬爾他語', 'Marshallese': '馬紹爾語', 'Mauritian Creole': '模里西斯克里奧語', 'Moldavian': '羅馬尼亞語', 'Mongolian': '蒙古語', 'Montenegrin': '蒙特內哥羅語', 'Māori': '毛利語',
        'Nauru': '諾魯語', 'Ndau': '恩道語', 'Ndonga': '恩敦加語', 'Nepali': '尼泊爾語', 'New Zealand Sign Language': '紐西蘭手語', 'Northern Ndebele': '北恩德貝勒語', 'Northern Sotho': '北索托語',
        'Norwegian Bokmål': '挪威語', 'Norwegian Nynorsk': '新挪威語', 'Palauan': '帛琉語', 'Pashto': '普什圖語', 'Persian (Farsi)': '波斯語', 'Polish': '波蘭語', 'Portuguese': '葡萄牙語', 'Quechua': '克丘亞語',
        'Romanian': '羅馬尼亞語', 'Romansh': '羅曼什語', 'Russian': '俄語', 'Sami': '薩米語', 'Samoan': '薩摩亞語', 'Sango': '桑戈語', 'Serbian': '塞爾維亞語', 'Seychellois Creole': '塞席爾克里奧語', 'Shona': '紹納語',
        'Sinhala': '僧伽羅語', 'Slovak': '斯洛伐克語', 'Slovene': '斯洛維尼亞語', 'Somali': '索馬利語', 'Sorani': '庫德語', 'Sotho': '索托語', 'Southern Ndebele': '南恩德貝勒語', 'Southern Sotho': '南索托語',
        'Spanish': '西班牙語', 'Swahili': '史瓦希里語', 'Swazi': '史瓦帝語', 'Swedish': '瑞典語', 'Swiss German': '瑞士德語', 'Tajik': '塔吉克語', 'Tamil': '坦米爾語', 'Tetum': '德頓語', 'Thai': '泰語', 'Tigrinya': '提格利尼亞語',
        'Tok Pisin': '巴布亞皮欽語', 'Tonga': '東加語', 'Tongan': '東加語', 'Tshiluba': '盧巴語', 'Tsonga': '聰加語', 'Tswana': '茨瓦納語', 'Turkish': '土耳其語', 'Turkmen': '土庫曼語', 'Tuvaluan': '吐瓦魯語',
        'Ukrainian': '烏克蘭語', 'Upper Guinea Creole': '幾內亞比索克里奧語', 'Urdu': '烏爾都語', 'Uzbek': '烏茲別克語', 'Venda': '文達語', 'Vietnamese': '越南語', 'Xhosa': '科薩語', 'Zimbabwean Sign Language': '辛巴威手語', 'Zulu': '祖魯語'}
def gov(t):
    t = re.sub(r'&nbsp;', ' ', t or '').lower()
    if not t: return '巴勒斯坦自治政府'
    fed = '聯邦' if t.startswith('federal') or 'federation' in t else ''
    if 'ecclesiastical' in t: return '教宗制（選舉產生的君主）'
    if 'taliban' in t or t.startswith('theocratic;'): return '神權政體'
    if 'theocratic republic' in t: return '神權共和國'
    if 'in transition' in t or 'transitional' in t: return '過渡時期政府'
    if 'military regime' in t: return '軍政府'
    if 'dictatorship, single-party communist' in t: return '一黨專政'
    if 'in fact a dictatorship' in t: return '名義上為總統制共和國，實際為獨裁'
    if 'communist' in t: return '共產黨執政'
    if 'absolute monarchy' in t: return '君主專制'
    if 'federation of monarchies' in t: return '君主國聯邦'
    if 'co-principality' in t: return '議會民主制（兩位大公共同為元首）'
    if 'monarchy' in t: return fed + '君主立憲、議會民主' 
    if 'semi-presidential' in t: return fed + '半總統制共和國'
    if 'mixed presidential-parliamentary' in t: return '總統議會混合制'
    if 'presidential republic' in t: return fed + '總統制共和國' + ('（威權）' if 'authoritarian' in t else '')
    if 'parliamentary' in t: return fed + '議會制共和國'
    if 'authoritarian' in t: return '威權政體'
    if 'federal republic' in t or 'constitutional federal republic' in t: return '聯邦共和國'
    return ''
# 宗教歸類：由上而下比對（順序要緊：先比較特定的）
CATS = [('lds', '其他', r"jehovah|church of jesus christ|latter|mormon|kimbanguist|unification|scientolog"),
        ('cat', '天主教', r'catholic|maronite'),
        ('ort', '東正教', r'orthodox|armenian apostolic|coptic'),
        ('pro', '基督新教', r'protestant|evangelical|pentecostal|lutheran|anglican|methodist|baptist|adventist|assembl|presbyterian|reformed|congregational|church of (england|scotland|ireland|norway|sweden|denmark|iceland|tuvalu|christ)|united church|uniting|wesleyan|apostolic|moravian|charismatic|ekalesia|free church|brethren|salvation|historics|awakening|zion|christian revival'),
        ('chr', '基督信仰（未分宗派）', r'christian'),
        ('mus', '伊斯蘭教', r'muslim|islam|sunni|shia|shi\'a|ibadhi|alawi|druze'),
        ('hin', '印度教', r'hindu'), ('bud', '佛教', r'buddh|lamaist'), ('jew', '猶太教', r'jew|judai'), ('sik', '錫克教', r'sikh'), ('tao', '道教', r'tao'),
        ('fol', '民間與傳統信仰', r'folk|animis|tradition|indigenous|tribal|ethnic|vodou|voodoo|ancestral|shaman|shinto|pagan|badimo|winti|spirit|umbanda|rastafar|confuci|kirat|bon\b|cao dai|hoa hao|modekngei|santeria|ancest'),
        ('non', '無宗教', r'\bnone\b|atheis|agnost|unaffiliat|no religion|nonbeliev|non-believ|not religious|irreligio|nothing in particular|non-religious|no religious'),
        ('oth', '其他或未說明', r'.')]
CATNAME = dict((c[0], c[1]) for c in CATS); CATNAME['lds'] = '其他或未說明'
def religions(txt):
    t = re.sub(r'<[^>]+>', '', txt or '').replace('&nbsp;', ' ').replace('&lt;', '<').replace('&eacute;', 'e')
    ym = re.search(r'\((\d{4})(?:[-/]\d+)? ?(?:est\.?|census)?[^)]*\)\s*$', t.strip()) or re.search(r'\((\d{4}) est', t)
    year = ym.group(1) if ym else ''
    t = re.split(r'\bnote\b ?[:-]', t)[0]
    parts = []; depth = 0; cur = ''
    for ch in t:
        if ch == '(': depth += 1
        elif ch == ')': depth = max(0, depth - 1)
        if ch in ',;' and depth == 0: parts.append(cur); cur = ''
        else: cur += ch
    parts.append(cur)
    agg = {}; got = False
    for p in parts:
        top = re.sub(r'\([^()]*(\([^()]*\))?[^()]*\)', ' ', p)
        m = re.search(r'(\d+(?:\.\d+)?)(?:\s*-\s*(\d+(?:\.\d+)?))?\s*%', top)
        if not m:
            m2 = re.search(r'\(?(\d+(?:\.\d+)?)(?:\s*-\s*(\d+(?:\.\d+)?))?\s*%', p) if not re.search(r'\d', top) else None
            if not m2: continue
            m = m2
        v = float(m.group(1)); v = (v + float(m.group(2))) / 2 if m.group(2) else v
        name = re.sub(r'[\d.%<>~-]+', ' ', top).lower()
        for k, zh, pat in CATS:
            if re.search(pat, name):
                k = 'oth' if k == 'lds' else k
                agg[k] = agg.get(k, 0) + v; got = True; break
    tot = sum(agg.values())
    if not got or tot < 60 or tot > 125: return None, year      # 原始資料沒有比例，或寫法特殊解析不出來
    out = [[k, round(v, 1)] for k, v in sorted(agg.items(), key=lambda kv: -kv[1]) if v >= 0.05]
    return out, year
def num(s):
    m = re.search(r'([\d,]+(?:\.\d+)?)', s or ''); return float(m.group(1).replace(',', '')) if m else None
def proj(lon, lat): return round((lon + 180) * 1000 / 360.0, 1), round((90 - lat) * 500 / 180.0, 1)
def build():
    out = []; bad = []
    for row in NAMES:
        iso, zh, cap = row[0], row[1], row[2]; x = C[iso]; d = json.load(open(FB[FIPS[iso].lower()], encoding='utf-8'))
        ps = d.get('People and Society', {}); geo = d.get('Geography', {}); gv = d.get('Government', {})
        rtxt = ps.get('Religions', {}).get('text', '')
        rel, ry = religions(rtxt); rnote = ''
        if iso in RELFIX:
            rel = RELFIX[iso].get('rel'); ry = RELFIX[iso].get('ry', ry); rnote = RELFIX[iso].get('note', '')
        if rel is None and not rnote: bad.append(iso)
        pop = ps.get('Population', {}).get('total', {}).get('text', ''); pm = re.search(r'\((\d{4})', pop)
        hp = geo.get('Elevation', {}).get('highest point', {}).get('text', ''); hm = re.search(r'^(.*?)\s+([\d,]+) m', hp)
        gt = gov(gv.get('Government type', {}).get('text', ''))
        if not gt: print('!! 政體未歸類', iso, gv.get('Government type', {}).get('text', '')[:60])
        langs = []
        for v in x['languages'].values():
            z = LANG.get(v)
            if z and z not in langs: langs.append(z)
        chr_ = sum(v for k, v in (rel or []) if k in ('cat', 'ort', 'pro', 'chr'))
        px, py = proj(x['latlng'][1], x['latlng'][0])
        out.append({'id': iso, 'n': zh, 'en': x['name']['common'], 'cap': cap, 'cape': (x['capital'] or [''])[0], 'f': x['flag'], 'ct': continent(x), 'sub': SUB[x['subregion']],
                    'area': int(x['area']) if x['area'] and x['area'] > 0 else None, 'pop': int(num(pop)) if num(pop) else None, 'py': pm.group(1) if pm else '',
                    'lang': langs, 'gov': gt, 'll': x['latlng'], 'xy': [px, py], 'land': bool(x.get('landlocked')), 'nb': len(x.get('borders') or []),
                    'hp': [hm.group(1).split(';')[0].strip(), int(hm.group(2).replace(',', ''))] if hm else None,
                    'rel': rel, 'ry': ry, 'rn': rnote, 'chr': round(chr_, 1) if rel else None,
                    'un': bool(x.get('unMember'))})
    os.makedirs(ROOT + '/src/gen', exist_ok=True)
    json.dump(out, open(ROOT + '/src/gen/countries.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    # 地圖：等距圓柱投影，1000×500；只保留南緯 60 度以北
    ids = set(r[0] for r in NAMES); shapes = []
    A3FIX = {'KOS': 'UNK', 'SDS': 'SSD', 'PSX': 'PSE', 'SAH': 'ESH', 'CYN': 'CYN', 'SOL': 'SOL'}
    for f in NE110['features']:
        a3 = f['properties']['ADM0_A3']; a3 = A3FIX.get(a3, a3)
        g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        dd = ''
        for poly in polys:
            ring = poly[0]; pts = []
            for lon, lat in ring:
                if lat < -60: lat = -60
                p = proj(lon, lat)
                if not pts or p != pts[-1]: pts.append(p)
            if len(pts) < 4: continue
            dd += 'M' + 'L'.join('%g %g' % p for p in pts) + 'Z'
        if dd: shapes.append([a3 if a3 in ids else '', dd])
    json.dump(shapes, open(ROOT + '/src/gen/map.json', 'w', encoding='utf-8'), separators=(',', ':'))
    onmap = set(s[0] for s in shapes)
    print('國家', len(out), '；地圖上有形狀', len(onmap & ids), '；只用圓點標示', len(ids - onmap), '；宗教比例解析不出', len(bad), bad)
    print('地圖大小', os.path.getsize(ROOT + '/src/gen/map.json') // 1024, 'KB')
if __name__ == '__main__': build()
