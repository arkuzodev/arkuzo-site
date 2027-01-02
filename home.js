import {makeGlass} from './glass.js?v=1'
const $ = (s, e = document) => e.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) }
const calm = matchMedia('(prefers-reduced-motion: reduce)'), tall = matchMedia('(max-aspect-ratio: 1/1)')
const hour = new Date().getHours(), sky = hour < 7 || hour > 19 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'midday' : 'evening'

// ---------- the flight through the worlds ----------
const flight = $('.flight'), stage = $('.stage'), canvas = $('canvas', stage), room = $('.room'), header = $('.top')
const cards = [...flight.querySelectorAll('.world')], desk = $('.desk'), DESK = cards.length, picks = [...flight.querySelectorAll('.pick button')]
const HOLE = {x: .29129, y: .27315, w: .41778, h: .41468}      // where the monitor in room.webp is open
const FULL = new Set(['Glasshouse', 'RedField', 'EmberTide', 'LastTrain'])      // filmed in full HD
const WIDTHS = ['ultra-condensed', 'extra-condensed', 'condensed', 'semi-condensed', 'normal', 'semi-expanded', 'expanded', 'extra-expanded', 'ultra-expanded']
const light = document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.10"')
const films = () => !calm.matches && !navigator.connection?.saveData

const file = id => {
  const n = id === 'LiveWeather' ? 'LiveWeather-' + sky : id
  return tall.matches ? `app/loops/${n}-tall` : FULL.has(id) ? 'assets/home/' + id : `app/loops/${n}-wide`
}

