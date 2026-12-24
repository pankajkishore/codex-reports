"""Validate public Watch-first and certificate destinations before building."""
import concurrent.futures, html, json, pathlib, re, subprocess

root = pathlib.Path(__file__).resolve().parent
page = (root.parent/'index.html').read_text()

def data(name):
    return json.JSONDecoder().raw_decode(page.split('const '+name+'=',1)[1])[0]

def fetch(url):
    p = subprocess.run(['curl','-q','-sSL','--proto','=https','--retry','1',
                        '--max-time','25','-w','\n%{http_code}',url],capture_output=True)
    body,_,status = p.stdout.rpartition(b'\n')
    return (status.decode() if not p.returncode else 'failed'), body

def check(url):
    video = 'youtube.com/watch?' in url
    if video:
        status,body = fetch('https://www.youtube.com/oembed?url='+url+'&format=json')
        if status=='200' and body.startswith(b'{') and json.loads(body).get('title'):
            return 'OK',json.loads(body)['title']
    status,body = fetch(url)
    match = re.search(rb'<title[^>]*>(.*?)</title>',body,re.S|re.I)
    title = html.unescape(match[1].decode(errors='replace')).strip() if match else ''
    if status=='200' and body.startswith(b'%PDF-'):
        return 'OK','PDF'
    if video:
        if status=='200' and title.endswith(' - YouTube') and 'Video unavailable' not in title:
            return 'OK',title
    elif status=='200' and title and not re.search('not found|access denied|404|just a moment|forbidden',title,re.I):
        return 'OK',title
    if status=='403' and url.startswith('https://online.stanford.edu/'):
        return 'MANUAL',status
    return 'FAIL',status+' '+title

def audit():
    videos=data('videoLibrary')
    plan=data('lessonPlan')
    assert len(plan)==168 and all(videos[str(row[0])] for row in plan)
    ids={v[0] for v in videos.values()} | set(page.split("const films='")[1].split("'")[0].split())
    urls={'https://www.youtube.com/watch?v='+v for v in ids}
    readings=data('readingLibrary')
    urls.update('https://'+readings[k][1] for row in plan[144:] for k in row[1])
    urls.update(re.findall(r'https://[^\s)]+',page.split("inline(links,'")[1].split("');")[0]))
    urls.update(re.findall(r'https://[^\s)]*stanford.edu/[^\s)]+',data('data')['readme'].split('[CS336]')[0]))
    urls.add('https://cs336.stanford.edu/')
    assert len(ids)>=70 and len(urls)-len(ids)>=27, 'Watch or certificate links missing'
    failures=[]
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        for url,(result,title) in zip(sorted(urls),pool.map(check,sorted(urls))):
            print(result,url,title[:120],flush=True)
            if result=='MANUAL':
                print('::warning::Verify manually: '+url)
            if result=='FAIL':
                failures.append(url)
    if failures:
        raise SystemExit('Broken or unverifiable resources: '+str(failures))

if __name__=='__main__':
    audit()
