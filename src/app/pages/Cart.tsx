import { Link } from 'react-router'
import { MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildCartWhatsAppUrl } from '../data/products'
import { CartItem } from '../components/CartItem'
import { ScrollReveal } from '../components/ScrollReveal'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'

export default function Cart() {
  const { cart, cartCount, clearCart } = useStore()

  const handleWhatsApp = () => {
    const url = buildCartWhatsAppUrl(
      cart.map(item => ({
        product: item.product,
        color: item.color,
        tamanho: item.tamanho,
        quantidade: item.quantidade,
      }))
    )
    window.open(url, '_blank')
  }

  if (cart.length === 0) {
    return (
      <div className="relative pt-[88px] min-h-screen flex items-center justify-center">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <SEO
          title="Carrinho"
          description="Seu carrinho de compras na rooudom. Adicione peças personalizadas e finalize pelo WhatsApp."
          url="/cart"
        />
        <div className="text-center px-5">
          <ShoppingBag size={48} className="text-secondary mx-auto mb-6" strokeWidth={1} />
          <h1 className="text-foreground text-lg font-black uppercase tracking-[0.1em] mb-3">Carrinho vazio</h1>
          <p className="text-muted-foreground text-xs mb-8">Adicione peças do catálogo para começar.</p>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground text-[11px] font-black uppercase tracking-[0.15em] px-8 py-4 hover:bg-accent transition-colors"
          >
            Ver Coleção <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative pt-[88px] min-h-screen bg-background">
      <SectionGradient from="#EBE7E6" to="#EBE7E6" />
      <SEO
        title="Carrinho"
        description="Seu carrinho de compras na rooudom. Adicione peças personalizadas e finalize pelo WhatsApp."
        url="/cart"
      />
      <div className="max-w-3xl mx-auto px-5 md:px-10 py-10 md:py-16">
        <ScrollReveal direction="up" delay={0.05}>
          <div className="flex items-baseline justify-between mb-8">
            <div className="flex items-baseline gap-3">
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.35em]">Itens</p>
              <span className="text-secondary text-[10px]">—</span>
              <h1 className="font-black uppercase text-foreground text-xl md:text-2xl tracking-tight">
                Meu Carrinho
              </h1>
            </div>
            <p className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">{cartCount} {cartCount === 1 ? 'item' : 'itens'}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <div>
            {cart.map((item, i) => (
              <CartItem key={`${item.product.id}-${item.color}-${item.tamanho}`} item={item} index={i} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.15}>
          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between border-t border-secondary pt-6">
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.15em]">Preço a combinar via WhatsApp</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsApp}
                className="flex-1 flex items-center justify-center gap-2.5 bg-[#25D366] text-primary-foreground text-[11px] font-black uppercase tracking-[0.15em] px-6 py-4 hover:bg-[#1ea952] transition-colors"
              >
                <MessageCircle size={16} />
                Enviar via WhatsApp
              </button>
              <button
                onClick={clearCart}
                className="sm:w-auto flex items-center justify-center border border-secondary text-muted-foreground text-[11px] font-black uppercase tracking-[0.15em] px-6 py-4 hover:text-foreground hover:border-foreground transition-colors"
              >
                Limpar
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
