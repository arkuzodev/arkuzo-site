// The page plays the Windows program: it answers the real settings window and runs the real wallpapers (see shim.js).
import {MARK} from '../glass.js?v=1'

const $ = (s, e = document) => e.querySelector(s), copy = structuredClone
const calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 760px)')
const screenEl = $('.screen'), walls = $('.walls'), desk = $('.desk'), win = $('.win'), ui = $('.win iframe'), dock = $('.dock'), noteEl = $('.note')
const {version, themes} = await (await fetch('data.json')).json()
const DEVICE = 'D1', EASE = 'cubic-bezier(.2, .8, .2, 1)'

// ---------- what the program remembers ----------
const defaults = {
  showClock: true, clockFace: '', clockColor: '', clockHours: '24', clockDate: true, clockX: .82, clockY: .12, clockScale: 1,
  showPc: true, showProcesses: true, pcX: .8, pcY: .27, pcScale: 1, showWeather: false, weatherX: .03, weatherY: .6, weatherScale: 1,
  weatherLocation: '', weatherUnits: 'Celsius (°C)', glassOpacity: 74, widgetScale: 100, widgetStyle: 'Obsidian Glass',
  showAgents: false, agentsX: .03, agentsY: .12, agentsScale: 1, showMusic: false, musicVideo: false, musicX: .39, musicY: .8, musicScale: 1,
  showProfiles: false, profilesX: .03, profilesY: .42, profilesScale: 1, showGpu: false, gpuX: .58, gpuY: .12, gpuScale: 1
}
const WIDGETS = ['clock', 'pc', 'gpu', 'weather', 'agents', 'music', 'profiles']
for (const k of WIDGETS) defaults[k + 'W'] = defaults[k + 'H'] = 0
const personal = k => /^(weatherLocation|weatherUnits|showProfiles|profiles[A-Z].*)$/.test(k)
const s = {
  selected: 'LiveWeather', installed: new Set(['LiveWeather', ...themes.filter(t => !t.workshop).map(t => t.id)]), hidden: new Set(), favorites: [], options: {},
  overlay: phone.matches ? {...defaults, showPc: false, clockX: .5, clockY: .13} : {...defaults},
  profiles: [{name: 'Everyday', overlay: {...defaults}}, {name: 'Focus', overlay: {...defaults, showPc: false}},
    {name: 'Everything', overlay: {...defaults, showWeather: true, showGpu: true, showAgents: true, showMusic: true}}],
  paused: false, enabled: true, autoPause: true, startup: true, hidePinned: true, admin: false, channel: 'main', language: 'en',
  quality: 'high', battery: 'same', rotation: {mode: 'off', favorites: false, shuffle: false, minutes: 60, dayTheme: '', nightTheme: '', dayAt: '07:00', nightAt: '19:00', problem: ''}
}
// The demo is quiet until someone switches a sound on.
const preset = {ElSilbon: {whistle: false}}
const byId = id => themes.find(t => t.id === id)
// The start page sends people here with a wallpaper in the address: ?theme=RedField
const asked = new URLSearchParams(location.search).get('theme')
if (byId(asked)) { s.selected = asked; s.installed.add(asked) }
const filmOf = id => `loops/${id === 'LiveWeather' ? id + '-' + document.documentElement.dataset.sky : id}-${matchMedia('(max-aspect-ratio: 1/1)').matches ? 'tall' : 'wide'}`
$('.stage').style.backgroundImage = `url(${filmOf(s.selected)}.jpg)`      // a still, until the real one draws
const optionsOf = t => s.options[t.id] ??= {...Object.fromEntries(t.options.map(o => [o.id, o.value])), ...preset[t.id]}
const language = () => s.language === 'auto' ? (navigator.language.startsWith('de') ? 'de' : 'en') : s.language
const library = () => themes.filter(t => s.installed.has(t.id) && !s.hidden.has(t.id))
const LIMIT = {high: [0, 1, ''], balanced: [30, .75, 'Balanced'], low: [24, .5, 'Low']}
// Phones, tablets and computers that turn out too slow get films of the wallpapers (loop.html), the others the real thing.
const drawnByProcessor = () => {
  const g = document.createElement('canvas').getContext('webgl2', {failIfMajorPerformanceCaveat: true}), info = g?.getExtension('WEBGL_debug_renderer_info')
  const chip = g && String(g.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : g.RENDERER))
  g?.getExtension('WEBGL_lose_context')?.loseContext()
  return !g || /swiftshader|llvmpipe|basic render/i.test(chip)
}
let films = phone.matches || matchMedia('(pointer: coarse)').matches || drawnByProcessor()
// How much of the full picture size this device manages: pace() goes down when the page gets slow.
const STEPS = [1, .7, .5, .35, .25]
let step = 0
const scale = () => LIMIT[s.quality][1] * STEPS[step]
const fpsCap = () => Math.min(LIMIT[s.quality][0] || 999, step > 1 ? 30 : 999)
const limited = (id, value) => id === 'fps' && fpsCap() < 999 ? String(Math.min(parseInt(value) || 60, fpsCap())) : value

