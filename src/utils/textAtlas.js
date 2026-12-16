import * as THREE from 'three'

/* ------------------------------------------------------------------ *
 * Atlas grid — 9 x 13 = 117 cells, one per language.
 * Kept under 4096px per axis so mipmaps are always available.
 * ------------------------------------------------------------------ */
const COLS = 9
const ROWS = 13
const CELL_W = 340
const CELL_H = 128
const PAD = 14
const BASE_FONT_PX = 66
const MIN_FONT_PX = 11
const MAX_LINES = 3
const LEADING = 1.14
const GLYPH_WEIGHT = 600

const LATIN_FAMILY = 'Cormorant Garamond'

/* Long phrases are wrapped instead of being shrunk to an unreadable sliver:
 * a two-line cell keeps the quad aspect near 2:1, so the world-space glyph
 * height stays at WORD_HEIGHT instead of collapsing to a third of it. */
const SCRIPTS = [
  { id: 'kana', re: /[\u3040-\u30FF\u31F0-\u31FF]/, family: 'Noto Serif JP' },
  { id: 'hangul', re: /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/, family: 'Noto Serif KR' },
  { id: 'han', re: /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/, family: 'Noto Serif SC' },
  { id: 'hebrew', re: /[\u0590-\u05FF\uFB1D-\uFB4F]/, family: 'Noto Serif Hebrew', rtl: true },
  {
    id: 'arabic',
    re: /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/,
    family: 'Noto Naskh Arabic',
    rtl: true,
  },
  { id: 'syriac', re: /[\u0700-\u074F]/, family: 'Noto Naskh Arabic', rtl: true },
  { id: 'ethiopic', re: /[\u1200-\u137F]/, family: 'Noto Serif Ethiopic' },
  { id: 'armenian', re: /[\u0530-\u058F]/, family: 'Noto Serif Armenian' },
  { id: 'georgian', re: /[\u10A0-\u10FF\u2D00-\u2D2F]/, family: 'Noto Serif Georgian' },
  { id: 'greek', re: /[\u0370-\u03FF\u1F00-\u1FFF]/, family: 'Noto Serif' },
  { id: 'cyrillic', re: /[\u0400-\u04FF\u0500-\u052F]/, family: LATIN_FAMILY },
  { id: 'devanagari', re: /[\u0900-\u097F\uA8E0-\uA8FF]/, family: 'Noto Serif Devanagari' },
  { id: 'bengali', re: /[\u0980-\u09FF]/, family: 'Noto Serif Bengali' },
  { id: 'gurmukhi', re: /[\u0A00-\u0A7F]/, family: 'Noto Serif Gurmukhi' },
  { id: 'gujarati', re: /[\u0A80-\u0AFF]/, family: 'Noto Serif Gujarati' },
  { id: 'oriya', re: /[\u0B00-\u0B7F]/, family: 'Noto Serif Oriya' },
  { id: 'tamil', re: /[\u0B80-\u0BFF]/, family: 'Noto Serif Tamil' },
  { id: 'telugu', re: /[\u0C00-\u0C7F]/, family: 'Noto Serif Telugu' },
  { id: 'kannada', re: /[\u0C80-\u0CFF]/, family: 'Noto Serif Kannada' },
  { id: 'malayalam', re: /[\u0D00-\u0D7F]/, family: 'Noto Serif Malayalam' },
  { id: 'sinhala', re: /[\u0D80-\u0DFF]/, family: 'Noto Serif Sinhala' },
  { id: 'thai', re: /[\u0E00-\u0E7F]/, family: 'Noto Serif Thai', charWrap: true },
  { id: 'lao', re: /[\u0E80-\u0EFF]/, family: 'Noto Serif Lao', charWrap: true },
  { id: 'tibetan', re: /[\u0F00-\u0FFF]/, family: 'Noto Serif Tibetan', charWrap: true },
  { id: 'myanmar', re: /[\u1000-\u109F\uAA60-\uAA7F]/, family: 'Noto Sans Myanmar', charWrap: true },
  { id: 'khmer', re: /[\u1780-\u17FF\u19E0-\u19FF]/, family: 'Noto Serif Khmer', charWrap: true },
]

const segmenter =
  typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null

function graphemes(text) {
  if (segmenter) return Array.from(segmenter.segment(text), (s) => s.segment)
  return Array.from(text)
}

