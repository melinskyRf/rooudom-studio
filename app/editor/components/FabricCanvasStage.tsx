import { useEffect, useRef, useState, type RefObject } from 'react'
import type { EditorProductConfig, PrintArea } from '../config/editorConfig'

type Props = {
  config: EditorProductConfig
  printArea: PrintArea
  canvasRef: RefObject<HTMLCanvasElement | null>
  ready: boolean
}

export function FabricCanvasStage({ config, printArea, canvasRef, ready }: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [displayScale, setDisplayScale] = useState(1)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const measure = () => {
      const availW = wrap.clientWidth
      const availH = wrap.clientHeight
      const scaleW = availW / config.canvasSize.w
      const scaleH = availH / config.canvasSize.h
      const scale = Math.min(scaleW, scaleH)
      setDisplayScale(scale > 0 ? scale : 1)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [config.canvasSize.w, config.canvasSize.h])

  const displayW = config.canvasSize.w * displayScale
  const displayH = config.canvasSize.h * displayScale

  // The print area overlay outlines the canvas bounds
  const paStyle: React.CSSProperties = {
    position: 'absolute',
    left: printArea.x * displayScale,
    top: printArea.y * displayScale,
    width: printArea.w * displayScale,
    height: printArea.h * displayScale,
    border: '1px dashed rgba(10,10,10,0.15)',
    pointerEvents: 'none',
    zIndex: 1,
  }

  return (
    // Fill the full parent — the parent (bg-zinc-50) provides the background colour
    <div ref={wrapRef} className="w-full h-full flex items-center justify-center">
      {/* Transparent container — no bg-white, so the garment silhouette floats on zinc-50 */}
      <div
        className="relative"
        style={{
          width: displayW,
          height: displayH,
          background: 'transparent',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: displayW,
            height: displayH,
            display: 'block',
            background: 'transparent',
          }}
        />
        {ready && <div style={paStyle} aria-hidden />}
      </div>
    </div>
  )
}
