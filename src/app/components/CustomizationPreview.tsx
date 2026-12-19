import { type CustomizationState, type ProductCategory } from '../data/products'

type Props = {
  state: CustomizationState
  category: ProductCategory
}

function getTextColor(bgColor: string): string {
  return ['#0a0a0a', '#1a2744'].includes(bgColor) ? '#f5f5f5' : '#0a0a0a'
}

function getTextPosition(pos: CustomizationState['posicaoTexto']): React.CSSProperties {
  switch (pos) {
    case 'peito-esquerdo':
      return { top: '32%', left: '28%', fontSize: '9px', letterSpacing: '0.15em' }
    case 'costas':
      return { top: '40%', left: '50%', transform: 'translate(-50%, 0)', fontSize: '10px', letterSpacing: '0.2em', textAlign: 'center' as const }
    case 'manga':
      return { top: '52%', left: '8%', fontSize: '7px', transform: 'rotate(-90deg)', transformOrigin: 'left center', letterSpacing: '0.1em', whiteSpace: 'nowrap' as const }
  }
}

function PatternOverlay({ estampa, textColor }: { estampa: string; textColor: string }) {
  if (estampa === 'logo') {
    return (
      <div className="absolute" style={{ top: '25%', left: '50%', transform: 'translate(-50%, 0)', textAlign: 'center' }}>
        <div style={{ color: textColor, opacity: 0.8 }}>
          <div style={{ fontSize: '16px', fontWeight: 900, letterSpacing: '0.3em', lineHeight: 1 }}>JS</div>
          <div style={{ fontSize: '4px', letterSpacing: '0.3em', marginTop: '3px', fontWeight: 700 }}>rooudom</div>
        </div>
      </div>
    )
  }
  if (estampa === 'pattern1') {
    return (
      <div className="absolute inset-x-[20%] inset-y-[25%]"
        style={{ backgroundImage: `radial-gradient(circle, ${textColor}30 1px, transparent 1px)`, backgroundSize: '7px 7px', opacity: 0.6 }}
      />
    )
  }
  if (estampa === 'pattern2') {
    return (
      <div className="absolute inset-x-[20%] inset-y-[25%]"
        style={{ backgroundImage: `repeating-linear-gradient(45deg, ${textColor}25 0px, ${textColor}25 1px, transparent 1px, transparent 7px)`, opacity: 0.7 }}
      />
    )
  }
  return null
}

export function CustomizationPreview({ state, category }: Props) {
  const bgColor = state.color
  const textColor = getTextColor(bgColor)
  const textPos = getTextPosition(state.posicaoTexto)
  const showText = state.texto.trim().length > 0
  const showEstampa = state.estampa !== null

  const isJaqueta = category === 'casal'

  /* border colour — subtle edge on light garments */
  const borderColor = bgColor === '#f5f5f5' ? '#d4d4d4' : `${textColor}15`

  return (
    <div className="relative w-full flex items-center justify-center py-6">
      {/* Drop shadow */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-36 h-3 rounded-full blur-md opacity-20"
        style={{ backgroundColor: '#000' }}
      />

      <div className="relative" style={{ width: 220, height: 300 }}>
          <div className="relative w-full h-full">
            {/* Left sleeve */}
            <div className="absolute" style={{ top: '8%', left: '-13%', width: '21%', height: isJaqueta ? '37%' : '27%', backgroundColor: bgColor, borderRadius: '4px 0 0 8px', border: `1px solid ${borderColor}`, transform: 'rotate(-7deg)', transformOrigin: 'top right' }} />
            {/* Right sleeve */}
            <div className="absolute" style={{ top: '8%', right: '-13%', width: '21%', height: isJaqueta ? '37%' : '27%', backgroundColor: bgColor, borderRadius: '0 4px 8px 0', border: `1px solid ${borderColor}`, transform: 'rotate(7deg)', transformOrigin: 'top left' }} />
            {/* Body */}
            <div className="absolute" style={{ top: '0%', left: '10%', right: '10%', bottom: '0%', backgroundColor: bgColor, borderRadius: '4px 4px 8px 8px', border: `1px solid ${borderColor}` }} />
            {/* Collar */}
            <div className="absolute" style={{ top: '-2%', left: '50%', transform: 'translateX(-50%)', width: '20%', height: '7%', backgroundColor: bgColor, borderRadius: '0 0 50% 50%', borderTop: 'none', borderRight: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}`, borderLeft: `1px solid ${borderColor}` }} />
            {/* Zipper */}
            {isJaqueta && (
              <div className="absolute" style={{ top: '6%', left: '50%', transform: 'translateX(-50%)', width: '1.5px', height: '70%', backgroundColor: textColor, opacity: 0.25 }} />
            )}
            {showEstampa && <PatternOverlay estampa={state.estampa!} textColor={textColor} />}
            {showText && <span className="absolute font-black uppercase" style={{ ...textPos, color: textColor }}>{state.texto}</span>}
          </div>
      </div>

      {state.posicaoTexto === 'costas' && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <span className="text-muted-foreground text-[9px] uppercase tracking-[0.2em]">Vista — Costas</span>
        </div>
      )}
    </div>
  )
}