function profiles() {
  const now = JSON.stringify(Object.entries(s.overlay).filter(([k]) => !personal(k)).sort())
  return s.profiles.map(p => ({name: p.name, apps: [], widgets: WIDGETS.filter(w => w !== 'profiles' && p.overlay['show' + w[0].toUpperCase() + w.slice(1)]),
    current: JSON.stringify(Object.entries(p.overlay).filter(([k]) => !personal(k)).sort()) === now}))
}
function state() {
  const [fps, , fpsBy] = LIMIT[s.quality], m = monitor()
  return {
    wallpapers: library().map(t => ({id: t.id, name: t.name, author: t.author, description: t.description, folderPath: 'C:\\Arkuzo\\' + t.id,
      isBuiltIn: !t.workshop, isWorkshop: t.workshop, ownCopy: false, imageUrl: t.image, options: t.options})),
    selectedId: s.selected, favorites: s.favorites, paused: s.paused, pausedByHand: s.paused, pausedOnBattery: false, autoPause: s.autoPause, startup: s.startup,
    hidePinnedFromTaskbar: s.hidePinned, runAsAdmin: s.admin, appVersion: version, updateChannel: s.channel, installedChannel: 'main', devMode: false,
    resolution: `${m.width}×${m.height}`, options: optionsOf(byId(s.selected)), ownOptions: {}, overlay: s.overlay, widgetProfiles: profiles(),
    hiddenThemes: s.hidden.size, language: language(), languageSetting: s.language, monitors: [m], rotation: s.rotation,
    performance: {quality: s.quality, batteryMode: s.battery, hasBattery: false, fps, fpsBy}
  }
}
const monitor = () => ({device: DEVICE, label: 'Display 1', isPrimary: true, width: walls.clientWidth, height: walls.clientHeight, x: 0, y: 0, enabled: s.enabled, paused: s.paused, theme: s.selected, ownTheme: false})

// ---------- wallpapers ----------
let current = null, next = null, seen = true, bounds = {}, readings = 0, song = {at: 0, playing: true}, player = {}
let pointer = {x: innerWidth / 2, y: innerHeight / 2}
const tellApp = m => ui.contentWindow?.arkuzoTell?.(m)
const tell = (w, m) => w?.frame.contentWindow?.arkuzoTell?.(m)
const tellAll = m => { tell(current, m); if (next?.loaded) tell(next, m) }
// The player stays when a visitor pauses it: there is no music app here to start it again.
const overlay = () => ({...s.overlay, musicAlways: true, language: language(), profiles: profiles().map(({name, current}) => ({name, current}))})
const sendOptions = w => tell(w, {type: 'options', data: Object.fromEntries(Object.entries(optionsOf(w.theme)).map(([k, value]) => [k, {value: limited(k, value)}]))})
let resting = false
const running = () => seen && !document.hidden && !s.paused && s.enabled && !resting