function detectScript(text) {
  for (const s of SCRIPTS) if (s.re.test(text)) return s
  return { id: 'latin', re: null, family: LATIN_FAMILY }
}

function fontFor(script, px) {
  const fallbacks =
    script.family === LATIN_FAMILY
      ? 'Georgia, "Times New Roman", "Noto Serif", serif'
      : `"Noto Serif", Georgia, serif`
  return `${GLYPH_WEIGHT} ${px}px "${script.family}", ${fallbacks}`
}

/* ------------------------------------------------------------------ *
 * Font loading
 * ------------------------------------------------------------------ */
const CSS_URL_BASE = 'https://fonts.googleapis.com/css2'

function alreadyLinked(family) {
  const needle = `family=${family.replace(/ /g, '+')}`
  return [...document.querySelectorAll('link[rel="stylesheet"]')].some((link) =>
    (link.href || '').includes(needle),
  )
}

function cssUrlFor(families) {
  const params = [...families]
    .filter((family) => !alreadyLinked(family))
    .sort()
    .map((f) => `family=${f.replace(/ /g, '+')}:wght@400;600`)
    .join('&')
  return `${CSS_URL_BASE}?${params}&display=swap`
}

function injectStylesheet(href) {
  return new Promise((resolve) => {
    const existing = document.querySelector(`link[data-lol-fonts]`)
    if (existing && existing.href === href) {
      resolve()
      return
    }
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = href
    link.dataset.lolFonts = '1'
    link.onload = () => resolve()
    /* a blocked CDN must never stall the atlas — fall back to system faces */
    link.onerror = () => resolve()
    setTimeout(resolve, 9000)
    document.head.appendChild(link)
  })
}

async function loadFace(family, text, timeoutMs) {
  if (typeof document === 'undefined' || !document.fonts?.load) return false
  try {
    const faces = await Promise.race([
      document.fonts.load(`${GLYPH_WEIGHT} 64px "${family}"`, text),
      new Promise((resolve) => setTimeout(() => resolve(null), timeoutMs)),
    ])
    return Array.isArray(faces) && faces.length > 0
  } catch {
    return false
  }
}

/* One request per family, seeded with the real phrase so Google's
 * unicode-range subsetting ships only the glyphs we actually need. */
async function loadFontsFor(entries, perFaceTimeoutMs) {
  const byFamily = new Map()
  for (const entry of entries) {
    const text = String(entry.text ?? '').trim() || 'I love you'
    const script = detectScript(text)
    const seen = byFamily.get(script.family)
    byFamily.set(script.family, seen ? `${seen}${text}` : text)
  }

  await injectStylesheet(cssUrlFor(byFamily.keys()))

  const loaded = []
  const failed = []
  await Promise.all(
    [...byFamily].map(async ([family, sample]) => {
      const ok = await loadFace(family, sample.slice(0, 300), perFaceTimeoutMs)
      ;(ok ? loaded : failed).push(family)
    }),
  )
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, perFaceTimeoutMs)),
    ])
  }
  loaded.sort()
  failed.sort()
  return { loaded, failed }
}

/* ------------------------------------------------------------------ *
 * Text layout
 * ------------------------------------------------------------------ */
function inkOf(ctx, line) {
  const m = ctx.measureText(line)
  const left = m.actualBoundingBoxLeft ?? 0
  const right = m.actualBoundingBoxRight ?? m.width
  const ascent = m.actualBoundingBoxAscent ?? 0
  const descent = m.actualBoundingBoxDescent ?? 0
  return {
    left,
    right,
    ascent,
    descent,
    w: Math.max(1, left + right),
    h: Math.max(1, ascent + descent),
  }
}

