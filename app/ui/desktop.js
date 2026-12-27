(function(){
  if (window.__arkuzoBridge) return;
  window.__arkuzoBridge = true;
  var opts = {};
  var optListeners = { load: [], change: [] };
  var pcListeners = [];
  var audioListeners = [];
  var overlayListeners = [];
  var pauseListeners = [];
  var idleListeners = [];
  var lastPc = null;
  var lastOverlay = null;
  var lastPaused = false;
  var lastIdle = false;
  var renderedFrames = 0;
  var pausedQueue = [];
  var nativeRafMap = {};
  var nextFakeId = -1;
  var origRAF = window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : null;
  var origCAF = window.cancelAnimationFrame ? window.cancelAnimationFrame.bind(window) : null;

  if (origRAF && origCAF) {
    window.requestAnimationFrame = function(cb) {
      if (typeof cb !== 'function') return 0;
      if (!lastPaused || renderedFrames < 2) {
        var fakeId = nextFakeId--;
        var realId = origRAF(function(ts) {
          delete nativeRafMap[fakeId];
          renderedFrames++;
          cb(ts);
          if (pictureDue) pictureDue();
          if (renderedFrames <= 3 && window.chrome && window.chrome.webview) {
            try { window.chrome.webview.postMessage({ type: 'firstFrame' }); } catch (e) {}
          }
        });
        nativeRafMap[fakeId] = realId;
        return fakeId;
      }
      var heldId = nextFakeId--;
      // A theme that asks from a timer would pile up a frame per tick for as long as it is covered.
      if (pausedQueue.length < 200) pausedQueue.push({ id: heldId, cb: cb });
      return heldId;
    };

    window.cancelAnimationFrame = function(id) {
      if (nativeRafMap[id] !== undefined) {
        origCAF(nativeRafMap[id]);
        delete nativeRafMap[id];
        return;
      }
      for (var i = pausedQueue.length - 1; i >= 0; i--) {
        if (pausedQueue[i].id === id) {
          pausedQueue.splice(i, 1);
          break;
        }
      }
    };
  }

  // CSS animations keep the graphics card busy behind a fullscreen window as well. A page that just loaded gets a moment to appear.
  var frozen = [], freezeTimer = 0;
  function freeze() {
    var widgets = document.getElementById('arkuzo-global-overlay-host');
    [document, widgets && widgets.shadowRoot].forEach(function(scope) {
      if (scope && scope.getAnimations) scope.getAnimations().forEach(function(a) {
        if (a.playState === 'running') { a.pause(); frozen.push(a); }
      });
    });
  }
  function holdAnimations(hold) {
    clearTimeout(freezeTimer);
    if (hold) freezeTimer = setTimeout(freeze, Math.max(0, 2000 - performance.now()));
    else frozen.splice(0).forEach(function(a) { if (a.playState === 'paused') a.play(); });
  }

  // A still of the wallpaper without the widgets. WebGL can only be read right after it was drawn, so this waits for a frame.
  var webgl = new WeakSet(), getContext = HTMLCanvasElement.prototype.getContext, pictureDue = null;
  HTMLCanvasElement.prototype.getContext = function(kind) {
    var c = getContext.apply(this, arguments);
    if (c && /webgl/.test(kind)) webgl.add(this);
    return c;
  };
  function drawPicture() {
    var w = 960, h = Math.round(w * innerHeight / innerWidth), k = w / innerWidth, waiting = false;
    var c = document.createElement('canvas'), tiny = document.createElement('canvas');
    c.width = w; c.height = h; tiny.width = 16; tiny.height = 9;
    var g = c.getContext('2d'), t = tiny.getContext('2d', { willReadFrequently: true });
    function empty(source) {
      t.clearRect(0, 0, 16, 9);
      t.drawImage(source, 0, 0, 16, 9);
      return !t.getImageData(0, 0, 16, 9).data.some(function(v, i) { return v && i % 4 !== 3; });
    }
    g.imageSmoothingQuality = 'high';
    g.fillStyle = '#000';
    g.fillRect(0, 0, w, h);
    document.querySelectorAll('canvas,img,video').forEach(function(el) {
      var r = el.getBoundingClientRect(), s = getComputedStyle(el);
      var iw = el.videoWidth || el.naturalWidth || el.width, ih = el.videoHeight || el.naturalHeight || el.height;
      if (!r.width || !r.height || !iw || !ih || s.visibility === 'hidden') return;
      if (webgl.has(el) && (el.getAnimations().length || empty(el))) { waiting = true; return; }
      var x = iw, y = ih, fit = s.objectFit;
      if (fit === 'cover' || fit === 'contain') {
        var z = Math[fit === 'cover' ? 'max' : 'min'](r.width / iw, r.height / ih);
        x *= z; y *= z;
      } else if (fit !== 'none') { x = r.width; y = r.height; }
      g.save();
      g.beginPath();
      g.rect(r.left * k, r.top * k, r.width * k, r.height * k);
      g.clip();
      g.globalAlpha = Number(s.opacity);
      g.drawImage(el, (r.left + (r.width - x) / 2) * k, (r.top + (r.height - y) / 2) * k, x * k, y * k);
      g.restore();
    });
    return waiting || empty(c) ? '' : c.toDataURL('image/jpeg', .85);
  }
  function picture(done) {
    if (pictureDue) return;
    function attempt(last) {
      var url = '';
      try { url = drawPicture(); } catch (e) { last = true; }     // a picture from another site cannot be read
      if (!url && !last) return;
      clearTimeout(timer);
      pictureDue = null;
      done(url);
    }
    var timer = setTimeout(attempt, 1500, true);
    pictureDue = attempt;
    attempt();
  }

  function fire(arr, arg) {
    for (var i = 0; i < arr.length; i++) {
      try { arr[i](arg); } catch (e) {}
    }
  }

  // Animated options are stored once. Themes only receive standard hex strings.
  // A single clock serves all enabled colors, including imported Octos themes.
  var cycles = new Map();
  var colorTimer = 0;
  function colorAt(base, now) {
    var rgb = parseInt(base.slice(1),16);
    var r = rgb >> 16, g = (rgb >> 8) & 255, b = rgb & 255;
    var top = Math.max(r,g,b), d = top - Math.min(r,g,b);
    var phase = !d ? 0 : top === r ? (g-b)/d : top === g ? 2+(b-r)/d : 4+(r-g)/d;
    var hue = (phase + 6 + now % 18000 / 3000) % 6;
    // Keep dark accents dark, but give neutral swatches a visible spectrum.
    var value = top || 255, chroma = Math.max(d, value * .84);
    function channel(offset) {
      var k = (offset + hue) % 6;
      return Math.round(value - chroma * Math.max(0, Math.min(k,4-k,1)));
    }
    return '#' + ((channel(5)<<16) | (channel(3)<<8) | channel(1)).toString(16).padStart(6,'0');
  }
  function resolveColor(id, value) {
    if (value && /^#[0-9a-f]{6}$/i.test(value.arkuzoRainbow)) {
      cycles.set(id, value.arkuzoRainbow);
      return colorAt(value.arkuzoRainbow, Date.now());
    }
    cycles.delete(id);
    return value;
  }
  function scheduleColors() {
    clearTimeout(colorTimer);
    colorTimer = 0;
    if (cycles.size && !lastPaused && !document.hidden)
      colorTimer = setTimeout(tickColors, lastIdle ? 1000/24 : 1000/30);
  }
  function tickColors() {
    if (lastPaused || document.hidden) return;
    var now = Date.now();
    cycles.forEach(function(base, id) {
      var hex = colorAt(base, now);
      if (opts[id].value === hex) return;
      opts[id].value = hex;
      fire(optListeners.change, {id:id, value:hex});
    });
    scheduleColors();
  }
  document.addEventListener('visibilitychange', scheduleColors);

  window.arkuzo = {
    onTelemetry: function(fn) { if (typeof fn === 'function') { pcListeners.push(fn); if (lastPc) fn(lastPc); } },
    onAudio: function(fn) { if (typeof fn === 'function') { audioListeners.push(fn); } },
    onOverlay: function(fn) { if (typeof fn === 'function') { overlayListeners.push(fn); if (lastOverlay) fn(lastOverlay); } },
    onPause: function(fn) { if (typeof fn === 'function') { pauseListeners.push(fn); fn(lastPaused); } },
    onIdle: function(fn) { if (typeof fn === 'function') { idleListeners.push(fn); fn(lastIdle); } },
    getOptions: function() { return opts; },
    picture: picture
  };

  function UserOptions() {}
  UserOptions.prototype.on = function(ev, fn) {
    if (typeof fn !== 'function') return;
    if (ev === 'load') {
      optListeners.load.push(fn);
      for (var k in opts) if (Object.prototype.hasOwnProperty.call(opts, k)) fn({ id: k, value: opts[k].value });
    } else if (ev === 'change') {
      optListeners.change.push(fn);
    }
  };
  UserOptions.prototype.requestOptions = function() {
    return Promise.resolve(opts);
  };
  window.octos = { UserOptions: UserOptions };

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', function(ev) {
      var m = ev.data;
      if (!m || !m.type) return;
      if (m.type === 'options' && m.data) {
        cycles.clear();
        opts = m.data;
        for (var k in opts) {
          if (Object.prototype.hasOwnProperty.call(opts, k)) {
            opts[k].value = resolveColor(k, opts[k].value);
            fire(optListeners.load, { id: k, value: opts[k].value });
          }
        }
        scheduleColors();
      } else if (m.type === 'option') {
        if (!opts[m.id]) opts[m.id] = {};
        m.value = resolveColor(m.id, m.value);
        opts[m.id].value = m.value;
        scheduleColors();
        fire(optListeners.change, { id: m.id, value: m.value });
      } else if (m.type === 'pc' && m.data) {
        lastPc = m.data;
        fire(pcListeners, m.data);
      } else if (m.type === 'audio' && m.data) {
        fire(audioListeners, m.data);
      } else if (m.type === 'overlay' && m.data) {
        lastOverlay = m.data;
        fire(overlayListeners, m.data);
      } else if (m.type === 'pause') {
        var wasPaused = lastPaused;
        lastPaused = !!m.paused;
        holdAnimations(lastPaused);
        scheduleColors();
        fire(pauseListeners, lastPaused);
        if (wasPaused && !lastPaused && pausedQueue.length > 0 && origRAF) {
          var toFlush = pausedQueue.splice(0, pausedQueue.length);
          for (var qi = 0; qi < toFlush.length; qi++) {
            (function(item) {
              var realId = origRAF(function(ts) {
                delete nativeRafMap[item.id];
                renderedFrames++;
                item.cb(ts);
              });
              nativeRafMap[item.id] = realId;
            })(toFlush[qi]);
          }
        }
      } else if (m.type === 'idle') {
        lastIdle = !!m.idle;
        scheduleColors();
        fire(idleListeners, lastIdle);
      }
    });
  }
})();
// Quality presets: themes that size their canvas by devicePixelRatio draw fewer pixels.
// The page layout and the widgets keep the real ratio (arkuzo.pixelRatio()).
(function () {
  'use strict';
  var native = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio');
  if (!window.arkuzo || !native || !native.get) return;
  var real = native.get.bind(window);
  var scale = valid(new URLSearchParams(location.search).get('arkuzoScale'));
  var wanted = scale, used = false, paused = false, refused = false;

  function valid(v) { v = Number(v); return v > 0 && v < 1 ? v : 1; }

  window.arkuzo.pixelRatio = real;
  Object.defineProperty(window, 'devicePixelRatio', {
    configurable: true, enumerable: true, set: native.set,
    get: function () { used = true; return real() * scale; }
  });

  function apply(next) {
    if (scale === next) return;
    scale = next;
    if (used) window.dispatchEvent(new Event('resize'));
  }

  // A canvas without a CSS size is as large as its pixels, so a lower ratio would shrink the picture.
  function shrinks() {
    var ratio = real() * scale;
    return scale !== 1 && ratio !== 1 && [].some.call(document.querySelectorAll('canvas'), function (c) {
      return c.clientWidth === c.width && Math.abs(c.width - innerWidth * ratio) < 2;
    });
  }

  function update() {
    if (paused) return;         // resizing clears the still picture, so this waits until the theme runs again
    apply(refused ? 1 : wanted);
    if (shrinks()) { refused = true; apply(1); }
  }

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', function (ev) {
      var m = ev.data;
      if (!m) return;
      if (m.type === 'quality') { wanted = valid(m.scale); update(); }
      if (m.type === 'pause') { paused = !!m.paused; update(); }
    });
  }
})();

/* The window takes its colors from the wallpaper: the most colorful hue of the picture tints the greys and becomes the accent.
   Only hue and strength come from the picture. Lightness is fixed in style.css, so text stays readable with every picture. */
window.pictureTint = function (data) {
  'use strict';
  var bins = [], seen = 0, vivid = 0, weights = 0, i;
  for (i = 0; i < 24; i++) bins.push([0, 0, 0]);
  function linear(v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
  for (i = 0; i < data.length; i += 4) {
    var r = linear(data[i]), g = linear(data[i + 1]), b = linear(data[i + 2]);
    var l = Math.cbrt(.4122 * r + .5363 * g + .0514 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b);
    var L = .2105 * l + .7936 * m - .0041 * s, A = 1.978 * l - 2.4286 * m + .4506 * s, B = .0259 * l + .7828 * m - .8087 * s;
    var chroma = Math.hypot(A, B), weight = chroma * chroma * Math.min(1, L * 2);     // near black has no visible color
    var bin = bins[Math.floor((Math.atan2(B, A) / Math.PI + 1) * 12) % 24];
    bin[0] += weight; bin[1] += A * weight; bin[2] += B * weight;
    seen += chroma * Math.min(1, L * 2);
    vivid += chroma * weight;
    weights += weight;
  }
  function around(n) { return bins[n][0] + .6 * (bins[(n + 1) % 24][0] + bins[(n + 23) % 24][0]); }
  var best = 0;
  for (i = 1; i < 24; i++) if (around(i) > around(best)) best = i;
  // As strong as the colorful parts of the picture, unless hardly any of it has a color.
  var strength = seen / (data.length / 4) < .008 ? 0 : Math.min(1, vivid / weights / .13);
  return { hue: Math.round((Math.atan2(bins[best][2], bins[best][1]) * 180 / Math.PI + 360) % 360), strength: Math.round(strength * 100) / 100 };
};

window.createAmbient = function (root) {
  'use strict';
  var known = {}, wanted = '';

  function use(tint) {
    root.style.setProperty('--hue', tint.hue);
    root.style.setProperty('--tint', tint.strength);
  }

  return function (url) {
    if (url === wanted) return;
    wanted = url;
    if (!url) return use({ hue: 250, strength: 0 });
    if (known[url]) return use(known[url]);
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      var c = document.createElement('canvas'), at = c.getContext('2d', { willReadFrequently: true });
      c.width = 48; c.height = 27;
      at.drawImage(img, 0, 0, 48, 27);
      try { known[url] = window.pictureTint(at.getImageData(0, 0, 48, 27).data); } catch (e) { return img.onerror(); }
      if (url === wanted) use(known[url]);
    };
    img.onerror = function () { if (url === wanted) use({ hue: 250, strength: 0 }); };     // a picture that may not be read
    img.src = url + (url.indexOf('?') < 0 ? '?' : '&') + 'tint';     // not the cached answer to the plain <img>
  };
};

/* The clock styles of the Clock widget. The desktop, the preview and the picker all draw them from here.
   Everything is sized in em: 1em is 10px at normal size. Nothing moves, so a clock costs one drawing per minute. */
(function () {
  'use strict';
  var FACES = [
    ['Swiss', 'swiss'], ['Hairline', 'hairline'], ['Soft', 'soft'], ['Wide', 'wide'], ['Tall', 'tall'],
    ['Mono', 'mono'], ['Editorial', 'editorial'], ['Book', 'book'], ['Deco', 'deco'], ['Two weights', 'duo'],
    ['Stacked', 'stack'], ['Outline', 'outline'], ['Stencil', 'stencil'], ['Dots', 'dots'], ['Segments', 'led'],
    ['Flip board', 'flip'], ['In words', 'words'], ['Dial', 'dial'], ['Ring', 'ring'], ['Day line', 'day']
  ];
  var FONTS = [
    ['Jakarta', 'plus-jakarta-sans', '300 700'], ['Jost', 'jost', '200 700'], ['Inter Tight', 'inter-tight', '700'], ['Anton', 'anton', '400'], ['Bodoni', 'bodoni-moda', '400'],
    ['Book', 'instrument-serif', '400'], ['Unbounded', 'unbounded', '400'], ['Quicksand', 'quicksand', '500'], ['Barlow', 'barlow-condensed', '300'],
    ['Mono', 'dm-mono', '300'], ['Doto', 'doto', '800'], ['Archivo', 'archivo-black', '400'], ['Stencil', 'big-shoulders-stencil', '700'], ['Deco', 'poiret-one', '400']
  ];

  var CSS = [
    '.cf { --sh: 0 0 0; --tile: #15171b; --font: "Arkuzo Jakarta", "Segoe UI", sans-serif; display: flex; flex-direction: column; align-items: flex-start; width: max-content; padding: .8em; font: 400 calc(10px * var(--s, 1))/1 var(--font); color: #fff; white-space: nowrap; text-shadow: 0 0 .4em rgb(var(--sh) / .3), 0 .1em 1.8em rgb(var(--sh) / .45); }',
    '.cf.dark { --sh: 255 255 255; --tile: #f3f3f0; }',
    '.cf[data-align=center] { align-items: center; text-align: center; } .cf[data-align=right] { align-items: flex-end; text-align: right; }',
    '.cf b, .cf i { font-weight: inherit; font-style: normal; }',
    '.cf-t { display: flex; font-size: 8em; text-box: trim-both cap alphabetic; } .cf-t i { margin: 0 .04em; }',
    '.cf-d { margin-top: .95em; font-size: 1.6em; font-weight: 500; text-box: trim-both cap alphabetic; text-shadow: 0 0 .2em rgb(var(--sh) / .5), 0 0 .9em rgb(var(--sh) / .5); }',
    '.cf svg { display: block; overflow: visible; fill: none; stroke: currentColor; filter: drop-shadow(0 .1em .5em rgb(var(--sh) / .35)); }',

    '.cf-swiss { --font: "Arkuzo Inter Tight", "Segoe UI", sans-serif; .cf-t { font-size: 8.4em; font-weight: 700; letter-spacing: -.045em; i { position: relative; top: -.09em; } } .cf-d { font-weight: 700; } }',
    '.cf-hairline { --font: "Arkuzo Jost", sans-serif; .cf-t { font-size: 10.4em; font-weight: 200; letter-spacing: -.02em; } .cf-d { font-weight: 400; font-size: 1.7em; } }',
    '.cf-soft { --font: "Arkuzo Quicksand", sans-serif; .cf-t { font-size: 8.8em; font-weight: 500; letter-spacing: -.03em; } .cf-d { font-size: 1.7em; } }',
    '.cf-wide { .cf-t { font-family: "Arkuzo Unbounded", sans-serif; font-size: 5.8em; } }',
    '.cf-tall { --font: "Arkuzo Barlow", sans-serif; .cf-t { font-size: 13em; font-weight: 300; letter-spacing: -.01em; } .cf-d { font-weight: 300; font-size: 2.3em; } }',
    '.cf-mono { --font: "Arkuzo Mono", Consolas, monospace; .cf-t { font-weight: 300; font-size: 7.4em; letter-spacing: -.03em; i { margin: 0 -.12em; } } .cf-d { font-weight: 300; font-size: 1.6em; } }',
    '.cf-editorial { --font: "Arkuzo Bodoni", Georgia, serif; .cf-t { font-size: 9em; letter-spacing: -.02em; } .cf-d { font: 400 2.1em/1 "Arkuzo Book", Georgia, serif; } }',
    '.cf-book { --font: "Arkuzo Book", Georgia, serif; .cf-t { font-size: 10em; letter-spacing: -.03em; } .cf-d { font-weight: 400; font-size: 2.1em; } }',
    '.cf-deco { --font: "Arkuzo Deco", sans-serif; .cf-t { font-size: 9.4em; } .cf-d { font: 400 1.7em/1 "Arkuzo Jost", sans-serif; } }',
    '.cf-duo { --font: "Arkuzo Jost", sans-serif; .cf-t { font-size: 9em; letter-spacing: -.02em; b { font-weight: 700; } i { width: .1em; margin: 0; visibility: hidden; } b:last-child { font-weight: 200; } } }',
    '.cf-stack { .cf-t { flex-direction: column; align-items: inherit; gap: .1em; font: 400 11em/1 "Arkuzo Anton", Impact, sans-serif; text-box: normal; i { display: none; } b { text-box: trim-both cap alphabetic; } } }',
    '.cf-outline { .cf-t { font-family: "Arkuzo Archivo", Arial Black, sans-serif; font-size: 8em; letter-spacing: -.02em; i { width: .1em; margin: 0; visibility: hidden; }',
    '  b:last-child { color: transparent; -webkit-text-stroke: .022em var(--ink, #fff); text-shadow: none; filter: drop-shadow(0 .02em .08em rgb(var(--sh) / .45)); } } }',
    '.cf-stencil { .cf-t { font: 700 10em/1 "Arkuzo Stencil", Impact, sans-serif; i { margin: 0 .07em; } } }',
    '.cf-dots { .cf-t { font: 800 9.4em/1 "Arkuzo Doto", Consolas, monospace; letter-spacing: -.02em; i { width: .1em; margin: 0 .08em 0 .1em; color: transparent; text-shadow: none; background: radial-gradient(closest-side, var(--ink) 90%, transparent) 0 42% / .1em .1em no-repeat, radial-gradient(closest-side, var(--ink) 90%, transparent) 0 64% / .1em .1em no-repeat; } } }',
    '.cf-led { svg { height: 6.4em; } .off { opacity: .13; } }',
    '.cf-flip { .cf-t { font: 700 7.2em/1 "Arkuzo Inter Tight", sans-serif; letter-spacing: -.03em; text-box: normal; text-shadow: none; gap: .09em; i { display: none; }',
    '  b { position: relative; min-width: 1.5em; padding: .3em .16em; border-radius: .16em; text-align: center; background: linear-gradient(rgb(255 255 255 / .09), rgb(255 255 255 / .02) 50%, transparent 50%) var(--tile); box-shadow: 0 .06em .3em rgb(0 0 0 / .35); }',
    '  span { display: block; text-box: trim-both cap alphabetic; } b::after { content: ""; position: absolute; left: 0; right: 0; top: calc(50% - .01em); height: .02em; background: rgb(0 0 0 / .55); } } }',
    '.cf-words { .cf-t { flex-direction: column; align-items: inherit; gap: .3em; font-size: 4.6em; font-weight: 700; letter-spacing: -.035em; text-box: normal; b { text-box: trim-both cap alphabetic; } b + b { font-weight: 300; } } .cf-d { margin-top: 1.5em; } }',
    '.cf-dial, .cf-ring { .cf-d { align-self: center; } }',
    '.cf-dial { svg { width: 17em; } }',
    '.cf-ring { --font: "Arkuzo Jost", sans-serif; .cf-r { display: grid; place-items: center; > * { grid-area: 1 / 1; } } svg { width: 17em; } .cf-t { font-size: 5em; font-weight: 400; } }',
    '.cf-day { --font: "Arkuzo Jost", sans-serif; svg { width: 24em; margin-top: 1.7em; } .cf-t { font-size: 8.6em; font-weight: 300; letter-spacing: -.02em; } }'
  ].join('\n');

  var EN = ['Twelve', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var DE = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  var EN10 = ['', '', 'twenty', 'thirty', 'forty', 'fifty'], DE10 = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig'];

  function german(n) {
    if (n < 20) return DE[n];
    return (n % 10 ? (n % 10 === 1 ? 'ein' : DE[n % 10]) + 'und' : '') + DE10[n / 10 | 0];
  }
  // English speakers say the time in twelve hours, whatever their clock shows.
  function words(h, m, de) {
    if (de) {
      var hour = (h === 1 ? 'ein' : german(h)) + ' Uhr';
      return [hour[0].toUpperCase() + hour.slice(1), m ? german(m) : ''];
    }
    var min = m < 10 ? 'oh ' + EN[m].toLowerCase() : m < 20 ? EN[m].toLowerCase() : EN10[m / 10 | 0] + (m % 10 ? '-' + EN[m % 10].toLowerCase() : '');
    return [EN[h % 12], m ? min : 'o’clock'];
  }

  // Seven segments on a 56 x 100 field: top, upper right, lower right, bottom, lower left, upper left, middle.
  var SEGMENTS = ['M9 5l5-5h28l5 5-5 5H14z', 'M51 9l5 5v29l-5 5-5-5V14z', 'M51 52l5 5v29l-5 5-5-5V57z', 'M9 95l5-5h28l5 5-5 5H14z', 'M5 52l5 5v29l-5 5-5-5V57z', 'M5 9l5 5v29l-5 5-5-5V14z', 'M9 50l5-5h28l5 5-5 5H14z'];
  var LIT = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];
  function led(h, m) {
    var x = 0, s = '';
    (h + ':' + m).split('').forEach(function (c) {
      if (c === ':') { s += '<path d="M' + (x + 2) + ' 27h10v10h-10zM' + (x + 2) + ' 63h10v10h-10z"/>'; x += 28; return; }
      SEGMENTS.forEach(function (d, i) { s += '<path' + (LIT[c] >> i & 1 ? '' : ' class="off"') + ' transform="translate(' + x + ')" d="' + d + '"/>'; });
      x += 70;
    });
    return '<svg viewBox="0 0 ' + (x - 14) + ' 100" style="fill:currentColor;stroke:none">' + s + '</svg>';
  }

  function line(angle, from, to, width, more) {
    return '<path d="M100 ' + (100 - from) + 'V' + (100 - to) + '" stroke-width="' + width + '" transform="rotate(' + angle + ' 100 100)" ' + (more || '') + '/>';
  }
  function dial(h, m) {
    var s = '<circle cx="100" cy="100" r="99" stroke="none" style="fill:var(--tile)" opacity=".5"/>';
    for (var i = 0; i < 60; i++) s += i % 5 ? line(i * 6, 90, 86, 1.2, 'opacity=".5"') : line(i * 6, 90, i % 15 ? 80 : 74, 3);
    return '<svg viewBox="0 0 200 200" stroke-linecap="round">' + s + line(h % 12 * 30 + m / 2, 0, 46, 7) + line(m * 6, 0, 72, 4) + '<circle cx="100" cy="100" r="6" fill="currentColor" stroke="none"/></svg>';
  }
  function ring(m) {
    return '<svg viewBox="0 0 200 200" stroke-width="6" stroke-linecap="round"><circle cx="100" cy="100" r="96" opacity=".25"/>' +
      (m ? '<circle cx="100" cy="100" r="96" pathLength="60" stroke-dasharray="' + m + ' 60" transform="rotate(-90 100 100)"/>' : '') + '</svg>';
  }
  function day(h, m) {
    var x = (h * 60 + m) / 6, s = '';
    for (var i = 0; i <= 24; i++) s += '<path d="M' + i * 10 + ' ' + (i % 6 ? 6 : 2) + 'V12" opacity="' + (i * 10 <= x ? 1 : .35) + '"/>';
    return '<svg viewBox="0 0 240 14" stroke-width="1.5" stroke-linecap="round">' + s + '<path d="M' + x + ' -2V14" stroke-width="4"/></svg>';
  }

  var registered = false;
  window.arkuzoClock = {
    faces: FACES,
    css: CSS,
    slug: function (name) { return (FACES.find(function (f) { return f[0] === name; }) || [])[1]; },
    // The browser fetches a font only once a visible clock uses it.
    fonts: function (url) {
      if (registered) return;
      registered = true;
      FONTS.forEach(function (f) {
        document.fonts.add(new FontFace('Arkuzo ' + f[0], 'url("' + url(f[1] + '.woff2') + '")', { weight: f[2], display: 'swap' }));
      });
    },
    // The hour is a text, so it can be "9" or "09". date: the finished text, or nothing.
    draw: function (el, slug, now, hour, date, options) {
      var h = now.getHours(), m = now.getMinutes(), mm = (m < 10 ? '0' : '') + m;
      var color = /^#[0-9a-f]{6}$/i.test(options.color) ? options.color : '';
      var dark = color && [.3, .59, .11].reduce(function (sum, k, i) { return sum + k * parseInt(color.substr(1 + i * 2, 2), 16); }, 0) < 90;
      var time = '<div class="cf-t"><b><span>' + hour + '</span></b><i>:</i><b><span>' + mm + '</span></b></div>', html = time;
      if (slug === 'words') html = '<div class="cf-t">' + words(h, m, options.german).map(function (w) { return w && '<b>' + w + '</b>'; }).join('') + '</div>';
      if (slug === 'led') html = led(hour, mm);
      if (slug === 'dial') html = dial(h, m);
      if (slug === 'ring') html = '<div class="cf-r">' + ring(m) + time + '</div>';
      if (slug === 'day') html = time + day(h, m);
      el.className = 'cf cf-' + slug + (dark ? ' dark' : '');
      el.style.color = color;
      el.style.setProperty('--ink', color || '#fff');
      el.innerHTML = html;
      if (!date) return;
      var d = document.createElement('div');
      d.className = 'cf-d';
      d.textContent = date;
      el.appendChild(d);
    }
  };
})();

