"""Opens every chapter in both languages on desktop and mobile, tries the downloads, and saves screenshots to shots/.
Needs: pip install playwright && playwright install chromium
Run from the repository root: python3 tools/check.py   (CHROME=/path/to/chrome to use an installed browser)"""
import asyncio, http.server, os, pathlib, threading, functools, zipfile
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'shots'; OUT.mkdir(exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT / 'site')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/'

async def main():
    bad = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--no-sandbox'])
        for w, h in ((1440, 900), (390, 800)):
            for lang in ('en', 'fa'):
                c = await b.new_context(viewport={'width': w, 'height': h}, accept_downloads=True); pg = await c.new_page()
                pg.on('pageerror', lambda e: bad.append(str(e)))
                pg.on('response', lambda r: bad.append(f'{r.status} {r.url}') if r.status >= 400 else None)
                pg.on('request', lambda r: bad.append('external ' + r.url) if r.url.startswith('http') and URL not in r.url else None)
                await pg.add_init_script(f"localStorage.setItem('nil-text', '{lang}')")
                await pg.goto(URL); chapters = await pg.evaluate('Object.keys(T.chapters)')
                for ch in ['home'] + chapters:
                    await pg.evaluate('c => location.hash = c', ch); await pg.wait_for_timeout(300)
                    H = await pg.evaluate('document.documentElement.scrollHeight')
                    for y in range(0, H, h // 2): await pg.evaluate('y => scrollTo(0, y)', y); await pg.wait_for_timeout(40)
                    await pg.evaluate('scrollTo(0, 0)'); await pg.wait_for_timeout(900)
                    over = await pg.evaluate('document.documentElement.scrollWidth - innerWidth')
                    if over > 0: bad.append(f'{ch} {lang} {w}: {over}px wider than the screen')
                    await pg.screenshot(path=str(OUT / f'{ch}-{lang}-{w}.png'), full_page=True)
                if w == 1440 and lang == 'en':
                    await pg.evaluate("location.hash = 'download'"); await pg.wait_for_timeout(600)
                    for s in ("[data-save$='a4.docx']", "[data-save$='.png']", "[data-zip=photo]", "[data-zip=all]"):
                        async with pg.expect_download(timeout=90000) as d: await pg.locator(s).first.click()
                        f = await d.value; path = await f.path()
                        print('saved', f.suggested_filename, path.stat().st_size, len(zipfile.ZipFile(path).namelist()) if f.suggested_filename.endswith('.zip') else '')
                        await pg.wait_for_timeout(400)
                await c.close()
        await b.close()
    print('PROBLEMS' if bad else 'ALL GOOD', *sorted(set(bad)), sep='\n')
asyncio.run(main())
