import type * as fabric from 'fabric'
import { jsPDF } from 'jspdf'
import { computeExportMultiplier, type EditorProductConfig, type Side } from '../config/editorConfig'

export function exportPdf(
  canvas: fabric.Canvas,
  config: EditorProductConfig,
  side: Side = 'frente',
  filename = 'personalizacao.pdf',
): void {
  const multiplier = computeExportMultiplier(config, side)
  canvas.discardActiveObject()
  canvas.renderAll()

  const dataUrl = canvas.toDataURL({
    format: 'png',
    multiplier,
    enableRetinaScaling: false,
  })

  const pa = config.sides[side].printArea
  const targetPxW = (pa.physCm.w / 2.54) * 300
  const targetPxH = (pa.physCm.h / 2.54) * 300

  const pdfW = pa.physCm.w
  const pdfH = (targetPxH / targetPxW) * pdfW

  const pdf = new jsPDF({
    orientation: pdfW > pdfH ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [pdfW + 20, pdfH + 20],
  })

  pdf.addImage(dataUrl, 'PNG', 10, 10, pdfW, pdfH)
  pdf.save(filename)
}
