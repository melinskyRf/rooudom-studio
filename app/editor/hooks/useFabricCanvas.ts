import { useCallback, useEffect, useRef, useState } from 'react'
import * as fabric from 'fabric'
import type { EditorProductConfig, PrintArea, Side } from '../config/editorConfig'

/**
 * Owns the Fabric.js Canvas lifecycle and the print-area constraints.
 *
 * Responsibilities:
 *   - create / dispose the Fabric canvas on mount / unmount (no leak)
 *   - set the garment mockup as a non-interactive backgroundImage
 *   - re-set the mockup when the garment color OR side changes
 *   - clamp object movement + scaling so nothing leaves the print area
 *   - save/restore objects per side when switching frente↔verso
 *   - cache mockup images for faster color/side switches
 */
export function useFabricCanvas(config: EditorProductConfig, color: string, side: Side = 'frente') {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fabricRef = useRef<fabric.Canvas | null>(null)
  const [ready, setReady] = useState(false)

  const printArea: PrintArea = config.sides[side].printArea

  // keep latest print area for the move/scale clamps without re-binding handlers
  const printAreaRef = useRef(printArea)
  printAreaRef.current = printArea

  // Per-side object storage for frente/verso switching
  const sideObjectsRef = useRef<Record<Side, string>>({ frente: '', verso: '' })
  const currentSideRef = useRef<Side>(side)
  const prevSideRef = useRef<Side>(side)

  /** Serialize the current canvas objects (without background) for side storage */
  const saveCurrentSide = useCallback(() => {
    const canvas = fabricRef.current
    if (!canvas) return
    const objects = canvas.getObjects()
    if (objects.length === 0) {
      sideObjectsRef.current[currentSideRef.current] = ''
    } else {
      const json = canvas.toJSON()
      // Remove the backgroundImage from serialized data
      json.backgroundImage = undefined as any
      sideObjectsRef.current[currentSideRef.current] = JSON.stringify(json)
    }
  }, [])

  /** Restore objects for a given side */
  const restoreSide = useCallback((targetSide: Side) => {
    const canvas = fabricRef.current
    if (!canvas) return
    const saved = sideObjectsRef.current[targetSide]
    if (!saved) {
      canvas.clear()
      canvas.requestRenderAll()
      return
    }
    canvas.loadFromJSON(JSON.parse(saved)).then(() => {
      canvas.requestRenderAll()
    })
  }, [])

  /** Create the canvas once. */
  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: config.canvasSize.w,
      height: config.canvasSize.h,
      preserveObjectStacking: true,
      selection: true,
      backgroundColor: 'transparent',
    })
    fabricRef.current = canvas
    currentSideRef.current = side
    prevSideRef.current = side
    setReady(true)

    return () => {
      canvas.dispose()
      fabricRef.current = null
      setReady(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** When side changes: save current objects, switch, restore new side objects. */
  useEffect(() => {
    const canvas = fabricRef.current
    if (!canvas || !ready) return
    if (side === currentSideRef.current) return

    // Save objects from the current side before switching
    saveCurrentSide()

    currentSideRef.current = side
    prevSideRef.current = side

    // Restore objects for the new side
    restoreSide(side)
  }, [side, ready, saveCurrentSide, restoreSide])

  /** Set / replace the background mockup whenever color or side changes. */
  useEffect(() => {
    const canvas = fabricRef.current
    if (!canvas) return
    let cancelled = false

    const cw = config.canvasSize.w
    const ch = config.canvasSize.h

    const baseImageSrc = config.sides[side].baseImage(color)

    fabric.FabricImage.fromURL(baseImageSrc).then(img => {
      if (cancelled || !fabricRef.current) return
      img.set({
        originX: 'left',
        originY: 'top',
        scaleX: cw / (img.width || cw),
        scaleY: ch / (img.height || ch),
        selectable: false,
        evented: false,
        hoverCursor: 'default',
      })
      canvas.backgroundImage = img
      canvas.requestRenderAll()
    })

    return () => {
      cancelled = true
    }
  }, [color, side, config])

  /** Constrain objects to the print area. Re-bound each render via refs. */
  useEffect(() => {
    const canvas = fabricRef.current
    if (!canvas) return

    const clampToPrintArea = (obj: fabric.FabricObject) => {
      const pa = printAreaRef.current
      const bounds = obj.getBoundingRect()
      const left = Math.min(Math.max(bounds.left, pa.x), pa.x + pa.w - bounds.width)
      const top = Math.min(Math.max(bounds.top, pa.y), pa.y + pa.h - bounds.height)

      const dx = left - bounds.left
      const dy = top - bounds.top
      if (dx !== 0 || dy !== 0) {
        obj.left! += dx
        obj.top! += dy
        obj.setCoords()
      }
    }

    const onMoving = (opt: { target?: fabric.FabricObject }) => {
      if (opt.target) clampToPrintArea(opt.target)
    }

    canvas.on('object:moving', onMoving)
    canvas.on('object:scaling', onMoving)
    return () => {
      canvas.off('object:moving', onMoving)
      canvas.off('object:scaling', onMoving)
    }
  }, [ready])

  /** Save objects before side switches (cleanup). */
  useEffect(() => {
    return () => {
      saveCurrentSide()
    }
  }, [saveCurrentSide])

  /** Imperative handle for parent components. */
  const getCanvas = useCallback(() => fabricRef.current, [])

  /** Export a specific side as a data URL without switching React state. */
  const getSideDataUrl = useCallback(async (targetSide: Side, multiplier: number): Promise<string | null> => {
    const canvas = fabricRef.current
    if (!canvas) return null

    // Save current state
    const currentJson = JSON.stringify(canvas.toJSON(['selectable', 'evented', 'hoverCursor']))
    const currentBgSrc = (canvas.backgroundImage as fabric.FabricImage)?.get('src') as string | undefined

    // Load target side objects
    const targetJson = sideObjectsRef.current[targetSide]
    if (targetJson) {
      await canvas.loadFromJSON(JSON.parse(targetJson))
    } else {
      canvas.clear()
    }

    // Load target side background
    const cw = config.canvasSize.w
    const ch = config.canvasSize.h
    const baseImageSrc = config.sides[targetSide].baseImage(color)
    const img = await fabric.FabricImage.fromURL(baseImageSrc)
    img.set({
      originX: 'left',
      originY: 'top',
      scaleX: cw / (img.width || cw),
      scaleY: ch / (img.height || ch),
      selectable: false,
      evented: false,
      hoverCursor: 'default',
    })
    canvas.backgroundImage = img
    canvas.renderAll()

    // Export
    const dataUrl = canvas.toDataURL({ format: 'png', multiplier, enableRetinaScaling: false })

    // Restore original state by re-loading from saved JSON
    await canvas.loadFromJSON(JSON.parse(currentJson))

    // Restore background image
    if (currentBgSrc) {
      const bgImg = await fabric.FabricImage.fromURL(currentBgSrc)
      const cw2 = config.canvasSize.w
      const ch2 = config.canvasSize.h
      bgImg.set({
        originX: 'left',
        originY: 'top',
        scaleX: cw2 / (bgImg.width || cw2),
        scaleY: ch2 / (bgImg.height || ch2),
        selectable: false,
        evented: false,
        hoverCursor: 'default',
      })
      canvas.backgroundImage = bgImg
    }
    canvas.renderAll()

    return dataUrl
  }, [config, color])

  return { canvasRef, fabricRef, ready, printArea, getCanvas, saveCurrentSide, getSideDataUrl }
}
