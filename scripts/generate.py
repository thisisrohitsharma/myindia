"""Builds src/data and src/locales from the plain-text sources in this folder.
Add a line to new-events.txt (MMDD|STATES|SECTOR|MAJOR|TEXT|SOURCE URL|HINDI TEXT) and run: python3 scripts/generate.py"""
import json,os,re,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D='../src/data/'
def w(p,o,ind=None): open(p,'w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,indent=ind,separators=None if ind else (',',':'))+'\n')
geo=json.load(open('states.json'))
N='''AP|Andhra Pradesh|आंध्र प्रदेश;AR|Arunachal Pradesh|अरुणाचल प्रदेश;AS|Assam|असम;BR|Bihar|बिहार;CG|Chhattisgarh|छत्तीसगढ़;GA|Goa|गोवा;GJ|Gujarat|गुजरात;HR|Haryana|हरियाणा;HP|Himachal Pradesh|हिमाचल प्रदेश;JH|Jharkhand|झारखंड;KA|Karnataka|कर्नाटक;KL|Kerala|केरल;MP|Madhya Pradesh|मध्य प्रदेश;MH|Maharashtra|महाराष्ट्र;MN|Manipur|मणिपुर;ML|Meghalaya|मेघालय;MZ|Mizoram|मिज़ोरम;NL|Nagaland|नागालैंड;OD|Odisha|ओडिशा;PB|Punjab|पंजाब;RJ|Rajasthan|राजस्थान;SK|Sikkim|सिक्किम;TN|Tamil Nadu|तमिलनाडु;TS|Telangana|तेलंगाना;TR|Tripura|त्रिपुरा;UP|Uttar Pradesh|उत्तर प्रदेश;UK|Uttarakhand|उत्तराखंड;WB|West Bengal|पश्चिम बंगाल;AN|Andaman and Nicobar Islands|अंडमान और निकोबार;CH|Chandigarh|चंडीगढ़;DN|Dadra and Nagar Haveli and Daman and Diu|दादरा नगर हवेली और दमन दीव;DL|Delhi|दिल्ली;JK|Jammu and Kashmir|जम्मू और कश्मीर;LA|Ladakh|लद्दाख;LD|Lakshadweep|लक्षद्वीप;PY|Puducherry|पुडुचेरी'''
UT='AN CH DN DL JK LA LD PY'.split()
cm={}
for l in open('leaders.txt',encoding='utf8').read().strip().split('\n'):
    c,a,p,d=l.split('|');cm[c]=dict(name=a,party=p,since=d,new=d.endswith('2026'))
S=[];G={}
for x in N.split(';'):
    c,n,h=x.split('|')
    S.append(dict(code=c,name=n,hi=h,slug=re.sub('[^a-z]+','-',n.lower()),ut=c in UT,cm=cm.get(c)))
    G[c]=geo[n]
codes=set(G)|{'IN','XX'}
TIMES={('0201','E'):'11:00',('0718','C'):'12:05',('1030','C'):'23:51'}
VID={('0718','C'):'gVAKo2iaqnA',('0328','I'):'HdkMlFBeLKI',('0216','S'):'ziwwnV5vd7w',('0912','W'):'IiCojpN2d9Y',('1030','C'):'zRS0t0FJxNo',
     ('0308','G'):'ZKusB0FTHOs',('0201','E'):'E6KesJL2RFg',('0117','I'):'H6f6rcEFPLA',('0922','K'):'TNGMIQVqgSA',('0225','W'):'ntvthl9oPRo',('0510','P'):'jLEOxOdA9PQ',('0509','P'):'80DUQ08c9xg',
     ('1002','G'):'D2O4esMSoRA',('1003','G'):'z8nsySP0Fc8',('0605','G'):'NHj5ifNFzO8',('0415','G'):'ikDIYE-0nqc',('0525','K'):'ET4TEaYtXdY',('0127','W'):'UTJlAd6Wiak'}
VIDT={'The Global Fintech Fest is on in Mumbai':'sMh-ehDghII'}
VURL={'6VKFINk0pr0':'URRaOe2HuiQ','5fOWrGtaT0M':'5fOWrGtaT0M'}
ev=[];seen={}
HI=[l.rstrip('\n').split('|',1) for l in open('hindi.txt',encoding='utf8') if l.strip()];hn=0
for f in ('events.txt','extra-events.txt','new-events.txt'):
    for l in open(f,encoding='utf8'):
        if not l.strip():continue
        p=l.rstrip('\n').split('|');d,s,c,x,t,u=p[:6]
        if f=='new-events.txt':hi=p[6] if len(p)>6 else ''
        else:
            assert HI[hn][0]==d,('hindi.txt out of step',l);hi=HI[hn][1];hn+=1
        assert u.startswith('https://') and set(s.split('/'))<=codes and c in 'PESCDWLYHAIGKN',l
        k=seen[d]=seen.get(d,0)+1
        e=dict(id=f'{d}-{k}',month=int(d[:2]),day=int(d[2:]) or None,states=s.split('/'),sector=c,major=x=='1',title=t,hi=hi,url=u,added='2026-12-27')
        if (d,c) in TIMES:e['time']=TIMES[d,c]
        if (d,c) in VID and not(d=='0605' and 'Norway Chess' not in t):e['video']=VID[d,c]
        for k,v in VIDT.items():
            if t.startswith(k):e['video']=v
        if u.startswith('https://www.youtube.com/watch?v='):e['video']=VURL.get(u.split('=')[1],u.split('=')[1])
        ev.append(e)
last=set(open('added-2026-12-30.txt',encoding='utf8').read().split('\n'))
newest=set(open('added-2026-12-29.txt',encoding='utf8').read().split('\n'))
late=set(open('added-2026-12-28.txt',encoding='utf8').read().split('\n'))
for e in ev:
    if e['title'] in late:e['added']='2026-12-28'
    if e['title'] in newest:e['added']='2026-12-29'
    if e['title'] in last:e['added']='2026-12-30'
for l in open('details.txt',encoding='utf8'):
    if l[0]=='#' or not l.strip():continue
    a,b,c,*du=l.rstrip('\n').split('|');m=[e for e in ev if e['title'].startswith(a)]
    assert len(m)==1,('details.txt',a,len(m));assert 'detail' not in m[0],a;m[0]['detail'],m[0]['detailHi']=b,c
    if du and du[0]!=m[0]['url']:m[0]['detailUrl']=du[0]
ev.sort(key=lambda e:(e['month'],e['day'] or 99,not e['major']))
os.makedirs(D+'months',exist_ok=True)
for m,n in enumerate('jan feb mar apr may jun jul aug sep oct nov dec'.split(),1): w(D+f'months/{n}.json',[e for e in ev if e['month']==m],1)
w(D+'states.json',S,1);w(D+'geo.json',G)
W=json.loads(subprocess.check_output(['node','-e','''
const t=require("world-atlas/land-110m.json"),tc=require("topojson-client"),d=require("d3-geo");
const p=d.geoNaturalEarth1().fitSize([1000,480],{type:"Sphere"});
const f=tc.feature(t,t.objects.land);const path=d.geoPath(p).digits(0)(f);
const pl=JSON.parse(process.argv[1]);const o={};for(const k in pl)o[k]=p(pl[k]).map(Math.round);
console.log(JSON.stringify({path,pts:o}))''',json.dumps({'Malaysia':[101.7,3.1],'Israel':[34.8,32.1],'UAE':[54.4,24.5],'Netherlands':[4.9,52.4],'Sweden':[12,57.7],'Norway':[10.8,59.9],'Italy':[12.5,41.9],'France':[7.3,43.7],'Slovakia':[17.1,48.1],'Seychelles':[55.5,-4.6],'Indonesia':[106.8,-6.2],'Australia':[145,-37.8],'New Zealand':[174.8,-36.8],'Uzbekistan':[69.2,41.3],'Kyrgyzstan':[74.6,42.9],'Philippines':[121,14.6],'Czech Republic':[14.4,50.1],'Canada':[-75.7,45.4],'United States':[-80.2,25.8],'Belgium':[4.35,50.85],'India':[77.2,28.6]})]))
w(D+'world.json',W)
exec(open('lang.py',encoding='utf8').read())
os.makedirs('../src/locales',exist_ok=True)
meta=[]
for c,(n,s,v) in L.items():
    vals=v.split('|') if v else []
    w(f'../src/locales/{c}.json',dict(zip(K,vals)),1);meta.append(dict(code=c,name=n,script=s,level='full' if len(vals)==len(K) else 'partial' if vals else 'english'))
w('../src/locales/index.json',meta,1)
print(len(ev),'events;',len({(e['month'],e['day']) for e in ev if e['day']}),'days')
# Districts: match place names in the English title, then write one small map file per state.
topo=json.load(open('districts-topo.json'));sc,tr=topo['transform']['scale'],topo['transform']['translate']
name2=dict((s['name'],s['code']) for s in S);dist={};arcs=[]
for a in topo['arcs']:
    x=y=0;r=[]
    for p in a:x+=p[0];y+=p[1];r.append((x*sc[0]+tr[0],y*sc[1]+tr[1]))
    arcs.append(r)
def ring(ix):
    r=[]
    for i in ix:
        a=arcs[i] if i>=0 else arcs[~i][::-1]
        r+=a if not r else a[1:]
    return r
for g in topo['objects']['districts']['geometries']:
    p=g['properties'];c=name2.get(p['st_nm'])
    if not c or not p['district']:continue
    polys=[g['arcs']] if g['type']=='Polygon' else g['arcs']
    dist.setdefault(c,{}).setdefault(p['district'],[]).extend(ring(q[0]) for q in polys)
import math
shutil=__import__('shutil');shutil.rmtree(D+'districts',ignore_errors=True);os.makedirs(D+'districts')
for c,ds in dist.items():
    pts=[p for rs in ds.values() for r in rs for p in r];x0,x1=min(p[0] for p in pts),max(p[0] for p in pts);y0,y1=min(p[1] for p in pts),max(p[1] for p in pts)
    k=math.cos(math.radians((y0+y1)/2));f=960/max((x1-x0)*k,y1-y0);ox=(1000-(x1-x0)*k*f)/2;oy=(1000-(y1-y0)*f)/2
    w(D+f'districts/{c}.json',{d:[[v for p in r for v in (round((p[0]-x0)*k*f+ox),round((y1-p[1])*f+oy))] for r in rs] for d,rs in sorted(ds.items())})
AL=[l.rstrip('\n').split('|') for l in open('places.txt',encoding='utf8') if l.strip() and l[0]!='#']
for n,c,d in AL: assert not d or d in dist[c],(n,c,d)
hit=0;miss=[]
for e in ev:
    ds=[]
    for c in e['states']:
        if c not in dist:continue
        x=(e['title']+' | '+e.get('detail','')).replace('Singh Puri','');f=[]
        # longest names first, blanked once found, so East Siang does not also count as Siang
        for n,d in sorted([(d,d) for d in dist[c]]+[(n,d) for n,cc,d in AL if cc==c and d],key=lambda z:-len(z[0])):
            x,k=re.subn(r'(?<!\w)'+re.escape(n)+(r'(?!\w)' if n[-1].isalnum() and n!='GSLV-F1' else ''),' ',x)
            if k:f.append(d)
        if not f and len(dist[c])==1:f=list(dist[c])
        ds+=[f'{c}:{d}' for d in dict.fromkeys(f)]
    if ds:e['districts']=ds;hit+=1
    elif any(c in dist for c in e['states']):miss.append((e['id'],'/'.join(e['states']),e['title']))
for m,n in enumerate('jan feb mar apr may jun jul aug sep oct nov dec'.split(),1): w(D+f'months/{n}.json',[e for e in ev if e['month']==m],1)
od={}
for e in ev:
    if e['day']:od.setdefault(f"{e['month']:02}-{e['day']:02}",[]).append({'t':e['title'],'h':e['hi']})
w(D+'../../public/on-this-day.json',od)
print(hit,'events placed in a district;',len(miss),'state events without one')
if '--miss' in __import__('sys').argv: print('\n'.join(' | '.join(x) for x in miss))
