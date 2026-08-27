import * as fabric from 'fabric'
import type { PrintArea } from '../config/editorConfig'
import { contrastingColor } from '../config/garmentMock'

export type TextStyle = 'titulo' | 'subtitulo' | 'corpo' | 'outline' | 'sombra' | 'graffiti'

export type TextEffect = {
  stroke?: string
  strokeWidth?: number
  shadow?: string
  shadowOffsetX?: number
  shadowOffsetY?: number
  shadowBlur?: number
}

type StyleConfig = {
  text: string
  fontFamily: string
  fontSize: number
  fontWeight: string | number
  charSpacing: number
  effect?: TextEffect
}

const STYLES: Record<TextStyle, StyleConfig> = {
  titulo: { text: 'TÍTULO', fontFamily: 'Archivo', fontSize: 72, fontWeight: 900, charSpacing: 200 },
  subtitulo: { text: 'SUBTÍTULO', fontFamily: 'Archivo', fontSize: 40, fontWeight: 700, charSpacing: 150 },
  corpo: { text: 'Texto livre', fontFamily: 'Archivo', fontSize: 28, fontWeight: 400, charSpacing: 0 },
  outline: {
    text: 'OUTLINE',
    fontFamily: 'Bebas Neue',
    fontSize: 80,
    fontWeight: 400,
    charSpacing: 300,
    effect: {
      stroke: '#ffffff',
      strokeWidth: 2,
    },
  },
  sombra: {
    text: 'SOMBRA',
    fontFamily: 'Anton',
    fontSize: 72,
    fontWeight: 400,
    charSpacing: 200,
    effect: {
      shadow: 'rgba(0,0,0,0.6)',
      shadowOffsetX: 4,
      shadowOffsetY: 4,
      shadowBlur: 8,
    },
  },
  graffiti: {
    text: 'GRAFFITI',
    fontFamily: 'Pacifico',
    fontSize: 56,
    fontWeight: 400,
    charSpacing: 100,
    effect: {
      stroke: '#000000',
      strokeWidth: 1,
      shadow: 'rgba(0,0,0,0.4)',
      shadowOffsetX: 2,
      shadowOffsetY: 2,
      shadowBlur: 4,
    },
  },
}

export function addText(
  canvas: fabric.Canvas,
  printArea: PrintArea,
  style: TextStyle = 'titulo',
  garmentColor = '#0a0a0a',
): fabric.IText {
  const cfg = STYLES[style]
  const textColor = contrastingColor(garmentColor)

  const obj = new fabric.IText(cfg.text, {
    left: printArea.x + printArea.w / 2,
    top: printArea.y + printArea.h / 2,
    originX: 'center',
    originY: 'center',
    fontFamily: cfg.fontFamily,
    fontSize: cfg.fontSize,
    fill: textColor,
    fontWeight: cfg.fontWeight,
    charSpacing: cfg.charSpacing,
    textAlign: 'center',
    stroke: cfg.effect?.stroke ?? undefined,
    strokeWidth: cfg.effect?.strokeWidth ?? 0,
  })

  // Apply shadow if configured
  if (cfg.effect?.shadow) {
    const shadow = new fabric.Shadow({
      color: cfg.effect.shadow,
      offsetX: cfg.effect.shadowOffsetX ?? 0,
      offsetY: cfg.effect.shadowOffsetY ?? 0,
      blur: cfg.effect.shadowBlur ?? 0,
    })
    obj.set('shadow', shadow)
  }

  canvas.add(obj)
  canvas.setActiveObject(obj)
  canvas.requestRenderAll()
  return obj
}