function fly(glass) {
  const worlds = new Map(), route = cards.map(c => c.dataset.world)
  let W = 0, H = 0, step = 1, sharp = 1, t = 0, born = 0, last = 0, on = true, running = 0, trip = null, swap = null, shown = -1
  const pointer = {x: 0, y: 0, sx: 0, sy: 0}

  function world(id) {
    let w = worlds.get(id)
    if (w) return w
    const from = file(id)
    w = {id, from, film: glass.picture(), glow: glass.texture(), name: glass.texture(), ratio: 16 / 9, ink: id === 'LiveWeather' && /mid|morn/.test(sky) ? 1 : 0, light: '', text: cards.find(c => c.dataset.world === id)}
    worlds.set(id, w)
    w.text?.classList.toggle('dark', !!w.ink)
    const img = new Image()
    img.src = from + '.jpg'
    w.ready = img.decode().then(() => {
      if (worlds.get(id) !== w) return
      w.ratio = img.width / img.height
      if (!w.moving) glass.fill(w.film, img)
      const c = Object.assign(document.createElement('canvas'), {width: 16, height: 9}), g = c.getContext('2d', {willReadFrequently: true})
      g.drawImage(img, 0, 0, 16, 9)
      glass.fill(w.glow, c)
      // The colour that the room takes on: the strong pixels count more than the grey ones
      const sum = [0, 0, 0, 1e-3], px = g.getImageData(0, 0, 16, 9).data
      for (let i = 0; i < px.length; i += 4) { const k = (Math.max(px[i], px[i + 1], px[i + 2]) - Math.min(px[i], px[i + 1], px[i + 2])) ** 2; for (let j = 0; j < 3; j++) sum[j] += px[i + j] * k; sum[3] += k }
      w.light = `rgb(${sum.slice(0, 3).map(v => Math.round(v / sum[3]))})`
      label(w)
    }).catch(() => {})
    return w
  }
  function drop(w) {
    worlds.delete(w.id)
    w.video?.removeAttribute('src')
    w.video?.load()
    for (const k of ['film', 'glow', 'name']) glass.forget(w[k])
  }
  function play(w, wanted) {
    if (!wanted || !films()) return w.video?.pause()
    if (!w.video) {
      w.video = Object.assign(document.createElement('video'), {muted: true, loop: true, playsInline: true, src: w.from + (light && !tall.matches && FULL.has(w.id) ? '.av1.mp4' : '.mp4')})
      w.video.onerror = () => { if (w.video.src.includes('.av1.')) w.video.src = w.from + '.mp4' }
    }
    if (w.video.paused) w.video.play().catch(() => {})
  }
  function update(w) {
    const v = w.video
    if (!v || v.readyState < 2 || v.currentTime === w.time) return
    w.time = v.currentTime
    w.moving = true
    glass.fill(w.film, v)
  }

  // The name of a world runs across the whole screen: short names are wide, long ones are narrow.
  function label(w) {
    if (!w.text || !W) return
    const c = Object.assign(document.createElement('canvas'), {width: canvas.width, height: canvas.height}), g = c.getContext('2d'), k = c.width / W
    const text = $('h1, h2', w.text).textContent, side = Math.max(16, W * .03) * k, room = c.width - 2 * side, least = c.height * (tall.matches ? .13 : .27)
    let size, width, m
    for (const s of text === 'arkuzo' ? WIDTHS.slice(-1) : WIDTHS) {
      g.font = `800 ${s} 100px Flex, Arial`
      const n = g.measureText(text), next = room / (n.actualBoundingBoxLeft + n.actualBoundingBoxRight) * 100
      if (size && next < least) break
      size = Math.min(next, c.height * .5); width = s; m = n
    }
    g.fillRect(0, 0, c.width, c.height)
    g.fillStyle = '#fff'
    g.font = `800 ${width} ${size}px Flex, Arial`
    const foot = stage.clientHeight - H, line = c.height - (foot + H * .045) * k - Math.max(0, m.actualBoundingBoxDescent * size / 100 - H * .03 * k)
    g.fillText(text, side + m.actualBoundingBoxLeft * size / 100, line)
    glass.fill(w.name, c, glass.gl.RED)
    w.text.style.setProperty('--top', (line - m.actualBoundingBoxAscent * size / 100) / k + 'px')
  }

  function size() {
    const box = stage.getBoundingClientRect(), k = Math.min(devicePixelRatio, 1.5) * sharp, w = Math.round(box.width * k), h = Math.round(box.height * k)
    W = box.width
    H = Math.min(innerHeight, box.height)
    step = (flight.offsetHeight - box.height) / DESK
    if (canvas.width === w && canvas.height === h) return
    canvas.width = w
    canvas.height = h
    worlds.forEach(label)
  }

  // ---------- one picture ----------
  function frame(now) {
    running = requestAnimationFrame(frame)
    const dt = Math.min(.05, (now - last) / 1000 || 0)
    pace(now - last)
    last = now
    if (trip) {
      trip.at = Math.min(1, trip.at + dt / trip.time)
      const k = trip.at
      scrollTo({top: mix(trip.from, trip.to, k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2), behavior: 'instant'})
      if (k === 1) trip = null
    }
    const goal = clamp((scrollY - flight.offsetTop) / step, 0, DESK)
    t = calm.matches || Math.abs(goal - t) < .0004 ? goal : mix(t, goal, 1 - Math.exp(-dt * 9))
    born = calm.matches ? 1 : warm ? 0 : Math.min(1, born + dt / 1.9)
    pointer.sx = mix(pointer.sx, pointer.x, 1 - Math.exp(-dt * 4))
    pointer.sy = mix(pointer.sy, pointer.y, 1 - Math.exp(-dt * 4))

    const aspect = W / stage.clientHeight, upright = aspect < 1
    let i = Math.min(DESK - 1, Math.floor(t)), f = t - i, spot = {x: upright ? 0 : Math.min(aspect * .31, aspect - 1.02), y: upright ? .3 : .13, scale: upright ? aspect * .54 : Math.min(.5, aspect * .29)}
    let a = world(route[i]), b = a, grow = -1, plain = 0, fade = 1, names = [1, 0], swell = 0, zoomB = 1
    const back = smooth(.1, .92, i === DESK - 1 ? f : 0)
    if (i < DESK - 1) {
      // Every step: the glass swells until the next world is everywhere, then new glass forms in front of it
      const arrived = f > .74
      if (arrived) { a = world(route[i + 1]); b = world(route[i + 2] ?? route[i + 1]); names = [1, 0]; grow = route[i + 2] ? mix(-.26, 0, 1 - (1 - smooth(.74, 1, f)) ** 2) : -1 }
      else {
        b = world(route[i + 1])
        swell = clamp((f - .04) / .7)
        names = [1, smooth(.3, .75, swell)]
      }
      if (i === 0 && !arrived) grow = mix(-.26, 0, 1 - (1 - born) ** 3); else if (!arrived) grow = 0
    } else names = [1 - smooth(.02, .2, f), 0]
    if (swap) {
      // A new wallpaper for the monitor
      swap.at = Math.min(1, swap.at + dt / 1.5)
      if (calm.matches) swap.at = 1
      b = world(swap.id)
      swell = clamp((swap.at - .25) / .75)
      grow = mix(-.26, 0, smooth(0, .3, swap.at))
      spot = {x: 0, y: 0, scale: .44 * Math.min(1, aspect)}
      names = [0, 0]
    }
    const reach = (Math.hypot(aspect + Math.abs(spot.x), 1 + Math.abs(spot.y)) / spot.scale) + .6
    if (swell) { grow += reach * swell ** 2.6; plain = smooth(.25, .8, swell); zoomB = mix(1.16, 1, smooth(.2, 1, swell)) }
    if (calm.matches && swell) { grow = reach; plain = 1; fade = smooth(.3, .7, swell); names[1] = 1 }
    a.zoom = 1 + .1 * swell
    b.zoom = b === a ? 1 : zoomB

    const wide = (1 - swell) * (calm.matches ? 0 : 1)
    update(a)
    if (b !== a) update(b)
    glass.draw({a, b, ...spot, grow, plain, fade, nameA: names[0], nameB: names[1], veil: 1 - back,
      yaw: (-.18 + .3 * Math.sin(now / 2600) + pointer.sx * .45 + (1 - born) * 2.4) * wide, pitch: (.08 * Math.sin(now / 3700) + pointer.sy * .3) * wide})

    place(back)
    if (swap?.at === 1) { route[DESK - 1] = swap.id; swap = null }
    tell(a, b, i, f)
    if (warm) warm--
  }

  // Backing out of the last world: it was on a monitor all along
  // In the first frames, before the logo appears, the desk and its words are drawn too faint to see: drawing them for the first time takes long enough to notice
  let warm = 8
  function place(z) {
    room.style.visibility = z || warm ? 'visible' : ''
    room.style.opacity = z ? '' : .001
    if (!z) canvas.style.transform = canvas.style.clipPath = ''
    if (!z && !warm) return
    const high = stage.clientHeight, upright = W < high, k = calm.matches || !z ? 1 : z
    const end = upright ? W * .9 / HOLE.w : Math.max(W, Math.min(W * .54, H * .5 * 16 / 9) / HOLE.w), start = Math.max(W / HOLE.w, high / HOLE.h / (9 / 16)) * 1.02
    const w = Math.exp(mix(Math.log(start), Math.log(end), k)), hw = w * HOLE.w, hh = w * 9 / 16 * HOLE.h
    const x = W / 2, y = mix(high / 2, H * (W < high * 1.5 ? .3 : .33), k)
    room.style.transform = `translate(${x - hw / 2 - w * HOLE.x}px,${y - hh / 2 - w * 9 / 16 * HOLE.y}px) scale(${w / W})`
    if (!z) return
    const s = Math.max(Math.min(1, hw / W), Math.min(1, hh / high)) * 1.01, cutX = Math.max(0, W - hw / s - 4) / 2, cutY = Math.max(0, high - hh / s - 4) / 2
    canvas.style.transform = `translate(${x - W / 2}px,${y - high / 2}px) scale(${s})`
    canvas.style.clipPath = `inset(${cutY}px ${cutX}px)`
  }

  // ---------- words, films and colours that belong to the place ----------
  function tell(a, b, i, f) {
    cards.forEach((c, n) => see(c, 1 - smooth(.05, .17, Math.abs(t - n))))
    see(desk, Math.max(warm ? .001 : 0, smooth(DESK - .28, DESK - .08, t)))
    const here = Math.round(t)
    header.style.translate = `0 ${Math.min(0, flight.offsetTop + flight.offsetHeight - stage.clientHeight - scrollY)}px`      // leaves together with the stage
    header.classList.toggle('dark', !!a.ink && !(i < DESK - 1 && f > .45 && f <= .74))
    if (a.light && stage.style.getPropertyValue('--glow') !== a.light) stage.style.setProperty('--glow', a.light)
    play(a, true)
    if (b !== a) play(b, true)
    const near = new Set([a, b, ...[here - 1, here, here + 1, here + 2].filter(n => route[n]).map(n => world(route[n]))])
    worlds.forEach(w => { if (w !== a && w !== b) play(w, false); if (!near.has(w) && worlds.size > 7) drop(w) })
    if (shown !== here) { shown = here; clock() }
  }
  function see(e, k) {
    if (e.seen === k) return
    e.seen = k
    e.style.opacity = k
    e.classList.toggle('on', k > .5)
  }
  function clock() {
    const d = new Date()
    $('.hole b').textContent = d.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'})
    $('.hole span').textContent = d.toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'short'})
  }

  // Too slow for this computer: fewer pixels, step by step
  let slow = 0
  function pace(ms) {
    slow = ms > 26 && ms < 200 ? slow + 1 : Math.max(0, slow - .5)
    if (slow < 24 || sharp < .5) return
    slow = 0
    sharp *= .75
    size()
  }

  const go = n => {
    const to = flight.offsetTop + n * step
    if (calm.matches) return scrollTo({top: to, behavior: 'instant'})
    trip = {from: scrollY, to, at: 0, time: 1.9}
  }
  for (const e of ['wheel', 'pointerdown', 'keydown']) addEventListener(e, () => { trip = null }, {passive: true})
  const touches = e => {
    const n = Math.round(t), h = stage.clientHeight / 2, up = W < stage.clientHeight
    if (n >= DESK - 1 || Math.abs(t - n) > .1 || e.target.closest('a, button, .words')) return false
    const s = (up ? W / h * .27 : Math.min(.5, W / h / 2 * .58)) * h, x = up ? W / 2 : W / 2 + Math.min(W / h / 2 * .62, W / h / 2 * 2 - 1.02) * h, y = h - (up ? .3 : .13) * h
    return Math.hypot(e.clientX - x, e.clientY - y) < s * 1.5
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return
    pointer.x = e.clientX / innerWidth * 2 - 1
    pointer.y = e.clientY / innerHeight * 2 - 1
    stage.classList.toggle('over', touches(e))
  })
  stage.addEventListener('click', e => { if (touches(e)) go(Math.round(t) + 1) })
  $('.through').onclick = () => go(1)
  // With the keyboard the page flies to whatever has the focus
  flight.addEventListener('focusin', e => {
    const n = [...cards, desk].indexOf(e.target.closest('.world, .desk'))
    if (n >= 0 && Math.abs(t - n) > .3 && !trip) go(n)
  })
  for (const a of document.querySelectorAll('a[href="#wallpapers"]')) a.onclick = e => { e.preventDefault(); go(DESK); history.replaceState(null, '', '#wallpapers') }

  for (const p of picks) p.onclick = () => {
    const id = p.dataset.world
    if (swap || id === route[DESK - 1]) return
    picks.forEach(x => x.setAttribute('aria-pressed', x === p))
    $('.pick p').textContent = p.title
    $('.try').href = 'app/?theme=' + id
    const w = world(id)
    play(w, true)
    w.ready.then(() => { swap = {id, at: 0} })
  }
  $('.try').href = 'app/?theme=' + route[DESK - 1]

  const run = () => {
    const wanted = on && !document.hidden
    header.style.visibility = on ? '' : 'hidden'
    if (wanted && !running) { last = performance.now(); running = requestAnimationFrame(frame) }
    if (!wanted && running) { cancelAnimationFrame(running); running = 0; worlds.forEach(w => w.video?.pause()) }
  }
  new IntersectionObserver(([e]) => { on = e.isIntersecting; run() }).observe(stage)
  document.addEventListener('visibilitychange', run)
  new ResizeObserver(size).observe(stage)
  const again = () => { worlds.forEach(drop); size() }
  tall.addEventListener('change', again)
  calm.addEventListener('change', again)
  canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.remove('glass'))

  size()
  t = clamp((scrollY - flight.offsetTop) / step, 0, DESK)
  // Both worlds first, so the glass never opens on an empty picture
  const first = Math.min(DESK - 1, Math.round(t))
  return Promise.all([world(route[first]).ready, world(route[Math.min(DESK - 1, first + 1)]).ready]).then(() => {
    run()
    stage.style.backgroundImage = ''
    // The other worlds get ready one by one while nothing else happens, so the flight never waits for them
    const idle = window.requestIdleCallback ?? (f => setTimeout(f, 200)), next = ids => ids.length && idle(() => world(ids[0]).ready.then(() => next(ids.slice(1))))
    setTimeout(next, 1500, route.slice())
  })
}

