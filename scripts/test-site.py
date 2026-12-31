from playwright.sync_api import sync_playwright
import threading,http.server,functools,os,re,glob
O=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'out')
H=functools.partial(type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory=O)
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8200),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
bad=set();n=0
for f in glob.glob(O+'/**/*.html',recursive=True):
  for h in re.findall(r'(?:href|src)="(/[^"#?]*)',open(f).read()):
    n+=1
    p=O+h
    if not(os.path.isfile(p) or os.path.isfile(p+'index.html') or os.path.isfile(p+'/index.html')): bad.add(h)
print('internal links',n,'broken',list(bad)[:10])
B='http://127.0.0.1:8200'
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  err=[]
  def pg(w,h):
    g=b.new_page(viewport=dict(width=w,height=h));g.on('response',lambda r:r.status>=400 and err.append(('R',g.url,r.url)));g.on('pageerror',lambda e:err.append(('E',g.url,str(e)[:200])));g.on('console',lambda m:m.type=='error' and err.append(('C',g.url,m.text[:200])));return g
  R=['/','/calendar/','/month/july/','/day/2026-07-18/','/day/2026-07-04/','/day/2026-01-03/','/day/2026-12-30/','/states/','/states/bihar/','/states/chandigarh/','/sector/','/sector/sport/','/pm-visits/','/parliament/','/prices/','/rankings/','/search/?q=vikrm','/sources/','/legal/privacy/','/legal/copyright/','/budget/','/festivals/','/moments/','/compare/','/ministries/','/ministries/finance/','/topics/','/topics/railways/','/districts/','/states/kerala/wayanad/','/proud/','/states/punjab/','/sector/tech/','/sector/economy/','/states/himachal-pradesh/']
  for n,w,h in(('d',1280,860),('m',360,740)):
    g=pg(w,h)
    for r in R:
      g.goto(B+r);g.wait_for_timeout(3600 if r=='/' and n=='d' else 250)
      sw=g.evaluate('document.documentElement.scrollWidth')
      if sw>w: print('OVERFLOW',n,r,sw)
      g.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.wait_for_timeout(100)
      g.screenshot(path=f"/tmp/s_{n}_{re.sub('[^a-z0-9]+','-',r).strip('-') or 'home'}.png",full_page=True)
    if n=='d':
      g.goto(B+'/');g.keyboard.press('/');g.wait_for_timeout(700)
      for q in ('15 aug','bihr','Modi Israel','sona','gold','virat','UPI','कोलकाता','सोना','xyzzyq','ahmdabad','vikrm','parlament','kerela','पटना','jio ipo','petrol','hornbill','budget','वंदे भारत'):
        g.fill('dialog input',q);g.wait_for_timeout(150);print(q,'=>',g.locator('dialog .hits li').all_inner_texts()[:3])
      g.fill('dialog input','18 july');g.wait_for_timeout(150);g.keyboard.press('Enter');g.wait_for_url('**/day/2026-07-18/');g.wait_for_timeout(500);print('focus',g.evaluate('document.activeElement.tagName'));g.keyboard.press('ArrowRight');g.wait_for_url('**/day/2026-07-19/');print('nav ok')
      g.select_option('header select','ur');g.wait_for_timeout(600);print('ur overflow',g.evaluate('[document.documentElement.scrollWidth,innerWidth]'));g.screenshot(path='/tmp/s_ur.png');print(g.evaluate('document.documentElement.dir'))
      g.goto(B+'/month/july/');g.select_option('header select','ta');g.wait_for_timeout(600);g.click('.tools .ib:last-child');g.wait_for_timeout(300);print('ta overflow',g.evaluate('[document.documentElement.scrollWidth,innerWidth]'));g.screenshot(path='/tmp/s_ta.png')
      g.goto(B+'/budget/')
      for v,s in (('1500000',1),('1275000',1),('1300000',1),('1200000',0),('5000000',0)):
        g.fill('#inc',v);g.set_checked('input[type=checkbox]',bool(s));print('tax',v,s,g.locator('#taxout').inner_text())
      g.select_option('header select','hi');g.wait_for_timeout(500);g.goto(B+'/');g.wait_for_timeout(1500);g.screenshot(path='/tmp/s_hi.png');print('hi overflow',g.evaluate('document.documentElement.scrollWidth'))
      g.select_option('header select','en');g.goto(B+'/search/');g.wait_for_timeout(300);print(g.locator('main p[aria-live]').inner_text());g.select_option('main select >> nth=0','GJ');g.wait_for_timeout(200);print('GJ',g.locator('main p[aria-live]').inner_text())
      g.goto(B+'/');g.locator('.play button').click();g.wait_for_timeout(1200);print(g.locator('.now').inner_text())
      t=g.evaluate("performance.getEntriesByType('resource').reduce((a,r)=>a+r.encodedBodySize,0)");print('home bytes',t)
  print(err[:8])