function show(theme) {
  next?.frame.remove()
  clearTimeout(next?.late)
  next = null
  markDock()
  if (current?.theme === theme && current.film === films) return
  const frame = Object.assign(document.createElement('iframe'), {src: films ? 'loop.html?theme=' + theme.id : theme.page + '?arkuzoScale=' + scale(), tabIndex: -1, title: ''}), w = next = {theme, frame, film: films, loaded: false}
  frame.setAttribute('aria-hidden', 'true')
  frame.onload = () => {
    if (w !== next) return
    w.loaded = true
    sendOptions(w)
    tell(w, {type: 'quality', scale: scale()})
    tell(w, {type: 'overlay', data: overlay()})
    for (let i = 0; i < 50; i++) tell(w, {type: 'pc', data: pc(readings + i - 50)})
    ready(w)
  }
  walls.append(frame)
  w.late = setTimeout(reveal, 15000, w)
  markDock()
}
// The next wallpaper opens through the arkuzo mark. It grows from its widest place, so in the end that place alone covers the screen.
const mark = (x, y, k) => `path(evenodd, "${MARK.map(l => 'M' + l.map(p => `${(x + (p[0] + .12) * k).toFixed(1)} ${(y - (p[1] - .87) * k).toFixed(1)}`).join('L') + 'Z').join('')}")`
// A theme shows up once it has really drawn something.
function ready(w) {
  if (w !== next) return
  const look = w.frame.contentWindow.arkuzo?.picture
  if (!look) return reveal(w)
  look(url => w === next && (url ? ink(url).then(() => setTimeout(reveal, 300, w)) : setTimeout(ready, 200, w)))
}
// Dark text on a bright wallpaper and light text on a dark one, measured where the text stands.
async function ink(url) {
  const img = Object.assign(new Image(), {src: url}), c = document.createElement('canvas'), g = c.getContext('2d', {willReadFrequently: true})
  await img.decode()
  c.width = 32
  c.height = 18
  g.drawImage(img, 0, 0, 32, 18)
  const px = g.getImageData(0, 5, phone.matches ? 32 : 18, 12).data
  let sum = 0
  for (let i = 0; i < px.length; i += 4) sum += .2126 * (px[i] / 255) ** 2.2 + .7152 * (px[i + 1] / 255) ** 2.2 + .0722 * (px[i + 2] / 255) ** 2.2
  ink.next = sum / (px.length / 4) > .24
  if (!next) inkNow()
}
const inkNow = () => document.documentElement.classList.toggle('bright', ink.next)
const look = () => running() && !next && current.frame.contentWindow.arkuzo?.picture(url => url && ink(url))
setInterval(look, 60000)
function reveal(w) {
  if (w !== next) return
  clearTimeout(w.late)
  const old = current, {x, y} = pointer, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  current = w
  next = null
  w.frame.classList.add('on')
  setTimeout(inkNow, old ? 350 : 0)
  const motion = calm.matches ? w.frame.animate({opacity: [0, 1]}, 200)
    : old ? w.frame.animate({clipPath: [mark(x, y, 1), mark(x, y, r / .25)]}, {duration: 1250, easing: 'cubic-bezier(.7, 0, .6, 1)'})
    : w.frame.animate({opacity: [0, 1]}, {duration: 1400, easing: 'ease-out'})
  tell(old, {type: 'pause', paused: true})
  motion.finished.finally(() => old?.frame.remove())
  tell(w, {type: 'requestBounds'})
  markDock()
  sync()
}
function sync() {
  const paused = !running()
  if (current && current.paused !== paused) tell(current, {type: 'pause', paused: current.paused = paused})
  walls.classList.toggle('off', !s.enabled)
  clearInterval(sync.pc)
  clearInterval(sync.audio)
  if (paused) return
  sync.pc = setInterval(() => tell(current, {type: 'pc', data: pc(readings++)}), 2000)
  if (current?.theme.audio) sync.audio = setInterval(() => tell(current, {type: 'audio', data: beat(performance.now() / 1000)}), 33)
}
function pick(id) {
  const t = byId(id)
  if (!t) return
  s.installed.add(id)
  s.hidden.delete(id)
  s.selected = id
  s.paused = false
  show(t)
  sync()
  push()
}
function push() {
  tellApp({type: 'state', data: state()})
}
const pushWorkshop = () => tellApp({type: 'workshopList', items: themes.filter(t => t.workshop).map(t => ({id: t.id, name: t.name, author: t.author, version: t.version,
  description: t.description, imageUrl: t.image, installed: s.installed.has(t.id), hasUpdate: false}))})

// ---------- slow graphics ----------
function sendQuality(w) {
  tell(w, {type: 'quality', scale: scale()})
  sendOptions(w)
}
const gap = async (frames, skip) => {
  const at = []
  while (at.length < frames + skip) at.push(await new Promise(requestAnimationFrame))
  const gaps = at.slice(skip).map((t, i, a) => t - (a[i - 1] ?? t)).slice(1).sort((a, b) => a - b)
  return gaps[gaps.length * .6 | 0]
}
const wait = ms => new Promise(r => setTimeout(r, ms))
// The page is slow: is it the wallpaper? It rests for a moment, and if that helps it gets fewer pixels, and in the end a film takes its place.
async function pace() {
  for (let calm = 0; calm < 8 && !films;) {
    await wait(calm ? 3000 : 700)
    const w = current, busy = () => !running() || next || w !== current || w.frame.getAnimations().length
    if (!w && next && !document.hidden && performance.now() > 10000) {
      films = true
      show(next.theme)
    }
    if (!w || busy()) { await wait(300); continue }
    const busyGap = await gap(24, 2)
    if (busy()) continue
    if (busyGap < 21) { calm++; continue }
    resting = true
    sync()
    const restGap = await gap(12, 5)
    resting = false
    sync()
    if (busy()) continue
    if (restGap > busyGap * .75) { calm++; continue }
    calm = 0
    if (step < STEPS.length - 1) {
      step += busyGap > 45 && step < STEPS.length - 2 ? 2 : 1
      document.documentElement.classList.add('light')
      sendQuality(current)
    } else if (busyGap > 40) {
      films = true
      show(current.theme)
    } else calm++
    await wait(900)
  }
}

