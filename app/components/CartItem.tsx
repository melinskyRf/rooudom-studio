import { Link } from 'react-router'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useStore, type CartItem as CartItemType } from '../context/StoreContext'
import { COLOR_OPTIONS } from '../data/products'

interface CartItemProps {
  item: CartItemType
  index: number
}

export function CartItem({ item, index }: CartItemProps) {
  const { updateCartQuantity, removeFromCart } = useStore()
  const colorLabel = COLOR_OPTIONS.find(c => c.value === item.color)?.label ?? item.color

  return (
    <div className="flex gap-4 py-5 border-b border-secondary">
      <div className="w-20 h-28 bg-secondary overflow-hidden flex-shrink-0">
        <img
          src={item.product.imageUrl}
          alt={item.product.name}
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-muted-foreground text-[8px] uppercase tracking-[0.2em] mb-0.5">{item.product.category}</p>
            <h3 className="text-primary text-[11px] font-black uppercase tracking-[0.08em]">{item.product.name}</h3>
          </div>
          <button
            onClick={() => removeFromCart(index)}
            className="text-secondary hover:text-red-500 transition-colors p-1"
            aria-label="Remover"
          >
            <Trash2 size={14} />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <p className="text-muted-foreground text-[9px] uppercase tracking-[0.1em]">Cor: {colorLabel}</p>
          <p className="text-muted-foreground text-[9px] uppercase tracking-[0.1em]">Tam: {item.tamanho}</p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center border border-secondary">
            <button
              onClick={() => updateCartQuantity(index, Math.max(1, item.quantidade - 1))}
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="Diminuir quantidade"
            >
              <Minus size={12} />
            </button>
            <span className="px-3 text-primary text-[11px] font-black min-w-[24px] text-center">{item.quantidade}</span>
            <button
              onClick={() => updateCartQuantity(index, item.quantidade + 1)}
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="Aumentar quantidade"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
