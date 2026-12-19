import type * as fabric from 'fabric'
import { computeExportMultiplier, type EditorProductConfig, type Side } from '../config/editorConfig'

/**
 * Renders the canvas to a PNG data URL at print resolution and triggers a
 * browser download. In v6, toDataURL returns a string synchronously and the
 * multiplier scales the whole canvas (background + objects) up.
 *
 * The downloaded PNG is what the client manually attaches to the WhatsApp
 * conversation (Fase 1 approach — no backend/storage yet).
 */
export function exportPng(
  canvas: fabric.Canvas,
  config: EditorProductConfig,
  side: Side = 'frente',
  filename = 'personalizacao.png',
): void {
  const multiplier = computeExportMultiplier(config, side)
  // Hide selection controls in the export. Use synchronous renderAll()
  // (not requestRenderAll) so the export captures the updated state.
  canvas.discardActiveObject()
  canvas.renderAll()

  const dataUrl = canvas.toDataURL({
    format: 'png',
    multiplier,
    enableRetinaScaling: false,
  })

  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
}