// ---------- example readings, music and sound ----------
const wave = (i, a, b) => Math.sin(i / a) + .4 * Math.sin(i * b)
const pc = i => ({
  cpuName: 'Core i5-14400F', cpu: 22 + 10 * wave(i, 4, 1.7), memUsed: 12.4 + .3 * Math.sin(i / 9), memTotal: 32, uptime: 18420 + i * 2,
  gpu: {name: 'GeForce RTX 4070', load: 34 + 16 * wave(i, 6, 1.9), temp: 54, memUsed: 5400, memTotal: 12288, power: 38, fan: 1240},
  disks: [{name: 'C:', total: 953, free: 312}, {name: 'D:', total: 1863, free: 1240}], down: 3e6 + 2.5e6 * Math.sin(i / 5), up: 482000,
  top: [{name: 'Browser', pct: 3.2, mem: 1840}, {name: 'Explorer', pct: .8, mem: 210}, {name: 'Arkuzo', pct: .3, mem: 145}],
  agents: [{key: 'claude', name: 'Claude Code', status: 'Working', cpu: 6.1, mem: 640, subprocs: 3, uptime: 4300}, {key: 'codex', name: 'Codex', status: 'Running', cpu: .2, mem: 215, subprocs: 0, uptime: 940}]
})
function beat(t) {
  const at = t * 1.9, kick = Math.exp(-(at % 1) * 5), hat = Math.exp(-(at * 2 % 1) * 9), mid = .35 + .25 * Math.sin(t * .9) * Math.sin(t * 2.3)
  return {active: true, level: .3 + .35 * kick, bass: .2 + .75 * kick, mid, treble: .15 + .4 * hat, beat: at % 1 < .06 ? 1 : 0,
    bands: Array.from({length: 256}, (_, i) => Math.min(1, Math.max(0, .85 * kick * Math.exp(-i / 14) + mid * Math.exp(-(((i - 70) / 45) ** 2)) * (.6 + .4 * Math.sin(i * .7 + t * 6)) + .35 * hat * i / 256)))}
}
const SONGS = ['First demo track', 'Second demo track', 'Third demo track'], LENGTH = 214
let track = 0
const position = () => Math.min(LENGTH, song.playing ? song.at + (performance.now() - song.since) / 1000 : song.at)
const seek = at => Object.assign(song, {at, since: performance.now()})
seek(42)
function music(a, seconds) {
  if (a === 'toggle') { seek(position()); song.playing = !song.playing }
  if (a === 'next' || a === 'prev' || a === 'previous') { track = (track + (a === 'next' ? 1 : 2)) % 3; seek(0) }
  if (a === 'seek') seek(seconds)
}

// ---------- messages from a wallpaper and its widgets ----------
function fromDesktop(w, m) {
  if (m.type === 'widgetBounds') { if (w === current || !current) { bounds = m.bounds; placeBoxes() } }
  else if (m.type === 'widgetContent' || m.type === 'widgetPicture') tellApp({...m, device: DEVICE, theme: w.theme.id})
  else if (m.type === 'useProfile') useProfile(m.name)
  else if (m.type === 'musicCommand') music(m.action, m.seconds)
  else if (m.type === 'musicPoll') {
    player = m
    if (position() >= LENGTH) music('next')
    tell(w, {type: 'musicState', lines: null, media: {app: 'Music', title: SONGS[track], artist: 'Arkuzo preview', album: '', status: song.playing ? 'playing' : 'paused', cover: '/app/ui/logo.png', coverVersion: 1,
      position: position(), duration: LENGTH, at: new Date().toISOString(), rate: 1, canPrev: true, canNext: true, canToggle: true, canSeek: true}})
  } else if (m.type !== 'firstFrame') console.error('Unknown message from the wallpaper', m)
}

