import * as THREE from 'three'

/**
 * Text atlas layout: 9 x 13 = 117 cells, one per language.
 * Canvas stays under the 4096px limit in both axes so mipmaps are always available.
 */
const COLS = 9
const ROWS = 13
const CELL_W = 420
const CELL_H = 150
const PAD = 18
const BASE_FONT_PX = 78
const MIN_FONT_PX = 26

const RTL_RE =
  /[\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0750-\u077F\u08A0-\u08FF\uFB1D-\uFB4F\uFB50-\uFDFF\uFE70-\uFEFF]/
const CJK_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/
const INDIC_RE = /[\u0900-\u097F\u0980-\u09FF\u0A00-\u0A7F\u0A80-\u0AFF\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0D80-\u0DFF\u0E00-\u0E7F\u0E80-\u0EFF\u0F00-\u0FFF\u1000-\u109F\u1780-\u17FF]/

function fontStack(text, px) {
  const weight = 500
  if (CJK_RE.test(text)) {
    return `${weight} ${px}px "Cormorant Garamond", "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif`
  }
  if (INDIC_RE.test(text)) {
    return `${weight} ${px}px "Noto Sans Devanagari", "Noto Sans Bengali", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Thai", "Noto Sans Khmer", "Noto Sans Myanmar", "Noto Sans Tibetan", "Noto Sans Sinhala", "Nirmala UI", sans-serif`
  }
  return `${weight} ${px}px "Cormorant Garamond", Georgia, "Times New Roman", "Noto Serif", "Segoe UI", serif`
}

function measureInk(ctx, text, cx, cy) {
  const m = ctx.measureText(text)
  const left = m.actualBoundingBoxLeft ?? CELL_W
  const right = m.actualBoundingBoxRight ?? CELL_W
  const ascent = m.actualBoundingBoxAscent ?? CELL_H * 0.5
  const descent = m.actualBoundingBoxDescent ?? CELL_H * 0.2
  return {
    x0: cx - left,
    y0: cy - ascent,
    w: Math.max(1, left + right),
    h: Math.max(1, ascent + descent),
  }
}

/**
 * Renders every phrase into one offscreen canvas and returns a CanvasTexture plus
 * the trimmed UV bounding box of each cell.
 */
export function renderTextAtlas(languages) {
  const width = COLS * CELL_W
  const height = ROWS * CELL_H

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { alpha: true })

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

    const rtl = RTL_RE.test(text)
    ctx.direction = rtl ? 'rtl' : 'ltr'

    const maxW = CELL_W - PAD * 2
    const maxH = CELL_H - PAD * 2

    ctx.font = fontStack(text, BASE_FONT_PX)
    let probe = measureInk(ctx, text, cx, cy)
    let px = BASE_FONT_PX * Math.min(maxW / probe.w, maxH / probe.h, 1)
    px = Math.max(MIN_FONT_PX, Math.min(BASE_FONT_PX, px))

    ctx.font = fontStack(text, px)
    const ink = measureInk(ctx, text, cx, cy)

    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = 'rgba(255, 236, 246, 0.55)'
    ctx.shadowBlur = 12
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0
    ctx.fillText(text, cx, cy)
    ctx.shadowBlur = 5
    ctx.fillText(text, cx, cy)
    ctx.shadowBlur = 0
    ctx.fillText(text, cx, cy)

    const gx0 = Math.max(cellX + 1, ink.x0 - PAD)
    const gy0 = Math.max(cellY + 1, ink.y0 - PAD)
    const gx1 = Math.min(cellX + CELL_W - 1, ink.x0 + ink.w + PAD)
    const gy1 = Math.min(cellY + CELL_H - 1, ink.y0 + ink.h + PAD)
    const bw = Math.max(2, gx1 - gx0)
    const bh = Math.max(2, gy1 - gy0)

    cells.push({
      index,
      lang: entry.lang ?? `Language ${index + 1}`,
      text,
      rtl,
      uOffset: gx0 / width,
      vOffset: 1 - gy1 / height,
      uScale: bw / width,
      vScale: bh / height,
      aspect: bw / bh,
      cellWidthPx: bw,
      cellHeightPx: bh,
    })
  })

  ctx.direction = 'ltr'

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.NoColorSpace
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.premultiplyAlpha = false
  texture.needsUpdate = true

  return { texture, canvas, cells, width, height, columns: COLS, rows: ROWS }
}

/** Waits for webfonts so the atlas is never baked with fallback metrics. */
export async function buildTextAtlas(languages, timeoutMs = 4000) {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ])
  }
  return renderTextAtlas(languages)
}
