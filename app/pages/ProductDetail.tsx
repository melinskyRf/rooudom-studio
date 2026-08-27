import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { ArrowLeft, Heart, MessageCircle } from 'lucide-react'
import { products, COLOR_OPTIONS, TAMANHO_OPTIONS, WHATSAPP_NUMBER } from '../data/products'
import { useStore } from '../context/StoreContext'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'
import { ScrollReveal } from '../components/ScrollReveal'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import logoImg from '../../imports/logo.png'

const CATEGORY_LABELS: Record<string, string> = {
  camiseta: 'Camiseta',
  casal: 'Roupa de Casal',
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useStore()

  const product = products.find(p => p.id === id)
  const availableColors = product
    ? COLOR_OPTIONS.filter(c => product.colors.includes(c.value))
    : []

  const [selectedColor, setSelectedColor] = useState(availableColors[0]?.value ?? COLOR_OPTIONS[0].value)
  const [selectedSize, setSelectedSize] = useState<string>('M')
  const [pedidoTexto, setPedidoTexto] = useState('')

  if (!product) {
    return (
      <div className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center">
        <img src={logoImg} alt="rooudom" className="h-10 w-auto object-contain mb-6" />
        <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] mb-4">404</p>
        <h1 className="font-black uppercase text-4xl mb-8">Peça não encontrada</h1>
        <Link to="/catalog" className="border border-secondary text-foreground text-[11px] font-black uppercase tracking-[0.15em] px-6 py-3 hover:border-foreground transition-colors">
          Ver coleção
        </Link>
      </div>
    )
  }

  const fav = isFavorite(product.id)

  const handlePersonalizar = () => {
    navigate(`/personalizar/${product.id}?tamanho=${selectedSize}&cor=${encodeURIComponent(selectedColor)}`)
  }

  const handlePedidoRapido = () => {
    const colorLabel = COLOR_OPTIONS.find(c => c.value === selectedColor)?.label ?? selectedColor

    const textoLine = pedidoTexto
      ? `*Recado:* "${pedidoTexto}"\n`
      : ''

    const message =
      `Olá! Quero pedir uma peça da rooudom\n\n` +
      `*Produto:* ${product.name}\n` +
      `*Cor:* ${colorLabel}\n` +
      `*Tamanho:* ${selectedSize}\n` +
      textoLine +
      `Poderia me passar mais informações sobre prazo e valor?`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SEO
        title={product.name}
        description={`${product.description} | rooudom — Moda personalizada sob encomenda. Peça pelo WhatsApp.`}
        keywords={`${product.name}, ${product.category}, moda personalizada, sob encomenda, rooudom`}
        image={product.imageUrl}
        url={`/produto/${product.id}`}
        type="product"
      />

      <div className="relative pt-[88px] max-w-7xl mx-auto px-5 md:px-10">
          <SectionGradient from="#EBE7E6" to="#EBE7E6" />
          
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground text-[10px] uppercase tracking-[0.15em] hover:text-foreground transition-colors mt-6 mb-8 p-2 -ml-2"
          >
            <ArrowLeft size={14} /> Voltar
          </button>

        <div className="grid md:grid-cols-12 gap-8 md:gap-16 pb-20 overflow-hidden">
          {/* Images */}
          <ScrollReveal direction="right" delay={0.1} className="md:col-span-7">
            <div className="aspect-[3/4] bg-secondary overflow-hidden">
              <ImageWithFallback
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex gap-2 md:gap-3 mt-3">
              {[0, 1, 2].map(i => (
                <div key={i} className={`w-16 md:w-20 aspect-square bg-secondary overflow-hidden cursor-pointer transition-opacity ${i === 0 ? 'ring-1 ring-foreground' : 'opacity-40 hover:opacity-70'}`}>
                  <ImageWithFallback
                    src={product.imageUrl}
                    alt={`Vista ${i + 1}`}
                className="w-full h-full object-cover object-top"
                    style={{ filter: `brightness(${1 - i * 0.15})` }}
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="left" delay={0.2} className="md:col-span-5 md:pt-2">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-[10px] uppercase tracking-[0.25em]">
                {CATEGORY_LABELS[product.category]}
              </span>
              <button onClick={() => toggleFavorite(product.id)} className="text-muted-foreground hover:text-foreground transition-colors p-2 -mr-2">
                <Heart size={18} className={fav ? 'fill-foreground text-foreground' : ''} />
              </button>
            </div>

            <h1
              className="font-black uppercase text-foreground leading-tight mb-5 text-center md:text-left"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', letterSpacing: '-0.02em' }}
            >
              {product.name}
            </h1>

            <div className="text-center md:text-left mb-6">
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.1em]">Atendimento via WhatsApp</p>
            </div>

            <div className="border-t border-secondary pt-5 mb-5">
              <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Size — only for camisetas */}
            {product.category !== 'casal' && (
              <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-foreground text-[10px] font-black uppercase tracking-[0.2em]">Tamanho</span>
                <span className="text-muted-foreground text-[10px] uppercase tracking-[0.1em] cursor-pointer hover:text-foreground transition-colors p-2 -mr-2">Guia</span>
              </div>
              <div className="flex gap-2 justify-center md:justify-start">
                {TAMANHO_OPTIONS.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-11 h-11 text-[11px] font-black uppercase transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-secondary text-foreground hover:border-foreground'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            )}

            {/* Color — only for camisetas */}
            {product.category !== 'casal' && availableColors.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-foreground text-[10px] font-black uppercase tracking-[0.2em]">Cor</span>
                  <span className="text-muted-foreground text-[10px]">
                    {COLOR_OPTIONS.find(c => c.value === selectedColor)?.label}
                  </span>
                </div>
                <div className="flex gap-3">
                  {availableColors.map(color => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      title={color.label}
                      className={`w-9 h-9 md:w-7 md:h-7 rounded-full transition-all duration-200 ${
                        selectedColor === color.value
                          ? 'ring-2 ring-offset-2 ring-foreground scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: color.value,
                        border: color.value === '#f5f5f5' ? '1px solid #d4d4d4' : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Pedido rápido via WhatsApp */}
            <div className="border border-secondary p-5 mb-6">
              <p className="text-foreground text-[10px] font-black uppercase tracking-[0.2em] mb-3">Pedido rápido</p>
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

            {/* CTA buttons — adapt for calça */}
            {product.category === 'casal' ? (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name} da nova coleção. Poderia me passar informações sobre preço e disponibilidade?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 text-[11px] font-black uppercase tracking-[0.2em] bg-[#25D366] text-primary-foreground py-4 hover:bg-[#1ea952] transition-colors mb-3"
              >
                Consultar via WhatsApp
              </a>
            ) : (
              <button
                onClick={handlePersonalizar}
                className="w-full bg-primary text-primary-foreground text-[11px] font-black uppercase tracking-[0.2em] py-4 hover:bg-accent transition-colors mb-3"
              >
                Personalizar esta peça
              </button>
            )}

            <p className="text-muted-foreground text-[9px] uppercase tracking-[0.15em] text-center">
              Finalização via WhatsApp · Sem cadastro
            </p>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