// ---------- messages from the settings window ----------
const only = what => () => note(what + ' works in the installed app.')
function overlayChanged() {
  tellAll({type: 'overlay', data: overlay()})
  tellApp({type: 'widgetProfiles', data: profiles()})
}
function useProfile(name) {
  const p = s.profiles.find(p => p.name === name)
  if (!p) return
  for (const k in s.overlay) if (!personal(k)) s.overlay[k] = p.overlay[k] ?? defaults[k]
  tellAll({type: 'overlay', data: overlay()})
  push()
}
const setting = key => m => { s[key] = m.value; push() }
const CITIES = [['Berlin', 'Germany', 52.52, 13.41], ['Hamburg', 'Germany', 53.55, 9.99], ['Munich', 'Germany', 48.14, 11.58], ['Cologne', 'Germany', 50.94, 6.96], ['Vienna', 'Austria', 48.21, 16.37],
  ['Zurich', 'Switzerland', 47.37, 8.54], ['London', 'United Kingdom', 51.51, -.13], ['Paris', 'France', 48.86, 2.35], ['Madrid', 'Spain', 40.42, -3.7], ['Rome', 'Italy', 41.9, 12.5], ['Amsterdam', 'Netherlands', 52.37, 4.9],
  ['Stockholm', 'Sweden', 59.33, 18.07], ['Warsaw', 'Poland', 52.23, 21.01], ['Istanbul', 'Turkey', 41.01, 28.98], ['Caracas', 'Venezuela', 10.49, -66.88], ['New York', 'United States', 40.71, -74.01],
  ['Los Angeles', 'United States', 34.05, -118.24], ['Toronto', 'Canada', 43.65, -79.38], ['Mexico City', 'Mexico', 19.43, -99.13], ['São Paulo', 'Brazil', -23.55, -46.63], ['Tokyo', 'Japan', 35.68, 139.69],
  ['Seoul', 'South Korea', 37.57, 126.98], ['Singapore', 'Singapore', 1.35, 103.82], ['Sydney', 'Australia', -33.87, 151.21], ['Cairo', 'Egypt', 30.04, 31.24], ['Mumbai', 'India', 19.08, 72.88]]
