"""Films the wallpapers as loops for phones and slow computers: python record-loops.py [part of a name]. Needs Edge, playwright and ffmpeg; run it after build-app.mjs."""
import base64, functools, http.server, json, subprocess, sys, threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128


SECONDS, FADE, FPS = 10, 1, 30
SIZES = {'tall': (360, 780, 2), 'wide': (1280, 720, 1), 'home': (1920, 1080, 1)}
HOME = dict(LiveWeather='Evening', RedField='', LastTrain='', ForlornHope='', StormWatch='', Glasshouse='', DeadAir='', EmberTide='')      # shown on the start page, in full HD
HOUR = dict(Glasshouse=14, AlpineLake=14, SlotCanyon=12, LastTrain=17)      # the others are at their best at night
# The clocks and timers belong to the film once film() was called, so every picture is drawn at its own time.
CLOCK = """(() => {
  const P = performance.now.bind(performance), D = Date, raf = requestAnimationFrame.bind(window), later = setTimeout.bind(window), off = new D().setHours(HOUR, 0, 0, 0) - D.now();
  let on = false, t = 0, base = 0, q = [], timers = [], id = 1e6;
  performance.now = () => on ? t : P();
  const now = () => on ? base + t : D.now() + off;
  window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(now()) } static now() { return now() } };
  window.requestAnimationFrame = f => on ? (q.push([++id, f]), id) : raf(x => on ? q.push([++id, f]) : f(x));
  const cancel = cancelAnimationFrame.bind(window), clear = clearTimeout.bind(window);
  window.cancelAnimationFrame = i => { q = q.filter(e => e[0] !== i); cancel(i) };
  window.setTimeout = (f, ms = 0, ...a) => on ? (timers.push([++id, t + ms, () => f(...a)]), id) : later(f, ms, ...a);
  window.clearTimeout = i => { timers = timers.filter(e => e[0] !== i); clear(i) };
  window.film = () => { t = P(); base = D.now() + off; on = true; raf(() => {}) };
  window.go = (n, tick) => { while (n--) {
    t += 1000 / 60;
    tick && tick(t / 1000);
    timers.filter(e => e[1] <= t).forEach(e => { timers = timers.filter(x => x !== e); e[2]() });
    const all = q; q = []; all.forEach(e => e[1](t));
  } };
  const port = new EventTarget(); port.postMessage = () => {};
  Object.defineProperty(window, 'chrome', { value: { webview: port } });
  window.tell = data => port.dispatchEvent(new MessageEvent('message', { data }));
})()"""
source = Path('app/app.js').read_text(encoding='utf-8')
BEAT = source[source.index('function beat(t)'):source.index('const SONGS')]


def film(job):
    theme, shape, light, port = job
    w, h, k = SIZES[shape]
    name = f"assets/home/{theme['id']}" if shape == 'home' else f"app/loops/{theme['id']}{'-' + light.lower() if light else ''}-{shape}"
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', args=['--mute-audio'])
        page = browser.new_page(viewport=dict(width=w, height=h), device_scale_factor=k)
        page.on('pageerror', lambda e: print(name, 'ERROR', e))
        page.add_init_script(CLOCK.replace('HOUR', str(HOUR.get(theme['id'], 21))))
        if theme['id'] == 'DeadAir':      # ten minutes long: the film shows the part where he is near
            js, first = Path('app/themes/workshop/DeadAir/scene.js').read_text(encoding='utf-8'), 'begin(); time += 30;'
            assert js.count(first) == 1, 'Dead Air starts differently now'
            page.route('**/DeadAir/scene.js*', lambda r: r.fulfill(body=js.replace(first, 'begin(440); time += 30;'), content_type='text/javascript'))
        page.goto(f"http://127.0.0.1:{port}{theme['page']}")
        options = {o['id']: dict(value=o['value']) for o in theme['options']}
        options['fps'] = dict(value=60)
        if light: options['timeOfDay'] = dict(value=light)
        page.evaluate("o => tell({type: 'options', data: o})", options)
        page.wait_for_timeout(2500)
        for _ in range(20):
            if page.evaluate("new Promise(r => arkuzo.picture(r))"): break
        page.wait_for_timeout(3500)
        page.evaluate('() => {' + (BEAT + ";window.tick = t => tell({type: 'audio', data: beat(t)});" if theme['audio'] else 'window.tick = null;') + 'film() }')
        page.wait_for_timeout(300)
        page.evaluate('go(240, tick)')
        cdp = page.context.new_cdp_session(page)
        n, f = (SECONDS + FADE) * FPS, FADE
        mix = f"[0]split[a][b];[a]trim=0:{f},setpts=PTS-STARTPTS[head];[b]trim={f},setpts=PTS-STARTPTS[rest];[rest][head]xfade=duration={f}:offset={SECONDS - f},format=yuv420p"
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-filter_complex', mix, '-c:v', 'libx264', '-preset', 'slow',
                               '-crf', '21', '-maxrate', '6000k' if shape == 'home' else '2600k', '-bufsize', '12000k' if shape == 'home' else '5200k', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-movflags', '+faststart', '-an', name + '.mp4'], stdin=subprocess.PIPE)
        for i in range(n):
            page.evaluate('go(2, tick)')
            ff.stdin.write(base64.b64decode(cdp.send('Page.captureScreenshot', dict(format='jpeg', quality=94, clip=dict(x=0, y=0, width=w, height=h, scale=k)))['data']))
        ff.stdin.close()
        ff.wait()
        browser.close()
    size = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', name + '.mp4'], text=True).strip()
    assert size == f'{w * k},{h * k}', (name, size)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', name + '.mp4', '-frames:v', '1', '-q:v', '3' if shape == 'home' else '5', name + '.jpg'])
    if shape == 'home': subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', name + '.mp4', '-c:v', 'libsvtav1', '-preset', '5', '-crf', '42', '-g', '150', '-pix_fmt', 'yuv420p10le', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-movflags', '+faststart', '-an', name + '.av1.mp4'])      # half the size, for browsers that can play it
    if shape == 'home': subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', name + '.jpg', '-vf', 'scale=320:-1:flags=lanczos', '-q:v', '3', name + '-small.jpg'])
    print(name, round(Path(name + '.mp4').stat().st_size / 1e6, 1), 'MB', flush=True)


if __name__ == '__main__':
    server = Server(('127.0.0.1', 0), functools.partial(Quiet, directory='.'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    Path('app/loops').mkdir(exist_ok=True)
    Path('assets/home').mkdir(exist_ok=True)
    themes = json.loads(Path('app/data.json').read_text(encoding='utf-8'))['themes']
    jobs = [(t, shape, light, server.server_port) for t in themes for light in (['Morning', 'Midday', 'Evening', 'Night'] if t['id'] == 'LiveWeather' else [''])
            for shape in SIZES if (sys.argv[1] if len(sys.argv) > 1 else '') in f"{t['id']}-{light}-{shape}" and (shape != 'home' or HOME.get(t['id']) == light)]
    with ThreadPoolExecutor(4) as pool: list(pool.map(film, jobs))
