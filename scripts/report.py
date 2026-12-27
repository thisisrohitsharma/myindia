"""Refresh the counts in REPORT.md and WORKPLAN.md from the data files. Run after generate.py."""
import json,re,calendar,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
ev=[e for m in 'jan feb mar apr may jun jul aug sep oct nov dec'.split() for e in json.load(open(f'src/data/months/{m}.json'))]
days={(e['month'],e['day']) for e in ev if e['day']};D={d for e in ev for d in e.get('districts',[])}
prep=sum(any(h in e['url'] for h in('examveda.com','handwrittennotes.store','gktoday.in')) for e in ev)
empty=[f'{d}/{m}' for m in range(1,13) for d in range(1,calendar.monthrange(2026,m)[1]+1) if (m,d) not in days]
if __name__=='__main__':
    print(len(ev),len(days),len(D),prep,sum('detail' in e for e in ev),empty)
    N=dict(P='Politics',E='Economy',S='Startups, tech',C='Science, space',D='Defence',W='World, trade',L='Law, crime',Y='Society, education',H='Health',A='Accidents, disasters',I='Infrastructure',G='Sport',K='Culture, film',N='Environment')
    for c,n in sorted(((c,sum(e['sector']==c for e in ev)) for c in N),key=lambda x:-x[1]): print(f'| {N[c]} | {n} |')
    st=[s for s in json.load(open('src/data/states.json'))]
    w=open('WORKPLAN.md').read();h=w.index('| State or territory |');rows=[]
    for l in w[h:].split('\n')[2:]:
        if not l.startswith('|'):continue
        n,_,k=[x.strip() for x in l.strip('|').split('|')];c=[s['code'] for s in st if s['name']==n][0]
        rows.append((sum(c in e['states'] for e in ev),n,f"{sum(d.startswith(c+':') for d in D)} of {k.split(' of ')[1]}"))
    w=w[:h]+'| State or territory | Events | Districts with entries |\n|---|---|---|\n'+'\n'.join(f'| {n} | {a} | {k} |' for a,n,k in sorted(rows))+'\n'
    open('WORKPLAN.md','w').write(w);print(sorted(rows)[:14])