const actions = {
  ready() { win.classList.add('live'); push() },
  selectWallpaper: m => pick(m.id),
  resetMonitorTheme: push,
  setOption(m) {
    const t = byId(m.theme || s.selected)
    optionsOf(t)[m.id] = m.value
    actions.previewOption(m)
    if (films && !/^(timeOfDay|weatherMode)$/.test(m.id)) note('The wallpapers are films on this device. In the installed app this setting works.')
  },
  previewOption(m) { for (const w of [current, next]) if (w?.theme.id === (m.theme || s.selected)) tell(w, {type: 'option', id: m.id, value: limited(m.id, m.value)}); clearTimeout(look.later); look.later = setTimeout(look, 1500) },
  setOverlay(m) { s.overlay[m.id] = m.value; overlayChanged() },
  widgetContent: m => tell(current, {type: 'requestContent', picture: m.picture, cover: m.cover}),
  startAdjustWidgets: () => arrange(true),
  togglePause() { s.paused = !s.paused; sync(); tellApp({type: 'status', paused: s.paused, pausedByHand: s.paused, pausedOnBattery: false}) },
  toggleFavorite(m) { s.favorites = s.favorites.includes(m.id) ? s.favorites.filter(x => x !== m.id) : [...s.favorites, m.id]; push() },
  setLanguage(m) { s.language = m.value; tellAll({type: 'overlay', data: overlay()}); push() },
  setPerformance(m) {
    Object.assign(s, {quality: LIMIT[m.quality] ? m.quality : 'high', battery: m.batteryMode})
    for (const w of [current, next]) if (w) sendQuality(w)
    push()
  },
  setMonitorEnabled(m) { s.enabled = m.enabled; sync(); push() },
  refreshMonitors: push,
  setRotation(m) { Object.assign(s.rotation, m.value); push(); if (s.rotation.mode !== 'off') note('Themes change by themselves in the installed app.') },
  setAutoPause: setting('autoPause'), setStartup: setting('startup'), setHidePinnedFromTaskbar: setting('hidePinned'), setRunAsAdmin: setting('admin'),
  setUpdateChannel(m) { s.channel = m.value; push(); tellApp({type: 'updateUpToDate'}) },
  checkUpdate: () => setTimeout(tellApp, 500, {type: 'updateUpToDate'}),
  installUpdate() {}, dismissUpdate() {}, setThemeInternet() {},
  deleteThemes(m) {
    for (const id of m.ids) byId(id).workshop ? s.installed.delete(id) : s.hidden.add(id)
    if (!library().some(t => t.id === s.selected)) pick(library()[0]?.id || 'ArkuzoSpace')
    push()
    pushWorkshop()
  },
  restoreThemes() { s.hidden.clear(); push() },
  saveWidgetProfile(m) {
    const name = m.name.trim().slice(0, 40), old = s.profiles.find(p => p.name.toLowerCase() === name.toLowerCase())
    if (old) old.overlay = {...s.overlay}
    else if (name) s.profiles.push({name, overlay: {...s.overlay}})
    overlayChanged()
  },
  useWidgetProfile: m => useProfile(m.name),
  renameWidgetProfile(m) {
    const p = s.profiles.find(p => p.name === m.name), to = m.to.trim().slice(0, 40)
    if (p && to && !s.profiles.some(o => o !== p && o.name.toLowerCase() === to.toLowerCase())) p.name = to
    overlayChanged()
  },
  deleteWidgetProfile(m) { s.profiles = s.profiles.filter(p => p.name !== m.name); overlayChanged() },
  fetchWorkshop: pushWorkshop,
  installWorkshopTheme: m => setTimeout(() => {
    s.installed.add(m.id)
    tellApp({type: 'workshopInstallResult', id: m.id})
    push()
    pushWorkshop()
  }, 900),
  uninstallWorkshopTheme: m => actions.deleteThemes({ids: [m.id]}),
  searchLocation(m) {
    const q = m.query.trim().toLowerCase()
    tellApp({type: 'locationResults', optionId: m.optionId, results: q ? CITIES.filter(c => c[0].toLowerCase().includes(q)).slice(0, 6).map(([name, country, lat, lon]) => ({name, country, lat, lon})) : []})
  },
  detectLocation: m => tellApp({type: 'locationDetected', optionId: m.optionId, ok: false, error: 'Works in the installed app. Search for a city here.'}),
  openExternal(m) { if (m.url.startsWith('https://github.com/')) open(m.url, '_blank', 'noopener') },
  addFolder: only('Adding your own themes'), addMedia: only('Adding your own videos and pictures'), dropThemes: only('Adding your own files'),
  exportWidgetProfile: only('Sharing a profile'), importWidgetProfile: only('Opening a shared profile'),
  saveReport: only('Saving a report'), saveBackup: only('Saving a backup'), restoreBackup: only('Restoring a backup'),
  windowMinimize: () => openWindow(false), windowClose: () => openWindow(false),
  windowMaximize: () => win.classList.toggle('max'),
  windowDrag: dragWindow
}
window.arkuzoHost = (from, m) => {
  if (from !== ui.contentWindow) {
    const w = [current, next].find(w => w?.frame.contentWindow === from)
    if (w) fromDesktop(w, m)
  } else if (actions[m.type]) actions[m.type](m)
  else console.error('Unknown message from the app', m)
}

// ---------- the window ----------
let noteTimer = 0
function note(text) {
  noteEl.textContent = text
  noteEl.classList.add('on')
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => noteEl.classList.remove('on'), 3600)
}
const appButton = $('.dock .app')
function openWindow(on) {
  win.classList.toggle('closed', !on)
  win.inert = !on
  appButton.setAttribute('aria-expanded', on)
  if (!on) win.contains(document.activeElement) && appButton.focus({preventScroll: true})
}
const place = {x: 0, y: 0}
function dragWindow() {
  if (win.classList.contains('max') || phone.matches) return
  // The frame holds the mouse until the button is let go.
  const w = ui.contentWindow, from = {...place}
  let start = null
  function move(e) {
    start ??= [e.screenX, e.screenY]
    const area = desk.getBoundingClientRect(), side = (area.width + win.offsetWidth) / 2 - 160
    place.x = Math.max(-side, Math.min(side, from.x + e.screenX - start[0]))
    place.y = Math.max(-40, Math.min(area.height - 200, from.y + e.screenY - start[1]))
    win.style.translate = `${place.x}px ${place.y}px`
  }
  const stop = () => { w.removeEventListener('pointermove', move); w.removeEventListener('pointerup', stop) }
  w.addEventListener('pointermove', move)
  w.addEventListener('pointerup', stop)
}
// The settings window needs 1040 pixels; on a narrower screen it is drawn smaller.
function fit() {
  const box = $('.win .fit'), k = phone.matches ? .78 : Math.min(1, box.clientWidth / 1040)
  ui.style.cssText = `width:${phone.matches ? 1000 : box.clientWidth / k}px;height:${box.clientHeight / k}px;transform:scale(${k})`
  $('.win .pan').style.width = phone.matches ? '780px' : ''
}
new ResizeObserver(fit).observe($('.win .fit'))
let sized = 0
new ResizeObserver(() => { clearTimeout(sized); sized = setTimeout(push, 300) }).observe(walls)