function wrapLines(ctx, text, maxW, charWrap) {
  const units = charWrap ? graphemes(text) : text.split(/\s+/).filter(Boolean)
  const joiner = charWrap ? '' : ' '
  const lines = []
  let line = ''
  for (const unit of units) {
    const candidate = line ? line + joiner + unit : unit
    if (line && ctx.measureText(candidate).width > maxW) {
      lines.push(line)
      line = unit
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)
  return lines
}

function layout(ctx, text, script, maxW, maxH) {
  let last = null
  for (let px = BASE_FONT_PX; px >= MIN_FONT_PX; px -= 1) {
    ctx.font = fontFor(script, px)
    const lines = wrapLines(ctx, text, maxW, !!script.charWrap)
    const ink = lines.map((l) => inkOf(ctx, l))
    const lineH = ink.reduce((max, m) => Math.max(max, m.h), 1)
    const w = ink.reduce((max, m) => Math.max(max, m.w), 1)
    const h = lineH * lines.length * LEADING
    const candidate = { px, lines, ink, lineH, w, h }
    if (lines.length <= MAX_LINES && w <= maxW && h <= maxH) return candidate
    last = candidate
  }
  return last
}

/* ------------------------------------------------------------------ *
 * Atlas render
 * ------------------------------------------------------------------ */
export function renderTextAtlas(languages) {
  const width = COLS * CELL_W
  const height = ROWS * CELL_H

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { alpha: true, willReadFrequently: true })

  ctx.clearRect(0, 0, width, height)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const cells = []

  languages.forEach((entry, index) => {
    const col = index % COLS
    const row = Math.floor(index / COLS)
    const cellX = col * CELL_W
    const cellY = row * CELL_H
    const cx = cellX + CELL_W * 0.5
    const cy = cellY + CELL_H * 0.5
    const text = String(entry.text ?? '').trim() || 'I love you'
    const script = detectScript(text)

    ctx.direction = script.rtl ? 'rtl' : 'ltr'

    const box = layout(ctx, text, script, CELL_W - PAD * 2, CELL_H - PAD * 2)
    ctx.font = fontFor(script, box.px)

    const step = box.lineH * LEADING
    const top = cy - ((box.lines.length - 1) * step) / 2

    let x0 = Infinity
    let y0 = Infinity
    let x1 = -Infinity
    let y1 = -Infinity

    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = 'rgba(255, 232, 244, 0.5)'

    box.lines.forEach((line, i) => {
      const lineY = top + i * step
      const ink = box.ink[i]
      x0 = Math.min(x0, cx - ink.left)
      x1 = Math.max(x1, cx + ink.right)
      y0 = Math.min(y0, lineY - ink.ascent)
      y1 = Math.max(y1, lineY + ink.descent)

      ctx.shadowBlur = 10
      ctx.fillText(line, cx, lineY)
      ctx.shadowBlur = 4
      ctx.fillText(line, cx, lineY)
      ctx.shadowBlur = 0
      ctx.fillText(line, cx, lineY)
    })

    ctx.direction = 'ltr'

    /* guard band keeps the glow inside the cell so mipmaps cannot bleed
     * a neighbouring language into this one */
    const gx0 = Math.max(cellX + 1, x0 - PAD)
    const gy0 = Math.max(cellY + 1, y0 - PAD)
    const gx1 = Math.min(cellX + CELL_W - 1, x1 + PAD)
    const gy1 = Math.min(cellY + CELL_H - 1, y1 + PAD)
    const bw = Math.max(2, gx1 - gx0)
    const bh = Math.max(2, gy1 - gy0)

    cells.push({
      index,
      lang: entry.lang ?? `Language ${index + 1}`,
      text,
      script: script.id,
      family: script.family,
      rtl: !!script.rtl,
      lines: box.lines.length,
      fontPx: box.px,
      clipped: box.w > CELL_W - PAD * 2 || box.h > CELL_H - PAD * 2 || box.lines.length > MAX_LINES,
      uOffset: gx0 / width,
      vOffset: 1 - gy1 / height,
      uScale: bw / width,
      vScale: bh / height,
      aspect: bw / bh,
      cellWidthPx: bw,
      cellHeightPx: bh,
    })
  })

  /* Alpha-only upload: the shader samples one channel, so an R8 texture
   * costs a quarter of the RGBA canvas texture plus its mip chain. */
  const rgba = ctx.getImageData(0, 0, width, height).data
  const alpha = new Uint8Array(width * height)
  for (let i = 0, j = 3; i < alpha.length; i++, j += 4) alpha[i] = rgba[j]

  const texture = new THREE.DataTexture(alpha, width, height, THREE.RedFormat, THREE.UnsignedByteType)
  texture.colorSpace = THREE.NoColorSpace
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.unpackAlignment = 1
  texture.needsUpdate = true

  return { texture, canvas, cells, width, height, columns: COLS, rows: ROWS }
}

/* ------------------------------------------------------------------ *
 * Inspector — proves all 117 entries rendered with the right face
 * ------------------------------------------------------------------ */
