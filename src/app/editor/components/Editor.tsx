import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import * as fabric from 'fabric'
import type { Product } from '../../data/products'
import { COLOR_OPTIONS } from '../../data/products'
import { getEditorConfig, type Side, SIDE_LABELS, computeExportMultiplier } from '../config/editorConfig'
import { useFabricCanvas } from '../hooks/useFabricCanvas'
import { addText, type TextStyle } from '../utils/addText'
import { addImageUpload } from '../utils/addImageUpload'
import { exportPng } from '../utils/exportPng'
import { exportPdf } from '../utils/exportPdf'
import { FabricCanvasStage } from './FabricCanvasStage'
import { Toolbar } from './Toolbar'
import { PropertiesPanel } from './PropertiesPanel'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'

type Tamanho = 'P' | 'M' | 'G' | 'GG'

export type EditorHandle = {
  exportCanvas: (format: 'png' | 'pdf') => void
}

type Props = {
  product: Product
  color: string
  tamanho: Tamanho
  onColorChange: (color: string) => void
  onTamanhoChange: (t: Tamanho) => void
}

const MOBILE_BP = 1024

export const Editor = forwardRef<EditorHandle, Props>(({ product, color, tamanho, onColorChange, onTamanhoChange }, ref) => {
  const config = getEditorConfig(product)
  const [activeSide, setActiveSide] = useState<Side>('frente')
  const { canvasRef, ready, printArea, getCanvas, saveCurrentSide, getSideDataUrl } = useFabricCanvas(config, color, activeSide)

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BP : false,
  )
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const zoomRef = useRef(1)

  useImperativeHandle(ref, () => ({
    exportCanvas: async (format: 'png' | 'pdf') => {
      saveCurrentSide()
      const sides: Side[] = ['frente', 'verso']

      for (const s of sides) {
        const multiplier = computeExportMultiplier(config, s)
        const dataUrl = await getSideDataUrl(s, multiplier)
        if (!dataUrl) continue

        const filename = `${product.id}-${s}-personalizacao`
        if (format === 'pdf') {
          const { jsPDF } = await import('jspdf')
          const pa = config.sides[s].printArea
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
          pdf.save(`${filename}.pdf`)
        } else {
          const link = document.createElement('a')
          link.href = dataUrl
          link.download = `${filename}.png`
          document.body.appendChild(link)
          link.click()
          link.remove()
        }
      }
    },
  }), [getCanvas, getSideDataUrl, config, product.id, saveCurrentSide])

  useEffect(() => {
    const onChange = () => setIsMobile(window.innerWidth < MOBILE_BP)
    window.addEventListener('resize', onChange)
    return () => window.removeEventListener('resize', onChange)
  }, [])

  useEffect(() => {
    if (!ready) return
    const canvas = getCanvas()
    if (!canvas) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const active = canvas.getActiveObject()
        if (!active) return
        if ((active.type === 'i-text' || active.type === 'text') && (active as any).isEditing) return
        canvas.remove(active)
        canvas.discardActiveObject()
        canvas.requestRenderAll()
      }
      if (e.key === 'Escape') {
        canvas.discardActiveObject()
        canvas.requestRenderAll()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [ready, getCanvas])

  const handleZoomIn = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas) return
    const z = Math.min(zoomRef.current * 1.25, 3)
    zoomRef.current = z
    setZoom(z)
    canvas.setZoom(z)
    canvas.requestRenderAll()
  }, [getCanvas])

  const handleZoomOut = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas) return
    const z = Math.max(zoomRef.current / 1.25, 0.25)
    zoomRef.current = z
    setZoom(z)
    canvas.setZoom(z)
    canvas.requestRenderAll()
  }, [getCanvas])

  const handleZoomReset = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas) return
    zoomRef.current = 1
    setZoom(1)
    canvas.setZoom(1)
    canvas.requestRenderAll()
  }, [getCanvas])

  const handleAddText = useCallback((style: TextStyle = 'titulo') => {
    const canvas = getCanvas()
    if (canvas) addText(canvas, printArea, style, color)
  }, [getCanvas, printArea, color])

  const handleUpload = useCallback(
    async (file: File) => {
      const canvas = getCanvas()
      if (!canvas) return
      setUploadError(null)
      const result = await addImageUpload(canvas, printArea, file)
      if (!result.ok) setUploadError(result.error)
    },
    [getCanvas, printArea],
  )

  const handleExport = useCallback(() => {
    const canvas = getCanvas()
    if (!canvas) return
    saveCurrentSide()
    exportPng(canvas, config, activeSide, `${product.id}-${activeSide}-personalizacao.png`)
  }, [getCanvas, config, product.id, activeSide, saveCurrentSide])

  const handleSideChange = useCallback((newSide: Side) => {
    if (newSide === activeSide) return
    saveCurrentSide()
    setActiveSide(newSide)
  }, [activeSide, saveCurrentSide])

  const colorLabel = COLOR_OPTIONS.find(c => c.value === color)?.label ?? color

  const toolbarProps = {
    printArea,
    color,
    tamanho,
    onAddText: handleAddText,
    onUploadImage: handleUpload,
    onColorChange,
    onTamanhoChange,
    uploadError,
  }

  const zoomBar = ready && (
    <div className="flex items-center gap-1.5 mt-4 justify-center">
      <button
        onClick={handleZoomOut}
        title="Reduzir zoom"
        className="w-7 h-7 border border-zinc-200 bg-white text-zinc-400 text-base font-black hover:border-zinc-900 hover:text-zinc-900 transition-colors flex items-center justify-center leading-none"
      >
        −
      </button>
      <button
        onClick={handleZoomReset}
        title="Resetar zoom"
        className="h-7 min-w-[48px] px-2 border border-zinc-200 bg-white text-[10px] font-black uppercase tracking-[0.08em] text-zinc-500 hover:border-zinc-900 hover:text-zinc-900 transition-colors"
      >
        {Math.round(zoom * 100)}%
      </button>
      <button
        onClick={handleZoomIn}
        title="Aumentar zoom"
        className="w-7 h-7 border border-zinc-200 bg-white text-zinc-400 text-base font-black hover:border-zinc-900 hover:text-zinc-900 transition-colors flex items-center justify-center leading-none"
      >
        +
      </button>
    </div>
  )

  const sideTabs = (
    <div className="flex items-center border border-zinc-200 bg-white mb-4">
      {(['frente', 'verso'] as Side[]).map(s => {
        const active = activeSide === s
        return (
          <button
            key={s}
            onClick={() => handleSideChange(s)}
            className={`flex-1 px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-200 ${
              active
                ? 'bg-zinc-900 text-white'
                : 'bg-white text-zinc-500 hover:text-zinc-900'
            }`}
            aria-pressed={active}
          >
            {SIDE_LABELS[s]}
          </button>
        )
      })}
    </div>
  )

  if (isMobile) {
    return (
      <div className="flex flex-col gap-0 border border-zinc-200">
        <div className="bg-white p-6 flex flex-col items-center border-b border-zinc-200">
          {sideTabs}
          <FabricCanvasStage config={config} printArea={printArea} canvasRef={canvasRef} ready={ready} />
          {zoomBar}
        </div>
        <Tabs defaultValue="ferramentas">
          <TabsList className="w-full rounded-none border-b border-zinc-200 bg-white h-auto p-0 gap-0">
            <TabsTrigger
              value="ferramentas"
              className="flex-1 rounded-none border-r border-zinc-200 text-[10px] font-black uppercase tracking-[0.15em] py-3 data-[state=active]:bg-zinc-900 data-[state=active]:text-white data-[state=inactive]:text-zinc-400 data-[state=inactive]:hover:text-zinc-900 transition-colors"
            >
              Ferramentas
            </TabsTrigger>
            <TabsTrigger
              value="propriedades"
              className="flex-1 rounded-none text-[10px] font-black uppercase tracking-[0.15em] py-3 data-[state=active]:bg-zinc-900 data-[state=active]:text-white data-[state=inactive]:text-zinc-400 data-[state=inactive]:hover:text-zinc-900 transition-colors"
            >
              Propriedades
            </TabsTrigger>
          </TabsList>
          <TabsContent value="ferramentas" className="mt-0">
            <Toolbar {...toolbarProps} />
          </TabsContent>
          <TabsContent value="propriedades" className="mt-0">
            {ready && (
              <PropertiesPanel
                getCanvas={getCanvas}
                productName={product.name}
                colorLabel={colorLabel}
                tamanho={tamanho}
                onExport={handleExport}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  return (
    <div
      className="grid border border-zinc-200 bg-white"
      style={{ gridTemplateColumns: '260px 1fr 248px' }}
    >
      {/* LEFT — Toolbar */}
      <aside className="border-r border-zinc-200 overflow-y-auto">
        <div className="p-5">
          {sideTabs}
        </div>
        <Toolbar {...toolbarProps} />
      </aside>

      {/* CENTER — Canvas */}
      <div className="bg-white p-4 flex flex-col items-center justify-center min-h-[580px]">
        <FabricCanvasStage config={config} printArea={printArea} canvasRef={canvasRef} ready={ready} />
        {zoomBar}
      </div>

      {/* RIGHT — Properties */}
      <aside className="border-l border-zinc-200 overflow-y-auto">
        {ready ? (
          <PropertiesPanel
            getCanvas={getCanvas}
            productName={product.name}
            colorLabel={colorLabel}
            tamanho={tamanho}
            onExport={handleExport}
          />
        ) : (
          <LoadingSkeleton />
        )}
      </aside>
    </div>
  )
})

function LoadingSkeleton() {
  return (
    <div className="p-5 flex flex-col gap-4">
      <p className="text-[9px] text-zinc-300 uppercase tracking-[0.25em]">Carregando…</p>
      {[72, 48, 88, 48, 64].map((w, i) => (
        <div
          key={i}
          style={{ width: `${w}%`, height: i === 0 ? 8 : 28 }}
          className="bg-zinc-100 animate-pulse"
        />
      ))}
    </div>
  )
}
