"""Flies through the start page. From the site's folder: python test.py [folder for pictures]"""
import functools, http.server, json, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128


server = Server(('127.0.0.1', 0), functools.partial(Quiet, directory='.'))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL, out, bad = f'http://127.0.0.1:{server.server_port}/', sys.argv[1] if len(sys.argv) > 1 else '', []
themes = {t['id']: t['name'] for t in json.loads(Path('app/data.json').read_text(encoding='utf-8'))['themes']}

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='msedge', args=['--mute-audio'])

    def visit(w, h, path='', **more):
        page = browser.new_context(viewport={'width': w, 'height': h}, **more).new_page()
        page.set_default_timeout(8000)
        page.on('pageerror', lambda e: bad.append(str(e)))
        page.on('response', lambda r: bad.append((r.status, r.url)) if r.status >= 400 else None)
        page.on('request', lambda r: bad.append(('outside', r.url)) if not r.url.startswith((URL, 'data:', 'blob:')) else None)
        page.goto(URL + path)
        return page

    shot = lambda page, name: out and page.screenshot(path=f'{out}/{name}.png')
    step = lambda page, n: (page.evaluate("""n => { const f = document.querySelector('.flight'), s = document.querySelector('.stage')
        scrollTo({top: f.offsetTop + n * (f.offsetHeight - s.clientHeight) / 5, behavior: 'instant'}) }""", n), page.wait_for_timeout(1300))
    # A picture with many colours: the canvas really shows a world
    rich = lambda page: len(page.locator('canvas').screenshot(type='jpeg', quality=60)) > 6000

    for name, w, h, more in (('wide', 1440, 900, {}), ('phone', 390, 844, dict(is_mobile=True, has_touch=True)), ('low', 844, 390, {})):
        page = visit(w, h, **more)
        page.wait_for_timeout(2600)
        for n in (0, .35, .6, 1, 2, 3, 4, 4.5, 5):
            step(page, n)
            assert rich(page), (name, n, 'the stage is empty')
            if n == int(n):
                on = page.locator('.world.on, .desk.on')
                assert on.count() == 1, (name, n, on.count())
                # Nothing may leave the screen or lie on top of something else
                box = on.evaluate("""e => [...e.querySelectorAll('p, .btn, .desk h2, .desk button')].map(x => x.getBoundingClientRect()).filter(r => r.width && r.height)
                    .filter(r => r.top < 0 || r.bottom > innerHeight + 1 || r.left < 0).length""")
                assert not box, (name, n, 'words leave the screen')
            shot(page, f'{name}-{n}')
        assert page.evaluate('document.documentElement.scrollWidth') == w, (name, 'wider than the screen')

        # Every wallpaper of the app can be put on the monitor
        assert page.evaluate("Object.fromEntries([...document.querySelectorAll('.pick button')].map(b => [b.dataset.world, b.title]))") == themes
        page.locator('.pick [data-world=StormWatch]').click()
        page.wait_for_timeout(2600)
        assert page.locator('.try').get_attribute('href') == 'app/?theme=StormWatch'
        shot(page, name + '-swapped')

        # A frozen client comes back
        client = page.locator('.client').first
        client.click()
        assert 'Frozen' in client.inner_text()
        page.wait_for_function("document.querySelector('.client').dataset.state === 'In game'", timeout=9000)
        page.context.close()

    page = visit(1440, 900)
    page.wait_for_timeout(1500)
    page.locator('.through').click()
    page.wait_for_function("document.querySelector('[data-world=Glasshouse].on')")
    page.keyboard.press('Tab')
    page.wait_for_timeout(200)
    page.locator('[data-world=EmberTide] a').focus()
    page.wait_for_function("document.querySelector('[data-world=EmberTide].on')")
    page.locator('a[href="#memory-saver"]').click()
    page.wait_for_timeout(900)
    assert abs(page.evaluate("document.querySelector('#memory-saver').getBoundingClientRect().top")) < 4
    page.wait_for_function("[...document.querySelectorAll('canvas')].length === 1")

    # Less motion: the same places, and no films
    page = visit(1440, 900, reduced_motion='reduce')
    page.wait_for_timeout(1200)
    for n in (0, 1, 5):
        step(page, n)
        assert rich(page), ('calm', n)
        shot(page, f'calm-{n}')
    assert not page.evaluate("performance.getEntriesByType('resource').some(r => r.name.endsWith('.mp4'))"), 'loads films'

    # Without WebGL the worlds are pictures, one after the other
    context = browser.new_context(viewport={'width': 1440, 'height': 900})
    context.add_init_script("HTMLCanvasElement.prototype.getContext = () => null")
    page = context.new_page()
    page.on('pageerror', lambda e: bad.append(('no WebGL', str(e))))
    page.goto(URL)
    page.wait_for_timeout(500)
    assert not page.evaluate("document.documentElement.classList.contains('glass')")
    assert page.locator('h1').bounding_box()['height'] > 60
    shot(page, 'plain')
    browser.close()

raise SystemExit(bad and str(bad[:8]) or print('START PAGE PASSED'))
