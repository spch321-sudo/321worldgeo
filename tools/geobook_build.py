"""聖經講義用的單卷地名連結檔：python3 tools/geobook_build.py <書卷序號0起> <輸出檔>
= geolink/geo321.js（共用程式）＋ geolink/geobook.js（講義掛鉤）＋ 只含這一卷的繁／簡／英資料。
這一卷經文沒有地名時不輸出，結束碼 3。先跑 tools/geolink_build.py。"""
import json,os,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','geolink')
rd=lambda f:open(os.path.join(R,f),encoding='utf-8').read()
def cut(lang,b):
    g=json.loads(rd(f'geo321.{lang}.json'));names=[];ix={};v={}
    for c,vs in g['v'].get(b,{}).items():
        o=[]
        for e in vs.split(';'):
            n,ids=e.split(':');k=[]
            for i in ids.split(','):
                if i not in ix: ix[i]=len(names);names.append(g['n'][int(i)])
                k.append(str(ix[i]))
            o.append(n+':'+','.join(k))
        v[c]=';'.join(o)
    return {'n':names,'v':{b:v} if v else {}}
def build(b):
    b=str(b);data={l:cut(l,b) for l in('zh','zs','en')}
    if not any(x['v'] for x in data.values()): return None
    return rd('geo321.js').rstrip()+'\n'+rd('geobook.js').replace('__BOOK__',b).replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':')))
if __name__=='__main__':
    s=build(int(sys.argv[1]))
    if s is None: sys.exit(3)
    open(sys.argv[2],'w',encoding='utf-8').write(s)
