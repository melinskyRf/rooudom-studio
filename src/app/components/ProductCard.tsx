import { Link, useNavigate } from 'react-router'
import { Heart, ShoppingBag } from 'lucide-react'
import { type Product, WHATSAPP_NUMBER } from '../data/products'
import { useStore } from '../context/StoreContext'
import { ImageWithFallback } from './figma/ImageWithFallback'

const CATEGORY_LABELS: Record<string, string> = {
  camiseta: 'Camiseta',
  casal: 'Roupa de Casal',
}

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { isFavorite, toggleFavorite, addToCart } = useStore()
  const navigate = useNavigate()
  const fav = isFavorite(product.id)

  return (
    <div className="group relative flex flex-col">
      {/* Image — links to product page */}
      <Link to={`/produto/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-secondary block">
        <ImageWithFallback
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
        />

        {/* Favorite */}
        <button
          onClick={e => { e.preventDefault(); toggleFavorite(product.id) }}
          className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm transition-all duration-200 hover:bg-background"
          aria-label={fav ? 'Remover dos favoritos' : 'Favoritar'}
        >
          <Heart
            size={13}
            className={fav ? 'fill-primary text-primary' : 'text-muted-foreground'}
          />
        </button>

        {/* Best seller tag */}
        {product.bestSeller && (
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-[0.12em] px-2.5 py-1">
              Destaque
            </span>
          </div>
        )}

        {/* Nova Coleção tag */}
        {product.collection === 'nova-colecao' && (
          <div className="absolute top-3 left-3">
            <span className="bg-accent text-background text-[10px] font-black uppercase tracking-[0.12em] px-2.5 py-1">
              Nova Coleção
            </span>
          </div>
        )}

        {/* Hover CTA — add to cart + shortcut to personalize */}
        <div className="absolute inset-x-0 bottom-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex">
            {product.category === 'casal' ? (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name} da nova coleção. Poderia me passar informações sobre preço e disponibilidade?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground text-[10px] md:text-xs font-black uppercase tracking-[0.15em] py-3 md:py-3.5 hover:bg-accent transition-colors"
              >
                Consultar
              </a>
            ) : (
              <>
                <button
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    addToCart(product, product.colors[0], 'M')
                    navigate('/cart')
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground text-[10px] md:text-xs font-black uppercase tracking-[0.15em] py-3 md:py-3.5 hover:bg-accent transition-colors"
                >
                  <ShoppingBag size={14} />
                  Adicionar
                </button>
                <button
                  onClick={e => { e.preventDefault(); e.stopPropagation(); navigate(`/personalizar/${product.id}`) }}
                  className="flex-1 bg-background text-primary text-[10px] md:text-xs font-black uppercase tracking-[0.15em] text-center py-3 md:py-3.5 border-l border-secondary hover:bg-secondary transition-colors"
                >
                  Personalizar
                </button>
              </>
            )}
          </div>
        </div>
      </Link>

      {/* Info — also links to product page */}
      <Link to={`/produto/${product.id}`} className="pt-2.5 md:pt-3 pb-1 block hover:opacity-70 transition-opacity">
        <p className="text-muted-foreground text-[9px] md:text-[10px] uppercase tracking-[0.2em] mb-0.5 md:mb-1">
          {CATEGORY_LABELS[product.category]}
        </p>
        <h3 className="text-primary text-[11px] md:text-xs font-black uppercase tracking-[0.08em] truncate mb-0.5 md:mb-1">
          {product.name}
        </h3>
      </Link>
    </div>
  )
}
