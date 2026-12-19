import * as fabric from 'fabric'
import {
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_PX,
  type PrintArea,
} from '../config/editorConfig'

export type UploadResult =
  | { ok: true; image: fabric.FabricImage }
  | { ok: false; error: string }

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml']
const ACCEPTED_EXT = ['.png', '.jpg', '.jpeg', '.svg']

/**
 * Reads a user-selected File, validates it, downscales it if it's large, and
 * returns a FabricImage centred in the print area. SVGs are passed through
 * without rasterisation; raster formats are re-encoded via an offscreen canvas
 * to keep memory low on weaker devices.
 */
export async function addImageUpload(
  canvas: fabric.Canvas,
  printArea: PrintArea,
  file: File,
): Promise<UploadResult> {
  const ext = '.' + (file.name.split('.').pop() ?? '').toLowerCase()
  if (!ACCEPTED_EXT.includes(ext) && !ACCEPTED_TYPES.includes(file.type)) {
    return { ok: false, error: 'Formato não suportado. Use PNG, JPG ou SVG.' }
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: 'Arquivo muito grande. Limite de 10MB.' }
  }

  let dataUrl: string
  try {
    dataUrl = await readFileAsDataURL(file)
  } catch {
    return { ok: false, error: 'Não foi possível ler o arquivo.' }
  }

  // SVG: keep vector. Raster: downscale if oversized.
  if (file.type !== 'image/svg+xml' && !file.name.toLowerCase().endsWith('.svg')) {
    dataUrl = await downscaleIfNeeded(dataUrl)
  }

  let img: fabric.FabricImage
  try {
    img = await fabric.FabricImage.fromURL(dataUrl, { crossOrigin: 'anonymous' })
  } catch {
    return { ok: false, error: 'Não foi possível carregar a imagem.' }
  }

  // fit inside the print area at a sensible default size
  const maxW = printArea.w
  const maxH = printArea.h
  const scale = Math.min(maxW / (img.width || maxW), maxH / (img.height || maxH), 1)
  img.set({
    left: printArea.x + printArea.w / 2,
    top: printArea.y + printArea.h / 2,
    originX: 'center',
    originY: 'center',
    scaleX: scale,
    scaleY: scale,
  })

  canvas.add(img)
  canvas.setActiveObject(img)
  canvas.requestRenderAll()
  return { ok: true, image: img }
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

/**
 * Loads the image, draws it onto an offscreen canvas capped at MAX_UPLOAD_PX
 * on the long edge, returns a re-encoded PNG data URL. No-op if already small.
 */
function downscaleIfNeeded(dataUrl: string): Promise<string> {
  return new Promise(resolve => {
    const el = new Image()
    el.onload = () => {
      const { width, height } = el
      const longest = Math.max(width, height)
      if (longest <= MAX_UPLOAD_PX) {
        resolve(dataUrl)
        return
      }
      const ratio = MAX_UPLOAD_PX / longest
      const w = Math.round(width * ratio)
      const h = Math.round(height * ratio)
      const off = document.createElement('canvas')
      off.width = w
      off.height = h
      const ctx = off.getContext('2d')
      if (!ctx) {
        resolve(dataUrl)
        return
      }
      ctx.drawImage(el, 0, 0, w, h)
      resolve(off.toDataURL('image/png'))
    }
    el.onerror = () => resolve(dataUrl)
    el.src = dataUrl
  })
}
