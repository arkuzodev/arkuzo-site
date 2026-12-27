"""Pictures of the Memory Saver's Control Center for the start page. From the site's folder:
python shoot-saver.py <folder with Arkuzo-Control-Center.html> <version>
Only the page file is opened, with invented accounts: nothing of the real app or its data is started or read."""
import json, math, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

page_file, version = Path(sys.argv[1]) / 'Arkuzo-Control-Center.html', sys.argv[2]
NAMES = ['Aurora', 'Basalt', 'Cinder', 'Drift', 'Ember', 'Fjord', 'Granite', 'Harbor', 'Indigo', 'Juniper']
MB = [412, 388, 547, 463, 596, 371, 505, 438, 629, 482]
now = time.time()
clients = [dict(pid=11840 + i * 356, account=n, slot=i, ageSec=11300 - i * 95, residentMB=MB[i], privateMB=1890 + (i * 137) % 420, cpuPercent=2.1 + (i * 7 % 10) / 5,
                state='OK', gameReady=True, responding=True, windowPresent=True, eligible=True, nextTrim=f'{(i * 11) % 44 + 1}s') for i, n in enumerate(NAMES)]
resident, private = sum(c['residentMB'] for c in clients), sum(c['privateMB'] for c in clients)
used = lambda t: 61 + 3 * math.sin(t / 260) + 1.2 * math.sin(t / 71)
heartbeat = dict(schemaVersion=1, version=version, pid=9216, uptimeSec=11460, trims=1284, clients=clients, totals=dict(residentMB=resident, privateMB=private),
                 settings=dict(mode='active', targetMB=600, trimEnabled=True, trimEverySec=45, effectiveTrimSec=45, memoryPriority='Low'), totalPhysicalMB=32768,
                 systemMemory=dict(availablePhysicalMB=32768 * (1 - used(now) / 100), commitPercent=44, commitUsedMB=27500, commitLimitMB=62600),
                 health=dict(pressure_percent=88), expectedAccounts=10, missingAccounts=0, pendingRecoveries=0, quarantined=[], suspendedAccounts=[], accounts=[dict(accountId=c['account'], username=c['account'], processId=c['pid'], cookieStatus='ok', autoRelaunch=True) for c in clients], pending=[],
                 alerts=[], recovery={}, recoveryJournalHealthy=True, voltControlAvailable=True, accountProvider='arkuzo', pagefile={})
# Resident memory falls back at each trim and creeps up in between
history = [dict(t=now - s, resident=resident + 190 * math.sin(s / 95), private=private + 330 * math.sin(s / 410), commit=44 + 2.4 * math.sin(s / 330), ramUsed=used(now - s), clients=10)
           for s in range(3600, -1, -10)]
feed = [(1500, 'good', 'recovery', 'Ember restored and back in game'), (1490, 'info', 'saver', 'Client PID 13264 joined slot 5'), (1120, 'warning', 'recovery', 'Indigo disconnected: Error Code 277'),
        (1100, 'info', 'recovery', 'Closed Indigo for a clean relaunch'), (1012, 'good', 'recovery', 'Indigo restored and back in game'), (700, 'info', 'saver', 'Trimmed 10 clients'),
        (655, 'info', 'saver', 'Trimmed 9 clients'), (610, 'info', 'saver', 'Trimmed 10 clients')]
events = [dict(id=i + 1, t=now - s, level=l, category=c, text=t) for i, (s, l, c, t) in enumerate(feed)]
sent = []


def answer(route):
    path = route.request.url.split('/api/')[1].split('?')[0]
    if path == 'state':
        state = dict(app='arkuzo', version=version, instance='demo', windows=1, now=time.time(), dataDirectory='C:\\Arkuzo\\data', prefs=dict(autopilot=True), heartbeat=heartbeat, heartbeatAgeSec=1,
                     supervisor=dict(state='running', message='', pid=9216, autopilot=True, failures=0, crashLoop=False), history=[] if sent else history, events=[] if sent else events, issues=[])
        sent.append(1)
        return route.fulfill(body=json.dumps(state), content_type='application/json')
    route.abort()      # everything else stays empty, as on a fresh install


with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='msedge')
    for name, w, h in (('wide', 1440, 900), ('narrow', 740, 1300)):
        sent.clear()
        page = browser.new_page(viewport=dict(width=w, height=h), device_scale_factor=2 if name == 'wide' else 3)
        page.on('pageerror', lambda e: print('ERROR', e))
        page.route('**/*', lambda r: answer(r) if '/api/' in r.request.url else r.fulfill(body=page_file.read_text(encoding='utf-8'), content_type='text/html; charset=utf-8') if r.request.url.endswith('intro=0') else r.abort())
        page.goto('http://saver.test/?intro=0')
        page.wait_for_timeout(3500)
        # Phones see the part below the navigation
        top = page.locator('header', has=page.locator('#pageTitle')).bounding_box()['y'] if name == 'narrow' else 0
        page.screenshot(path='assets/home/saver.png', clip=dict(x=0, y=top, width=w, height=h if name == 'wide' else 780))
        page.close()
        Image.open('assets/home/saver.png').convert('RGB').save(f'assets/home/saver-{name}.webp', quality=90, method=6)
Path('assets/home/saver.png').unlink()
