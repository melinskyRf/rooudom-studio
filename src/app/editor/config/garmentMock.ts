import type { ProductCategory } from '../../data/products'

/**
 * Generates a flat garment silhouette as an SVG data-URI, tinted with the
 * garment color. This stands in for the "pre-rendered base image per color"
 * that the spec recommends — it keeps the architecture identical while the
 * project has no photographic mockup assets yet. Swapping in real mockups
 * later is a one-line change in editorConfig.ts (replace `baseImage`).
 *
 * The SVG fills the whole canvas viewBox (canvasSize). The print area is a
 * separate rectangle configured per product and rendered as a DOM overlay,
 * not part of this mockup.
 */

type MockParams = {
  category: ProductCategory
  color: string
  /** canvas dimensions the SVG should fill (viewBox = 0 0 w h) */
  canvasSize: { w: number; h: number }
}

/** A darker shade of the garment color, for subtle edges/shading. */
function edgeColor(hex: string): string {
  const c = hex.replace('#', '')
  const n = c.length === 3
    ? c.split('').map(ch => ch + ch).join('')
    : c
  const r = Math.max(0, Math.round(parseInt(n.slice(0, 2), 16) * 0.78))
  const g = Math.max(0, Math.round(parseInt(n.slice(2, 4), 16) * 0.78))
  const b = Math.max(0, Math.round(parseInt(n.slice(4, 6), 16) * 0.78))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

/** true if the garment color is light (so we darken edges a lot, not a little) */
export function isLight(hex: string): boolean {
  const c = hex.replace('#', '')
  const n = c.length === 3 ? c.split('').map(ch => ch + ch).join('') : c
  const r = parseInt(n.slice(0, 2), 16)
  const g = parseInt(n.slice(2, 4), 16)
  const b = parseInt(n.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 150
}

export function contrastingColor(hex: string): string {
  return isLight(hex) ? '#0a0a0a' : '#f5f5f5'
}

/**
 * T-shirt / jacket body path (FRONT), drawn in a 0..600 × 0..700 coordinate space and
 * scaled via SVG viewBox to any canvas size. Returns a path `d` string.
 * Kept generic enough for both categories; jackets add a center zipper line.
 */
function bodyPath(category: ProductCategory): string {
  void category
  return [
    'M 210 95',
    'L 110 130',
    'L 20 175',
    'L 5 285',
    'L 80 300',
    'L 100 250',
    'L 100 700',
    'L 500 700',
    'L 500 250',
    'L 520 300',
    'L 595 285',
    'L 580 175',
    'L 490 130',
    'L 390 95',
    'Q 300 140 210 95',
    'Z',
  ].join(' ')
}

/**
 * T-shirt / jacket body path (BACK) — similar silhouette with a higher neckline.
 */
function bodyPathBack(): string {
  return [
    'M 210 95',
    'L 110 130',
    'L 20 175',
    'L 5 285',
    'L 80 300',
    'L 100 250',
    'L 100 700',
    'L 500 700',
    'L 500 250',
    'L 520 300',
    'L 595 285',
    'L 580 175',
    'L 490 130',
    'L 390 95',
    'Q 300 120 210 95',
    'Z',
  ].join(' ')
}

function collarPath(): string {
  return 'M 215 96 Q 300 145 385 96'
}

function collarPathBack(): string {
  return 'M 215 96 Q 300 125 385 96'
}

/**
 * Build the front silhouette SVG.
 */
export function buildGarmentMock({ category, color, canvasSize }: MockParams): string {
  const { w, h } = canvasSize
  const edge = edgeColor(color)
  const strokeWidth = isLight(color) ? 2 : 1.5
  const strokeColor = isLight(color) ? '#b8b8b8' : edge

  const zipper =
    category === 'jaqueta'
      ? `<line x1="300" y1="120" x2="300" y2="638" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="0.5" />`
      : ''

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
  <g transform="scale(${w / 600} ${h / 700})">
    <path d="${bodyPath(category)}" fill="${color}" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>
    <path d="${collarPath()}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="0.7"/>
    ${zipper}
  </g>
</svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * Build the back silhouette SVG — higher neckline, no zipper, optional yoke seam.
 */
export function buildGarmentMockBack({ category, color, canvasSize }: MockParams): string {
  const { w, h } = canvasSize
  const edge = edgeColor(color)
  const strokeWidth = isLight(color) ? 2 : 1.5
  const strokeColor = isLight(color) ? '#b8b8b8' : edge

  // Yoke seam line across the upper back
  const yokeLine =
    category === 'camiseta'
      ? `<path d="M 130 180 Q 300 160 470 180" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="0.35"/>`
      : ''

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
  <g transform="scale(${w / 600} ${h / 700})">
    <path d="${bodyPathBack()}" fill="${color}" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>
    <path d="${collarPathBack()}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="0.7"/>
    ${yokeLine}
  </g>
</svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
