"""Clicks through the real app on the page. From the site's folder: python app/test.py [folder for pictures] [address] [themes|window|phone]"""
import functools, http.server, sys, threading
from playwright.sync_api import sync_playwright


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128


out = sys.argv[1] if len(sys.argv) > 1 else ''
part = sys.argv[3] if len(sys.argv) > 3 else ''
if len(sys.argv) > 2 and sys.argv[2]: URL = sys.argv[2]
else:
    server = Server(('127.0.0.1', 0), functools.partial(Quiet, directory='.'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    URL = f'http://127.0.0.1:{server.server_port}/app/'
own = URL.split('/app/')[0]
bad = []

with sync_playwright() as pw:
    # Phones get films instead of the wallpapers: every one plays, stops with the page, and nothing draws in WebGL.
    if part in ('', 'phone'):
        browser = pw.chromium.launch(channel='msedge', args=['--mute-audio'])
        context = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=3, is_mobile=True, has_touch=True)
        page = context.new_page()
        page.set_default_timeout(8000)
        page.on('pageerror', lambda e: bad.append(('phone error', str(e))))
        page.on('response', lambda r: bad.append((r.status, r.url)) if r.status >= 400 else None)
        page.goto(URL)
        shot = lambda name: out and page.screenshot(path=f'{out}/{name}.png')
        wall = lambda js: page.locator('.walls iframe.on').element_handle().content_frame().evaluate(js)
        themes = page.evaluate("fetch('data.json').then(r => r.json()).then(d => d.themes)")
        film = lambda name: page.wait_for_function("n => document.querySelectorAll('.walls iframe').length === 1 && document.querySelector('.walls iframe.on')?.src.endsWith('theme=' + n)", arg=name, timeout=25000)
        moves = "new Promise(r => { const v = document.querySelector('video'), t = v.currentTime; setTimeout(() => r(v.currentTime !== t && v.videoWidth === 720), 500) })"
        film('LiveWeather')
        assert page.evaluate('document.documentElement.scrollWidth') == 390
        page.evaluate("document.querySelector('.desk').scrollIntoView({block: 'end'})")
        for t in themes:
            page.locator(f'.themes [aria-label="{t["name"]}"]').tap()
            film(t['id'])
            page.wait_for_timeout(500)
            assert wall(moves), (t['id'], 'the film stands still')
            assert not wall("document.querySelector('canvas')"), (t['id'], 'draws beside the film')
            shot('phone-' + t['id'])
        page.evaluate('scrollTo(0, 1e6)')
        page.wait_for_timeout(700)
        if page.evaluate("document.querySelector('.screen').getBoundingClientRect().bottom") <= 0: assert not wall(moves), 'plays out of sight'
        browser.close()
    if part == 'phone': raise SystemExit(bad and str(bad[:8]) or print('PHONE PASSED'))

    browser = pw.chromium.launch(channel='msedge', args=['--mute-audio'])
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.set_default_timeout(8000)
    page.on('pageerror', lambda e: bad.append(('error', str(e))))
    page.on('console', lambda m: bad.append(('console', m.text)) if m.type == 'error' else None)
    page.on('response', lambda r: bad.append((r.status, r.url)) if r.status >= 400 else None)
    page.on('request', lambda r: bad.append(('outside', r.url)) if not r.url.startswith((own, 'data:', 'blob:')) else None)
    page.goto(URL)
    app = page.frame_locator('.win iframe')
    shot = lambda name: out and page.screenshot(path=f'{out}/{name}.png')
    ready = lambda name: page.wait_for_function("n => document.querySelectorAll('.walls iframe').length === 1 && document.querySelector('.walls iframe.on')?.src.includes('/' + n + '/')", arg=name, timeout=25000)
    wall = lambda js, arg=None: page.locator('.walls iframe.on').element_handle().content_frame().evaluate(js, arg)
    ready('LiveWeather')
    assert page.evaluate('scrollY') == 0, 'the window pulled the page down'
    page.locator('.try').click()
    page.wait_for_timeout(900)

    # Every theme, half of them from the dock and the rest from the library: it changes and really draws.
    app.locator('.wp-card').nth(2).wait_for()
    themes = page.evaluate("fetch('data.json').then(r => r.json()).then(d => d.themes)")
    for t in themes:
        if t['id'] == 'LiveWeather' or part == 'window': continue
        if t['workshop']: page.locator(f'.themes [aria-label="{t["name"]}"]').click()
        else: app.locator(f'[data-theme="{t["id"]}"]').first.click()
        ready(t['id'])
        page.wait_for_timeout(700)
        frame = wall("new Promise(r => arkuzo.picture(r))")
        assert len(frame) > 6000, (t['id'], 'shows nothing', len(frame))
        shot('theme-' + t['id'])
    if part == 'window':      # the Workshop page below needs a theme that can be uninstalled
        page.locator('.themes [aria-label="Red Field"]').click()
        ready('RedField')
    assert part == 'window' or app.locator('.wp-card').count() == len(themes)
    if part == 'themes': raise SystemExit(bad and str(bad[:8]) or print('THEMES PASSED'))

    # A setting of the theme reaches the wallpaper.
    app.locator('[data-theme="ArkuzoSpace"]').first.click()
    ready('ArkuzoSpace')
    wall("() => { window.got = []; new octos.UserOptions().on('change', o => got.push(o.id)) }")
    slider = app.get_by_label('Star Density')
    slider.focus()
    page.keyboard.press('ArrowRight')
    page.wait_for_timeout(300)
    assert wall('got.length'), 'the slider does nothing'

    # Pause stops the frames.
    frames = "new Promise(r => { let n = 0, f = () => { n++; requestAnimationFrame(f) }; requestAnimationFrame(f); setTimeout(() => r(n), 600) })"
    assert wall(frames) > 10
    app.locator('.status-pill').click()
    page.wait_for_timeout(200)
    assert wall(frames) == 0, 'still draws while paused'
    app.locator('.status-pill').click()
    page.wait_for_timeout(200)
    page.evaluate("document.querySelector('.desk').scrollIntoView({block: 'end'})")
    page.wait_for_timeout(400)

    # Every page of the app, and a widget switched on shows up on the desktop.
    align = lambda: (page.evaluate("document.querySelector('.desk').scrollIntoView({block: 'end'})"), page.wait_for_timeout(300))
    tab = lambda name: (align(), app.locator('.nav-tabs').get_by_text(name, exact=True).click(), page.wait_for_timeout(1500), shot('tab-' + name))
    tab('Widgets')
    app.get_by_role('switch', name='Weather', exact=True).click()
    app.get_by_role('switch', name='Music player', exact=True).click()
    page.wait_for_timeout(1500)
    shown = wall("[...document.querySelector('#arkuzo-global-overlay-host').shadowRoot.querySelectorAll('.ov-slot')].filter(e => !e.hidden).length")
    assert shown == 4, shown
    app.locator('.skin-grid button').nth(6).click()
    page.wait_for_timeout(500)
    assert wall("document.querySelector('#arkuzo-global-overlay-host').dataset.style") == 'frutiger-aero'
    shot('widgets-changed')
    tab('Workshop')
    online = app.locator('.ws-btn-install').count()
    app.get_by_text('Uninstall', exact=True).first.click()
    page.wait_for_timeout(300)
    assert app.locator('.ws-btn-install').count() == online + 1
    app.locator('.ws-btn-install').first.click()
    page.wait_for_timeout(1300)
    assert app.locator('.ws-btn-install').count() == online
    tab('Settings')
    app.locator('#btn-backup').click()
    page.wait_for_timeout(400)
    assert 'installed app' in page.locator('.note.on').inner_text()
    app.get_by_text('Deutsch', exact=True).click()
    page.wait_for_timeout(400)
    assert app.locator('.nav-tabs').get_by_text('Einstellungen').count()
    shot('german')
    app.get_by_text('English', exact=True).click()

    # The window: drag, minimize, reopen, close, maximize.
    align()
    box = page.locator('.win').bounding_box()
    page.mouse.move(box['x'] + 620, box['y'] + 14)
    page.mouse.down()
    page.mouse.move(box['x'] + 500, box['y'] + 60, steps=5)
    page.mouse.up()
    moved = page.locator('.win').bounding_box()
    assert abs(moved['x'] - box['x'] + 120) < 30, (box, moved)
    for button in ('#btn-min', '#btn-close'):
        app.locator(button).click()
        page.wait_for_timeout(700)
        assert not page.locator('.win').is_visible()
        shot('closed')
        page.locator('.dock .app').click()
        page.wait_for_timeout(700)
        assert page.locator('.win').is_visible()
    app.locator('#btn-max').click()
    page.wait_for_timeout(700)
    assert page.locator('.win').bounding_box()['width'] > 1300
    app.locator('#btn-max').click()

    # Arranging: drag the clock on the desktop.
    tab('Widgets')
    app.locator('#btn-wg-adjust').click()
    clock = page.locator('.boxes .clock')
    clock.wait_for()
    page.wait_for_timeout(900)
    a = clock.bounding_box()
    page.mouse.move(a['x'] + 30, a['y'] + 30)
    page.mouse.down()
    page.mouse.move(a['x'] - 470, a['y'] + 130, steps=6)
    page.mouse.up()
    page.wait_for_timeout(300)
    b = clock.bounding_box()
    assert abs(b['x'] - a['x'] + 500) < 12 and abs(b['y'] - a['y'] - 100) < 12, (a, b)
    shot('arrange')
    page.locator('.arrange button').click()
    page.wait_for_timeout(500)
    assert page.locator('.win').is_visible()
    browser.close()

    # The widgets on the desktop take clicks, beside the headline and behind the window alike.
    browser = pw.chromium.launch(channel='msedge', args=['--mute-audio'])
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.goto(URL)
    app = page.frame_locator('.win iframe')
    ready('LiveWeather')
    align()
    app.locator('.nav-tabs').get_by_text('Widgets', exact=True).click()
    app.get_by_role('switch', name='Music player', exact=True).click()
    app.get_by_role('switch', name='Profile switcher', exact=True).click()
    app.locator('#btn-min').click()
    page.wait_for_timeout(1500)
    inner = "document.querySelector('#arkuzo-global-overlay-host').shadowRoot"
    middle = lambda css, n=0: wall("([css, n]) => { const r = %s.querySelectorAll(css)[n].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }" % inner, [css, n])
    for view in ('desk', 'hero'):
        if view == 'hero': page.evaluate('scrollTo(0, 0)'); page.wait_for_timeout(500)
        for row in (1, 0):
            page.mouse.click(*middle('.pf-row', row))
            page.wait_for_timeout(400)
            assert wall(inner + ".querySelector('.pf-row.current')?.innerText") == ['Everyday', 'Focus'][row], (view, row)
    # Using a profile replaces the widgets, so the player is switched on again.
    align()
    page.locator('.dock .app').click()
    page.wait_for_timeout(700)
    app.get_by_role('switch', name='Music player', exact=True).click()
    app.locator('#btn-min').click()
    page.wait_for_timeout(1500)
    title = lambda: wall(inner + ".querySelector('[data-mc=toggle]').title")
    before = title()
    page.mouse.click(*middle('[data-mc=toggle]'))
    page.wait_for_timeout(1500)
    assert {before, title()} == {'Pause', 'Play'}, (before, title())

    # Out of sight: no frames.
    page.set_viewport_size({'width': 1024, 'height': 600})
    page.evaluate('scrollTo(0, 1e6)')
    page.wait_for_timeout(700)
    assert page.evaluate("document.querySelector('.screen').getBoundingClientRect().bottom") <= 0
    assert wall(frames) == 0, 'draws out of sight'
    browser.close()

assert not bad, bad[:8]
print('ALL PASSED')