// ---------- arranging widgets on the desktop ----------
const boxes = $('.boxes')
function arrange(on) {
  screenEl.classList.toggle('arranging', on)
  openWindow(!on)
  $('.arrange').inert = !on
  if (on) { desk.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'end'}); tell(current, {type: 'requestBounds'}); $('.arrange button').focus({preventScroll: true}) }
  else push()
  placeBoxes()
}
function placeBoxes() {
  if (!screenEl.classList.contains('arranging')) return boxes.replaceChildren()
  for (const k of WIDGETS) {
    let b = boxes.querySelector('.' + k)
    if (!bounds[k]?.visible) { b?.remove(); continue }
    if (!b) boxes.append(b = Object.assign(document.createElement('div'), {className: k, onpointerdown: e => dragWidget(k, b, e)}))
    Object.assign(b.style, {left: bounds[k].x + 'px', top: bounds[k].y + 'px', width: bounds[k].w + 'px', height: bounds[k].h + 'px'})
  }
}
function dragWidget(k, b, e) {
  const {x, y, w, h} = bounds[k]
  b.setPointerCapture(e.pointerId)
  b.onpointermove = ev => {
    s.overlay[k + 'X'] = Math.max(0, Math.min(1 - w / walls.clientWidth, (x + ev.clientX - e.clientX) / walls.clientWidth))
    s.overlay[k + 'Y'] = Math.max(0, Math.min(1 - h / walls.clientHeight, (y + ev.clientY - e.clientY) / walls.clientHeight))
    tell(current, {type: 'overlay', data: overlay()})
  }
  b.onpointerup = b.onpointercancel = () => { b.onpointermove = null }
}
$('.arrange button').onclick = () => arrange(false)
addEventListener('keydown', e => { if (e.key === 'Escape' && screenEl.classList.contains('arranging')) arrange(false) })

// ---------- the mouse on the desktop ----------
const inside = (r, x, y) => r && x >= r.x && y >= r.y && x <= r.x + r.w && y <= r.y + r.h
function mouse(e, phase) {
  const top = walls.getBoundingClientRect(), x = e.clientX - top.left, y = e.clientY - top.top, free = e.target.matches('.hero, .desk, .boxes')
  if (phase === 'down' || !free) pointer = {x, y}
  if (!running() || !current) return
  const page = current.frame.contentWindow
  if (phase === 'move' && e.pointerType === 'mouse') page.dispatchEvent(new page.PointerEvent('pointermove', {clientX: x, clientY: y}))
  const k = devicePixelRatio, on = free && s.overlay.showMusic && (player.full || player.expanded && inside(player, x * k, y * k) || inside(bounds.music, x, y)), row = free && s.overlay.showProfiles && inside(bounds.profiles, x, y)
  if (on || mouse.on) tell(current, on ? {type: 'musicPointer', x: x * k, y: y * k, phase} : {type: 'musicLeave'})
  else if (phase === 'down' && player.expanded) tell(current, {type: 'musicDismiss'})
  if (row || mouse.row) tell(current, {type: 'profilePointer', x: row ? x * k : -1, y: row ? y * k : -1, click: phase === 'down'})
  mouse.on = on
  mouse.row = row
  screenEl.style.cursor = on || row ? 'pointer' : ''
}
for (const phase of ['move', 'down', 'up']) screenEl.addEventListener('pointer' + phase, e => mouse(e, phase))

// ---------- below the desktop ----------
// A game slides over the wallpaper, and the film behind it really stops
const rest = $('.rest'), film = $('.rest video'), count = $('.count b')
let close = false
const cover = () => {
  const r = rest.getBoundingClientRect(), p = calm.matches ? 1 : Math.max(0, Math.min(1, (-r.top / (r.height - innerHeight) - .22) / .5)), covered = p === 1
  rest.style.setProperty('--p', p)
  rest.classList.toggle('covered', covered)
  count.textContent = covered ? 0 : 30
  if (close && !covered && !document.hidden && r.top < innerHeight && r.bottom > 0) film.play().catch(() => {}); else film.pause()
}
new IntersectionObserver(([e]) => {
  close = e.isIntersecting
  if (close && !film.src) {
    Object.assign(film, {poster: filmOf(s.selected) + '.jpg', src: filmOf(s.selected) + '.mp4'})
    $('.game img').loading = 'eager'
  }
  cover()
  ;(close ? addEventListener : removeEventListener)('scroll', cover, {passive: true})
}, {rootMargin: '50%'}).observe(rest)