export function atlasReport({ canvas, cells, width, height, fonts }) {
  const rows = cells
    .map((c) => {
      const sx = Math.round(c.uOffset * width)
      const sy = Math.round((1 - c.vOffset - c.vScale) * height)
      const sw = Math.round(c.uScale * width)
      const sh = Math.round(c.vScale * height)
      const flag = c.clipped ? ' class="warn"' : ''
      return `<tr${flag}><td>${c.index}</td><td>${escapeHtml(c.lang)}</td><td>${c.script}</td><td>${escapeHtml(
        c.family,
      )}</td><td>${fonts.loaded.includes(c.family) ? 'yes' : '<b>NO</b>'}</td><td>${
        c.rtl ? 'rtl' : 'ltr'
      }</td><td>${c.lines}</td><td>${c.fontPx}</td><td>${sw}×${sh}</td><td>${c.aspect.toFixed(
        2,
      )}</td><td><canvas data-sx="${sx}" data-sy="${sy}" data-sw="${sw}" data-sh="${sh}" width="${Math.min(
        260,
        Math.max(24, sw),
      )}" height="${Math.max(10, Math.round(Math.min(260, Math.max(24, sw)) * (sh / sw)))}"></canvas></td><td>${escapeHtml(
        c.text,
      )}</td></tr>`
    })
    .join('')

  return `<!doctype html><meta charset="utf-8"><title>Language of Love — text atlas</title>
<style>
body{background:#0b0b0d;color:#e8e2e6;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;margin:0;padding:18px}
h1{font-size:15px;letter-spacing:.1em;margin:0 0 4px}
.meta{color:#9a8f96;margin-bottom:14px}
.atlas{max-width:100%;border:1px solid #2a2a30;background:#000}
table{border-collapse:collapse;width:100%;margin-top:16px}
th,td{border-bottom:1px solid #1e1e24;padding:4px 6px;text-align:left;vertical-align:middle}
th{color:#ff8fc4;font-weight:400;letter-spacing:.08em;position:sticky;top:0;background:#0b0b0d}
tr.warn td{background:#2a1a10}
canvas{background:#000;border:1px solid #232329;max-width:260px}
.ok{color:#6ee7a8}.bad{color:#ff8080}
</style>
<h1>TEXT ATLAS — ${cells.length} languages</h1>
<div class="meta">${width}×${height} px · R8 single channel · ${(
    (width * height * 1.34) /
    1048576
  ).toFixed(1)} MB GPU with mipmaps<br>
fonts loaded <span class="ok">${fonts.loaded.length}</span>: ${escapeHtml(fonts.loaded.join(', '))}<br>
fonts <span class="${fonts.failed.length ? 'bad' : 'ok'}">missing ${fonts.failed.length}</span>: ${escapeHtml(
    fonts.failed.join(', ') || 'none',
  )}<br>
clipped cells: ${cells.filter((c) => c.clipped).length} · multi-line cells: ${cells.filter((c) => c.lines > 1).length}</div>
<canvas class="atlas" id="atlas" width="${width}" height="${height}"></canvas>
<table><thead><tr><th>#</th><th>language</th><th>script</th><th>font family</th><th>loaded</th><th>dir</th><th>lines</th><th>px</th><th>ink</th><th>aspect</th><th>cell</th><th>text</th></tr></thead><tbody>${rows}</tbody></table>
<script>
const src = window.__atlasCanvas;
const atlas = document.getElementById('atlas');
atlas.getContext('2d').drawImage(src, 0, 0);
document.querySelectorAll('tbody canvas').forEach(c => {
  const g = c.getContext('2d');
  g.drawImage(src, +c.dataset.sx, +c.dataset.sy, +c.dataset.sw, +c.dataset.sh, 0, 0, c.width, c.height);
});
<\/script>`
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
  )
}

export function openAtlasInspector(atlas) {
  const win = window.open('', '_blank')
  if (!win) return null
  win.__atlasCanvas = atlas.canvas
  win.document.write(atlasReport(atlas))
  win.document.close()
  return win
}

/** Loads the webfonts every entry needs, then bakes the atlas. */
export async function buildTextAtlas(languages, perFaceTimeoutMs = 3500) {
  const fonts = await loadFontsFor(languages, perFaceTimeoutMs)
  const atlas = renderTextAtlas(languages)
  atlas.fonts = fonts
  return atlas
}