document.documentElement.classList.add('glass')
stage.style.backgroundImage = `url(${file('LiveWeather')}.jpg)`
const glass = (() => { try { return makeGlass(canvas) } catch (e) { console.warn(e); return null } })()
if (glass) document.fonts.load('800 100px Flex').catch(() => {}).then(() => fly(glass))
else document.documentElement.classList.remove('glass')

// ---------- Memory Saver: ten example clients ----------
const farm = $('.farm'), TOP = 1000, queue = []
const clients = ['Aurora', 'Basalt', 'Cinder', 'Drift', 'Ember', 'Fjord', 'Grove', 'Harbor', 'Iris', 'Juno'].map((name, i) => {
  const e = Object.assign(document.createElement('button'), {type: 'button', className: 'client', innerHTML: `<i></i><b>${name}</b><span class="state"></span><span class="mb"></span>`})
  const c = {name, e, mb: 420 + (i * 83) % 190, limit: 640 + (i * 47) % 170}
  e.onclick = () => { if (c.state !== 'In game') return; set(c, 'Frozen'); queue.push(c); recover() }
  farm.append(e)
  set(c, 'In game')
  return c
})
function set(c, state, mb = c.mb) {
  c.state = state
  c.mb = mb
  c.e.dataset.state = state
  c.e.style.setProperty('--level', mb / TOP * 100 + '%')
  $('.state', c.e).textContent = state
  $('.mb', c.e).textContent = mb ? Math.round(mb) + ' MB' : 'Closed'
  c.e.setAttribute('aria-label', `${c.name}, ${state}. Freeze this client`)
}
const wait = ms => new Promise(r => setTimeout(r, ms))
let busy = false
async function recover() {
  if (busy) return
  busy = true
  while (queue.length) {
    const c = queue[0]
    await wait(1300)
    for (const q of queue.slice(1)) set(q, 'Waiting')
    set(c, 'Closing', 0)
    await wait(1000)
    for (const mb of [120, 260, 390, 480]) { set(c, 'Starting', mb); await wait(520) }
    set(c, 'In game')
    queue.shift()
  }
  busy = false
}
// Memory creeps up, and a client that is well above the aim gets trimmed. Loading and frozen ones are left alone.
let ticking = 0
new IntersectionObserver(([e]) => {
  clearInterval(ticking)
  if (e.isIntersecting && !calm.matches) ticking = setInterval(() => {
    for (const c of clients) if (c.state === 'In game') set(c, 'In game', c.mb > c.limit ? 430 + Math.random() * 90 : c.mb + Math.random() * 34)
  }, 900)
}).observe(farm)
$('.hint').hidden = false

