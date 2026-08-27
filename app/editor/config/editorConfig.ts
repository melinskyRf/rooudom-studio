import type { Product } from '../../data/products'
import frenteImg from '../../../imports/frente.png'
import versoImg from '../../../imports/verso.png'
import frenteBrancaImg from '../../../imports/frente-branca.jpg'
import versoBrancaImg from '../../../imports/verso-branca.jpg'

/**
 * Per-product configuration for the Fabric.js editor. This is what makes the
 * editor extensible — adding moletons, bonés, canecas later means adding an
 * entry here, not rewriting editor code.
 *
 * All pixel coordinates are in CANVAS space (the logical canvasSize), not
 * screen pixels. The Fabric canvas is created at canvasSize and then scaled
 * down via CSS to fit its container, so coordinates stay stable.
 */

export type Side = 'frente' | 'verso'

export const SIDE_LABELS: Record<Side, string> = {
  frente: 'Frente',
  verso: 'Verso',
}

export type PrintArea = {
  /** position + size in canvas (logical) pixels */
  x: number
  y: number
  w: number
  h: number
  /** physical print size, used to compute export resolution @ EXPORT_DPI */
  physCm: { w: number; h: number }
}

export type SideConfig = {
  printArea: PrintArea
  /**
   * Returns the base-image data-URI for a given garment color.
   * Default implementation builds a tinted SVG silhouette; override
   * here to point at real photographic mockups per color when available.
   */
  baseImage: (color: string) => string
}

export type EditorProductConfig = {
  canvasSize: { w: number; h: number }
  sides: Record<Side, SideConfig>
}

/** Export resolution target. 300 DPI = industry standard for print. */
export const EXPORT_DPI = 300

/** Max upload size and max dimension before client-side resize. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024 // 10MB
export const MAX_UPLOAD_PX = 2000

/**
 * Default config generator used when a product has no explicit entry in
 * `editorConfigs`. Uses the real t-shirt mockup image.
 */
function defaultConfig(_product: Product): EditorProductConfig {
  const canvasSize = { w: 600, h: 700 }
  return {
    canvasSize,
    sides: {
      frente: {
        printArea: {
          x: 50,
          y: 40,
          w: 500,
          h: 600,
          physCm: { w: 35, h: 42 },
        },
        baseImage: (color) => color === '#f5f5f5' ? frenteBrancaImg as string : frenteImg as string,
      },
      verso: {
        printArea: {
          x: 50,
          y: 40,
          w: 500,
          h: 600,
          physCm: { w: 35, h: 42 },
        },
        baseImage: (color) => color === '#f5f5f5' ? versoBrancaImg as string : versoImg as string,
      },
    },
  }
}

/**
 * Explicit per-product overrides. Products not listed here fall back to
 * defaultConfig(). Uses the real t-shirt mockup for all products.
 */
const editorConfigs: Partial<Record<string, EditorProductConfig>> = {
  'camiseta-oversized-preta': {
    canvasSize: { w: 600, h: 700 },
    sides: {
      frente: {
        printArea: { x: 50, y: 40, w: 500, h: 600, physCm: { w: 35, h: 42 } },
        baseImage: (color) => color === '#f5f5f5' ? frenteBrancaImg as string : frenteImg as string,
      },
      verso: {
        printArea: { x: 50, y: 40, w: 500, h: 600, physCm: { w: 35, h: 42 } },
        baseImage: (color) => color === '#f5f5f5' ? versoBrancaImg as string : versoImg as string,
      },
    },
  },
}

export function getEditorConfig(product: Product): EditorProductConfig {
  return editorConfigs[product.id] ?? defaultConfig(product)
}

/**
 * Computes the PNG export multiplier so the print area reaches EXPORT_DPI at
 * its physical size. multiplier = (targetPx / canvasPx).
 */
export function computeExportMultiplier(config: EditorProductConfig, side: Side = 'frente'): number {
  const pa = config.sides[side].printArea
  const targetPxW = (pa.physCm.w / 2.54) * EXPORT_DPI
  return targetPxW / pa.w
}