// Adapted from Arkuzo Galaxy's panels.js. Each wallpaper owns its shadow DOM.
window.createGalaxyMusic = function (shadow, slot, changed) {
  let german = false;
  const say = (en, de) => german ? de : en;
  const host = shadow.host, live = {};
  let enabled = false, paused = false, pollTimer, progressTimer;
  let resting = true, restTimer = 0, fade = null, always = false, arranging = false;
  const style = document.createElement('style');
  style.textContent = `  #npf { position: fixed; inset: 0; z-index: 35; display: none; place-items: center; opacity: 0; background: #05060a; color: #fff; --ac: #f472b6; transition: opacity .38s ease; overflow: hidden; }
  #npf.show { display: grid; } #npf.vis { opacity: 1; }
  .nf-bg { position: absolute; inset: -12%; }
  .nf-bg img { width: 100%; height: 100%; object-fit: cover; filter: blur(70px) saturate(1.5) brightness(.5); transform: scale(1.1); transition: opacity .6s; }
  .nf-bg::after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 32% 50%, rgba(0,0,0,.05), rgba(0,0,0,.6)), linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,.55)); }
  .nf-in { position: relative; display: grid; grid-template-columns: auto minmax(0, 600px); align-items: center; gap: clamp(28px, 5vw, 80px); padding: 56px clamp(24px, 5vw, 88px); max-width: 100%; box-sizing: border-box; }
  .nf-art { width: min(68vh, 46vw); aspect-ratio: 1; border-radius: 10px; overflow: hidden; display: grid; place-items: center; font-size: 80px; color: var(--c);
    background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--ac) 35%, #0b0d12), #0b0d12 75%);
    box-shadow: 0 50px 120px -24px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.06); }
  .nf-art img { width: 100%; height: 100%; object-fit: cover; display: block; animation: bxdrift 26s ease-in-out infinite alternate; }
  #npf:not(.on) .nf-art img { animation-play-state: paused; }
  .nf-art.swap img { animation: nfswap .6s ease, bxdrift 26s ease-in-out .6s infinite alternate; }
  @keyframes nfswap { from { opacity: 0; transform: scale(.96); } to { opacity: 1; transform: none; } }
  .nf-meta { display: grid; gap: 0; min-width: 0; }
  .nf-app { margin-bottom: 18px; font-size: 13px; }
  #npf.on .eq i { animation: eq 1s ease-in-out infinite; } #npf.on .eq i:nth-child(2) { animation-delay: -.35s; } #npf.on .eq i:nth-child(3) { animation-delay: -.7s; }
  .nf-t { font: 800 clamp(34px, 5vw, 84px)/1.02 var(--font); letter-spacing: -.035em; text-wrap: balance; overflow-wrap: anywhere; text-shadow: 0 4px 30px rgba(0,0,0,.35); }
  .nf-a { margin-top: 14px; font: 600 clamp(16px, 1.7vw, 24px)/1.3 var(--font); color: rgba(255,255,255,.78); }
  .nf-al { margin-top: 8px; display: flex; align-items: center; gap: 7px; font-size: 13.5px; color: rgba(255,255,255,.55); }
  .nf-prog { margin-top: clamp(26px, 5vh, 52px); display: grid; gap: 6px; max-width: 520px; transition: opacity .5s ease; }
  .nf-prog .bx-time { color: rgba(255,255,255,.6); font-size: 12px; }
  .nf-ctl { justify-content: flex-start; gap: 14px; }
  .nf-ctl button { color: #fff; }
  .nf-x { position: absolute; top: max(22px, env(safe-area-inset-top, 0px)); right: 22px; z-index: 2; width: 40px; height: 40px; font-size: 19px; transition: opacity .5s ease; }
  .bx-art.lyr .bx-ph { opacity:.15 }
  #npf.idle { cursor: none; } #npf.idle .nf-prog, #npf.idle .nf-x { opacity: 0; }
  :host(.np-full) #np, :host(.np-full) #npx { opacity: 0 !important; pointer-events: none !important; }
  :host(.np-full) #toast { z-index: 36; }
  /* experimental music video cover: fades in over the still cover once it plays */
  video.mv { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .8s ease; pointer-events: none; }
  video.mv.on { opacity: 1; }
  .nf-art { position: relative; }
  .bx-art.lyr video.mv { filter: brightness(.28) saturate(1.2); }
  .nf-sp { display: inline-grid; place-items: center; margin-left: 8px; color: #1db954; font-size: 16px; text-decoration: none; }
  .nf-sp:hover { color: #3be477; }
  /* Spotify connection in Einstellungen → Musik */
  .sp-steps { margin: 2px 0 8px; padding-left: 20px; display: grid; gap: 6px; font-size: 12px; line-height: 1.5; color: var(--text-2); }
  .sp-steps a { color: #1db954; } .sp-steps code { font-size: 11px; padding: 1px 5px; border-radius: 5px; background: rgba(var(--ov), .08); overflow-wrap: anywhere; }
  .sp-id { gap: 8px; } .sp-id input { flex: 1; min-width: 0; height: 32px; border: 0; border-radius: 9px; padding: 0 10px; font: 12.5px var(--mono, ui-monospace, monospace); color: var(--text); background: var(--well, #0b0d12); box-shadow: inset 0 1px 2px rgba(0,0,0,.56); outline: none; }
  .sp-id input:focus { box-shadow: inset 0 1px 2px rgba(0,0,0,.56), inset 0 0 0 1px rgba(29,185,84,.6); }
  #np .cv { position: relative; cursor: zoom-in; }
  #np .cv-x { position: absolute; inset: 0; display: grid; place-items: center; font-size: 17px; color: #fff; background: rgba(0,0,0,.5); opacity: 0; transition: opacity .15s; }
  #np .cv:is(:hover,.music-hover) .cv-x { opacity: 1; }
  @media (max-width: 760px) {
    .nf-in { grid-template-columns: 1fr; justify-items: center; text-align: center; gap: 26px; padding: 64px 22px 30px; }
    .nf-art { width: min(86vw, 48vh); }
    .nf-app, .nf-al { justify-content: center; } .nf-app { margin: 0 auto 12px; }
    .nf-prog { width: min(86vw, 420px); } .nf-ctl { justify-content: space-between; }
  }
  @media (prefers-reduced-motion: reduce) { .nf-art img { animation: none !important; } #npf { transition: none; } }
  #np { position: fixed; left: 50%; bottom: max(24px, env(safe-area-inset-bottom, 0px)); z-index: 7; width: min(420px, calc(100vw - 32px)); height: 58px;
    display: grid; grid-template-columns: 42px minmax(0,1fr) auto; gap: 11px; align-items: center; padding: 0 8px 0 8px; border-radius: 18px; overflow: hidden;
    background: rgba(12,14,19,0.72); backdrop-filter: blur(16px) saturate(1.3); -webkit-backdrop-filter: blur(16px) saturate(1.3);
    box-shadow: 0 0 0 1px rgba(var(--ov), 0.08), 0 16px 40px rgba(0,0,0,0.5);
    opacity: 0; transform: translate(-50%, 22px) scale(.97); pointer-events: none; transition: opacity .35s ease, transform .45s cubic-bezier(.2,.9,.25,1.1), box-shadow .6s; }
  #np.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  #np.on { box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 22%, transparent), 0 16px 40px rgba(0,0,0,0.5), 0 0 34px color-mix(in srgb, var(--c) 14%, transparent); }
  #np .cv { width: 42px; height: 42px; border-radius: 11px; overflow: hidden; display: grid; place-items: center; font-size: 19px; color: var(--c);
    background: linear-gradient(160deg, color-mix(in srgb, var(--c) 28%, #0b0d12), #0b0d12); box-shadow: 0 0 0 1px rgba(var(--ov), 0.08); }
  #np .cv img { width: 100%; height: 100%; object-fit: cover; display: block; }
  #np .np-i { min-width: 0; display: grid; gap: 3px; }
  #np .np-t { font: 650 13.5px/1.2 var(--font-display); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #np .np-a { display: flex; align-items: center; gap: 7px; min-width: 0; color: var(--muted); font-size: 11.5px; }
  #np .np-s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  #np .np-tm { margin-left: auto; padding-left: 6px; color: var(--dim); font-size: 10.5px; font-variant-numeric: tabular-nums; white-space: nowrap; opacity: 0; transition: opacity .2s; }
  #np:hover .np-tm { opacity: 1; }
  .eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 10px; flex: none; }
  #np:not(.on) .eq { display: none; }
  .eq i { width: 2px; height: 10px; transform-origin:bottom; transform:scaleY(.3); border-radius: 1px; background: var(--c); }
  @keyframes eq { 0%, 100% { transform:scaleY(.3); } 50% { transform:scaleY(1); } }
  #np .np-ctl { display: flex; align-items: center; gap: 2px; }
  #np .np-ctl button { width: 34px; height: 34px; border: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer; font-size: 16px; color: var(--text-2); background: transparent; transition: background .15s, color .15s, transform .1s; }
  #np .np-ctl button:is(:hover,.music-hover) { background: rgba(var(--ov), 0.08); color: var(--text); }
  #np .np-ctl button:active { transform: scale(.92); }
  #np .np-ctl button.main { width: 38px; height: 38px; font-size: 17px; color: #0b0d12; background: #f5f7fb; }
  #np .np-ctl button.main:hover { background: #fff; }
  #np .np-ctl button[disabled] { opacity: .28; cursor: default; background: transparent; }
  #np .np-ctl button.main[disabled] { background: rgba(var(--ov), 0.2); }
  #np .np-line { position: absolute; left: 14px; right: 14px; bottom: 0; height: 2px; border-radius: 2px; background: rgba(var(--ov), 0.07); overflow: hidden; }
  #np .np-line > i { display: block; height: 100%; transform-origin: left; background: var(--c); box-shadow: 0 0 8px var(--c); }
  #np { cursor: pointer; }
  /* big player card above the bar (click the bar) */
  #npx { position: fixed; left: 50%; bottom: calc(max(24px, env(safe-area-inset-bottom, 0px)) + 70px); z-index: 8; width: min(360px, calc(100vw - 32px));
    border-radius: 22px; overflow: hidden; background: #0b0d12; --ac: var(--c, #f472b6);
    box-shadow: 0 0 0 1px rgba(var(--ov), 0.08), 0 28px 70px rgba(0,0,0,0.65), 0 0 80px color-mix(in srgb, var(--ac) 22%, transparent);
    /* the motion is done in panels.js with transform + opacity only; the card stays rendered (opacity 0) so opening needs no repaint */
    opacity: 0; transform: translate(-50%, 0); transform-origin: 50% 100%; pointer-events: none; will-change: transform, opacity;
    contain: layout paint style; backface-visibility: hidden; }
  #npx.show { opacity: 1; pointer-events: auto; }
  #npx:not(.show) .bx-img, #npx:not(.show) .eq i { animation-play-state: paused !important; }
  .bx-art { position: relative; aspect-ratio: 1 / 1; overflow: hidden; background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--ac) 35%, #0b0d12), #0b0d12 75%); }
  .bx-art .bx-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; will-change: transform; animation: bxdrift 26s ease-in-out infinite alternate; }
  #npx:not(.on) .bx-img { animation-play-state: paused; }
  @keyframes bxdrift { 0% { transform: scale(1.02) translate(0, 0); } 50% { transform: scale(1.1) translate(-2%, 1.5%); } 100% { transform: scale(1.06) translate(2%, -1%); } }
  .bx-ph { position: absolute; inset: 0; display: grid; place-items: center; font-size: 80px; color: var(--ac); background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--ac) 30%, #0b0d12), #0b0d12 70%); }
  .bx-art::after { content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 48%, rgba(4,5,7,.92) 100%); }
  .bx-top { position: absolute; z-index: 1; top: 12px; left: 14px; right: 10px; display: flex; align-items: center; justify-content: space-between; }
  .bx-app { display: inline-flex; align-items: center; gap: 7px; font: 650 12px var(--font); color: #fff; text-shadow: 0 1px 6px rgba(0,0,0,.6); --c: var(--ac); }
  #npx.on .eq i { animation: eq 1s ease-in-out infinite; } #npx.on .eq i:nth-child(2) { animation-delay: -.35s; } #npx.on .eq i:nth-child(3) { animation-delay: -.7s; }
  .bx-x { width: 32px; height: 32px; border: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: #fff; font-size: 17px; background: rgba(0,0,0,.42); }
  .bx-x:hover { background: rgba(0,0,0,.55); }
  .bx-meta { position: absolute; z-index: 1; left: 18px; right: 18px; bottom: 16px; display: grid; gap: 4px; }
  .bx-t { font: 800 23px/1.15 var(--font-display); letter-spacing: -0.02em; color: #fff; text-shadow: 0 2px 14px rgba(0,0,0,.55);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .bx-a { font-size: 14px; color: rgba(255,255,255,.82); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bx-al { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: rgba(255,255,255,.6); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .bx-body { padding: 14px 18px 16px; display: grid; gap: 6px;
    background: linear-gradient(180deg, #040507, color-mix(in srgb, var(--ac) 7%, #0b0d12)); }
  .bx-seek { -webkit-appearance: none; appearance: none; width: 100%; height: 18px; margin: 0; background: transparent; cursor: pointer; --p: 0%; }
  .bx-seek::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--ac) var(--p), rgba(var(--ov), 0.14) var(--p)); }
  .bx-seek::-moz-range-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--ac) var(--p), rgba(var(--ov), 0.14) var(--p)); }
  .bx-seek::-webkit-slider-thumb { -webkit-appearance: none; width: 13px; height: 13px; margin-top: -4.5px; border-radius: 50%; background: #fff; box-shadow: 0 0 10px color-mix(in srgb, var(--ac) 70%, transparent); opacity: 0; transition: opacity .15s; }
  .bx-seek::-moz-range-thumb { width: 13px; height: 13px; border: 0; border-radius: 50%; background: #fff; }
  .bx-seek:hover::-webkit-slider-thumb, .bx-seek:active::-webkit-slider-thumb, .bx-seek:focus-visible::-webkit-slider-thumb { opacity: 1; }
  .bx-seek:disabled { cursor: default; opacity: .6; }
  .bx-time { display: flex; justify-content: space-between; font-size: 11px; color: var(--dim); font-variant-numeric: tabular-nums; margin-top: -2px; }
  .bx-ctl { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
  .bx-ctl button { width: 44px; height: 44px; border: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer; font-size: 23px; color: var(--text); background: transparent; transition: background .15s, transform .1s, color .15s; }
  .bx-ctl button:is(:hover,.music-hover) { background: rgba(var(--ov), 0.07); }
  .bx-ctl button:active { transform: scale(.92); }
  .bx-ctl button.sm { font-size: 19px; color: var(--muted); }
  .bx-ctl button.act { color: var(--ac); position: relative; }
  .bx-ctl button.act::after { content: ""; position: absolute; bottom: 6px; left: 50%; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--ac); }
  .bx-ctl button.main { width: 58px; height: 58px; font-size: 25px; color: #0b0d12; background: #f5f7fb; box-shadow: 0 6px 22px rgba(0,0,0,.4); }
  .bx-ctl button.main:hover { background: #fff; }
  .bx-ctl button[disabled] { opacity: .25; cursor: default; background: transparent; }
  .bx-ctl button.main[disabled] { background: rgba(var(--ov), 0.25); }
  /* lyrics over the artwork */
  .bx-tb { display: flex; gap: 6px; }
  .bx-x.act { color: var(--ac); background: rgba(0,0,0,.6); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ac) 50%, transparent); }
  .bx-art.lyr .bx-img { filter: brightness(.28) saturate(1.2); }
  .bx-lyr { position: absolute; z-index: 1; left: 0; right: 0; top: 50px; bottom: 84px; overflow: hidden;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 78%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 78%, transparent 100%); }
  .bx-lines { padding: 0 20px; transition: transform .32s cubic-bezier(.2,.8,.2,1); will-change: transform; }
  .bx-lines p { margin: 0 0 10px; font: 750 19px/1.3 var(--font-display); letter-spacing: -0.01em; color: rgba(255,255,255,.32); cursor: pointer; transition: color .18s, transform .18s; transform-origin: left center; }
  /* the timing control takes the app name's place top left while lyrics show (centred it ran into the buttons) */
  .bx-art.lyr .bx-app { visibility: hidden; }
  .bx-off { position: absolute; z-index: 2; left: 12px; top: 14px; display: flex; align-items: center; gap: 2px; height: 28px; padding: 0 3px; border-radius: 14px; background: rgba(0,0,0,.45); font-size: 11px; color: rgba(255,255,255,.75); font-variant-numeric: tabular-nums; }
  .bx-off b { font-weight: 600; min-width: 44px; text-align: center; }
  .bx-off button { width: 24px; height: 24px; border: 0; border-radius: 50%; cursor: pointer; color: #fff; background: transparent; font: 600 15px/1 var(--font); }
  .bx-off button:is(:hover,.music-hover) { background: rgba(255,255,255,.12); }
  .bx-lines p:hover { color: rgba(255,255,255,.6); }
  .bx-lines p.cur { color: #fff; transform: scale(1.03); text-shadow: 0 0 18px color-mix(in srgb, var(--ac) 45%, transparent); }
  .bx-lines .dots { letter-spacing: .3em; }
  /* measured songs (Lyric-Edit listened once): the word being sung gets a highlighter stroke in the cover's colour,
     swiped on from the left; the text turns dark on it like on paper */
  /* the swipe only plays when a word gets the marker; when it moves on, the old word drops it at once (no fade-out) */
  .bx-lines .wd { position: relative; display: inline-block; isolation: isolate; }
  .bx-lines .wd::before { content: ""; position: absolute; z-index: -1; left: -4px; right: -4px; top: 8%; bottom: 2%; pointer-events: none;
    background: var(--ac); border-radius: 3px 7px 4px 8px; transform: skewX(-8deg) scaleX(0); transform-origin: left center; visibility: hidden; }
  .bx-lines p.cur .wd.now { color: #0b0b0f; text-shadow: none; }
  .bx-lines p.cur .wd.now::before { visibility: visible; animation: wdmark .14s ease-out both; transform: skewX(-8deg) scaleX(1); }
  @keyframes wdmark { from { transform: skewX(-8deg) scaleX(0); } to { transform: skewX(-8deg) scaleX(1); } }
  .bx-lyr.msg { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,.7); -webkit-mask-image: none; mask-image: none; }
  .bx-lyr.msg .spin { animation: spin 1s linear infinite; }
  .bx-lyr.plain { overflow-y: auto; -webkit-mask-image: none; mask-image: none; }
  .bx-plain { padding: 6px 20px 16px; font: 600 15px/1.55 var(--font); color: rgba(255,255,255,.85); }
  .bx-art.lyr .bx-meta .bx-t { font-size: 17px; -webkit-line-clamp: 1; }
  .bx-art.lyr .bx-meta .bx-al { display: none; }

  @media (max-width: 1180px) { body.side-open #npx { left: calc(50% + 222px); } }
  body.cine-all #npx { opacity: 0 !important; pointer-events: none !important; }
  @media (prefers-reduced-motion: reduce) { .bx-art .bx-img { animation: none; } }
#np, #npx, #npf {
 --ov:255,255,255; --font:'Segoe UI',sans-serif; --font-display:'Segoe UI Variable Display','Segoe UI',sans-serif;
 --mono:Consolas,monospace; --text:white; --text-2:#dddfe8; --dim:#9ca4b7; --muted:#aeb5c3; --well:#181b27;
 font-family:var(--font); color:white; pointer-events:auto;
}
:where(#np,#npx,#npf) button {background:none;border:none;color:inherit;padding:0;cursor:pointer}
#np { position:relative; left:auto; bottom:auto; width:420px; zoom:var(--s); background:rgba(12,14,19,var(--glass-a)); }
#np,#np.show { transform:none; opacity:1 }
#np .np-tm {opacity:.85}
#npx {bottom:auto}
#npx:not(.show), #npf:not(.show) {display:none}
#npf {z-index:100}
#np .empty {grid-column:1/-1;font:600 14px var(--font);padding-left:10px;color:#c6cada}
:is(#np,#npx,#npf) .ph {display:inline-block;width:1em;height:1em; background:currentColor;mask:var(--icon) center / contain no-repeat}
:host(.music-paused) :is(#np,#npx,#npf) * {animation-play-state:paused!important}
.ph-play {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M6 3L21 12L6 21Z'/%3E%3C/svg%3E")}
.ph-pause {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='4' stroke-linecap='round' stroke-linejoin='round' d='M7 4V20M17 4V20'/%3E%3C/svg%3E")}
.ph-skip-back {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M5 4V20M19 4L6 12L19 20Z'/%3E%3C/svg%3E")}
.ph-skip-forward {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M19 4V20M5 4L18 12L5 20Z'/%3E%3C/svg%3E")}
.ph-arrows-out-simple {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M14 4H20V10M20 4L14 10M4 14V20H10M4 20L10 14'/%3E%3C/svg%3E")}
.ph-arrows-in-simple {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M20 10H14V4M20 4L14 10M10 20V14H4M4 20L10 14'/%3E%3C/svg%3E")}
.ph-caret-down {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M4 8L12 16L20 8'/%3E%3C/svg%3E")}
.ph-shuffle {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M2 6H5C11 6 13 18 18 18H22M19 15L22 18L19 21M2 18H5L9 14M14 9L17 6H22L19 3M22 6L19 9'/%3E%3C/svg%3E")}
.ph-repeat {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M3 11Q3 5 9 5H20L17 2M20 5L17 8M21 13Q21 19 15 19H4L7 22M4 19L7 16'/%3E%3C/svg%3E")}
.ph-microphone-stage {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M10 6A5 5 0 1 1 18 14L10 6L2 20L4 22L18 14'/%3E%3C/svg%3E")}
.ph-music-notes-simple {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M8 17V6L20 3V15M8 17a3 3 0 1 1 -3 -3H8M20 15a3 3 0 1 1 -3 -3H20'/%3E%3C/svg%3E")}
.ph-vinyl-record {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M12 2A10 10 0 1 1 11.99 2M12 10A2 2 0 1 1 11.99 10'/%3E%3C/svg%3E")}
.ph-circle-notch {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M12 2A10 10 0 1 0 22 12'/%3E%3C/svg%3E")}
.ph-repeat-once {--icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='M3 11Q3 5 9 5H20L17 2M20 5L17 8M21 13Q21 19 15 19H4L7 22M4 19L7 16M10 11L13 9V15'/%3E%3C/svg%3E")}
`;
  shadow.appendChild(style);
  function post(message) { window.chrome?.webview?.postMessage(message); }
  var skew = 0;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var APP_COLOR = { Spotify: '#1db954', Chrome: '#4285f4', Edge: '#0ea5e9', Firefox: '#ff7139', 'Media Player': '#f472b6', VLC: '#ff8800', Discord: '#5865f2', YouTube: '#ff0033' };
  function mmss(s) { s = Math.max(0, Math.floor(s || 0)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function mediaPos(m) {
    var pos = m.position || 0;
    if (m.status === 'playing' && m.at) pos += Math.max(0, (Date.now() - skew - new Date(m.at).getTime()) / 1000) * (m.rate || 1);
    return m.duration ? Math.min(pos, m.duration) : pos;
  }
  // mini player, bottom centre; only there while something plays or is paused
  var npEl = document.createElement('div');
  npEl.id = 'np'; npEl.setAttribute('role', 'region'); npEl.setAttribute('aria-label', 'Now playing');
  slot.appendChild(npEl);
  ['pointerdown', 'wheel', 'touchstart', 'dblclick'].forEach(function (ev) { npEl.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
  // click on the bar (not on a button) opens the big player card
  // the small cover opens the full-screen view (like Spotify's expand arrow on the cover)
  npEl.addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('[data-mc]'); if (b) { if (!b.disabled) mediaCmd(b.getAttribute('data-mc')); return; } if (e.target.closest('[data-np-full]')) { setFull(true); return; } setBig(!bigOpen); });
  var npSig = null;

  // ---------- big player card (opens above the bar) ----------
  var bigEl = document.createElement('div');
  bigEl.id = 'npx'; bigEl.setAttribute('role', 'dialog'); bigEl.setAttribute('aria-label', 'Player');
  shadow.appendChild(bigEl);
  ['pointerdown', 'wheel', 'touchstart', 'dblclick'].forEach(function (ev) { bigEl.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
  var bigOpen = false, bigSig = null, seeking = false, accentFor = '', bigAnim = null;
  var REDUCED_M = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE_OUT = 'cubic-bezier(.2,.9,.3,1)', EASE_IN = 'cubic-bezier(.4,0,1,1)';
  // only transform + opacity: the GPU moves the finished card, nothing gets repainted while it animates
  function setBig(on) {
    var m = live && live.media;
    var want = !!(on && m && m.title);
    if (want === bigOpen) return;
    seeking = false;
    bigOpen = want;
    if (want) bigSig = null;
    scheduleLyrics();
    if (bigAnim) { bigAnim.forEach(function (a) { a.cancel(); }); bigAnim = null; }
    var noAnim = REDUCED_M || !bigEl.animate;
    if (bigOpen) {
      renderBig(); syncBigPos(); syncVideos();
      bigEl.classList.add('show'); place(); poll();
      if (noAnim) return;
      var parts = [];
      // grows up out of the bar: small and low -> full size
      parts.push(bigEl.animate([
        { transform: 'translate(-50%, 34px) scale(.88)', opacity: 0 },
        { transform: 'translate(-50%, 0) scale(1)', opacity: 1 }
      ], { duration: 250, easing: EASE_OUT }));
      var meta = bigEl.querySelector('.bx-meta'), body = bigEl.querySelector('.bx-body');
      if (meta) parts.push(meta.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 60, easing: EASE_OUT, fill: 'backwards' }));
      if (body) parts.push(body.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 90, easing: EASE_OUT, fill: 'backwards' }));
      bigAnim = parts;
      parts[0].onfinish = function () { if (bigAnim === parts) bigAnim = null; };
      // safety net: a throttled background tab must never leave the card half-open
      setTimeout(function () { if (bigAnim === parts) { parts.forEach(function (a) { try { a.finish(); } catch (e) { /* already done */ } }); bigAnim = null; } }, 700);
    } else {
      syncVideos();
      if (noAnim) { bigEl.classList.remove('show'); return; }
      var out = bigEl.animate([
        { transform: 'translate(-50%, 0) scale(1)', opacity: 1 },
        { transform: 'translate(-50%, 26px) scale(.92)', opacity: 0 }
      ], { duration: 170, easing: EASE_IN, fill: 'forwards' });
      bigAnim = [out];
      var closed = false;
      var endClose = function () { if (closed || bigOpen) return; closed = true; bigEl.classList.remove('show'); out.cancel(); if (bigAnim && bigAnim[0] === out) bigAnim = null; };
      out.onfinish = endClose;
      setTimeout(endClose, 450);   // finish events never fire in a throttled background tab
    }
  }
  bigEl.addEventListener('click', function (e) {
    e.stopPropagation();
    if (e.target.closest('[data-close]')) { setBig(false); return; }
    if (e.target.closest('[data-full]')) { setFull(true); return; }
    var off = e.target.closest('[data-lyroff]');
    if (off) {
      lyrOff = Math.max(-5, Math.min(5, Math.round((lyrOff + +off.getAttribute('data-lyroff')) * 10) / 10));
      try { localStorage.setItem('agx-lyr-off', String(lyrOff)); } catch (x) { /* storage blocked */ }
      var lb = bigEl.querySelector('.bx-off b'); if (lb) lb.textContent = lyrOffLabel();
      lyrIdx = -2; tickLyrics(); return;
    }
    if (e.target.closest('[data-lyr]')) { lyricsOn = !lyricsOn; scheduleLyrics(); try { localStorage.setItem('agx-lyrics', lyricsOn ? '1' : '0'); } catch (x) { /* storage blocked */ } bigSig = null; renderBig(); return; }
    var ln = e.target.closest('[data-lt]');
    if (ln) { var mm = live && live.media; if (mm && mm.canSeek) mediaCmd('seek', Math.max(0, +ln.getAttribute('data-lt') - 0.2)); return; }
    var b = e.target.closest('[data-mc]'); if (b && !b.disabled) mediaCmd(b.getAttribute('data-mc'));
  });
  bigEl.addEventListener('input', function (e) {
    if (!e.target.matches('[data-seek]')) return;
    seeking = true; var t = bigEl.querySelector('[data-bx-pos]'); if (t) t.textContent = mmss(+e.target.value);
    e.target.style.setProperty('--p', (e.target.value / e.target.max * 100) + '%');
  });
  bigEl.addEventListener('change', function (e) { if (e.target.matches('[data-seek]')) { seeking = false; mediaCmd('seek', +e.target.value); } });
  document.addEventListener('pointerdown', function (e) { if (bigOpen && !bigEl.contains(e.target) && !npEl.contains(e.target)) setBig(false); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bigOpen) { e.stopImmediatePropagation(); setBig(false); } }, true);
  // a soft accent from the artwork itself (average colour, brightened)
  function pickAccent(src) {
    if (!src || src === accentFor) return; accentFor = src;
    var img = new Image();
    if (/^https?:/.test(src)) img.crossOrigin = 'anonymous';   // Spotify's covers allow it, so the colour can be read
    img.onload = function () {
      try {
        var c = document.createElement('canvas'); c.width = c.height = 12;
        var g = c.getContext('2d'); g.drawImage(img, 0, 0, 12, 12);
        var d = g.getImageData(0, 0, 12, 12).data, r = 0, gg = 0, b = 0, n = 0;
        for (var i = 0; i < d.length; i += 4) { var s = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); var w = 1 + s / 32; r += d[i] * w; gg += d[i + 1] * w; b += d[i + 2] * w; n += w; }
        r /= n; gg /= n; b /= n;
        var mx = Math.max(r, gg, b, 1), k = Math.min(2.2, 210 / mx);
        bigEl.style.setProperty('--ac', 'rgb(' + Math.round(Math.min(255, r * k)) + ',' + Math.round(Math.min(255, gg * k)) + ',' + Math.round(Math.min(255, b * k)) + ')');
      } catch (e) { /* tainted canvas: keep the app colour */ }
    };
    img.src = src;
  }
  // ---------- synced lyrics (LRCLIB, a free lyrics database; only title, artist, album and length are sent) ----------
  var lyricsOn = false; try { lyricsOn = localStorage.getItem('agx-lyrics') === '1'; } catch (e) { /* storage blocked */ }
  var LYR = {}, lyrIdx = -1, lyrOff = 0;
  try { lyrOff = +(localStorage.getItem('agx-lyr-off') || 0) || 0; } catch (e) { /* storage blocked */ }
  var LYR_LEAD = 0.45;   // lines light up a touch early, like Spotify
  function lyrKey(m) { return (m.artist || '') + '|' + m.title; }
  function cleanTitle(t) {
    return String(t || '').replace(/\s*[\(\[](feat\.?|ft\.?|with|official|lyrics?|audio|video|visualizer|prod\.?)[^\)\]]*[\)\]]/gi, '')
      .replace(/\s+-\s+(remaster(ed)?|\d{4} remaster|radio edit|single version|live)[^-]*$/i, '').trim();
  }
  function firstArtist(a) { return String(a || '').split(/,|&| x | feat\.? | ft\.? /i)[0].trim(); }
  // enhanced LRC ("<00:12.34> word <00:12.80> word") carries a time per word; it is kept as .w for the lyric edit
  function parseLrc(txt) {
    var out = [];
    String(txt || '').split(/\r?\n/).forEach(function (line) {
      var times = [], m, re = /\[(\d+):(\d+(?:\.\d+)?)\]/g, last = 0;
      while ((m = re.exec(line))) { times.push(+m[1] * 60 + +m[2]); last = re.lastIndex; }
      var x = line.slice(last).trim(), words = null;
      if (/<\d+:\d+(?:\.\d+)?>/.test(x)) {
        words = [];
        x.split(/<(\d+):(\d+(?:\.\d+)?)>/).forEach(function (part, i, a) {
          if (i % 3 !== 0 || i === 0) return;
          var w = part.trim(); if (w) words.push({ t: +a[i - 2] * 60 + +a[i - 1], x: w });
        });
        x = x.replace(/<\d+:\d+(?:\.\d+)?>/g, '').replace(/\s+/g, ' ').trim();
      }
      times.forEach(function (t) { out.push(words && words.length ? { t: t, x: x, w: words } : { t: t, x: x }); });
    });
    return out.sort(function (a, b) { return a.t - b.t; });
  }
  function fetchLyrics(m) {
    var key = lyrKey(m);
    if (LYR[key]) return;
    LYR[key] = { state: 'loading' };
    var base = 'https://lrclib.net/api/', title = cleanTitle(m.title), artist = firstArtist(m.artist);
    var q = function (p) { return Object.keys(p).filter(function (k) { return p[k]; }).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&'); };
    var done = function (j) {
      if (LYR[key]?.local) return;
      if (j && (j.syncedLyrics || j.plainLyrics)) LYR[key] = { state: 'ok', synced: j.syncedLyrics ? parseLrc(j.syncedLyrics) : null, plain: j.plainLyrics || '' };
      else LYR[key] = { state: 'none' };
      if (live && live.media && lyrKey(live.media) === key) { lyrIdx = -1; bigSig = null; renderBig(); }
    };
    var get = function (p) { return fetch(base + 'get?' + q(p)).then(function (r) { return r.ok ? r.json() : null; }); };
    get({ artist_name: artist, track_name: title, album_name: m.album, duration: m.duration ? Math.round(m.duration) : '' })
      .then(function (j) { return j || get({ artist_name: artist, track_name: title }); })
      .then(function (j) {
        if (j && (j.syncedLyrics || j.plainLyrics)) return j;
        return fetch(base + 'search?' + q({ q: title + ' ' + artist })).then(function (r) { return r.ok ? r.json() : []; })
          .then(function (list) { list = list || []; return list.filter(function (x) { return x.syncedLyrics; })[0] || list.filter(function (x) { return x.plainLyrics; })[0] || null; });
      })
      .then(done).catch(function () { done(null); });
  }
  function lyrLines(m) { var ML = measured(m); if (ML) return ML; var L = LYR[lyrKey(m)]; return L && L.synced; }
  function wordsOf(l) { var ws = l.x.split(/\s+/).filter(Boolean); return l.w && l.w.length === ws.length ? ws : null; }
  function lyricsHtml(m) {
    var L = LYR[lyrKey(m)], ML = measured(m);
    if (ML) {
      return '<div class="bx-off" title="' + say('Lyrics earlier or later', 'Songtext früher/später') + '"><button type="button" data-lyroff="-0.5" aria-label="' + say('Lyrics earlier', 'Songtext früher') + '">−</button><b>' + lyrOffLabel() + '</b><button type="button" data-lyroff="0.5" aria-label="' + say('Lyrics later', 'Songtext später') + '">+</button></div>' +
        '<div class="bx-lyr meas"><div class="bx-lines">' + ML.map(function (l, i) {
          var ws = l.x ? wordsOf(l) : null;
          var inner = !l.x ? '<span class="dots">• • •</span>' : ws ? ws.map(function (w, j) { return '<span class="wd" data-wi="' + j + '">' + esc(w) + '</span>'; }).join(' ') : esc(l.x);
          return '<p data-lt="' + (+l.t).toFixed(2) + '" data-li="' + i + '">' + inner + '</p>';
        }).join('') + '</div></div>';
    }
    if (!L || L.state === 'loading') return '<div class="bx-lyr msg"><i class="ph ph-circle-notch spin"></i>' + say('Looking for lyrics …', 'Songtext wird gesucht …') + '</div>';
    if (L.state === 'none') return '<div class="bx-lyr msg"><i class="ph ph-music-notes-simple"></i>' + say('No lyrics found', 'Kein Songtext gefunden') + '</div>';
    if (L.synced && L.synced.length) {
      return '<div class="bx-off" title="' + say('Lyrics earlier or later', 'Songtext früher/später') + '"><button type="button" data-lyroff="-0.5" aria-label="' + say('Lyrics earlier', 'Songtext früher') + '">−</button><b>' + lyrOffLabel() + '</b><button type="button" data-lyroff="0.5" aria-label="' + say('Lyrics later', 'Songtext später') + '">+</button></div>' +
        '<div class="bx-lyr"><div class="bx-lines">' + L.synced.map(function (l, i) {
        return '<p data-lt="' + l.t.toFixed(2) + '" data-li="' + i + '">' + (l.x ? esc(l.x) : '<span class="dots">• • •</span>') + '</p>';
      }).join('') + '</div></div>';
    }
    return '<div class="bx-lyr plain"><div class="bx-plain">' + esc(L.plain).replace(/\n/g, '<br>') + '</div></div>';
  }
  // highlight the current line and glide the list so it sits in the middle
  function tickLyrics() {
    if (!bigOpen || !lyricsOn) return;
    var m = live && live.media; if (!m) return;
    var LL = lyrLines(m); if (!LL) return;
    var pos = mediaPos(m) + LYR_LEAD + lyrOff, i = -1;
    for (var k = 0; k < LL.length; k++) { if (LL[k].t <= pos) i = k; else break; }
    // measured songs: a small marker under the word being sung (words light up a touch early, like the lines)
    if (i >= 0 && LL[i].w) {
      var wi = -1, wt = pos - LYR_LEAD + 0.05;
      for (var q = 0; q < LL[i].w.length; q++) { if (LL[i].w[q].t <= wt) wi = q; else break; }
      if (i !== lyrIdx || wi !== lyrWord) {
        lyrWord = wi;
        Array.prototype.forEach.call(bigEl.querySelectorAll('.bx-lines .wd.now'), function (x) { x.classList.remove('now'); });   // only ever one word
        var pl = bigEl.querySelector('.bx-lines p[data-li="' + i + '"]');
        var nw = pl && wi >= 0 ? pl.querySelector('.wd[data-wi="' + wi + '"]') : null; if (nw) nw.classList.add('now');
      }
    } else if (lyrWord !== -1) { lyrWord = -1; Array.prototype.forEach.call(bigEl.querySelectorAll('.bx-lines .wd.now'), function (x) { x.classList.remove('now'); }); }
    if (i === lyrIdx) return;
    lyrIdx = i;
    var box = bigEl.querySelector('.bx-lyr'), list = bigEl.querySelector('.bx-lines'); if (!box || !list) return;
    var prev = list.querySelector('.cur'); if (prev) prev.classList.remove('cur');
    var cur = i >= 0 ? list.children[i] : null;
    if (cur) cur.classList.add('cur');
    var y = cur ? box.clientHeight * 0.42 - (cur.offsetTop + cur.offsetHeight / 2) : box.clientHeight * 0.42;
    list.style.transform = 'translateY(' + Math.round(y) + 'px)';
  }
  var lyricsTimer;
  function scheduleLyrics() {
    const running = bigOpen && lyricsOn && active() && live.media?.status === 'playing';
    if (running && !lyricsTimer) lyricsTimer = setInterval(tickLyrics, 50);
    if (!running) { clearInterval(lyricsTimer); lyricsTimer = null; }
  }

  var lyrWord = -1;
  function lyrOffLabel() { return (lyrOff > 0 ? '+' : '') + lyrOff.toFixed(1).replace('.', ',') + ' s'; }

  // ---------- big artwork: Windows only hands out a small thumbnail (150 px from browsers, 300 px from Spotify) ----------
  // The iTunes search (free, no account; only artist, title and album are sent) has the same cover at 1200 px.
  // Taken only when artist and title (or artist and album) match exactly, else the small one stays.
  var HIRES = {};
  function nrm(s) { return cleanTitle(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  // ---------- experimental: the official music video's 30 s preview (iTunes) as a moving cover, muted, looped ----------
  // Off by default, per device. Only on an exact artist + title match; songs without a video keep the still cover.
  var MV = {}, mvOn = false;
  function videoFor(m) {
    if (!mvOn || !m || !m.title) return '';
    var k = lyrKey(m);
    if (!(k in MV)) lookupVideo(m, k);
    return MV[k] || '';
  }
  function lookupVideo(m, k) {
    MV[k] = '';
    var a = nrm(firstArtist(m.artist)), t = nrm(m.title);
    if (!a || !t) return;
    fetch('https://itunes.apple.com/search?media=music&entity=musicVideo&limit=10&term=' + encodeURIComponent(firstArtist(m.artist) + ' ' + cleanTitle(m.title)), { credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) { return r.ok ? r.json() : { results: [] }; })
      .then(function (j) {
        var hit = (j.results || []).filter(function (r) { var x = nrm(r.artistName || ''); return r.previewUrl && x && (x.indexOf(a) >= 0 || a.indexOf(x) >= 0) && nrm(r.trackName || '') === t; })[0];
        if (!hit) return;
        MV[k] = hit.previewUrl;
        if (live && live.media && lyrKey(live.media) === k) { bigSig = null; renderBig(); fullSig = null; renderFull(); }
      }).catch(function () { /* offline: the still cover stays */ });
  }
  // the video fades in over the cover once it really plays; it pauses with the music
  function videoHtml(src) { return src ? '<video class="mv" src="' + esc(src) + '" muted loop playsinline preload="metadata" disablepictureinpicture></video>' : ''; }
  function wireVideo(root) {
    var v = root.querySelector('video.mv'); if (!v) return;
    v.muted = true;
    v.addEventListener('playing', function () { v.classList.add('on'); });
    v.addEventListener('error', function () { v.remove(); });
    syncVideos();
  }
  // a video only runs while its card or the full screen is open and the music plays (no decoding in hidden cards)
  function syncVideos() {
    var m = live && live.media, playing = !!(m && m.status === 'playing');
    [[bigEl, bigOpen], [fullEl, fullOpen]].forEach(function (x) {
      var v = x[0] && x[0].querySelector('video.mv'); if (!v) return;
      var want = active() && playing && x[1];
      if (want && v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () { /* autoplay refused: the still cover stays */ }); } else if (!want && !v.paused) v.pause();
    });
  }
  function artFor(m) {
    var k = lyrKey(m);
    if (!(k in HIRES)) lookupArt(m, k);
    return HIRES[k] || m.cover || '';
  }
  function lookupArt(m, k) {
    HIRES[k] = '';
    var a = nrm(firstArtist(m.artist)), t = nrm(m.title), al = nrm(m.album || '');
    if (!a || !t) return;
    var artistOk = function (r) { var x = nrm(r.artistName || ''); return x && (x.indexOf(a) >= 0 || a.indexOf(x) >= 0); };
    var search = function (term, entity) {
      return fetch('https://itunes.apple.com/search?media=music&limit=12&entity=' + entity + '&term=' + encodeURIComponent(term), { credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then(function (r) { return r.ok ? r.json() : { results: [] }; }).then(function (j) { return j.results || []; });
    };
    search(firstArtist(m.artist) + ' ' + cleanTitle(m.title), 'song').then(function (list) {
      var hit = list.filter(function (r) { return artistOk(r) && nrm(r.trackName || '') === t; })[0] ||
        (al ? list.filter(function (r) { return artistOk(r) && nrm(r.collectionName || '') === al; })[0] : null);
      if (hit || !al) return hit;
      return search(firstArtist(m.artist) + ' ' + m.album, 'album').then(function (l2) { return l2.filter(function (r) { return artistOk(r) && nrm(r.collectionName || '') === al; })[0] || null; });
    }).then(function (hit) {
      var url = hit && hit.artworkUrl100 ? hit.artworkUrl100.replace(/\/\d+x\d+bb\.(jpg|png)$/, '/1200x1200bb.jpg') : '';
      if (!url) return;
      var img = new Image();
      img.onload = function () {
        HIRES[k] = url;
        if (live && live.media && lyrKey(live.media) === k) { bigSig = null; renderBig(); fullSig = null; renderFull(); }
      };
      img.src = url;   // shown only once it has loaded, so the picture never goes blank
    }).catch(function () { /* offline: the small cover stays */ });
  }

  // Only request large artwork while an expanded view is open.
  function renderBig() {
    if (!bigOpen) return;
    var m = live && live.media;
    if (!m || !m.title || m.status === 'stopped') { if (bigOpen) setBig(false); return; }
    var playing = m.status === 'playing';
    bigEl.classList.toggle('on', playing);
    if (lyricsOn && bigOpen) {
      fetchLyrics(m);
    }
    var L = LYR[lyrKey(m)], meas = lyricsOn && bigOpen && !!measured(m);
    var art = artFor(m), vid = videoFor(m);
    syncVideos();
    var sig = JSON.stringify([m.title, m.artist, m.album, m.app, m.status, vid, art, m.shuffle, m.repeat, m.canPrev, m.canNext, m.canToggle, m.canShuffle, m.canRepeat, m.canSeek, m.duration, lyricsOn, L ? L.state : '', meas]);
    if (bigSig === sig) return;
    bigSig = sig; lyrIdx = -1;
    var c = APP_COLOR[m.app] || '#f472b6', pos = mediaPos(m);
    bigEl.style.setProperty('--c', c);
    if (!m.cover) bigEl.style.setProperty('--ac', c); else pickAccent(m.cover);
    var rep = m.repeat === 'track' ? 'ph-repeat-once' : 'ph-repeat';
    bigEl.innerHTML =
      '<div class="bx-art' + (lyricsOn ? ' lyr' : '') + '">' +
        (art ? '<img class="bx-img" src="' + esc(art) + '" alt="" decoding="async">' : '<div class="bx-ph"><i class="ph ph-music-notes-simple"></i></div>') + videoHtml(vid) +
        (lyricsOn ? lyricsHtml(m) : '') +
        '<div class="bx-top"><span class="bx-app"><span class="eq"><i></i><i></i><i></i></span>' + esc(m.app || '') + '</span><span class="bx-tb">' +
          '<button type="button" class="bx-x' + (lyricsOn ? ' act' : '') + '" data-lyr title="' + (lyricsOn ? say('Hide lyrics', 'Songtext ausblenden') : say('Show lyrics', 'Songtext anzeigen')) + '"><i class="ph ph-microphone-stage"></i></button>' +
          '<button type="button" class="bx-x" data-full title="' + say('Large cover, full screen', 'Großes Cover, ganzer Bildschirm') + '"><i class="ph ph-arrows-out-simple"></i></button>' +
          '<button type="button" class="bx-x" data-close title="' + say('Close (Esc)', 'Schließen (Esc)') + '"><i class="ph ph-caret-down"></i></button></span></div>' +
        '<div class="bx-meta"><div class="bx-t">' + esc(m.title) + '</div><div class="bx-a">' + esc(m.artist || '') + '</div>' +
          (m.album ? '<div class="bx-al"><i class="ph ph-vinyl-record"></i>' + esc(m.album) + '</div>' : '') + '</div>' +
      '</div>' +
      '<div class="bx-body">' +
        (m.duration ? '<input class="bx-seek" type="range" min="0" max="' + Math.round(m.duration) + '" step="1" value="' + Math.round(pos) + '" data-seek aria-label="Position"' + (m.canSeek ? '' : ' disabled') + ' style="--p:' + (pos / m.duration * 100).toFixed(2) + '%">' +
          '<div class="bx-time"><span data-bx-pos>' + mmss(pos) + '</span><span>' + mmss(m.duration) + '</span></div>' : '') +
        '<div class="bx-ctl">' +
          '<button type="button" data-mc="shuffle" class="sm' + (m.shuffle ? ' act' : '') + '" title="' + say('Shuffle', 'Zufallswiedergabe') + '"' + (m.canShuffle ? '' : ' disabled') + '><i class="ph ph-shuffle"></i></button>' +
          '<button type="button" data-mc="prev" title="' + say('Previous', 'Zurück') + '"' + (m.canPrev ? '' : ' disabled') + '><i class="ph ph-skip-back"></i></button>' +
          '<button type="button" data-mc="toggle" class="main" title="' + (playing ? 'Pause' : say('Play', 'Abspielen')) + '"' + (m.canToggle ? '' : ' disabled') + '><i class="ph ' + (playing ? 'ph-pause' : 'ph-play') + '"></i></button>' +
          '<button type="button" data-mc="next" title="' + say('Next', 'Weiter') + '"' + (m.canNext ? '' : ' disabled') + '><i class="ph ph-skip-forward"></i></button>' +
          '<button type="button" data-mc="repeat" class="sm' + (m.repeat && m.repeat !== 'none' ? ' act' : '') + '" title="' + say('Repeat', 'Wiederholen') + '' + (m.repeat === 'track' ? say(': this song', ': dieser Titel') : m.repeat === 'list' ? say(': all', ': alle') : '') + '"' + (m.canRepeat ? '' : ' disabled') + '><i class="ph ' + rep + '"></i></button>' +
        '</div>' +
      '</div>';
    wireVideo(bigEl);
    place(); tickLyrics();
  }
  // ---------- full screen, like Spotify's: the cover as large as the screen allows, the title big beside it, ----------
  // the cover blurred behind everything; the controls fade out when nothing moves for a few seconds
  var fullEl = document.createElement('div');
  fullEl.id = 'npf'; fullEl.setAttribute('role', 'dialog'); fullEl.setAttribute('aria-label', 'Now playing, full screen');
  shadow.appendChild(fullEl);
  ['pointerdown', 'wheel', 'touchstart', 'dblclick'].forEach(function (ev) { fullEl.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
  var fullOpen = false, fullSig = null, fullArt = '', idleT = 0;
  function fullWake() {
    fullEl.classList.remove('idle'); clearTimeout(idleT);
    idleT = setTimeout(function () { if (fullOpen && !seeking) fullEl.classList.add('idle'); }, 3200);
  }
  function setFull(on) {
    var m = live && live.media;
    on = !!(on && m && m.title);
    if (on === fullOpen) return;
    seeking = false;
    fullOpen = on; poll();
    host.classList.toggle('np-full', on);
    if (on) {
      if (bigOpen) setBig(false);
      fullSig = null; fullArt = ''; renderFull();
      fullEl.classList.add('show'); void fullEl.offsetWidth; fullEl.classList.add('vis');
      fullWake();
    } else {
      fullEl.classList.remove('vis'); clearTimeout(idleT); syncVideos();
      setTimeout(function () { if (!fullOpen) { fullEl.classList.remove('show', 'idle'); fullEl.innerHTML = ''; } }, REDUCED_M ? 0 : 380);
    }
  }
  function renderFull() {
    if (!fullOpen) return;
    var m = live && live.media;
    if (!m || !m.title || m.status === 'stopped') { setFull(false); return; }
    var playing = m.status === 'playing', art = artFor(m), vid = videoFor(m);
    fullEl.classList.toggle('on', playing);
    var sig = JSON.stringify([m.title, m.artist, m.album, m.app, m.status, art, vid, !!(m.spotify && m.spotify.elsewhere), m.canPrev, m.canNext, m.canToggle, m.canSeek, m.duration, m.shuffle, m.repeat, m.canShuffle, m.canRepeat]);
    if (fullSig === sig) return;
    fullSig = sig;
    var c = APP_COLOR[m.app] || '#f472b6', pos = mediaPos(m), rep = m.repeat === 'track' ? 'ph-repeat-once' : 'ph-repeat';
    fullEl.style.setProperty('--c', c);
    fullEl.style.setProperty('--ac', bigEl.style.getPropertyValue('--ac') || c);
    var swap = fullArt && art !== fullArt; fullArt = art;
    fullEl.innerHTML =
      '<div class="nf-bg">' + (art ? '<img src="' + esc(art) + '" alt="">' : '') + '</div>' +
      '<button type="button" class="bx-x nf-x" data-nfclose title="' + say('Smaller (Esc)', 'Verkleinern (Esc)') + '"><i class="ph ph-arrows-in-simple"></i></button>' +
      '<div class="nf-in">' +
        '<div class="nf-art' + (swap ? ' swap' : '') + '">' + (art ? '<img src="' + esc(art) + '" alt="Cover: ' + esc(m.album || m.title) + '" decoding="async">' : '<i class="ph ph-music-notes-simple"></i>') + videoHtml(vid) + '</div>' +
        '<div class="nf-meta">' +
          '<div class="bx-app nf-app"><span class="eq"><i></i><i></i><i></i></span>' + esc(m.app || '') + (m.spotify && m.spotify.elsewhere ? say(' · on another device', ' · auf einem anderen Gerät') : '') +
            (m.spotify && m.spotify.url ? '<a class="nf-sp" href="' + esc(m.spotify.url) + '" target="_blank" rel="noopener noreferrer" title="' + say('Open in Spotify', 'In Spotify öffnen') + '"><i class="ph ph-spotify-logo"></i></a>' : '') + '</div>' +
          '<div class="nf-t">' + esc(m.title) + '</div>' +
          '<div class="nf-a">' + esc(m.artist || '') + '</div>' +
          (m.album ? '<div class="nf-al"><i class="ph ph-vinyl-record"></i>' + esc(m.album) + '</div>' : '') +
          '<div class="nf-prog">' +
            (m.duration ? '<input class="bx-seek" type="range" min="0" max="' + Math.round(m.duration) + '" step="1" value="' + Math.round(pos) + '" data-seek aria-label="Position"' + (m.canSeek ? '' : ' disabled') + ' style="--p:' + (pos / m.duration * 100).toFixed(2) + '%">' +
              '<div class="bx-time"><span data-nf-pos>' + mmss(pos) + '</span><span>' + mmss(m.duration) + '</span></div>' : '') +
            '<div class="bx-ctl nf-ctl">' +
              '<button type="button" data-mc="shuffle" class="sm' + (m.shuffle ? ' act' : '') + '" title="' + say('Shuffle', 'Zufallswiedergabe') + '"' + (m.canShuffle ? '' : ' disabled') + '><i class="ph ph-shuffle"></i></button>' +
              '<button type="button" data-mc="prev" title="' + say('Previous', 'Zurück') + '"' + (m.canPrev ? '' : ' disabled') + '><i class="ph ph-skip-back"></i></button>' +
              '<button type="button" data-mc="toggle" class="main" title="' + (playing ? 'Pause' : say('Play', 'Abspielen')) + '"' + (m.canToggle ? '' : ' disabled') + '><i class="ph ' + (playing ? 'ph-pause' : 'ph-play') + '"></i></button>' +
              '<button type="button" data-mc="next" title="' + say('Next', 'Weiter') + '"' + (m.canNext ? '' : ' disabled') + '><i class="ph ph-skip-forward"></i></button>' +
              '<button type="button" data-mc="repeat" class="sm' + (m.repeat && m.repeat !== 'none' ? ' act' : '') + '" title="' + say('Repeat', 'Wiederholen') + '"' + (m.canRepeat ? '' : ' disabled') + '><i class="ph ' + rep + '"></i></button>' +
            '</div></div></div></div>';
    wireVideo(fullEl);
  }
  function syncFullPos() {
    var m = live && live.media;
    if (!fullOpen || !m || !m.duration || seeking) return;
    var pos = mediaPos(m), sk = fullEl.querySelector('[data-seek]'), t = fullEl.querySelector('[data-nf-pos]');
    if (sk) { sk.value = Math.round(pos); sk.style.setProperty('--p', (pos / m.duration * 100).toFixed(2) + '%'); }
    if (t) t.textContent = mmss(pos);
  }
  fullEl.addEventListener('click', function (e) {
    e.stopPropagation(); fullWake();
    if (e.target.closest('[data-nfclose]')) { setFull(false); return; }
    var b = e.target.closest('[data-mc]'); if (b && !b.disabled) mediaCmd(b.getAttribute('data-mc'));
  });
  fullEl.addEventListener('input', function (e) {
    if (!e.target.matches('[data-seek]')) return;
    seeking = true; var t = fullEl.querySelector('[data-nf-pos]'); if (t) t.textContent = mmss(+e.target.value);
    e.target.style.setProperty('--p', (e.target.value / e.target.max * 100) + '%');
  });
  fullEl.addEventListener('change', function (e) { if (e.target.matches('[data-seek]')) { seeking = false; mediaCmd('seek', +e.target.value); } });
  ['pointermove', 'pointerdown', 'keydown'].forEach(function (ev) { fullEl.addEventListener(ev, fullWake, { passive: true }); });
  window.addEventListener('keydown', function (e) {
    if (!fullOpen) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); setFull(false); }
    else if (e.key === ' ' && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); e.stopImmediatePropagation(); mediaCmd('toggle'); fullWake(); }
  }, true);

  function tickMedia() {
    if (document.hidden) return;
    syncFullPos();
    var m = live && live.media;
    if (!m || !m.duration) return;
    var pos = mediaPos(m), f = npEl.querySelector('[data-np-fill]'), t = npEl.querySelector('[data-np-pos]');
    if (f) f.style.transform = 'scaleX(' + (pos / m.duration).toFixed(4) + ')';
    const time = mmss(pos) + ' / ' + mmss(m.duration);
    if (t && t.textContent !== time) t.textContent = time;
    if (bigOpen) syncBigPos();
  }
  function syncBigPos() {
    var m = live && live.media;
    if (!m || !m.duration || seeking) return;
    var pos = mediaPos(m), sk = bigEl.querySelector('[data-seek]'), bt = bigEl.querySelector('[data-bx-pos]');
    if (sk) { sk.value = Math.round(pos); sk.style.setProperty('--p', (pos / m.duration * 100).toFixed(2) + '%'); }
    if (bt) bt.textContent = mmss(pos);
  }
  var mediaBusy = false, mediaHold = null;
  // a live.js written just before the click still shows the old state; keep the optimistic one until the agent agrees
  function holdMedia() {
    var m = live && live.media, h = mediaHold;
    if (!h || !m) return;
    if (Date.now() > h.until || m.title !== h.title || m.status === h.status) { mediaHold = null; return; }
    m.status = h.status; m.position = h.position; m.at = h.at;
  }
  // between two songs the player briefly reports nothing (or "stopped"): keep the last song for a few seconds,
  // so the bar and the open player card (with lyrics) stay put instead of closing
  var lastMedia = null, goneAt = 0;
  function bridgeMedia() {
    var m = live && live.media, gone = !m || !m.title || m.status === 'stopped';
    if (!gone) { lastMedia = m; goneAt = 0; return; }
    if (!lastMedia) return;
    if (!goneAt) goneAt = Date.now();
    if (Date.now() - goneAt < 5000) live.media = lastMedia;
    else lastMedia = null;
  }
  function mediaCmd(a, arg) {
    if (mediaBusy) return;
    mediaBusy = true; setTimeout(function () { mediaBusy = false; }, 350);
    var m = live && live.media;
    if (a === 'toggle' && m) { // feel instant; live.js confirms it a moment later
      if (m.status === 'playing') { m.position = mediaPos(m); m.status = 'paused'; } else { m.status = 'playing'; m.at = new Date().toISOString(); }
      mediaHold = { until: Date.now() + 4000, title: m.title, status: m.status, position: m.position, at: m.at };
      npSig = null; bigSig = null; fullSig = null; renderMedia(); updatePlayback();
    } else if (a === 'seek' && m) { m.position = arg; m.at = new Date().toISOString(); tickMedia(); }
    else if (a === 'shuffle' && m) { m.shuffle = !m.shuffle; bigSig = null; renderBig(); fullSig = null; renderFull(); }
    else if (a === 'repeat' && m) { m.repeat = m.repeat === 'list' ? 'track' : m.repeat === 'track' ? 'none' : 'list'; bigSig = null; renderBig(); fullSig = null; renderFull(); }
    post({type:'musicCommand',action:a,seconds:arg || 0});
  }
  // On the desktop the player is only there while music plays. After a stop it stays a moment, so it can be started again.
  function rest() {
    const m = live.media;
    if (always || arranging || bigOpen || fullOpen || m && m.title && m.status === 'playing') {
      clearTimeout(restTimer); restTimer = 0; fade?.cancel(); fade = null;
      if (!resting) return;
      resting = false; changed();
      if (!REDUCED_M) npEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    } else if (!resting && !restTimer) restTimer = setTimeout(() => {
      if (!REDUCED_M) fade = npEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease-in', fill: 'forwards' });
      restTimer = setTimeout(() => { restTimer = 0; resting = true; changed(); fade?.cancel(); fade = null; }, 400);
    }, 8000);
  }
  function renderMedia() {
    rest();
    var m = live && live.media;
    var show = !!(m && m.title && m.status !== 'stopped');
    npEl.classList.toggle('show', show);
    renderBig(); renderFull();
    if (!show && npSig === 'empty') return;
    if (!show) { npSig = 'empty'; npEl.classList.remove('on'); npEl.innerHTML = '<div class="empty">♫ &nbsp; Waiting for media</div>'; if (bigOpen) setBig(false); if (fullOpen) setFull(false); return; }
    var playing = m.status === 'playing';
    npEl.classList.toggle('on', playing);
    var sig = JSON.stringify([m.title, m.artist, m.app, m.status, m.coverVersion || m.cover, m.canPrev, m.canNext, m.canToggle, m.duration]);
    if (npSig === sig) return;
    npSig = sig;
    var c = APP_COLOR[m.app] || '#f472b6', pos = mediaPos(m);
    npEl.style.setProperty('--c', c);
    npEl.innerHTML =
      '<div class="cv" data-np-full title="' + say('Large cover, full screen', 'Großes Cover, ganzer Bildschirm') + '">' + (m.cover ? '<img src="' + esc(m.cover) + '" alt="">' : '<i class="ph ph-music-notes-simple"></i>') + '<span class="cv-x"><i class="ph ph-arrows-out-simple"></i></span></div>' +
      '<div class="np-i"><div class="np-t" title="' + esc(m.title) + '">' + esc(m.title) + '</div>' +
        '<div class="np-a"><span class="eq"><i></i><i></i><i></i></span><span class="np-s">' + esc([m.artist, m.app].filter(Boolean).join(' · ')) + '</span>' +
        (m.duration ? '<span class="np-tm" data-np-pos>' + mmss(pos) + ' / ' + mmss(m.duration) + '</span>' : '') + '</div></div>' +
      '<div class="np-ctl">' +
        '<button type="button" data-mc="prev" title="' + say('Previous', 'Zurück') + '"' + (m.canPrev ? '' : ' disabled') + '><i class="ph ph-skip-back"></i></button>' +
        '<button type="button" class="main" data-mc="toggle" title="' + (playing ? 'Pause' : say('Play', 'Abspielen')) + '"' + (m.canToggle ? '' : ' disabled') + '><i class="ph ' + (playing ? 'ph-pause' : 'ph-play') + '"></i></button>' +
        '<button type="button" data-mc="next" title="' + say('Next', 'Weiter') + '"' + (m.canNext ? '' : ' disabled') + '><i class="ph ph-skip-forward"></i></button></div>' +
      (m.duration ? '<i class="np-line"><i data-np-fill style="transform:scaleX(' + (pos / m.duration).toFixed(4) + ')"></i></i>' : '');
  }

  function measured(m) {
    const lines = LYR[lyrKey(m)]?.synced;
    return lines?.some(line => line.w) ? lines : null;
  }

  function active() { return enabled && !paused && !document.hidden; }

  function place() {
    if (!bigOpen) return;
    const rect = slot.getBoundingClientRect();
    const w = bigEl.offsetWidth, h = bigEl.offsetHeight;
    const left = Math.max(w/2+12, Math.min(innerWidth-w/2-12, rect.left+rect.width/2));
    const top = rect.top >= h+24 ? rect.top-h-12 : Math.min(innerHeight-h-12,rect.bottom+12);
    bigEl.style.left = left+'px';
    bigEl.style.top = Math.max(12,top)+'px';
  }

  // The page itself may see a lower ratio than the screen really has (render-scale.js).
  const pixelRatio = () => window.arkuzo?.pixelRatio ? arkuzo.pixelRatio() : devicePixelRatio;
  function poll() {
    if (!active()) return;
    const r = bigEl.getBoundingClientRect(), d = pixelRatio();
    post({type:'musicPoll', knownCover:live.media?.coverVersion || 0, expanded:bigOpen, full:fullOpen, lyrics:bigOpen && lyricsOn,
      x:r.x*d,y:r.y*d,w:r.width*d,h:r.height*d});
  }

  // Four steps a second: an endless animation here would redraw the desktop at the full monitor rate while music plays.
  function tickBars(playing) {
    npEl.querySelectorAll('.eq i').forEach(bar => { bar.style.transform = playing && !REDUCED_M ? 'scaleY(' + (.3 + .7 * Math.random()).toFixed(2) + ')' : ''; });
  }

  function updatePlayback() {
    const playing = active() && live.media?.status === 'playing';
    if (playing && !progressTimer) progressTimer = setInterval(() => { tickMedia(); tickBars(true); },250);
    if (!playing) { clearInterval(progressTimer); progressTimer = null; tickBars(false); }
    scheduleLyrics();
    syncVideos();
    if (active()) { tickMedia(); tickLyrics(); }
  }

  function lifecycle() {
    clearInterval(pollTimer);
    host.classList.toggle('music-paused', !active());
    if (active()) { poll(); pollTimer = setInterval(poll,1000); }
    updatePlayback();
  }

  let drag, pressed, plainY, hovered;
  function pointer(m) {
    const d = pixelRatio(), x = m.x/d, y = m.y/d;
    if (fullOpen) fullWake();
    const el = shadow.elementFromPoint(x,y);
    const target = el?.closest('button,.cv');
    if (target !== hovered) {
      hovered?.classList.remove('music-hover');
      target?.classList.add('music-hover');
      hovered = target;
    }
    if (m.phase === 'down') {
      pressed = el?.closest('#np, #npx, #npf') ? el : null;
      if (!pressed && bigOpen) setBig(false);
      drag = pressed?.closest('[data-seek]:enabled');
      plainY = pressed?.closest('.bx-lyr.plain') ? y : null;
    }
    if (drag) {
      const r = drag.getBoundingClientRect();
      drag.value = (x-r.x)/r.width*drag.max;
      drag.dispatchEvent(new Event('input',{bubbles:true}));
      if (m.phase === 'up') drag.dispatchEvent(new Event('change',{bubbles:true}));
    } else if (pressed && plainY != null) {
      pressed.closest('.bx-lyr.plain').scrollTop += plainY-y;
      plainY = y;
    } else if (m.phase === 'up' && pressed && pressed === el) {
      pressed.click();
    }
    if (m.phase === 'up') { drag = pressed = null; plainY = null; }
  }

  window.chrome?.webview?.addEventListener('message', e => {
    const m = e.data;
    if (m?.type === 'arranging') { arranging = !!m.on; rest(); }
    if (!active() || !m) return;
    if (m.type === 'musicLeave') { hovered?.classList.remove('music-hover'); hovered = null; }
    if (m.type === 'musicCancel') { seeking = false; pressed = drag = null; }
    if (m.type === 'musicDismiss') { seeking = false; pressed = drag = null; setBig(false); }
    if (m.type === 'musicPointer') pointer(m);
    if (m.type === 'musicKey') {
      if (m.key === 'Escape') { if (fullOpen) setFull(false); else setBig(false); }
      if (m.key === ' ' && fullOpen) { mediaCmd('toggle'); fullWake(); }
    }
    if (m.type !== 'musicState') return;
    if (m.media?.spotify && !/^https:\/\/open\.spotify\.com\/track\/[A-Za-z0-9]+$/.test(m.media.spotify.url)) delete m.media.spotify.url;
    if (m.media?.coverVersion && m.media.coverVersion === live.media?.coverVersion && !m.media.cover) {
      m.media.cover = live.media.cover;
    }
    live.media = m.media;
    for (const cache of [LYR, HIRES, MV]) {
      const keys = Object.keys(cache);
      if (keys.length > 32) delete cache[keys[0]];
    }
    if (m.media && m.lines?.length) {
      LYR[lyrKey(m.media)] = {state:'ok',synced:m.lines,local:true};
      bigSig = null;
      lyrIdx = -2;
    }
    bridgeMedia(); holdMedia(); renderMedia(); updatePlayback();
  });
  document.addEventListener('visibilitychange', lifecycle);
  window.arkuzo?.onPause(value => { paused = value; lifecycle(); });
  renderMedia();
  return {place, media: () => live.media, resting: () => resting, configure(cfg) {
    always = !!cfg.musicAlways;
    rest();
    if (german !== (cfg.language === 'de')) {
      german = !german;
      npEl.setAttribute('aria-label', say('Now playing', 'Läuft gerade'));
      npSig = bigSig = fullSig = null;
      renderMedia();
    }
    if (mvOn !== !!cfg.musicVideo) {
      mvOn = !!cfg.musicVideo;
      bigSig = fullSig = null;
      renderMedia();
    }
    enabled = !!cfg.showMusic;
    if (!enabled) { setBig(false); setFull(false); }
    lifecycle();
  }};
};

/* Arkuzo Universal Desktop Widgets Overlay (Shadow DOM)
   Provides optional Clock, PC Statistics, Weather Statistics, and AI Agents on ALL wallpapers
   with 10 distinct visual styles, custom edge charms/frames, native vector scaling (--s),
   free mouse-drag positioning, automatic resolution autofit, and bounds reporting. */
(function () {
  'use strict';
  if (window.__arkuzoOverlayMounted) return;
  window.__arkuzoOverlayMounted = true;

  var STYLE_SLUGS = {
    'Obsidian Glass': 'obsidian-glass',
    'Dark Gothic': 'dark-gothic',
    'Kawaii Pastel': 'kawaii-pastel',
    'Soft Cloud': 'soft-cloud',
    'Cyberpunk HUD': 'cyberpunk-hud',
    'CRT Terminal': 'crt-terminal',
    'Frutiger Aero': 'frutiger-aero',
    'Y2K Chrome': 'y2k-chrome',
    'Neo-Brutalist': 'neo-brutalist',
    'Retro 95': 'retro-95'
  };

  function widgetAssetUrl(file) {
    var h = (window.location && window.location.hostname) || '';
    if (h.indexOf('arkuzo') >= 0 || (window.chrome && window.chrome.webview)) {
      return '/app/ui/widgets/' + file;
    }
    return '/ui/widgets/' + file;
  }

  // Register local faces without fetching Google CSS on every monitor.
  // FontFaceSet requests a file only when a visible widget uses that face.
  function registerWidgetFonts() {
    [
      ['Plus Jakarta Sans', 'plus-jakarta-sans', '300 700'],
      ['Arkuzo Grotesk', 'space-grotesk', '300 700'],
      ['Arkuzo Chrome', 'chakra-petch', '700'],
      ['Arkuzo Fraktur', 'unifrakturmaguntia', '400']
    ].forEach(function (face) {
      document.fonts.add(new FontFace(face[0], 'url("' + widgetAssetUrl(face[1] + '.woff2') + '")',
        { weight: face[2], display: 'swap' }));
    });
  }

  var OVERLAY_CSS = [
    ':host { all: initial; position: fixed; inset: 0; pointer-events: none; z-index: 2147483647; font-family: "Plus Jakarta Sans", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif; color: #f3f7ff; -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; }',
    '* { box-sizing: border-box; }',
    '[hidden] { display: none !important; }',
    '.ov-slot { position: fixed; top: 0; left: 0; width: max-content; pointer-events: none; contain: layout style; --s: 1; }',

    /* Card Wrapper & Clipped Surface */
    '.ov-card { position: relative; overflow: visible; color: #f3f7ff; }',
    '.ov-card-surface { position: relative; overflow: hidden; border-radius: calc(16px * var(--s)); background: rgba(11, 15, 24, var(--glass-a, 0.74)); border: 1px solid rgba(255, 255, 255, 0.14); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 calc(18px * var(--s)) calc(46px * var(--s)) rgba(0, 0, 0, 0.48); }',
    '.ov-card-surface::before { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1; background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, transparent 45%); }',

    /* Clock */
    '.ov-clock { position: relative; padding: calc(6px * var(--s)) calc(10px * var(--s)); text-shadow: 0 calc(4px * var(--s)) calc(26px * var(--s)) rgba(0, 0, 0, 0.58); white-space: nowrap; }',
    '.ov-clock-time { font-size: calc(62px * var(--s)); font-weight: 200; letter-spacing: -0.02em; line-height: 0.98; font-variant-numeric: tabular-nums; color: rgba(255, 255, 255, 0.96); }',
    '.ov-clock-date { margin-top: calc(6px * var(--s)); font-size: calc(13px * var(--s)); font-weight: 400; letter-spacing: 0.11em; text-transform: uppercase; color: rgba(218, 230, 248, 0.78); }',

    /* PC Statistics Card */
    '.ov-pc { width: calc(316px * var(--s)); }',
    '.ov-pc .ov-card-surface { padding: calc(15px * var(--s)) calc(16px * var(--s)); }',
    '.pc-head { display: flex; align-items: center; justify-content: space-between; gap: calc(10px * var(--s)); margin-bottom: calc(11px * var(--s)); position: relative; z-index: 2; }',
    '.pc-title-wrap { min-width: 0; }',
    '.pc-title { font-size: calc(13px * var(--s)); font-weight: 600; color: #f8fbff; letter-spacing: 0.01em; }',
    '.pc-sub { font-size: calc(11px * var(--s)); color: rgba(176, 192, 218, 0.75); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: calc(1px * var(--s)); }',

    '.pc-body { position: relative; z-index: 2; }',
    '.kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: calc(8px * var(--s)); }',
    '.kpi { padding: calc(9px * var(--s)) calc(10px * var(--s)); border-radius: calc(11px * var(--s)); background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.06); }',
    '.lbl { display: flex; align-items: center; gap: calc(5px * var(--s)); font-size: calc(10px * var(--s)); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(182, 198, 224, 0.72); }',
    '.dot { width: calc(5px * var(--s)); height: calc(5px * var(--s)); border-radius: 50%; background: var(--c, #38bdf8); }',
    '.val { white-space: nowrap; margin-top: calc(3px * var(--s)); font-size: calc(18px * var(--s)); font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1.15; color: #f8fbff; }',
    '.val small { font-size: calc(11px * var(--s)); font-weight: 500; color: rgba(200, 215, 235, 0.72); margin-left: calc(1px * var(--s)); }',
    '.sub { margin-top: calc(2px * var(--s)); font-size: calc(10.5px * var(--s)); color: rgba(168, 184, 208, 0.72); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.spark { display: block; width: 100%; height: calc(18px * var(--s)); margin-top: calc(5px * var(--s)); }',
    '.meter { height: max(2px, calc(4px * var(--s))); border-radius: 999px; background: rgba(255, 255, 255, 0.08); overflow: hidden; margin-top: calc(7px * var(--s)); }',
    '.meter > i { display: block; height: 100%; border-radius: 999px; background: var(--c, #38bdf8); }',

    '.disks { margin-top: calc(10px * var(--s)); padding-top: calc(9px * var(--s)); border-top: 1px solid rgba(255, 255, 255, 0.08); display: grid; grid-template-columns: auto 1fr auto; gap: calc(6px * var(--s)) calc(8px * var(--s)); }',
    '.disk-row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; font-size: calc(10.5px * var(--s)); color: rgba(198, 212, 232, 0.85); font-variant-numeric: tabular-nums; }',
    '.disk-row .meter { margin-top: 0; } .disk-row > :last-child { text-align: right; }',

    '.procs { margin-top: calc(10px * var(--s)); padding-top: calc(9px * var(--s)); border-top: 1px solid rgba(255, 255, 255, 0.08); display: grid; grid-template-columns: 1fr auto auto; gap: calc(4px * var(--s)) calc(10px * var(--s)); }',
    '.procs-hdr { grid-column: 1 / -1; font-size: calc(10px * var(--s)); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(168, 184, 208, 0.65); margin-bottom: calc(1px * var(--s)); }',
    '.proc-row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; text-align: right; font-size: calc(11px * var(--s)); color: rgba(214, 226, 245, 0.86); font-variant-numeric: tabular-nums; }',
    '.proc-name { text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.proc-mem { color: rgba(168, 184, 208, 0.72); }',

    /* Weather Statistics Card */
    '.ov-weather { width: calc(274px * var(--s)); }',
    '.ov-weather .ov-card-surface { padding: calc(15px * var(--s)) calc(17px * var(--s)); }',
    '.w-top { display: flex; align-items: center; gap: calc(13px * var(--s)); position: relative; z-index: 2; }',
    '.w-icon { width: calc(44px * var(--s)); height: calc(44px * var(--s)); flex: none; display: grid; place-items: center; }',
    '.w-icon svg { width: calc(42px * var(--s)); height: calc(42px * var(--s)); filter: drop-shadow(0 calc(3px * var(--s)) calc(10px * var(--s)) rgba(0, 0, 0, 0.35)); }',
    '.w-temp { font-size: calc(30px * var(--s)); font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }',
    '.w-cond { margin-top: calc(3px * var(--s)); font-size: calc(12px * var(--s)); color: rgba(216, 228, 248, 0.85); }',
    '.w-loc { font-size: calc(11.5px * var(--s)); font-weight: 500; color: rgba(203, 218, 240, 0.82); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.w-stats { position: relative; z-index: 2; margin-top: calc(10px * var(--s)); display: grid; grid-template-columns: repeat(3, 1fr); gap: calc(8px * var(--s)); }',
    '.w-stat span { display: block; font-size: calc(10px * var(--s)); text-transform: uppercase; letter-spacing: 0.06em; color: rgba(168, 184, 208, 0.70); }',
    '.w-stat b { display: block; margin-top: calc(2px * var(--s)); font-size: calc(12px * var(--s)); font-weight: 600; font-variant-numeric: tabular-nums; }',

    '.w-range > * { display: block; } .w-hours { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(5, 1fr); text-align: center; font-variant-numeric: tabular-nums; }',
    '.w-hour { display: grid; justify-items: center; align-content: start; font-size: calc(11px * var(--s)); line-height: 1.3; }',
    '.w-hour b { font-size: calc(12.5px * var(--s)); font-weight: 600; } .w-hour small { font-size: 1em; }',
    '.w-ico { width: calc(24px * var(--s)); height: calc(24px * var(--s)); margin: calc(2px * var(--s)) 0; } .w-ico svg { display: block; width: 100%; height: 100%; }',
    '.ov-weather .w-stat { font-size: calc(11px * var(--s)); } .ov-weather .w-stat > * { display: inline; margin: 0; font-size: 1em; } .ov-weather .w-stat b { margin-left: .35em; }',

    /* Profile switcher: the profile buttons of the Widgets page (.wg-prof in style.css) in the colors of each look */
    ':host([data-style="obsidian-glass"]) .ov-profiles { width: calc(240px * var(--s)); }',
    '.ov-profiles .ag-body { display: flex; flex-wrap: wrap; gap: calc(6px * var(--s)) !important; padding-top: calc(4px * var(--s)); }',
    ':host(:is([data-style="neo-brutalist"], [data-style="retro-95"])) .ov-profiles .ag-body { padding: calc(10px * var(--s)); }',
    '.pf-row { pointer-events: auto; cursor: pointer; max-width: 100%; box-sizing: border-box; padding: calc(7px * var(--s)) calc(12px * var(--s)); border-radius: calc(7px * var(--s)); background: linear-gradient(oklch(1 0 0 / .055), oklch(1 0 0 / 0)) color-mix(in srgb, currentColor 14%, transparent); box-shadow: inset 0 1px 0 oklch(1 0 0 / .13), inset 0 -1px 0 rgb(0 0 0 / .22), 0 1px 2px rgb(0 0 0 / .35); }',
    '.pf-row span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(13px * var(--s)); line-height: calc(18px * var(--s)); font-weight: 500; }',
    '.pf-row.hover { background-color: color-mix(in srgb, currentColor 26%, transparent); }',
    '.pf-row.current { background-color: var(--accent, currentColor); }',
    // Dark letters on a light button and light ones on a dark button
    '.pf-row.current span { color: oklch(from var(--accent, currentColor) clamp(.2, (.62 - l) * 1000, 1) 0 0); font-weight: 600; text-shadow: none; }',

    /* AI Agents Card */
    '.ov-agents { width: calc(298px * var(--s)); }',
    '.ov-agents .ov-card-surface { padding: calc(15px * var(--s)) calc(16px * var(--s)); }',
    '.ag-head { display: flex; align-items: center; justify-content: space-between; gap: calc(10px * var(--s)); margin-bottom: calc(10px * var(--s)); position: relative; z-index: 2; }',
    '.ag-title { font-size: calc(13px * var(--s)); font-weight: 600; letter-spacing: 0.01em; }',
    '.ag-sub { font-size: calc(10.5px * var(--s)); color: rgba(176, 192, 218, 0.72); margin-top: calc(1px * var(--s)); }',
    '.ag-pill { display: inline-flex; align-items: center; gap: calc(6px * var(--s)); padding: calc(3px * var(--s)) calc(9px * var(--s)); border-radius: 999px; background: rgba(56, 189, 248, 0.13); border: 1px solid rgba(56, 189, 248, 0.28); font-size: calc(10.5px * var(--s)); font-weight: 600; color: #bae6fd; flex: none; }',
    '.ag-body { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1fr); gap: calc(7px * var(--s)); }',
    '.ag-row { display: flex; align-items: center; justify-content: space-between; gap: calc(8px * var(--s)); padding: calc(8px * var(--s)) calc(10px * var(--s)); border-radius: calc(11px * var(--s)); background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.07); }',
    '.ag-left { display: flex; align-items: center; gap: calc(8px * var(--s)); min-width: 0; }',
    '.ag-dot { width: calc(7px * var(--s)); height: calc(7px * var(--s)); border-radius: 50%; flex: none; background: #34d399; box-shadow: 0 0 calc(8px * var(--s)) rgba(52, 211, 153, 0.8); }',
    '.ag-dot.working { background: #38bdf8; box-shadow: 0 0 calc(9px * var(--s)) #38bdf8; }',
    '.ag-name-wrap { min-width: 0; }',
    '.ag-name { font-size: calc(12px * var(--s)); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: calc(5px * var(--s)); }',
    '.ag-name em { font-style: normal; min-width: 0; overflow: hidden; text-overflow: ellipsis; }',
    '.ag-subtag { flex: none; font-size: calc(9.5px * var(--s)); padding: calc(1px * var(--s)) calc(5px * var(--s)); border-radius: 999px; background: rgba(255, 255, 255, 0.08); color: rgba(203, 218, 240, 0.82); font-weight: 500; }',
    '.ag-status { font-size: calc(10px * var(--s)); color: rgba(168, 184, 208, 0.72); margin-top: calc(1px * var(--s)); }',
    '.ag-right { text-align: right; font-variant-numeric: tabular-nums; flex: none; }',
    '.ag-cpu { font-size: calc(12px * var(--s)); font-weight: 600; }',
    '.ag-mem { font-size: calc(10px * var(--s)); color: rgba(168, 184, 208, 0.72); }',
    '.ag-empty { padding: calc(12px * var(--s)) calc(10px * var(--s)); text-align: center; font-size: calc(11.5px * var(--s)); color: rgba(176, 192, 218, 0.72); border-radius: calc(11px * var(--s)); background: rgba(255, 255, 255, 0.025); border: 1px dashed rgba(255, 255, 255, 0.10); }',

    /* Graphics card */
    '.ov-gpu { width: calc(274px * var(--s)); }',
    '.ov-gpu .ov-card-surface { padding: calc(15px * var(--s)) calc(17px * var(--s)); }',
    '.gpu-head { position: relative; z-index: 2; margin-bottom: calc(8px * var(--s)); }',
    '.gpu-title { font-size: calc(13px * var(--s)); font-weight: 600; letter-spacing: 0.01em; }',
    '.gpu-sub { font-size: calc(11px * var(--s)); color: rgba(176, 192, 218, 0.75); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: calc(1px * var(--s)); }',
    '.gpu-body { position: relative; z-index: 2; }',
    '.gpu-main { display: grid; grid-template-columns: auto 1fr; gap: calc(14px * var(--s)); align-items: center; }',
    '.gpu-dial { font-variant-numeric: tabular-nums; line-height: 1; white-space: nowrap; }',
    '.gpu-dial b { font-size: calc(34px * var(--s)); font-weight: 600; letter-spacing: -0.02em; }',
    '.gpu-dial small { font-size: calc(14px * var(--s)); color: rgba(200, 215, 235, 0.72); }',
    '.gpu-main .spark { height: calc(34px * var(--s)); margin: 0; }',
    '.gpu-mem { margin-top: calc(10px * var(--s)); display: grid; grid-template-columns: 1fr auto; font-size: calc(11px * var(--s)); color: rgba(198, 212, 232, 0.85); }',
    '.gpu-mem b { color: #f8fbff; font-weight: 600; font-variant-numeric: tabular-nums; } .gpu-mem small, .gpu-stats small { font-weight: 500; opacity: 0.7; font-size: 0.86em; }',
    '.gpu-mem .meter { grid-column: 1 / -1; margin-top: calc(5px * var(--s)); }',
    '.gpu-stats { grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }',

    /* A widget pulled into its own shape (fitShape below): --bx and --by are the box, .wide, .xwide and .thin the arrangement that fills it best. */
    '.ov-fr { display: none; }',
    '.ov-slot.sized .ov-card { width: calc(var(--bx) * 1px * var(--s)); }',
    '.ov-slot.sized .ov-card .ov-card-surface { display: flex; flex-direction: column; min-height: calc(var(--by) * 1px * var(--s)) !important; }',
    '.ov-slot.sized.measure .ov-card .ov-card-surface { min-height: 0 !important; }',
    '.sized { .pc-body, .gpu-body, .ag-body { flex: 1 1 auto; } .pc-body, .gpu-body { display: flex; flex-direction: column; justify-content: space-between; } .gpu-body:empty { display: none; }',
    '  .kpis { flex: 1 1 auto; align-content: space-evenly; } .gpu-main { flex: 1 1 auto; } .w-top { flex: 1 1 auto; } .ag-body { align-content: start; } .w-side { align-self: center; } .pf-row { flex: 1 1 auto; display: grid; align-content: center; text-align: center; max-height: calc(110px * var(--s)); } .ov-profiles .ag-body { align-content: stretch; } .ov-clock .ov-card-surface { justify-content: center; } }',
    ':host([data-style="obsidian-glass"]) .sized { .kpis { align-content: stretch; } .kpi { grid-template-rows: 1fr 1fr; .lbl { align-self: end; } .sub { align-self: start; } } .kpi .spark { align-self: stretch; height: auto; min-height: calc(26px * var(--s)); max-height: calc(64px * var(--s)); margin: auto 0; } .gpu-main .spark { align-self: stretch; height: auto; min-height: calc(42px * var(--s)); } }',
    '.ov-slot.sized:is(.wide, .xwide) {',
    '  .pc-body { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); column-gap: calc(26px * var(--s)); align-content: stretch; }',
    '  .pc-body .kpis { grid-row: 1 / 3; } .pc-body .kpis:only-child { grid-column: 1 / -1; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: calc(26px * var(--s)); }',
    '  .pc-body > :is(.disks, .procs) { grid-column: 2; border-top: 0; margin-top: 0; align-self: center; } .pc-body > .disks:last-child, .pc-body > .procs:nth-child(2) { grid-row: 1 / 3; }',
    '  .gpu-body { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); column-gap: calc(26px * var(--s)); align-items: center; } .gpu-main { grid-row: 1 / 3; align-self: stretch; } .gpu-main:only-child { grid-column: 1 / -1; } .gpu-mem { align-self: end; margin-top: 0; }',
    '  .ov-weather .ov-card-surface { flex-direction: row; align-items: center; column-gap: calc(26px * var(--s)); } .w-top { flex: 1 1 0; min-width: 0; } .w-hours { flex: 1 1 0; min-width: 0; margin: 0; }',
    '  .ov-agents:not(.ov-profiles) .ag-body:has(.ag-row + .ag-row) { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: calc(26px * var(--s)); .ag-row:nth-child(2) { border-top: 0; padding-top: 0; } }',
    '}',
    '.ov-slot.sized.xwide .pc-body:has(.disks):has(.procs) { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1.1fr); .kpis { grid-row: 1; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: calc(26px * var(--s)); } .disks { grid-area: 1 / 2; } .procs { grid-area: 1 / 3; } }',
    ':host([data-style="obsidian-glass"]) .sized:is(.wide, .xwide) .kpi { grid-template-columns: minmax(max-content, 1fr) minmax(0, calc(68px * var(--s))) auto; } :host([data-style="obsidian-glass"]) .sized.xwide .kpi:nth-child(2), :host([data-style="obsidian-glass"]) .sized.wide .kpis:only-child .kpi:nth-child(2) { border-top-color: transparent; }',
    '.ov-slot.sized.thin {',
    '  .kpis, .gpu-main { grid-template-columns: minmax(0, 1fr); } .pc-sub, .gpu-sub { flex-basis: 100%; } .ag-head { flex-wrap: wrap; }',
    '  .w-top { flex-direction: column; align-items: flex-start; justify-content: space-evenly; > div:nth-child(2) { flex: none; width: 100%; } } .w-side { align-self: auto; text-align: left; } .w-range { justify-content: flex-start; }',
    '  .w-hours { grid-template-columns: repeat(3, 1fr); } .w-hour:nth-child(n + 4 of .w-hour), .w-curve { display: none; } .w-hour b { height: auto; padding: 0; }',
    '  .proc-mem { display: none; } .disks { grid-template-columns: auto minmax(0, 1fr); .disk-row > :last-child { grid-column: 1 / -1; text-align: left; } }',
    '}',
    ':host([data-style="obsidian-glass"]) .sized.thin .kpi { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto auto minmax(calc(26px * var(--s)), 1fr); .val { grid-area: 1 / 2 / 3 / 3; } .spark, .meter { grid-area: 3 / 1 / 4 / 3; margin: calc(6px * var(--s)) 0 0; } .meter { align-self: start; } }',

    /* Clocks without a card: the letters fill the box. */
    '.sized > .cf, .sized > .ov-clock:not(.ov-card) { box-sizing: border-box; width: calc(var(--bx) * 1px * var(--s)); min-height: calc(var(--by) * 1px * var(--s)); display: flex; flex-direction: column; justify-content: center; }',
    '.sized.measure > .cf, .sized.measure > .ov-clock:not(.ov-card) { width: max-content; min-height: 0; }',
    '.sized > .ov-clock:not(.ov-card) { &[style*="right"] { align-items: flex-end; } &[style*="center"] { align-items: center; } }',
    '.sized.row > .ov-clock:not(.ov-card) { flex-direction: row; align-items: center; justify-content: flex-start; gap: calc(18px * var(--s)); &[style*="right"] { justify-content: flex-end; } &[style*="center"] { justify-content: center; } .ov-clock-date { width: min-content; min-width: 4.8em; text-align: left; white-space: normal; font-size: calc(20px * var(--s)); line-height: 1.2; } }',
    '.sized.tower > .ov-clock:not(.ov-card) .ov-clock-time { display: grid; line-height: .86; justify-items: inherit; i { display: none; } }',
    '.sized.row > .cf { flex-direction: row; align-items: center; justify-content: flex-start; gap: 1.8em; &[data-align="right"] { justify-content: flex-end; } &[data-align="center"] { justify-content: center; } .cf-d { align-self: center; width: min-content; margin: 0; font-size: 2em; line-height: 1.25; white-space: normal; text-align: left; } &:not(.cf-words) .cf-t { flex-direction: row; } }',
    '.sized.tower > .cf:not(.cf-stack, .cf-words, .cf-ring) .cf-t { flex-direction: column; align-items: inherit; gap: .14em; text-box: normal; > i { display: none; } > b { text-box: trim-both cap alphabetic; } }',
    '.sized > :is(.cf-dial, .cf-ring) { align-items: center; }',

    /* Music: a bar, a card with a large cover, or a poster with the cover on top */
    ':host .ov-slot.sized #np { width: calc(var(--bx) * 1px) !important; height: calc(var(--by) * 1px) !important; }',
    ':host .ov-slot.sized:is(.card, .poster) #np { padding: var(--lp, 16px) !important; gap: 0 16px !important; align-items: center !important;',
    '  .np-i { transform: none !important; align-self: center; gap: 4px !important; } .np-t { font-size: 17px !important; line-height: 1.25 !important; } .np-a { font-size: 13px !important; line-height: 1.4 !important; } .eq { height: 12px; }',
    '  .np-line { position: relative !important; inset: auto !important; grid-column: auto !important; width: 100%; height: 4px; } .np-ctl { justify-content: center; gap: 10px !important; }',
    '  .np-ctl button { width: 36px !important; height: 36px !important; } .np-ctl button.main { width: 46px !important; height: 46px !important; } }',
    ':host .ov-slot.sized.card #np { grid-template: "c i" minmax(0, 1fr) "c l" auto "c t" auto / auto minmax(0, 1fr) !important; .cv { grid-area: c; width: auto !important; height: 100% !important; aspect-ratio: 1; min-height: 0; } .np-i { grid-area: i; } .np-line { grid-area: l !important; } .np-ctl { grid-area: t; margin-top: 8px; } }',
    ':host .ov-slot.sized.poster #np { grid-template: "c" minmax(0, 1fr) "i" auto "l" auto "t" auto / minmax(0, 1fr) !important; .cv { grid-area: c; width: auto !important; height: 100% !important; max-width: 100%; aspect-ratio: 1; min-height: 0; justify-self: center; } .np-i { grid-area: i; width: 100%; margin: 12px 0 8px; } .np-line { grid-area: l !important; } .np-ctl { grid-area: t; margin-top: 10px; } }',

    '.ov-winbar, .gpu-body:empty { display: none; }',
    '.spark .now, .w-curve { display: none; }',
    ':host([data-style="obsidian-glass"]) .ov-clock .ov-card-surface { display: contents; }',
    ':host([data-style="obsidian-glass"]) .ov-clock .ov-card-surface::before { content:none; }',

    /* One layout for every look: name left, detail right, no boxes inside a card, what changes over time is a line. */
    ':host([data-style]) {',
    '  .pc-title-wrap, .gpu-head { display: flex; flex-wrap: wrap; flex: 1; align-items: baseline; justify-content: space-between; gap: calc(12px * var(--s)); }',
    '  .pc-head, .ag-head, .gpu-head { margin-bottom: calc(6px * var(--s)); }',
    '  .pc-title, .gpu-title, .ag-title { flex: none; }',
    '  .pc-sub, .gpu-sub, .ag-pill { margin: 0; font-size: calc(12px * var(--s)); font-weight: 500; color: var(--soft); }',
    '  :is(.val, .gpu-dial, .gpu-mem, .gpu-stats) small { color: var(--soft); opacity: 1; font-size: calc(12px * var(--s)); font-weight: 500; }',
    '  .spark { overflow: visible; .now { display: inline; stroke: var(--accent); } }',
    '  :is(.disk-row, .proc-row) { font-size: calc(12px * var(--s)); color: var(--ink); } .proc-mem, .disk-row > :last-child { color: var(--soft); }',
    '  .procs-hdr { font-size: calc(12px * var(--s)); font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--soft); }',
    '  .gpu-main { gap: calc(16px * var(--s)); } .gpu-dial b { font-size: calc(44px * var(--s)); letter-spacing: -.045em; } .gpu-dial small { font-size: calc(16px * var(--s)); }',
    '  .gpu-main .spark { height: calc(42px * var(--s)); }',
    '  .gpu-mem { font-size: calc(12px * var(--s)); color: var(--soft); b { color: var(--ink); } }',
    '  .gpu-stats { margin-top: calc(12px * var(--s)); .w-stat + .w-stat { padding-left: calc(12px * var(--s)); border-left: 1px solid var(--line); }',
    '    span { font-size: calc(11px * var(--s)); letter-spacing: 0; text-transform: none; color: var(--soft); } b { margin-top: 0; font-size: calc(14px * var(--s)); } }',
    '  .w-top { min-height: calc(62px * var(--s)); gap: calc(10px * var(--s)); > div:nth-child(2) { flex: 1; min-width: 0; } }',
    '  .w-icon, .w-icon svg { width: calc(48px * var(--s)); height: calc(48px * var(--s)); filter: none; } .w-icon { margin-left: calc(-4px * var(--s)); }',
    '  .w-temp { font-size: calc(34px * var(--s)); letter-spacing: -.045em; } .w-cond { font-size: calc(12.5px * var(--s)); font-weight: 600; color: var(--ink); } .w-loc { font-size: calc(12px * var(--s)); font-weight: 400; color: var(--soft); }',
    '  .w-side { flex: none; align-self: flex-start; text-align: right; font-size: calc(11px * var(--s)); line-height: calc(15px * var(--s)); }',
    '  .w-range { display: flex; justify-content: flex-end; gap: calc(7px * var(--s)); font-size: calc(12px * var(--s)); line-height: calc(17px * var(--s)); b { font-weight: 600; } span { color: var(--soft); } }',
    '  .ov-weather .w-stats { display: block; margin: 0; .w-stat span { letter-spacing: 0; text-transform: none; color: var(--soft); } b { font-weight: 600; } }',
    '  .w-hours { --ico: 24px; margin: calc(12px * var(--s)) calc(-6px * var(--s)) 0; } .w-ico { width: calc(var(--ico) * var(--s)); height: calc(var(--ico) * var(--s)); }',
    '  .w-curve { display: block; position: absolute; left: 0; top: calc((var(--ico) + 7px) * var(--s)); width: 100%; height: calc(16px * var(--s)); overflow: visible; polyline { fill: none; stroke: var(--accent); stroke-width: 1.75; stroke-linejoin: round; } path { stroke: var(--accent); } }',
    '  .w-hour b { order: -1; height: calc(43px * var(--s)); padding-top: calc((8px + (1 - var(--t)) * 16px) * var(--s)); } .w-hour span, .w-hour small { color: var(--soft); } .w-hour .w-ico { order: -1; }',
    '  .ag-sub { display: none; } .ag-pill { padding: 0; border: 0; background: none; } .ag-body { gap: 0; }',
    '  .ag-row { padding: calc(9px * var(--s)) 0; border: 0; border-top: 1px solid var(--line); border-radius: 0; background: none; } .ag-row:first-child { border-top: 0; } .ag-row:last-child { padding-bottom: 0; }',
    '  .ag-dot { width: calc(9px * var(--s)); height: calc(9px * var(--s)); background: none; border: calc(1.5px * var(--s)) solid var(--soft); box-shadow: none; } .ag-dot.working { background: var(--accent); border-color: var(--accent); }',
    '  .ag-left { gap: calc(11px * var(--s)); } .ag-name, .ag-cpu { font-size: calc(13px * var(--s)); } .ag-status, .ag-mem, .ag-subtag { font-size: calc(11px * var(--s)); color: var(--soft); } .ag-subtag { padding: 0; background: none; }',
    '  .ag-empty { padding: calc(6px * var(--s)) 0 0; border: 0; background: none; text-align: left; font-size: calc(12px * var(--s)); color: var(--soft); }',
    '}',

    /* Obsidian Glass: black glass lit by the wallpaper. No boxes inside a card; what changes over time is a line. */
    ':host([data-style="obsidian-glass"]) {',
    '  --ink: oklch(0.97 calc(0.01 * var(--tint, 0)) var(--hue, 250)); --soft: oklch(0.88 calc(0.022 * var(--tint, 0)) var(--hue, 250));',
    '  --accent: oklch(0.86 calc(0.12 * var(--tint, 0)) var(--hue, 250)); --line: oklch(0.95 calc(0.03 * var(--tint, 0)) var(--hue, 250) / .13);',
    '  --glass: oklch(0.17 calc(0.028 * var(--tint, 0)) var(--hue, 250) / var(--glass-a, .74)); --lift: calc((1 - var(--glass-a, .74)) * .9);',
    '  /* The clearer the glass, the more it darkens what lies behind, so the text stays readable. */ --dim-back: calc(.45 + .55 * var(--glass-a, .74));',
    '  .ov-card-surface, #np { color: var(--ink); background: var(--glass); border: 0; border-radius: calc(20px * var(--s)); backdrop-filter: blur(20px) saturate(1.5) brightness(var(--dim-back)); -webkit-backdrop-filter: blur(20px) saturate(1.5) brightness(var(--dim-back));',
    '    text-shadow: 0 1px 2px rgb(0 0 0 / var(--lift)); box-shadow: inset 0 0 0 1px oklch(1 0 0 / .09), inset 0 1px 0 oklch(1 0 0 / .2), 0 calc(10px * var(--s)) calc(30px * var(--s)) rgb(0 0 0 / .32); }',
    '  .ov-card-surface::before { content: none; }',
    '  .ov-card-surface { padding: calc(16px * var(--s)) calc(18px * var(--s)); }',

    '  .ov-clock { padding-top: calc(13px * var(--s)); text-shadow: 0 0 calc(4px * var(--s)) rgb(0 0 0 / .55), 0 calc(1px * var(--s)) calc(18px * var(--s)) rgb(0 0 0 / .6); }',
    '  .ov-clock-time { font-size: calc(76px * var(--s)); font-weight: 500; letter-spacing: -0.05em; line-height: 1; font-variant-numeric: normal; color: #fff; i { font-style: normal; margin: 0 .03em; position: relative; top: -.06em; } }',
    '  .ov-clock-date { margin-top: 0; font-size: calc(16px * var(--s)); font-weight: 600; letter-spacing: 0; text-transform: none; color: #fff; }',

    '  .pc-title, .gpu-title, .ag-title { flex: none; font-size: calc(14px * var(--s)); letter-spacing: 0; color: var(--ink); }',
    '  .spark { overflow: visible; margin: 0; polyline { stroke: var(--accent); stroke-width: 1.75; stroke-linejoin: round; } polygon { fill: var(--accent); fill-opacity: .13; } .now { display: inline; stroke: var(--accent); } }',
    '  .meter { background: var(--line); i { background: var(--accent); } }',

    '  .kpis { grid-template-columns: minmax(0, 1fr); gap: 0; }',
    '  .kpi { display: grid; grid-template-columns: minmax(0, 1fr) calc(68px * var(--s)) calc(101px * var(--s)); align-items: center; column-gap: calc(8px * var(--s)); padding: calc(9px * var(--s)) 0; border: 0; border-top: 1px solid var(--line); border-radius: 0; background: none; }',
    '  .kpi:first-child { border-top: 0; }',
    '  .lbl { grid-area: 1 / 1; font-size: calc(13px * var(--s)); letter-spacing: 0; text-transform: none; color: var(--ink); .dot { display: none; } }',
    '  .sub { grid-area: 2 / 1; margin: 0; font-size: calc(11px * var(--s)); color: var(--soft); }',
    '  .kpi :is(.spark, .meter) { grid-area: 1 / 2 / 3 / 3; margin: 0; } .kpi .spark { height: calc(26px * var(--s)); }',
    '  .val { grid-area: 1 / 3 / 3 / 4; margin: 0; text-align: right; font-size: calc(19px * var(--s)); letter-spacing: -.02em; color: var(--ink); small { letter-spacing: 0; margin-left: calc(2px * var(--s)); } }',
    '  :is(.disks, .procs) { margin-top: 0; padding: calc(9px * var(--s)) 0 0; border-color: var(--line); } .disks + .procs { margin-top: calc(9px * var(--s)); }',




    '  :is(#np, #npx, #npf) { --font: "Plus Jakarta Sans", "Segoe UI", sans-serif; --font-display: var(--font); --muted: var(--soft); --dim: var(--soft); }',
    '  #np { border-radius: 20px; height: 62px; .np-t { font-size: 14px; } .np-a { font-size: 12px; } .np-tm { font-size: 11.5px; opacity: 1; } .cv { border-radius: 12px; }',
    '    .np-line { left: 20px; right: 20px; background: var(--line); } .np-line > i { background: var(--accent); box-shadow: none; } .eq i { background: var(--accent); } }',
    '}'
  ].join('\n');

  var SVG_ICONS = {
    'clear-day': '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="9.5" fill="#FDE047"/><g stroke="#FDE047" stroke-width="2.4" stroke-linecap="round"><path d="M24 6v4.5M24 37.5V42M6 24h4.5M37.5 24H42M11.3 11.3l3.2 3.2M33.5 33.5l3.2 3.2M36.7 11.3l-3.2 3.2M14.5 33.5l-3.2 3.2"/></g></svg>',
    'clear-night': '<svg viewBox="0 0 48 48" fill="none"><path d="M31.5 30.8A13.5 13.5 0 0 1 17.2 16.5a13.6 13.6 0 0 1 1.6-6.4 14 14 0 1 0 19.1 19.1 13.6 13.6 0 0 1-6.4 1.6Z" fill="#E2E8F0"/><circle cx="34" cy="12" r="1.8" fill="#BAE6FD"/><circle cx="38" cy="18" r="1.2" fill="#BAE6FD"/></svg>',
    'partly-cloudy': '<svg viewBox="0 0 48 48" fill="none"><circle cx="19" cy="18" r="7.5" fill="#FCD34D"/><path d="M16 36h17.5a6.5 6.5 0 0 0 .9-12.9A9.5 9.5 0 0 0 16.2 21a7.5 7.5 0 0 0-.2 15Z" fill="#F1F5F9"/></svg>',
    'cloudy': '<svg viewBox="0 0 48 48" fill="none"><path d="M13 35h21a7 7 0 0 0 .8-13.9A10.5 10.5 0 0 0 14.5 19a8 8 0 0 0-1.5 16Z" fill="#CBD5E1"/></svg>',
    'rain': '<svg viewBox="0 0 48 48" fill="none"><path d="M13 29h21a6.5 6.5 0 0 0 .8-12.9A10 10 0 0 0 15 14.2 7.5 7.5 0 0 0 13 29Z" fill="#94A3B8"/><g stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"><path d="M18 33l-2.5 6M25 33l-2.5 6M32 33l-2.5 6"/></g></svg>',
    'storm': '<svg viewBox="0 0 48 48" fill="none"><path d="M13 28h21a6.5 6.5 0 0 0 .8-12.9A10 10 0 0 0 15 13.2 7.5 7.5 0 0 0 13 28Z" fill="#64748B"/><path d="M25 28l-5 8h5l-2 7 8-10h-5l3-5Z" fill="#FACC15"/></svg>',
    'snow': '<svg viewBox="0 0 48 48" fill="none"><path d="M13 28h21a6.5 6.5 0 0 0 .8-12.9A10 10 0 0 0 15 13.2 7.5 7.5 0 0 0 13 28Z" fill="#E2E8F0"/><g fill="#BAE6FD"><circle cx="17" cy="34" r="2"/><circle cx="24" cy="37" r="2"/><circle cx="31" cy="34" r="2"/><circle cx="20.5" cy="40" r="1.5"/><circle cx="28.5" cy="40" r="1.5"/></g></svg>',
    'fog': '<svg viewBox="0 0 48 48" fill="none"><path d="M13 25h21a6 6 0 0 0 .8-11.9A9.5 9.5 0 0 0 15 11.5 7 7 0 0 0 13 25Z" fill="#CBD5E1"/><g stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"><path d="M11 31h26M14 36h20"/></g></svg>'
  };

  // Widgets stay off until the host says which monitor each one belongs to.
  var ovCfg = {
    showClock: false,
    clockFace: '',
    clockColor: '',
    clockHours: '24',
    clockDate: true,
    clockX: 0.82,
    clockY: 0.04,
    clockScale: 1.0,
    showPc: false,
    showProcesses: true,
    pcX: 0.80,
    pcY: 0.19,
    pcScale: 1.0,
    showWeather: false,
    weatherX: 0.03,
    weatherY: 0.74,
    weatherScale: 1.0,
    weatherLocation: '',
    weatherUnits: 'Celsius (°C)',
    showAgents: false,
    agentsX: 0.03,
    agentsY: 0.04,
    agentsScale: 1.0,
    showProfiles: false,
    profilesX: 0.03,
    profilesY: 0.42,
    profilesScale: 1.0,
    profiles: [],
    showGpu: false,
    gpuX: 0.58,
    gpuY: 0.19,
    gpuScale: 1.0,
    glassOpacity: 74,
    widgetScale: 100,
    widgetStyle: 'Obsidian Glass'
  };

  var hostEl = null;
  var shadow = null, musicSlot, music, ambient;
  var clockSlot = null, pcSlot = null, weatherSlot = null, agentsSlot = null, gpuSlot = null;
  var clockEl = null, faceEl = null, face = '', clockTimeEl = null, clockDateEl = null;
  var pcEl = null, pcSubEl = null, pcBodyEl = null;
  var weatherEl = null, wIconEl = null, wTempEl = null, wCondEl = null, wLocEl = null, wFeelsEl = null, wWindEl = null, wHumEl = null, wRangeEl = null, wHoursEl = null;
  var gpuEl = null, gpuSubEl = null, gpuBodyEl = null;
  var agentsEl = null, agPillEl = null, agBodyEl = null;
  var profilesSlot = null, profilesEl = null, pfBodyEl = null, pfDrawn = '', pfHover = null;
  var mounted = false;

  var pcHist = { cpu: [], net: [], gpu: [] };
  var lastPcData = null;
  var weatherData = null;
  var lastWeatherFetchKey = '';
  var weatherTimer = null, weatherRetry = 0, clockTimer = null, overlayPaused = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function bytes(bps) {
    bps = bps || 0;
    if (bps < 1024) return Math.round(bps) + ' B/s';
    if (bps < 1048576) return Math.round(bps / 1024) + ' KB/s';
    return (bps / 1048576).toFixed(1) + ' MB/s';
  }

  function uptime(s) {
    var d = Math.floor(s / 86400);
    var h = Math.floor((s % 86400) / 3600);
    var m = Math.floor((s % 3600) / 60);
    return (d ? d + 'd ' : '') + h + 'h ' + m + 'm';
  }

  function meterHtml(pct, c) {
    var w = Math.max(0, Math.min(100, pct || 0)).toFixed(0);
    return '<div class="meter" style="--c:' + c + ';--p:' + w + '"><i style="width:' + w + '%"></i></div>';
  }

  // Every reading names itself and its level (0-100), so a theme can turn it into its own instrument.
  function kpiOpen(key, pct, color) {
    return '<div class="kpi k-' + key + '" style="--c:' + color + ';--p:' + Math.round(Math.max(0, Math.min(100, pct || 0))) + '">';
  }

  // A round point in a stretched picture: a line without length, with round ends.
  function dot(at) {
    return '<path class="now" d="M' + at + 'h.01" fill="none" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
  }

  function sparkHtml(key, color, max) {
    var h = pcHist[key];
    var n = h.length;
    if (n < 2) return '<svg class="spark" viewBox="0 0 100 20" preserveAspectRatio="none"></svg>';
    var pts = h.map(function (v, i) {
      var x = (100 - ((n - 1 - i) * 100) / 49).toFixed(1);
      var y = (19 - Math.min(1, (v || 0) / max) * 17).toFixed(1);
      return x + ',' + y;
    }).join(' ');
    var x0 = (100 - ((n - 1) * 100) / 49).toFixed(1);
    return '<svg class="spark" viewBox="0 0 100 20" preserveAspectRatio="none">' +
      '<polygon fill="' + color + '" fill-opacity="0.16" points="' + x0 + ',20 ' + pts + ' 100,20"/>' +
      '<polyline fill="none" stroke="' + color + '" stroke-width="1.5" vector-effect="non-scaling-stroke" points="' + pts + '"/>' +
      dot(pts.split(' ').pop()) + '</svg>';
  }

  function winBarHtml(title) {
    return '<div class="ov-winbar">' +
      '<span class="win95-title">' +
        '<svg class="win95-ico" viewBox="0 0 16 16" fill="none"><rect x="1" y="2" width="14" height="10" fill="#c0c0c0" stroke="#000"/><rect x="2.5" y="3.5" width="11" height="7" fill="#008080"/><rect x="5" y="13" width="6" height="2" fill="#808080"/></svg>' +
        '<span>' + esc(title) + '</span>' +
      '</span>' +
      '<span class="win95-btns"><i>_</i><i>□</i><i>×</i></span>' +
    '</div>';
  }

  function wrapCard(title, innerHtml) {
    return '<i class="ov-fr"><b></b><b></b><b></b></i><div class="ov-card-surface">' + winBarHtml(title) + innerHtml + '</div>';
  }

  function hideLegacyWallpaperHuds() {
    if (window.location.search.indexOf('preview=') !== -1) return;
    var ids = ['weather-clock', 'weather-hud', 'rhythm-clock', 'hud'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) {
        el.hidden = true;
        el.style.display = 'none';
      }
    }
  }

  var german = false;
  function L(en, de) { return german ? de : en; }

  // Labels that are written once. Everything else asks for its language when it is drawn.
  function applyLanguage() {
    if (german === (ovCfg.language === 'de')) return;
    german = !german;
    agentsEl.querySelector('.ag-title').textContent = L('AI Agents', 'KI-Agenten');
    agentsEl.querySelector('.ag-sub').textContent = L('Live process monitor', 'Laufende Programmierhelfer');
    profilesEl.querySelector('.ag-title').textContent = L('Widget profiles', 'Widget-Profile');
    gpuEl.querySelector('.gpu-title').textContent = L('Graphics card', 'Grafikkarte');
    [L('Feels', 'Gefühlt'), 'Wind', L('Humidity', 'Feuchte')].forEach(function (t, i) {
      weatherEl.querySelectorAll('.w-stat span')[i].textContent = t;
    });
    if (!lastPcData) {
      pcSubEl.textContent = gpuSubEl.textContent = L('Waiting for readings...', 'Warte auf Werte...');
      agPillEl.textContent = L('Scanning...', 'Suche...');
      agBodyEl.firstChild.textContent = L('Scanning running agents...', 'Suche laufende Agenten...');
    }
    if (weatherData) renderWeather();
    else {
      wCondEl.textContent = L('Loading weather...', 'Wetter lädt...');
      wLocEl.textContent = L('Detecting location...', 'Ort wird gesucht...');
    }
    tickClock();
  }

  function ensureMounted() {
    if (mounted) return true;
    var root = document.documentElement || document.body;
    if (!root) return false;

    hideLegacyWallpaperHuds();

    hostEl = document.createElement('div');
    hostEl.id = 'arkuzo-global-overlay-host';
    hostEl.setAttribute('data-style', 'obsidian-glass');
    shadow = hostEl.attachShadow({ mode: 'open' });

    var st = document.createElement('style');
    st.textContent = OVERLAY_CSS + (window.arkuzoClock ? window.arkuzoClock.css : '');
    shadow.appendChild(st);
    registerWidgetFonts();
    if (window.arkuzoClock) window.arkuzoClock.fonts(widgetAssetUrl);
    var skin = document.createElement('link');
    skin.id = 'widget-skins';
    skin.rel = 'stylesheet';
    skin.href = widgetAssetUrl('themes.css');
    skin.onload = autoFitWidgets;
    shadow.appendChild(skin);

    // 1. Clock slot
    clockSlot = document.createElement('div');
    clockSlot.className = 'ov-slot';
    clockEl = document.createElement('div');
    clockEl.className = 'ov-clock ov-card';
    clockEl.innerHTML = wrapCard('Clock.exe', '<div class="ov-clock-time"><span>00</span><i>:</i><span>00</span></div><div class="ov-clock-date"></div>');
    clockTimeEl = clockEl.querySelector('.ov-clock-time');
    clockDateEl = clockEl.querySelector('.ov-clock-date');
    clockSlot.appendChild(clockEl);
    faceEl = document.createElement('div');
    shadow.appendChild(clockSlot);

    // 2. PC Statistics slot
    pcSlot = document.createElement('div');
    pcSlot.className = 'ov-slot';
    pcEl = document.createElement('div');
    pcEl.className = 'ov-card ov-pc';
    pcEl.innerHTML = wrapCard('System.exe',
      '<div class="pc-head">' +
        '<div class="pc-title-wrap"><div class="pc-title">System</div><div class="pc-sub">Waiting for telemetry...</div></div>' +
      '</div>' +
      '<div class="pc-body"></div>'
    );
    pcSubEl = pcEl.querySelector('.pc-sub');
    pcBodyEl = pcEl.querySelector('.pc-body');
    pcSlot.appendChild(pcEl);
    shadow.appendChild(pcSlot);

    // 3. Weather slot
    weatherSlot = document.createElement('div');
    weatherSlot.className = 'ov-slot';
    weatherEl = document.createElement('div');
    weatherEl.className = 'ov-card ov-weather';
    weatherEl.innerHTML = wrapCard('Weather.exe',
      '<div class="w-top">' +
        '<div class="w-icon"></div>' +
        '<div><div class="w-temp">--°</div><div class="w-cond">Loading weather...</div><div class="w-loc">Detecting location...</div></div>' +
        '<div class="w-side">' +
          '<div class="w-range" hidden><b></b><span></span></div>' +
          '<div class="w-stats">' +
            '<div class="w-stat"><span>Feels</span><b>--°</b></div>' +
            '<div class="w-stat"><span>Wind</span><b>-- km/h</b></div>' +
            '<div class="w-stat"><span>Humidity</span><b>--%</b></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="w-hours" hidden></div>'
    );
    wIconEl = weatherEl.querySelector('.w-icon');
    wTempEl = weatherEl.querySelector('.w-temp');
    wCondEl = weatherEl.querySelector('.w-cond');
    wLocEl = weatherEl.querySelector('.w-loc');
    var wStatVals = weatherEl.querySelectorAll('.w-stat b');
    wFeelsEl = wStatVals[0];
    wWindEl = wStatVals[1];
    wHumEl = wStatVals[2];
    wRangeEl = weatherEl.querySelector('.w-range');
    wHoursEl = weatherEl.querySelector('.w-hours');
    weatherSlot.appendChild(weatherEl);
    shadow.appendChild(weatherSlot);

    // 4. AI Agents slot (disabled by default)
    agentsSlot = document.createElement('div');
    agentsSlot.className = 'ov-slot';
    agentsEl = document.createElement('div');
    agentsEl.className = 'ov-card ov-agents';
    agentsEl.innerHTML = wrapCard('Agents.exe',
      '<div class="ag-head">' +
        '<div><div class="ag-title">AI Agents</div><div class="ag-sub">Live process monitor</div></div>' +
        '<div class="ag-pill"><span>Scanning...</span></div>' +
      '</div>' +
      '<div class="ag-body"><div class="ag-empty">Scanning running agents...</div></div>'
    );
    agPillEl = agentsEl.querySelector('.ag-pill span');
    agBodyEl = agentsEl.querySelector('.ag-body');
    agentsSlot.appendChild(agentsEl);
    shadow.appendChild(agentsSlot);

    // 5. Graphics card slot
    gpuSlot = document.createElement('div');
    gpuSlot.className = 'ov-slot';
    gpuEl = document.createElement('div');
    gpuEl.className = 'ov-card ov-gpu';
    gpuEl.innerHTML = wrapCard('Graphics.exe',
      '<div class="gpu-head"><div class="gpu-title">Graphics card</div><div class="gpu-sub">Waiting for readings...</div></div>' +
      '<div class="gpu-body"></div>'
    );
    gpuSubEl = gpuEl.querySelector('.gpu-sub');
    gpuBodyEl = gpuEl.querySelector('.gpu-body');
    gpuSlot.appendChild(gpuEl);
    shadow.appendChild(gpuSlot);

    musicSlot = document.createElement('div');
    musicSlot.className = 'ov-slot';
    shadow.appendChild(musicSlot);

    profilesSlot = document.createElement('div');
    profilesSlot.className = 'ov-slot';
    profilesEl = document.createElement('div');
    profilesEl.className = 'ov-card ov-agents ov-profiles';
    profilesEl.innerHTML = wrapCard('Profiles.exe', '<div class="ag-head"><div class="ag-title">Widget profiles</div></div><div class="ag-body"></div>');
    pfBodyEl = profilesEl.querySelector('.ag-body');
    profilesSlot.appendChild(profilesEl);
    shadow.appendChild(profilesSlot);
    root.appendChild(hostEl);
    // Refit after metadata, clock/date or telemetry changes the actual footprint.
    // Observe dimensions only. Moving a slot must never trigger another layout.
    var sizeObserver = new ResizeObserver(autoFitWidgets);
    [clockSlot,pcSlot,weatherSlot,agentsSlot,gpuSlot,musicSlot,profilesSlot].forEach(function (slot) {
      sizeObserver.observe(slot);
    });
    mounted = true;
    applyLayout();
    return true;
  }

  var lastTimeStr = '', lastDateStr = '', lastFace = '';
  function tickClock() {
    if (!mounted || !ovCfg.showClock) return;
    var d = new Date();
    var hour = ovCfg.clockHours === '12' ? String(d.getHours() % 12 || 12) : String(d.getHours()).padStart(2, '0');
    var t = hour + ':' + String(d.getMinutes()).padStart(2, '0');
    var ds = ovCfg.clockDate === false ? '' : d.toLocaleDateString(german ? 'de' : /^en/.test(navigator.language) ? undefined : 'en', { weekday: 'long', month: 'short', day: 'numeric' });
    if (face) {
      var now = [face, d.getHours(), t, ds, ovCfg.clockColor, german].join('|');
      if (now !== lastFace) window.arkuzoClock.draw(faceEl, face, d, hour, ds, { color: ovCfg.clockColor, german: german });
      lastFace = now;
      refit(clockSlot, now);
      return;
    }
    if (t !== lastTimeStr) {
      lastTimeStr = t;
      clockTimeEl.innerHTML = '<span>' + hour + '</span><i>:</i><span>' + t.split(':')[1] + '</span>';
    }
    if (ds !== lastDateStr) {
      lastDateStr = ds;
      clockDateEl.textContent = ds;
    }
    refit(clockSlot, t + ds);
  }

  function clampNum(v, lo, hi, fallback) {
    var n = Number(v);
    if (!isFinite(n)) return fallback;
    return Math.max(lo, Math.min(hi, n));
  }

  // ---------- a widget in a shape of its own ----------
  // <key>W and <key>H are the width and height of its box, measured in its usual width. 0: as large as its content.
  var OWN_WIDTH = { clock: 240, pc: 316, weather: 274, gpu: 274, agents: 298, profiles: 240, music: 420 };
  var SHAPES = ['wide', 'xwide', 'thin', 'row', 'tower', 'card', 'poster'];
  function bareClock(slot) { return slot === clockSlot && (hostEl.dataset.style === 'obsidian-glass' || slot.firstElementChild === faceEl); }

  function ownWidth(slot, key) {
    if (bareClock(slot) || hostEl.dataset.style === 'obsidian-glass') return OWN_WIDTH[key];
    var item = slot.firstElementChild;
    return item && parseFloat(getComputedStyle(item).getPropertyValue(slot === musicSlot ? '--bw' : '--w')) || OWN_WIDTH[key];
  }

  // The arrangement and the size of the letters that fill a box of w x h best. Reads the layout a few times, so only when something changed.
  function fitShape(slot, w, h, own, scale) {
    var id = [w, h, own, scale, hostEl.dataset.style, face].join();
    if (slot.__shape === id && slot.__shapeH === slot.offsetHeight) return;
    var card = slot.querySelector('.ov-card-surface'), pads = 0;
    function set(shape, q) {
      SHAPES.forEach(function (name) { slot.classList.toggle(name, name === shape); });
      slot.style.setProperty('--s', String(slot.__appliedScale = scale * q));
      slot.style.setProperty('--bx', w / q);
      slot.style.setProperty('--by', h / q);
    }
    slot.classList.add('sized', 'measure');
    var best = { q: 0, shape: '' };
    function offer(shape, q) { if (q > best.q * 1.06) best = { q: q, shape: shape }; }
    if (slot === musicSlot) {
      var bar = own * (parseFloat(getComputedStyle(slot.firstElementChild).getPropertyValue('--bh')) || 58) / (hostEl.dataset.style === 'obsidian-glass' ? 420 : own);
      // Title, artist, song line and buttons need 104 px, a cover on top of them 130 more.
      set(h / w > .8 ? 'poster' : 'card', 1);
      var pad = getComputedStyle(slot.firstElementChild), sides = parseFloat(pad.paddingLeft) * 2, ends = parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom);
      if (h / w > .8) offer('poster', Math.min(w / (sides + 180), h / (ends + 248)));
      else if (h / w > .27) offer('card', Math.min(w / (sides + 300), h / (ends + 108)));
      else offer('', Math.min(h / bar, w / (own * .62)));
    } else if (bareClock(slot)) {
      ['', 'row', 'tower'].forEach(function (shape) {
        set(shape, 1);
        offer(shape, Math.min(8, w * scale / slot.offsetWidth, h * scale / slot.offsetHeight));
      });
    } else {
      var fits = function (shape, q) {
        set(shape, q);
        return slot.offsetHeight <= h * scale + 1 && card.scrollWidth <= card.clientWidth + 1;
      };
      set('', 1);
      // What the frame takes is not there for the text.
      var edge = getComputedStyle(card);
      pads = (parseFloat(edge.paddingLeft) + parseFloat(edge.paddingRight)) / (hostEl.dataset.style === 'obsidian-glass' ? scale : 1);
      [['', .85], ['thin', .58], ['wide', 1.45], ['xwide', /gothic|aero|y2k/.test(hostEl.dataset.style) ? 1.7 : 2.3]].forEach(function (s) {
        if (slot === clockSlot && s[0] || s[0] === 'thin' && w > h * 1.1) return;
        var lo = 0, hi = Math.min(2.4, Math.max(1.15, w / own), w / (pads + (own - pads) * (slot === agentsSlot && s[1] === 1.45 ? 1.8 : s[1])));
        if (hi <= best.q) return;
        if (fits(s[0], hi)) lo = hi;
        else for (var i = 0; i < 6; i++) { var q = (lo + hi) / 2; if (fits(s[0], q)) lo = q; else hi = q; }
        offer(s[0], lo);
      });
    }
    set(best.shape, Math.max(.5, best.q));   // letters stay readable: a box too small for that grows downwards
    slot.classList.remove('measure');
    slot.__shape = id;
    slot.__shapeH = slot.offsetHeight;
  }

  function unshape(slot) {
    if (!slot.__shape) return;
    slot.classList.remove.apply(slot.classList, SHAPES.concat('sized'));
    slot.style.removeProperty('--bx');
    slot.style.removeProperty('--by');
    slot.__shape = '';
  }

  function positionSlot(slot, key, baseScale, vw, vh) {
    if (slot.hidden) return;
    var normX = ovCfg[key + 'X'], normY = ovCfg[key + 'Y'];
    var pad = Math.min(24, Math.floor(Math.min(vw, vh) * .045));
    var desiredScale = baseScale * clampNum(ovCfg[key + 'Scale'], 0.55, 1.80, 1.0);
    var own = ownWidth(slot, key), boxW = clampNum(ovCfg[key + 'W'], 0, 6, 0) * own, boxH = clampNum(ovCfg[key + 'H'], 0, 6, 0) * own;
    var sized = boxW > 0 && boxH > 0 && !!slot.firstElementChild;
    if (sized) {
      desiredScale = Math.min(desiredScale, (vw - 2*pad) / boxW, (vh - 2*pad) / boxH);
      fitShape(slot, boxW, boxH, own, desiredScale);
    } else unshape(slot);
    // Intrinsic width stays independent of the slot's current position. Measure
    // including frame, plushes and bezel, then shrink to fit the smaller axis.
    var item = slot.firstElementChild;
    var naturalW = item ? item.offsetWidth : 1;
    var naturalH = item ? item.offsetHeight : 1;
    if (slot !== musicSlot && (hostEl.dataset.style === 'obsidian-glass' || item === faceEl)) {
      // The base stylesheet and the clock styles size each part with --s instead of CSS zoom.
      naturalW /= slot.__appliedScale || 1;
      naturalH /= slot.__appliedScale || 1;
    }
    if (slot === musicSlot && hostEl.dataset.style === 'kawaii-pastel') naturalH += 18;
    var fitScale = Math.min(desiredScale, (vh - 2*pad)/Math.max(1,naturalH),
                            (vw - 2*pad)/Math.max(1,naturalW));
    for (var pass = 0; pass < (sized ? 0 : 3); pass++) {
      if (slot.__appliedScale !== fitScale) {
        slot.style.setProperty('--s', String(fitScale));
        slot.__appliedScale = fitScale;
      }
      var scaledW = slot.offsetWidth, scaledH = slot.offsetHeight;
      var ratio = Math.min(1,(vh-2*pad)/Math.max(1,scaledH),(vw-2*pad)/Math.max(1,scaledW));
      if (ratio > .995) break;     // the margin takes up a rounded pixel
      fitScale *= ratio * .99;
    }
    if (sized) { scaledW = slot.offsetWidth; scaledH = slot.offsetHeight; }
    slot.__unit = own * (sized ? desiredScale : fitScale);
    var px = Math.round(clampNum(normX, 0, 1, 0.03) * vw);
    var py = Math.round(clampNum(normY, 0, 1, 0.04) * vh);
    px = Math.round(Math.max(pad, Math.min(Math.max(pad, vw - scaledW - pad), px)));
    py = Math.round(Math.max(pad, Math.min(Math.max(pad, vh - scaledH - pad), py)));

    // Keep the factory right-hand stack intact for taller styles. Explicit
    // coordinates from Adjust Mode always take precedence.
    if (slot === pcSlot && !clockSlot.hidden && normX === .80 && normY === .19 &&
        ovCfg.clockX === .82 && ovCfg.clockY === .04) {
      var under = clockSlot.offsetTop + clockSlot.offsetHeight + 12;
      if (under + scaledH + pad <= vh) py = Math.max(py, under);
      else if (clockSlot.offsetLeft >= scaledW + pad + 12) px = clockSlot.offsetLeft - scaledW - 12;
    }
    if (slot.__appliedLeft !== px) {
      slot.style.left = px + 'px';
      slot.__appliedLeft = px;
    }
    if (slot.__appliedTop !== py) {
      slot.style.top = py + 'px';
      slot.__appliedTop = py;
    }
  }

  function resolveStyleSlug(name) {
    if (!name) return 'obsidian-glass';
    if (STYLE_SLUGS[name]) return STYLE_SLUGS[name];
    var lower = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return lower || 'obsidian-glass';
  }

  function applyLayout() {
    if (!ensureMounted()) return;
    applyLanguage();
    hideLegacyWallpaperHuds();

    var glassNum = Number(ovCfg.glassOpacity) || 74;
    var alpha = Math.max(0.18, Math.min(1, glassNum / 100)).toFixed(2);
    var slug = resolveStyleSlug(ovCfg.widgetStyle);
    hostEl.style.setProperty('--glass-a', alpha);
    // Obsidian is the original base sheet, including the bare clock and player.
    // Keep the decorative themes out of its cascade altogether.
    var original = slug === 'obsidian-glass';
    var skin = shadow.getElementById('widget-skins');
    var media = original ? 'not all' : 'all';
    if (skin.media !== media) skin.media = media;
    clockEl.classList.toggle('ov-card', !original);
    hostEl.setAttribute('data-style', slug);
    if (original && window.createAmbient) (ambient = ambient || window.createAmbient(hostEl))(ovCfg.picture || '');

    clockSlot.hidden = !ovCfg.showClock;
    pcSlot.hidden = !ovCfg.showPc;
    weatherSlot.hidden = !ovCfg.showWeather;
    if (ovCfg.showMusic && !music && window.createGalaxyMusic) music = window.createGalaxyMusic(shadow, musicSlot, applyLayout);
    if (music) music.configure(ovCfg);
    musicSlot.hidden = !ovCfg.showMusic || !music || music.resting();
    agentsSlot.hidden = !ovCfg.showAgents;
    gpuSlot.hidden = !ovCfg.showGpu;
    profilesSlot.hidden = !ovCfg.showProfiles;
    renderProfiles();

    var cx = clampNum(ovCfg.clockX, 0, 1, 0.82);
    clockEl.style.textAlign = faceEl.dataset.align = cx > 0.58 ? 'right' : (cx > 0.36 ? 'center' : 'left');
    clockTimeEl.style.color = clockDateEl.style.color = /^#[0-9a-f]{6}$/i.test(ovCfg.clockColor) ? ovCfg.clockColor : '';
    // A clock style of its own stands free on the wallpaper, without the frame of the look.
    face = window.arkuzoClock && window.arkuzoClock.slug(ovCfg.clockFace) || '';
    var shown = face ? faceEl : clockEl;
    if (clockSlot.firstElementChild !== shown) clockSlot.replaceChildren(shown);
    tickClock();

    [clockSlot, pcSlot, weatherSlot, agentsSlot, gpuSlot, musicSlot, profilesSlot].forEach(function (slot) { if (slot.__shape) slot.__shape = '?'; });
    autoFitWidgets();
  }

  // What a widget shows has changed so much that its box may suit another arrangement.
  function refit(slot, content) {
    if (!slot.__shape || slot.__content === content) return;
    slot.__content = content;
    slot.__shape = '?';
    autoFitWidgets();
  }

  function autoFitWidgets() {
    if (!mounted) return;
    var vw = window.innerWidth || 1920;
    var vh = window.innerHeight || 1080;
    var userScale = Math.max(0.75, Math.min(1.25, (Number(ovCfg.widgetScale) || 100) / 100));
    var baseScale = Math.min(1.12, Math.max(0.76, vh / 1080)) * userScale;

    positionSlot(clockSlot, 'clock', baseScale, vw, vh);
    positionSlot(pcSlot, 'pc', baseScale, vw, vh);
    positionSlot(weatherSlot, 'weather', baseScale, vw, vh);
    positionSlot(gpuSlot, 'gpu', baseScale, vw, vh);
    positionSlot(profilesSlot, 'profiles', baseScale, vw, vh);
    positionSlot(agentsSlot, 'agents', baseScale, vw, vh);

    positionSlot(musicSlot, 'music', baseScale, vw, vh);
    if (music) music.place();
    reportWidgetBounds();
  }

  var lastBoundsJson = '';
  function reportWidgetBounds(force) {
    if (!mounted || !window.chrome || !window.chrome.webview) return;
    try {
      var res = {};
      var map = { clock: clockSlot, pc: pcSlot, weather: weatherSlot, agents: agentsSlot, gpu: gpuSlot, music: musicSlot, profiles: profilesSlot };
      for (var k in map) {
        var el = map[k];
        if (!el || el.hidden) {
          res[k] = { visible: false };
        } else {
          var rc = el.getBoundingClientRect();
          res[k] = {
            visible: rc.width > 4 && rc.height > 4,
            x: Math.round(rc.left),
            y: Math.round(rc.top),
            w: Math.round(rc.width),
            h: Math.round(rc.height),
            unit: el.__unit || 0          // the usual width at this size: what <key>W and <key>H count in
          };
        }
      }
      var dpr = (window.arkuzo && window.arkuzo.pixelRatio ? window.arkuzo.pixelRatio() : window.devicePixelRatio) || 1;
      var nextJson = dpr + JSON.stringify(res);
      if (!force && nextJson === lastBoundsJson) return;
      lastBoundsJson = nextJson;
      window.chrome.webview.postMessage({ type: 'widgetBounds', bounds: res, dpr: dpr });
    } catch (e) {}
  }

  window.addEventListener('resize', autoFitWidgets);

  function renderProfiles() {
    if (!ovCfg.showProfiles) return;
    var list = Array.isArray(ovCfg.profiles) ? ovCfg.profiles : [], drawn = JSON.stringify([german, list]);
    if (drawn === pfDrawn) return;
    pfDrawn = drawn;
    pfHover = null;
    pfBodyEl.innerHTML = list.map(function (p) {
      return '<div class="pf-row' + (p.current ? ' current' : '') + '"><span>' + esc(p.name) + '</span></div>';
    }).join('') || '<div class="ag-empty">' + L('Save a profile in Arkuzo first', 'Speichere zuerst ein Profil in Arkuzo') + '</div>';
  }

  // The desktop takes the mouse, so the host says where it is. x and y are screen pixels of this display.
  function profilePointer(m) {
    if (!mounted || !ovCfg.showProfiles) return;
    var dpr = window.arkuzo && window.arkuzo.pixelRatio ? window.arkuzo.pixelRatio() : window.devicePixelRatio;
    var at = shadow.elementFromPoint(m.x / dpr, m.y / dpr), row = at && at.closest('.pf-row');
    if (pfHover !== row) {
      if (pfHover) pfHover.classList.remove('hover');
      if (row) row.classList.add('hover');
      pfHover = row;
    }
    if (!m.click || !row) return;
    var p = ovCfg.profiles[Array.prototype.indexOf.call(pfBodyEl.children, row)];
    if (p) window.chrome.webview.postMessage({ type: 'useProfile', name: p.name });
  }

  var lastAgentsH = -1;
  function renderAgents(agents) {
    if (!mounted || !ovCfg.showAgents) return;
    var list = Array.isArray(agents) ? agents : [];
    var workingCount = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].status === 'Working') workingCount++;
    }
    if (!list.length) {
      agPillEl.textContent = L('Idle', 'Ruhe');
      agBodyEl.innerHTML = '<div class="ag-empty">' + L('No active AI agents detected', 'Gerade läuft kein KI-Agent') + '</div>';
      var emptyH = agentsSlot.offsetHeight || 0;
      if (lastAgentsH < 0 || Math.abs(emptyH - lastAgentsH) > 2) {
        lastAgentsH = emptyH;
        autoFitWidgets();
      }
      return;
    }

    agPillEl.textContent = workingCount > 0 ? (workingCount + L(' working', ' arbeiten')) : (list.length + L(' active', ' aktiv'));
    var html = '';
    for (var j = 0; j < Math.min(6, list.length); j++) {
      var ag = list[j];
      var isWork = ag.status === 'Working';
      var subs = Number(ag.subprocs || 0);
      var subHtml = subs > 0 ? '<span class="ag-subtag">+' + subs + ' sub</span>' : '';
      html += '<div class="ag-row">' +
        '<div class="ag-left">' +
          '<i class="ag-dot' + (isWork ? ' working' : '') + '"></i>' +
          '<div class="ag-name-wrap">' +
            '<div class="ag-name">' + '<em>' + esc(ag.name || ag.key) + '</em>' + subHtml + '</div>' +
            '<div class="ag-status">' + (isWork ? L('Working', 'Arbeitet') : L('Running', 'Läuft')) + L(' · up ', ' · seit ') + uptime(ag.uptime || 0) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ag-right">' +
          '<div class="ag-cpu">' + Number(ag.cpu || 0).toFixed(1) + '%</div>' +
          '<div class="ag-mem">' + Math.round(ag.mem || 0) + ' MB</div>' +
        '</div>' +
      '</div>';
    }
    agBodyEl.innerHTML = html;
    refit(agentsSlot, String(list.length));
    var agH = agentsSlot.offsetHeight || 0;
    if (lastAgentsH < 0 || Math.abs(agH - lastAgentsH) > 2) {
      lastAgentsH = agH;
      autoFitWidgets();
    }
  }

  function stat(label, value) {
    return '<div class="w-stat"><span>' + label + '</span><b>' + value + '</b></div>';
  }

  // Cards differ in what they report. A sensor that is missing gets no empty box.
  function renderGpu(g) {
    if (!mounted || !ovCfg.showGpu) return;
    if (!g) {
      gpuSubEl.textContent = L('No readings from this graphics card', 'Diese Grafikkarte meldet keine Werte');
      gpuBodyEl.innerHTML = '';
      return;
    }
    gpuSubEl.textContent = String(g.name || '').replace(/^(NVIDIA|AMD|Intel(\(R\))?) (GeForce |Radeon |Graphics )?/, '') || g.name;
    var load = Math.max(0, Math.min(100, g.load || 0));
    var h = '<div class="gpu-main" style="--p:' + Math.round(load) + ';--c:#34d399">' +
      '<div class="gpu-dial"><i></i><b>' + Math.round(load) + '</b><small>%</small></div>' + sparkHtml('gpu', '#34d399', 100) + '</div>';
    if (g.memTotal > 0) {
      h += '<div class="gpu-mem"><span>' + L('Memory', 'Speicher') + '</span><b>' + ((g.memUsed || 0) / 1024).toFixed(1) + '<small> / ' + Math.round(g.memTotal / 1024) + ' GB</small></b>' +
        meterHtml((g.memUsed || 0) / g.memTotal * 100, '#a78bfa') + '</div>';
    }
    var s = '';
    if (g.temp) s += stat(L('Heat', 'Temp.'), fmtTemp(g.temp));
    if (g.fan) s += stat(L('Fan', 'Lüfter'), Math.round(g.fan) + '<small> rpm</small>');
    if (g.power) s += stat(L('Power', 'Leistung'), Math.round(g.power) + '%');
    if (g.clock && !(g.temp && g.fan && g.power)) s += stat(L('Clock', 'Takt'), Math.round(g.clock) + '<small> MHz</small>');
    if (s) h += '<div class="w-stats gpu-stats">' + s + '</div>';
    gpuBodyEl.innerHTML = h;
    refit(gpuSlot, h.split('w-stat"').length + '|' + !!g.memTotal);
  }

  var lastPcH = -1;
  function renderPc(pc, layoutOnly) {
    lastPcData = pc;
    if (!ensureMounted() || !pc) return;
    if (!layoutOnly) {
      pcHist.cpu.push(pc.cpu || 0);
      pcHist.net.push(pc.down || 0);
      if (pcHist.cpu.length > 50) pcHist.cpu.shift();
      if (pcHist.net.length > 50) pcHist.net.shift();
      pcHist.gpu.push((pc.gpu && pc.gpu.load) || 0);
      if (pcHist.gpu.length > 50) pcHist.gpu.shift();
    }
    renderGpu(pc.gpu);
    if (!ovCfg.showPc) {
      if (ovCfg.showAgents) renderAgents(pc.agents);
      return;
    }

    var g = pc.gpu;
    var memPct = pc.memTotal ? (pc.memUsed / pc.memTotal) * 100 : 0;

    pcSubEl.textContent = L('Running for ', 'Läuft seit ') + uptime(pc.uptime || 0);

    var h = '<div class="kpis">';
    h += kpiOpen('cpu', pc.cpu, '#38bdf8') + '<div class="lbl"><i class="dot"></i>CPU</div>' +
      '<div class="val">' + Math.round(pc.cpu || 0) + '<small>%</small></div>' +
      '<div class="sub">' + esc(String(pc.cpuName || '').replace(/\((R|TM)\)|\d+th Gen |(Intel|AMD|Core|Processor|CPU)\b ?|\d+-Core.*|@.*/g, '').trim()) + '</div>' +
      sparkHtml('cpu', '#38bdf8', 100) + '</div>';

    h += kpiOpen('ram', memPct, '#a78bfa') + '<div class="lbl"><i class="dot"></i>RAM</div>' +
      '<div class="val">' + (pc.memUsed || 0).toFixed(1) + '<small>/' + (pc.memTotal || 0).toFixed(0) + ' GB</small></div>' +
      '<div class="sub">' + Math.round(memPct) + '% ' + L('used', 'belegt') + '</div>' +
      meterHtml(memPct, '#a78bfa') + '</div>';

    if (g) {
      h += kpiOpen('gpu', g.load, '#34d399') + '<div class="lbl"><i class="dot"></i>GPU</div>' +
        '<div class="val">' + (isFinite(g.load) ? Math.round(g.load) : 0) + '<small>%</small></div>' +
        '<div class="sub">' + (g.temp ? Math.round(g.temp) + '°C · ' : '') + ((g.memUsed || 0) / 1024).toFixed(1) + 'G</div>' +
        (hostEl.dataset.style === 'obsidian-glass' ? sparkHtml('gpu', '#34d399', 100) : meterHtml(g.load || 0, '#34d399')) + '</div>';
    } else {
      h += kpiOpen('gpu', 0, '#34d399') + '<div class="lbl"><i class="dot"></i>GPU</div>' +
        '<div class="val">--</div><div class="sub">' + L('No readings', 'Keine Werte') + '</div></div>';
    }

    var netMax = Math.max(65536, Math.max.apply(null, pcHist.net.length ? pcHist.net : [65536]));
    h += kpiOpen('net', (pc.down || 0) / netMax * 100, '#fbbf24') + '<div class="lbl"><i class="dot"></i>' + L('Net', 'Netz') + '</div>' +
      '<div class="val">' + bytes(pc.down || 0).replace(' ', '<small> ') + '</small></div>' +
      '<div class="sub">↑ ' + esc(bytes(pc.up || 0)) + '</div>' +
      sparkHtml('net', '#fbbf24', netMax) + '</div>';
    h += '</div>';

    if (pc.disks && pc.disks.length) {
      h += '<div class="disks">';
      for (var i = 0; i < Math.min(3, pc.disks.length); i++) {
        var d = pc.disks[i];
        var used = Math.max(0, (d.total || 0) - (d.free || 0));
        var dp = d.total ? (used / d.total) * 100 : 0;
        h += '<div class="disk-row"><span>' + esc(d.name) + '</span>' + meterHtml(dp, '#60a5fa') +
          '<span>' + Math.round(d.free || 0) + ' GB ' + L('free', 'frei') + '</span></div>';
      }
      h += '</div>';
    }

    if (ovCfg.showProcesses && pc.top && pc.top.length) {
      h += '<div class="procs"><div class="procs-hdr">' + L('Top Processes', 'Aktivste Programme') + '</div>';
      for (var p = 0; p < Math.min(4, pc.top.length); p++) {
        var pr = pc.top[p];
        h += '<div class="proc-row"><span class="proc-name">' + esc(pr.name) + '</span>' +
          '<span>' + (pr.pct || 0).toFixed(1) + '%</span>' +
          '<span class="proc-mem">' + Math.round(pr.mem || 0) + ' MB</span></div>';
      }
      h += '</div>';
    }

    pcBodyEl.innerHTML = h;
    refit(pcSlot, pcBodyEl.querySelectorAll('.disk-row, .proc-row').length + '|' + !!g);
    var pcH = pcSlot.offsetHeight || 0;
    var pcResized = lastPcH < 0 || Math.abs(pcH - lastPcH) > 2;
    if (pcResized) lastPcH = pcH;
    if (ovCfg.showAgents) {
      renderAgents(pc.agents);
    } else if (pcResized) {
      autoFitWidgets();
    }
  }

  // ---------- Weather Fetching (30-Min Cache) ----------
  var W_CACHE_KEY = 'arkuzo_overlay_weather_v2';
  var W_TTL_MS = 30 * 60 * 1000;

  function parseLoc(raw) {
    if (!raw) return null;
    try {
      var o = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (o && typeof o.lat === 'number' && typeof o.lon === 'number') return o;
    } catch (e) {}
    return null;
  }

  function mapWeather(code, isDay) {
    if (code === 0) return { label: L('Clear Sky', 'Klarer Himmel'), icon: isDay ? 'clear-day' : 'clear-night' };
    if (code === 1 || code === 2) return { label: L('Partly Cloudy', 'Teils bewölkt'), icon: isDay ? 'partly-cloudy' : 'clear-night' };
    if (code === 3) return { label: L('Overcast', 'Bedeckt'), icon: 'cloudy' };
    if (code === 45 || code === 48) return { label: L('Misty Fog', 'Nebel'), icon: 'fog' };
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { label: L('Rain', 'Regen'), icon: 'rain' };
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: L('Snow', 'Schnee'), icon: 'snow' };
    if (code >= 95) return { label: L('Thunderstorm', 'Gewitter'), icon: 'storm' };
    return { label: L('Cloudy', 'Bewölkt'), icon: 'cloudy' };
  }

  function fmtTemp(c) {
    if (c == null || !isFinite(c)) return '--°';
    var isF = String(ovCfg.weatherUnits || '').indexOf('Fahrenheit') >= 0;
    return isF ? Math.round(c * 9 / 5 + 32) + '°F' : Math.round(c) + '°C';
  }

  function deg(c) { return fmtTemp(c).replace(/[CF]$/, ''); }

  // Every second hour of the next ten.
  function renderHours(hours) {
    var next = hours.filter(function (h, i) { return i % 2 === 1; }).slice(0, 5);
    wHoursEl.hidden = !next.length;
    var temps = next.map(function (h) { return h.tempC; });
    var low = Math.min.apply(null, temps), span = Math.max(4, Math.max.apply(null, temps) - low);
    function level(h) { return ((h.tempC - low) / span).toFixed(2); }
    var line = next.map(function (h, i) { return (10 + i * 20) + ',' + (20 - level(h) * 20).toFixed(1); });
    wHoursEl.innerHTML = '<svg class="w-curve" viewBox="0 0 100 20" preserveAspectRatio="none"><polyline vector-effect="non-scaling-stroke" points="' + line.join(' ') + '"/>' +
      line.map(dot).join('') + '</svg>' + next.map(function (h) {
      var icon = mapWeather(h.code, h.day).icon;
      return '<div class="w-hour" style="--t:' + level(h) + '"><span>' + esc(h.at) + '</span><i class="w-ico" data-w="' + icon + '">' + SVG_ICONS[icon] + '</i><b>' + deg(h.tempC) + '</b>' +
        '<small>' + (h.rain >= 10 ? Math.round(h.rain) + '%' : '') + '</small></div>';
    }).join('');
  }

  function renderWeather() {
    if (!mounted || !weatherData) return;
    var info = mapWeather(weatherData.code, weatherData.isDay);
    wIconEl.innerHTML = SVG_ICONS[info.icon] || SVG_ICONS['cloudy'];
    wIconEl.setAttribute('data-w', info.icon);
    wTempEl.textContent = fmtTemp(weatherData.tempC);
    wCondEl.textContent = info.label;
    wLocEl.textContent = weatherData.locName || L('Local Weather', 'Wetter hier');
    wFeelsEl.textContent = deg(weatherData.feelsC);
    wWindEl.textContent = Math.round(weatherData.windKmh || 0) + ' km/h';
    wHumEl.textContent = Math.round(weatherData.humidity || 0) + '%';
    wRangeEl.hidden = weatherData.maxC == null || weatherData.minC == null;
    wRangeEl.firstChild.textContent = deg(weatherData.maxC);
    wRangeEl.lastChild.textContent = deg(weatherData.minC);
    renderHours(weatherData.hours || []);
    autoFitWidgets();
  }

  function fetchWeatherFor(loc, forceRefresh) {
    if (!loc) return;
    try {
      if (!forceRefresh) {
        var cRaw = localStorage.getItem(W_CACHE_KEY);
        if (cRaw) {
          var c = JSON.parse(cRaw);
          if (c && c.ts && (Date.now() - c.ts) < W_TTL_MS &&
              Math.abs((c.lat || 0) - loc.lat) < 0.03 && Math.abs((c.lon || 0) - loc.lon) < 0.03 && c.data) {
            weatherData = c.data;
            renderWeather();
            return;
          }
        }
      }
    } catch (e) {}

    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + loc.lat + '&longitude=' + loc.lon +
      '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
      '&hourly=temperature_2m,precipitation_probability,weather_code,is_day&forecast_hours=12&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto';
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.current) throw new Error('no weather');
      var cur = d.current, h = d.hourly || {}, day = d.daily || {};
      weatherData = {
        tempC: cur.temperature_2m,
        feelsC: cur.apparent_temperature,
        humidity: cur.relative_humidity_2m,
        code: cur.weather_code,
        windKmh: cur.wind_speed_10m,
        isDay: cur.is_day === 1,
        maxC: (day.temperature_2m_max || [])[0],
        minC: (day.temperature_2m_min || [])[0],
        hours: (h.time || []).map(function (t, i) {
          return { at: t.slice(11, 13), tempC: h.temperature_2m[i], rain: (h.precipitation_probability || [])[i] || 0, code: h.weather_code[i], day: h.is_day[i] === 1 };
        }),
        locName: loc.name || 'Local Weather'
      };
      try {
        localStorage.setItem(W_CACHE_KEY, JSON.stringify({ ts: Date.now(), lat: loc.lat, lon: loc.lon, data: weatherData }));
      } catch (e) {}
      renderWeather();
    }).catch(retryWeather);
  }

  // Often there is no network yet when Windows starts. Without this the widget would stay empty for half an hour.
  function retryWeather() {
    if (!weatherRetry) weatherRetry = setTimeout(function () {
      weatherRetry = 0;
      if (weatherTimer !== null) syncWeather(true);
    }, 60000);
  }

  function syncWeather(forceRefresh) {
    if (!ovCfg.showWeather) return;
    var loc = parseLoc(ovCfg.weatherLocation);
    if (loc) {
      fetchWeatherFor(loc, forceRefresh);
      return;
    }

    try {
      if (!forceRefresh) {
        var cRaw = localStorage.getItem(W_CACHE_KEY);
        if (cRaw) {
          var c = JSON.parse(cRaw);
          if (c && c.ts && (Date.now() - c.ts) < W_TTL_MS && c.data) {
            weatherData = c.data;
            renderWeather();
            return;
          }
        }
      }
    } catch (e) {}

    fetch('https://ipwho.is/').then(function (r) { return r.json(); }).then(function (ip) {
      if (!ip || !ip.latitude || !ip.longitude) throw new Error('no place');
      fetchWeatherFor({
        lat: Number(ip.latitude),
        lon: Number(ip.longitude),
        name: ip.city ? (ip.city + (ip.country ? ', ' + ip.country : '')) : 'Local Weather'
      }, true);
    }).catch(function () {
      fetch('https://get.geojs.io/v1/ip/geo.json').then(function (r) { return r.json(); }).then(function (g) {
        if (!g || !g.latitude || !g.longitude) throw new Error('no place');
        fetchWeatherFor({
          lat: Number(g.latitude),
          lon: Number(g.longitude),
          name: g.city ? (g.city + (g.country ? ', ' + g.country : '')) : 'Local Weather'
        }, true);
      }).catch(retryWeather);
    });
  }

  // The Widgets page of the app shows this display: the same readings on a page of the same size, and the wallpaper as it looks now.
  function sendContent(m) {
    function post(d) { window.chrome.webview.postMessage(d); }
    var song = music && ovCfg.showMusic ? music.media() : null;
    if (song && song.cover && song.coverVersion === m.cover) {
      song = Object.assign({}, song);
      delete song.cover;
    }
    post({ type: 'widgetContent', w: window.innerWidth, h: window.innerHeight, pc: lastPcData, hist: pcHist, weather: weatherData, music: song });
    if (m.picture && window.arkuzo && window.arkuzo.picture) window.arkuzo.picture(function (url) { post({ type: 'widgetPicture', picture: url }); });
  }

  function showContent(m) {
    if (m.hist) pcHist = m.hist;
    if (m.pc) renderPc(m.pc, true);
    if (m.weather && JSON.stringify(m.weather) !== JSON.stringify(weatherData)) {
      weatherData = m.weather;
      renderWeather();
    }
  }

  function applyOverlayConfig(next) {
    if (!next) return;
    for (var k in next) {
      if (Object.prototype.hasOwnProperty.call(next, k)) ovCfg[k] = next[k];
    }
    applyLayout();
    if (lastPcData) renderPc(lastPcData, true);

    syncTimers();
  }

  function updateClock() {
    tickClock();
    clockTimer = setTimeout(updateClock, 60000 - Date.now() % 60000);
  }

  function syncTimers() {
    var active = mounted && !overlayPaused && !document.hidden;
    if (!active || !ovCfg.showClock) {
      clearTimeout(clockTimer);
      clockTimer = null;
    } else if (clockTimer === null) {
      updateClock();
    }

    var key = String(ovCfg.weatherLocation || '');
    var changed = key !== lastWeatherFetchKey;
    if (!active || !ovCfg.showWeather || changed) {
      clearInterval(weatherTimer);
      weatherTimer = null;
    }
    if (!active || !ovCfg.showWeather) return;
    if (weatherTimer === null) {
      lastWeatherFetchKey = key;
      syncWeather(changed);
      weatherTimer = setInterval(function () { syncWeather(true); }, W_TTL_MS);
    } else if (weatherData) {
      renderWeather();
    }
  }

  function initBridge() {
    document.addEventListener('visibilitychange', syncTimers);
    if (window.arkuzo) {
      if (window.arkuzo.onPause) window.arkuzo.onPause(function (paused) {
        overlayPaused = !!paused;
        syncTimers();
      });
      if (window.arkuzo.onOverlay) window.arkuzo.onOverlay(applyOverlayConfig);
      if (window.arkuzo.onTelemetry) window.arkuzo.onTelemetry(renderPc);
    }

    if (window.chrome && window.chrome.webview) {
      window.chrome.webview.addEventListener('message', function (ev) {
        var m = ev.data;
        if (m && m.type === 'requestBounds') reportWidgetBounds(true);
        if (m && m.type === 'requestContent') sendContent(m);
        if (m && m.type === 'profilePointer') profilePointer(m);
        if (m && m.type === 'widgetContent') showContent(m);
      });
    }

    if (window.location.search.indexOf('previewOverlay=1') !== -1) {
      var mStyle = /[?&]previewStyle=([^&]+)/.exec(window.location.search);
      var pStyle = mStyle ? decodeURIComponent(mStyle[1]) : 'Obsidian Glass';
      applyOverlayConfig({
        showClock: true,
        clockX: 0.82,
        clockY: 0.04,
        showPc: true,
        showProcesses: true,
        pcX: 0.78,
        pcY: 0.21,
        showWeather: true,
        weatherX: 0.03,
        weatherY: 0.72,
        showAgents: true,
        agentsX: 0.03,
        agentsY: 0.05,
        glassOpacity: 84,
        widgetScale: 100,
        widgetStyle: pStyle
      });
      weatherData = {
        tempC: 21,
        feelsC: 20,
        humidity: 52,
        code: 2,
        windKmh: 12,
        isDay: true,
        maxC: 24,
        minC: 13,
        hours: [],
        locName: 'Berlin, Germany'
      };
      renderWeather();
      renderPc({
        host: 'DESKTOP-ARKUZO',
        cpuName: 'Intel Core i5-14400F',
        cpu: 14,
        memUsed: 8.6,
        memTotal: 16.0,
        gpu: { name: 'RTX 5060', load: 5, temp: 41, memUsed: 1640, memTotal: 8151 },
        disks: [{ name: 'C:', total: 952.8, free: 216.0 }, { name: 'G:', total: 952.8, free: 205.0 }],
        down: 24576,
        up: 5120,
        uptime: 18420,
        top: [
          { name: 'Arkuzo', pct: 0.4, mem: 145 },
          { name: 'Code', pct: 1.8, mem: 640 },
          { name: 'Discord', pct: 0.3, mem: 420 }
        ],
        agents: [
          { key: 'antigravity', name: 'Antigravity', status: 'Working', cpu: 3.4, mem: 840, subprocs: 6, uptime: 1920 },
          { key: 'codex', name: 'Codex', status: 'Running', cpu: 0.2, mem: 215, subprocs: 2, uptime: 640 }
        ]
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      ensureMounted();
      initBridge();
    });
  } else {
    ensureMounted();
    initBridge();
  }
})();
