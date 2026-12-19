import { useEffect, useState, useCallback } from 'react'
import * as fabric from 'fabric'

export function useObjectSelection(getCanvas: () => fabric.Canvas | null) {
  const [selected, setSelected] = useState<fabric.FabricObject | null>(null)
  const [version, setVersion] = useState(0)

  const [selectionKey, setSelectionKey] = useState(0)

  useEffect(() => {
    const canvas = getCanvas()
    if (!canvas) return

    const onSelect = (e: { selected?: fabric.FabricObject[] }) => {
      setSelected(e.selected?.[0] ?? null)
      setSelectionKey(k => k + 1)
    }

    const onClear = () => {
      setSelected(null)
      setSelectionKey(k => k + 1)
    }
    const onModified = () => setVersion(v => v + 1)

    canvas.on('selection:created', onSelect)
    canvas.on('selection:updated', onSelect)
    canvas.on('selection:cleared', onClear)
    canvas.on('object:modified', onModified)

    return () => {
      canvas.off('selection:created', onSelect)
      canvas.off('selection:updated', onSelect)
      canvas.off('selection:cleared', onClear)
      canvas.off('object:modified', onModified)
    }
  }, [getCanvas])

  const isText = selected?.type === 'text' || selected?.type === 'i-text'

  const updateProp = useCallback(
    (key: string, value: unknown) => {
      const canvas = getCanvas()
      if (!canvas || !selected) return
      selected.set(key, value)
      canvas.requestRenderAll()
      setVersion(v => v + 1)
    },
    [getCanvas, selected],
  )

  const duplicate = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    selected.clone().then((clone: fabric.FabricObject) => {
      clone.set({
        left: (clone.left ?? 0) + 20,
        top: (clone.top ?? 0) + 20,
        evented: true,
      })
      canvas.add(clone)
      canvas.setActiveObject(clone)
      canvas.requestRenderAll()
    })
  }, [getCanvas, selected])

  const remove = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    canvas.remove(selected)
    canvas.discardActiveObject()
    canvas.requestRenderAll()
    setSelected(null)
  }, [getCanvas, selected])

  const bringForward = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    canvas.bringObjectForward(selected)
    canvas.requestRenderAll()
  }, [getCanvas, selected])

  const sendBackwards = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    canvas.sendObjectBackwards(selected)
    canvas.requestRenderAll()
  }, [getCanvas, selected])

  const bringToFront = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    canvas.bringObjectToFront(selected)
    canvas.requestRenderAll()
  }, [getCanvas, selected])

  const sendToBack = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas || !selected) return
    canvas.sendObjectToBack(selected)
    canvas.requestRenderAll()
  }, [getCanvas, selected])

  return {
    selected,
    version,
    selectionKey,
    isText,
    updateProp,
    duplicate,
    remove,
    bringForward,
    sendBackwards,
    bringToFront,
    sendToBack,
  }
}
