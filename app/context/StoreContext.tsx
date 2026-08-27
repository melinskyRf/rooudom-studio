import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { type Product } from '../data/products'

const FAV_KEY = 'rooudom_favorites'
const CART_KEY = 'rooudom_cart'

function loadFavorites(): Set<string> {
  try {
    const raw = localStorage.getItem(FAV_KEY)
    if (raw) return new Set(JSON.parse(raw))
  } catch {}
  return new Set()
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

function saveFavorites(favs: Set<string>) {
  localStorage.setItem(FAV_KEY, JSON.stringify([...favs]))
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export type CartItem = {
  product: Product
  color: string
  tamanho: 'P' | 'M' | 'G' | 'GG'
  quantidade: number
}

type StoreContextValue = {
  cart: CartItem[]
  cartCount: number
  favorites: Set<string>
  addToCart: (product: Product, color: string, tamanho: 'P' | 'M' | 'G' | 'GG', quantidade?: number) => void
  removeFromCart: (index: number) => void
  updateCartQuantity: (index: number, quantidade: number) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [favorites, setFavorites] = useState<Set<string>>(loadFavorites)

  useEffect(() => {
    saveFavorites(favorites)
  }, [favorites])

  useEffect(() => {
    saveCart(cart)
  }, [cart])

  const cartCount = cart.reduce((acc, item) => acc + item.quantidade, 0)

  const addToCart = useCallback((product: Product, color: string, tamanho: 'P' | 'M' | 'G' | 'GG', quantidade = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.color === color && item.tamanho === tamanho
      )
      if (existingIndex >= 0) {
        const next = [...prev]
        next[existingIndex] = { ...next[existingIndex], quantidade: next[existingIndex].quantidade + quantidade }
        return next
      }
      return [...prev, { product, color, tamanho, quantidade }]
    })
  }, [])

  const removeFromCart = useCallback((index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }, [])

  const updateCartQuantity = useCallback((index: number, quantidade: number) => {
    if (quantidade <= 0) {
      setCart(prev => prev.filter((_, i) => i !== index))
      return
    }
    setCart(prev => {
      const next = [...prev]
      next[index] = { ...next[index], quantidade }
      return next
    })
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const isFavorite = (id: string) => favorites.has(id)

  return (
    <StoreContext.Provider value={{ cart, cartCount, favorites, addToCart, removeFromCart, updateCartQuantity, clearCart, toggleFavorite, isFavorite }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