// ---------- Discord ----------
const huge = $('.huge')
// The letters near the pointer stretch and the others make room
huge.setAttribute('aria-label', huge.textContent)
huge.innerHTML = [...huge.textContent].map(c => `<span aria-hidden="true">${c}</span>`).join('')
const letters = [...huge.children]
huge.onpointermove = e => {
  if (calm.matches || e.pointerType !== 'mouse') return
  const r = huge.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * letters.length
  letters.forEach((l, i) => { l.style.fontStretch = 78 + 73 * Math.exp(-(((i + .5 - x) / 2.1) ** 2)) + '%' })
}
huge.onpointerleave = () => letters.forEach(l => { l.style.fontStretch = '' })

let leaving = false
for (const a of document.querySelectorAll('a[href="https://discord.gg/arkuzo"]')) a.onclick = async e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return
  e.preventDefault()
  if (leaving) return
  leaving = true
  // The short address can lapse: ask Discord whether it still works, but never wait long for the answer
  const invite = fetch('https://discord.com/api/v10/invites/arkuzo', {credentials: 'omit', referrerPolicy: 'no-referrer'}).then(r => r.status === 404 ? huge.dataset.fallback : a.href).catch(() => a.href)
  location.assign(await Promise.race([invite, wait(1650).then(() => a.href)]))
}
addEventListener('pageshow', e => { if (e.persisted) leaving = false })
