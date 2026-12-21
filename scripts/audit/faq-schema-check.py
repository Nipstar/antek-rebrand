import json,re,glob,html,sys,os
def norm(s):
    s=re.sub(r'<!--.*?-->','',s,flags=re.S); s=re.sub(r'</?(a|span|strong|em|b|i|code)\b[^>]*>','',s); s=re.sub(r'<[^>]+>',' ',s); s=html.unescape(s)
    s=s.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2013','-').replace('\u2014','-').replace('\u00a0',' ')
    return re.sub(r'\s+',' ',s).strip().lower()
tot=0;bad=0;pages=0;nofaq=[]
for f in sorted(glob.glob('dist/client/**/index.html',recursive=True)):
    h=open(f,encoding='utf-8').read(); route='/'+os.path.dirname(f)[len('dist/client/'):]
    blocks=re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S)
    body=re.sub(r'<script.*?</script>|<style.*?</style>','',h,flags=re.S)
    vis=norm(body)
    faqs=[]
    def walk(o):
        if isinstance(o,dict):
            if o.get('@type')=='FAQPage': faqs.extend(o.get('mainEntity',[]))
            for v in o.values(): walk(v)
        elif isinstance(o,list):
            for v in o: walk(v)
    for b in blocks:
        try: walk(json.loads(b))
        except Exception as e: print('BAD JSON',route,str(e)[:60])
    vis_details=len(re.findall(r'<details',h))
    if not faqs:
        if vis_details: nofaq.append((route,vis_details))
        continue
    pages+=1
    for q in faqs:
        tot+=1
        qn=norm(q.get('name','')); an=norm(q.get('acceptedAnswer',{}).get('text',''))
        qok=qn in vis; aok=an in vis
        if not(qok and aok):
            bad+=1
            # find where it diverges
            where=''
            if not aok:
                i=len(an)
                while i>20 and an[:i] not in vis: i-=1
                where=' | schema answer diverges after: "...'+an[max(0,i-60):i]+'" >> "'+an[i:i+90]+'"'
            print(f'MISMATCH {route} | Q ok={qok} A ok={aok} | {q.get("name","")[:70]}{where}')
    if vis_details and vis_details!=len(faqs): print(f'COUNT {route}: {vis_details} visible FAQ items vs {len(faqs)} in schema')
print(f'\n{pages} pages with FAQ schema, {tot} questions, {bad} mismatches')
print('visible FAQs but no FAQ schema:',nofaq)
