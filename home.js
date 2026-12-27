// The wallpaper films on the start page: one at a time, only while they are on screen.
(() => {
  const stage = document.querySelector('.film'), label = document.querySelector('.pick p'), buttons = [...document.querySelectorAll('.pick button')]
  const tall = matchMedia('(max-aspect-ratio:1/1)'), still = matchMedia('(prefers-reduced-motion: reduce)')
  let now = buttons[0], near = false, seen = false
  const play = () => stage.querySelectorAll('video').forEach(v => seen && !document.hidden ? v.play().catch(() => {}) : v.pause())

  function show() {
    const from = tall.matches ? `app/loops/${now.dataset.tall}-tall` : `assets/home/${now.dataset.film}`
    const film = document.createElement(still.matches || navigator.connection?.saveData ? 'img' : 'video')
    if (film.tagName === 'IMG') { film.alt = ''; film.src = from + '.jpg' }
    else { Object.assign(film, { muted: true, loop: true, playsInline: true, poster: from + '.jpg', src: from + '.mp4' }) }
    // The picture is there long before the film: fade over as soon as it can be drawn
    const poster = new Image(); poster.src = from + '.jpg'
    poster.decode().catch(() => {}).then(() => {
      if (!film.isConnected) return
      film.classList.add('on')
      setTimeout(() => { while (film.isConnected && film.previousElementSibling) film.previousElementSibling.remove() }, 700)
    })
    stage.append(film); play()
  }

  buttons.forEach(b => b.onclick = () => {
    if (b === now) return
    now = b
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b))
    label.textContent = b.getAttribute('aria-label')
    show()
  })
  new IntersectionObserver(([e], self) => { if (e.isIntersecting) { self.disconnect(); near = true; show() } }, { rootMargin: '400px' }).observe(stage)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, { rootMargin: '-2px' }).observe(stage)      // touching the edge is not on screen
  document.addEventListener('visibilitychange', play)
  for (const q of [tall, still]) q.addEventListener('change', () => near && show())
})()
