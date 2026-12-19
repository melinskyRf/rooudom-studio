import { useRef, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router'
import { ArrowLeft, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react'
import {
  products,
  COLOR_OPTIONS,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
  type CustomizationState,
} from '../data/products'
import { Editor, type EditorHandle } from '../editor/components/Editor'
import { ExportFormatModal } from '../editor/components/ExportFormatModal'
import { SEO } from '../components/SEO'

export default function Customize() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()

  const product = products.find(p => p.id === id)
  const initialColor = searchParams.get('cor') ?? (product?.colors[0] ?? COLOR_OPTIONS[0].value)
  const initialTamanho = (searchParams.get('tamanho') as CustomizationState['tamanho']) ?? 'M'

  const [state, setState] = useState<CustomizationState>({
    productId: id ?? '',
    color: initialColor,
    estampa: null,
    texto: '',
    posicaoTexto: 'peito-esquerdo',
    tamanho: initialTamanho,
  })
  const [sent, setSent] = useState(false)
  const [showFormatModal, setShowFormatModal] = useState(false)
  const [showPedidoRapido, setShowPedidoRapido] = useState(false)
  const [pedidoTexto, setPedidoTexto] = useState('')
  const editorRef = useRef<EditorHandle>(null)

  if (!product) {
    return (
      <div className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center">
        <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] mb-4">404</p>
        <h1 className="font-black uppercase text-4xl mb-8">Peça não encontrada</h1>
        <Link to="/catalog" className="border border-secondary text-foreground text-[11px] font-black uppercase tracking-[0.15em] px-6 py-3 hover:border-foreground transition-colors">
          Ver coleção
        </Link>
      </div>
    )
  }

  const update = <K extends keyof CustomizationState>(key: K, value: CustomizationState[K]) =>
    setState(prev => ({ ...prev, [key]: value }))

  const handleWhatsApp = () => {
    setShowFormatModal(true)
  }

  const handleFormatSelected = async (format: 'png' | 'pdf') => {
    setShowFormatModal(false)
    try {
      await editorRef.current?.exportCanvas(format)
    } catch {
      // continue even if export fails
    }
    window.open(buildWhatsAppUrl(product, state), '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  const handlePedidoRapido = () => {
    const colorLabel = COLOR_OPTIONS.find(c => c.value === state.color)?.label ?? state.color

    const textoLine = pedidoTexto
      ? `*Recado:* "${pedidoTexto}"\n`
      : ''

    const message =
      `Olá! Quero pedir uma peça da rooudom\n\n` +
      `*Produto:* ${product.name}\n` +
      `*Cor:* ${colorLabel}\n` +
      `*Tamanho:* ${state.tamanho}\n` +
      textoLine +
      `Poderia me passar mais informações sobre prazo e valor?`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const colorLabel = COLOR_OPTIONS.find(c => c.value === state.color)?.label ?? ''

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SEO
        title={product ? `Personalizar ${product.name}` : 'Personalizar'}
        description="Use o editor para personalizar sua peça com texto, imagem ou estampa. Veja o preview em tempo real e finalize pelo WhatsApp."
        keywords="personalizar camiseta, editor de estampa, moda personalizada, rooudom"
        url={`/personalizar/${id}`}
      />

      <div className="pt-[88px] px-5 md:px-10 max-w-7xl mx-auto">
        <Link
          to="/personalizar"
          className="inline-flex items-center gap-2 text-muted-foreground text-[10px] uppercase tracking-[0.15em] hover:text-foreground transition-colors mt-6 mb-6 py-2 -ml-2"
        >
          <ArrowLeft size={13} /> Escolher outra peça
        </Link>

        <div className="mb-8 pb-6 border-b border-secondary">
          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.35em] mb-1 text-center md:text-left">Personalizar</p>
          <h1
            className="font-black uppercase text-foreground leading-none text-center md:text-left"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
          >
            {product.name}
          </h1>
        </div>
      </div>

      <div className="px-5 md:px-10 pb-32">
        <Editor
          ref={editorRef}
          product={product}
          color={state.color}
          tamanho={state.tamanho}
          onColorChange={c => update('color', c)}
          onTamanhoChange={t => update('tamanho', t)}
        />
      </div>

      {/* Pedido rápido via WhatsApp */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 pb-8">
        <button
          onClick={() => setShowPedidoRapido(!showPedidoRapido)}
          className="w-full flex items-center justify-between border border-secondary px-5 py-4 hover:border-foreground transition-colors"
        >
          <span className="text-[11px] font-black uppercase tracking-[0.15em] text-foreground">
            Não quer personalizar? Pede direto pelo WhatsApp
          </span>
          {showPedidoRapido ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {showPedidoRapido && (
          <div className="border border-t-0 border-secondary p-5">
            <p className="text-muted-foreground text-[9px] uppercase tracking-[0.1em] mb-4 leading-relaxed">
              Escreva o que quer e envie direto pro WhatsApp
            </p>

            <textarea
              value={pedidoTexto}
              onChange={e => setPedidoTexto(e.target.value)}
              placeholder="Ex: Quero uma camiseta preta com logo no peito..."
              rows={3}
              className="w-full border border-secondary px-3 py-2.5 text-[11px] text-foreground bg-transparent outline-none focus:border-foreground transition-colors resize-none mb-4 placeholder:text-secondary"
            />

            <button
              onClick={handlePedidoRapido}
              className="w-full flex items-center justify-center gap-2.5 text-[11px] font-black uppercase tracking-[0.15em] bg-[#25D366] text-primary-foreground px-4 py-3.5 hover:bg-[#1ea952] transition-colors"
            >
              <MessageCircle size={14} />
              Enviar pelo WhatsApp
            </button>
          </div>
        )}
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-background border-t border-secondary px-4 sm:px-5 md:px-10 py-3 sm:py-4" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-3 text-muted-foreground text-[9px] uppercase tracking-[0.12em] flex-wrap">
            <span>{product.name}</span>
            <span className="text-secondary">·</span>
            <span>{colorLabel}</span>
            {state.texto && <><span className="text-secondary">·</span><span>"{state.texto}"</span></>}
            <span className="text-secondary">·</span>
            <span>Tam. {state.tamanho}</span>
          </div>
          <button
            onClick={handleWhatsApp}
            className={`flex items-center gap-3 text-[11px] sm:text-sm font-black uppercase tracking-[0.12em] px-6 sm:px-8 py-3 sm:py-4 transition-all duration-300 w-full sm:w-auto justify-center ${
              sent ? 'bg-green-600 text-primary-foreground' : 'bg-[#25D366] text-primary-foreground hover:bg-[#1ea952]'
            }`}
          >
            <MessageCircle size={16} />
            {sent ? 'Enviado!' : 'Finalizar no WhatsApp'}
          </button>
        </div>
      </div>

      <ExportFormatModal
        open={showFormatModal}
        onClose={() => setShowFormatModal(false)}
        onSelect={handleFormatSelected}
      />
    </div>
  )
}
