// Fills app/ui, app/themes and app/data.json from a published version of the app, so the page runs the real thing.
// Run it after every release of the app and after every change to app.js, app.css or shim.js:
// node build-app.mjs ../arkuzo-wallpaper-app [origin/main]     (needs git, tar and ffmpeg)
import {execFileSync as run} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const repo = process.argv[2], rev = process.argv[3] || 'origin/main'
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'arkuzo-')), app = path.join(import.meta.dirname, 'app')
run('git', ['-C', repo, 'archive', '-o', path.join(tmp, 'a.tar'), rev, 'VERSION', 'ui', 'wallpapers', 'workshop', 'src/WallpaperHost.cs'])
run('tar', ['-xf', 'a.tar'], {cwd: tmp})
const read = f => fs.readFileSync(path.join(tmp, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
// Cloudflare keeps scripts for hours, so every one of them carries a version.
const stamp = createHash('sha1')
for (const f of ['shim.js', 'app.js', 'app.css', 'loop.html']) stamp.update(fs.readFileSync(path.join(app, f)))
const v = read('VERSION').trim() + '-' + stamp.digest('hex').slice(0, 6)
const fresh = html => html.replace(/\b(src|href)="(?!https?:|data:)([^"?]+\.(?:js|css))(?:\?[^"]*)?"/g, `$1="$2?v=${v}"`)
for (const d of ['ui', 'themes']) fs.rmSync(path.join(app, d), {recursive: true, force: true})

// Nothing on the page may talk to another server, whatever a theme asks for.
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' data: blob:; object-src 'none'">`
const head = (file, tags) => {
  const html = fs.readFileSync(file, 'utf8'), next = html.replace(/<head\b[^>]*>/i.test(html) ? /<head\b[^>]*>/i : /<!doctype[^>]*>(\s*<html[^>]*>)?/i, m => m + '\n<meta name="robots" content="noindex">\n' + csp + tags)
  if (next === html) throw Error('No place for the scripts in ' + file)
  fs.writeFileSync(file, fresh(next))
}

fs.cpSync(path.join(tmp, 'ui'), path.join(app, 'ui'), {recursive: true})
const fonts = 'https://arkuzo-ui.local/widgets/', overlay = read('ui/overlay.js')
if (!overlay.includes(fonts)) throw Error('overlay.js: the font address has changed')
fs.writeFileSync(path.join(app, 'ui/overlay.js'), overlay.replaceAll(fonts, '/app/ui/widgets/'))
head(path.join(app, 'ui/index.html'), '\n<script src="../shim.js"></script>')
head(path.join(app, 'ui/widget-preview.html'), '')

// What the app adds to every wallpaper, in the same order (WallpaperHost.InitializeAsync)
const bridge = /string BuildBridgeScript\(\)\s*\{\s*return @"([\s\S]*?\n\}\)\(\);)"/.exec(read('src/WallpaperHost.cs'))
if (!bridge) throw Error('WallpaperHost.cs: the bridge was not found')
fs.writeFileSync(path.join(app, 'ui/desktop.js'), [bridge[1].replaceAll('""', '"'),
  ...['render-scale', 'ambient', 'clock-faces', 'music'].map(f => read(`ui/${f}.js`)), fs.readFileSync(path.join(app, 'ui/overlay.js'), 'utf8')].join('\n'))

const themes = []
for (const root of ['wallpapers', 'workshop']) for (const id of fs.readdirSync(path.join(tmp, root))) {
  const from = path.join(tmp, root, id), to = path.join(app, 'themes', root, id)
  if (!fs.statSync(from).isDirectory()) { if (id.endsWith('.js')) { fs.mkdirSync(path.dirname(to), {recursive: true}); fs.copyFileSync(from, to) } continue }
  const o = JSON.parse(read(`${root}/${id}/octos.json`)), at = `/app/themes/${root}/${id}/`
  fs.cpSync(from, to, {recursive: true, filter: f => !/octos\.json$|\.md$/.test(f)})
  head(path.join(to, o.entry), '\n<script src="/app/shim.js"></script>\n<script src="/app/ui/desktop.js"></script>')
  run('ffmpeg', ['-v', 'error', '-y', '-i', path.join(from, o.image), '-vf', 'scale=256:144:force_original_aspect_ratio=increase:flags=lanczos,crop=256:144', '-q:v', '82', path.join(to, 'thumb.webp')])
  themes.push({id, name: o.name, author: o.author, version: o.version, description: o.description || '', workshop: root === 'workshop', audio: !!o.audio,
    page: at + o.entry, image: at + o.image, thumb: at + 'thumb.webp', options: Object.entries(o.options || {}).map(([k, v]) => ({id: k, ...v}))})
}
themes.sort((a, b) => a.workshop - b.workshop || a.name.localeCompare(b.name))
fs.writeFileSync(path.join(app, 'data.json'), JSON.stringify({version: read('VERSION').trim(), themes}))
fs.rmSync(tmp, {recursive: true, force: true})
for (const f of ['index.html', 'loop.html'].map(f => path.join(app, f))) fs.writeFileSync(f, fresh(fs.readFileSync(f, 'utf8')))
console.log(themes.length + ' themes, ' + v)