// Every name is cut out of its own wallpaper. A long and a short one share a line, and the letters get as wide as the line needs.
const names = $('.names'), byLength = [...themes].sort((a, b) => b.name.length - a.name.length), nameRows = []
$('h2', names).textContent = `${themes.length} wallpapers. Put one on the desktop above.`
while (byLength.length) {
  const row = document.createElement('p')
  for (const t of [byLength.shift(), byLength.pop()]) if (t) row.append(Object.assign(document.createElement('button'), {type: 'button', textContent: t.name, onclick() {
    openWindow(false)
    pointer = {x: innerWidth / 2, y: innerHeight / 2}
    pick(t.id)
    desk.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'end'})
  }}))
  nameRows.push(row)
}
nameRows.sort((a, b) => a.textContent < b.textContent ? -1 : 1)
$('div', names).append(...nameRows)
const widen = (line, parts, room) => {
  let low = 25, high = 151
  while (high - low > .5) {
    const k = (low + high) / 2
    line.style.fontStretch = k + '%'
    parts() > room ? high = k : low = k
  }
  line.style.fontStretch = low + '%'
}
const fitNames = () => nameRows.forEach(r => {
  const all = [...r.children], room = r.clientWidth, gap = parseFloat(getComputedStyle(r).fontSize) * .22 * (all.length - 1)
  for (const e of [r, ...all]) e.style.fontStretch = ''
  if (phone.matches) all.forEach(b => widen(b, () => b.offsetWidth, room))      // one name on each line
  else widen(r, () => all.reduce((w, b) => w + b.offsetWidth, gap), room)
})
new IntersectionObserver(([e], self) => {
  if (!e.isIntersecting) return
  self.disconnect()
  for (const b of names.querySelectorAll('button')) b.style.setProperty('--picture', `url(/app/loops/${themes.find(t => t.name === b.textContent).id.replace('LiveWeather', 'LiveWeather-evening')}-wide.jpg)`)
}, {rootMargin: '100%'}).observe(names)
document.fonts.load('800 100px Flex').catch(() => {}).then(fitNames)
phone.addEventListener('change', fitNames)

// ---------- the dock ----------
const thumbs = themes.map(t => {
  const b = document.createElement('button'), img = Object.assign(new Image(), {src: t.thumb, alt: '', width: 128, height: 72, loading: 'lazy'})
  b.type = 'button'
  b.title = t.name
  b.setAttribute('aria-label', t.name)
  b.append(img)
  b.onclick = e => { const r = b.getBoundingClientRect(); pointer = {x: r.x + r.width / 2, y: r.y + r.height / 2}; pick(t.id) }
  $('.themes').append(b)
  return [t, b]
})
function markDock() {
  for (const [t, b] of thumbs) {
    b.setAttribute('aria-pressed', t.id === s.selected)
    b.classList.toggle('loading', next?.theme === t && !!current)
    if (t.id === s.selected && markDock.last !== t && markDock.last) b.parentNode.scrollTo({left: b.offsetLeft - b.parentNode.clientWidth / 2 + 40, behavior: calm.matches ? 'auto' : 'smooth'})
  }
  markDock.last = byId(s.selected)
  $('.about').textContent = s.selected === 'LiveWeather' ? 'These clouds follow the time of day where you are.' : `This is ${markDock.last.name}, one of ${themes.length} live wallpapers.`
  $('.dock b').textContent = markDock.last.name
  $('.dock span').textContent = next && current ? 'Loading' : markDock.last.workshop ? 'From the Workshop' : 'Comes with Arkuzo'
}
appButton.onclick = () => openWindow(win.classList.contains('closed'))

// ---------- buttons ----------
for (const b of document.querySelectorAll('.get')) b.addEventListener('click', () => {
  const text = b.querySelector('span')
  text.textContent = 'Download started'
  setTimeout(() => { text.textContent = 'Install now' }, 4000)
})
$('.try').onclick = e => { e.preventDefault(); openWindow(true); desk.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'end'}) }

new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync() }).observe(screenEl)
document.addEventListener('visibilitychange', sync)
fit()
show(byId(s.selected))
// The window comes after the wallpaper, so the first picture is there quickly.
// On a phone it waits until it is about to be seen.
const loadApp = () => {
  if (!phone.matches) return ui.src = 'ui/index.html'
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); ui.src = 'ui/index.html' } }, {rootMargin: '25% 0px'})
  near.observe(desk)
}
document.readyState === 'complete' ? loadApp() : addEventListener('load', loadApp)
pace()
