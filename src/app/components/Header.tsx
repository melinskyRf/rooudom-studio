import { useState, useMemo, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Search, Heart, ShoppingBag, Menu, X, Home, Shirt, Palette, MessageCircle, ShoppingCart, Instagram, HelpCircle } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { products, WHATSAPP_NUMBER } from '../data/products'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet'
import logoImg from '../../imports/logo.png'

const NAV_ITEMS = [
  { label: 'Home',           to: '/',              icon: Home },
  { label: 'Coleção',        to: '/catalog',       icon: Shirt },
  { label: 'Personalizar',   to: '/personalizar',  icon: Palette },
  { label: 'Como funciona',  to: '/como-funciona', icon: HelpCircle },
  { label: 'Carrinho',       to: '/cart',          icon: ShoppingCart },
]

export function Header() {
  const { cartCount, favorites } = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [favOpen, setFavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const favRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.gender.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ).slice(0, 6)
  }, [searchQuery])

  const favProducts = useMemo(() => {
    return products.filter(p => favorites.has(p.id))
  }, [favorites])

  useEffect(() => {
    if (!favOpen) return
    const handler = (e: MouseEvent) => {
      if (favRef.current && !favRef.current.contains(e.target as Node)) {
        setFavOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [favOpen])

  const handleSearchSelect = (id: string) => {
    setSearchOpen(false)
    setSearchQuery('')
    navigate(`/produto/${id}`)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]' : 'bg-background'}`}>
      {/* Announcement bar - marquee */}
      <div className="bg-primary text-primary-foreground overflow-hidden">
        <div className="relative h-7 md:h-8 flex items-center">
          <div className="absolute inset-0 flex items-center animate-marquee whitespace-nowrap">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Atendimento via WhatsApp
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Personalização sob encomenda
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Peças únicas autoriais
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              @rooudomshop
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Atendimento via WhatsApp
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Personalização sob encomenda
            </span>
            <span className="text-primary-foreground/30 mx-4">·</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-medium mx-8">
              Peças únicas autoriais
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`border-b transition-colors duration-500 ${scrolled ? 'border-secondary/50' : 'border-secondary'}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between">

          {/* Mobile: hamburger — left */}
          <div className="flex md:hidden items-center flex-shrink-0">
            <Sheet>
              <SheetTrigger asChild>
                <button className="text-muted-foreground hover:text-primary transition-all duration-200 p-2.5 rounded-full hover:bg-secondary/50" aria-label="Menu">
                  <Menu size={20} strokeWidth={1.5} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background border-r border-secondary/60 w-[85vw] max-w-[340px] p-0">
                <div className="flex flex-col h-full">
                  {/* Menu header */}
                  <div className="flex items-center justify-between px-6 h-16 border-b border-secondary/60">
                    <img src={logoImg} alt="rooudom" className="h-7 w-auto object-contain" />
                    <SheetClose asChild>
                      <button className="text-muted-foreground hover:text-primary transition-colors p-1.5 rounded-full hover:bg-secondary/50" aria-label="Fechar menu">
                        <X size={18} strokeWidth={1.5} />
                      </button>
                    </SheetClose>
                  </div>

                  {/* Nav links */}
                  <nav className="flex flex-col px-6 py-8 gap-1 flex-1">
                    {NAV_ITEMS.map(({ label, to, icon: Icon }) => {
                      const active = isActive(to)
                      return (
                        <Link
                          key={to}
                          to={to}
                          className={`flex items-center gap-4 py-4 border-b border-secondary/40 text-sm transition-all duration-200 ${
                            active
                              ? 'text-primary font-black pl-2'
                              : 'text-muted-foreground font-medium hover:text-primary hover:pl-2'
                          }`}
                        >
                          <Icon size={18} strokeWidth={active ? 2 : 1.5} />
                          <span className="uppercase tracking-[0.08em]">{label}</span>
                          {active && <span className="ml-auto size-1.5 rounded-full bg-primary" />}
                        </Link>
                      )
                    })}
                  </nav>

                  {/* Menu footer — CTA + copyright */}
                  <div className="px-6 pt-6 pb-8 border-t border-secondary/60 space-y-5">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 w-full bg-primary text-primary-foreground text-[11px] font-black uppercase tracking-[0.15em] px-5 py-4 hover:bg-accent transition-colors rounded-sm"
                    >
                      <MessageCircle size={15} />
                      WhatsApp
                    </a>
                    <a
                      href="https://instagram.com/rooudomshop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 w-full border border-secondary text-muted-foreground text-[11px] font-black uppercase tracking-[0.15em] px-5 py-4 hover:bg-secondary/50 transition-colors rounded-sm"
                    >
                      <Instagram size={15} />
                      @rooudomshop
                    </a>
                    <p className="text-secondary text-[10px] uppercase tracking-[0.2em] text-center" style={{ fontFamily: "'Grenze Gotisch', serif" }}>
                      © 2026 @rooudomshop
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Mobile: logo + name — center */}
          <div className="flex md:hidden items-center justify-center flex-1">
            <Link to="/" className="flex items-center gap-2">
              <img src={logoImg} alt="rooudom" className="h-7 w-auto object-contain" />
              <span className="text-primary font-black tracking-[0.2em] text-[13px] uppercase" style={{ fontFamily: "'Grenze Gotisch', serif" }}>
                rooudom
              </span>
            </Link>
          </div>

          {/* Mobile: spacer — right (balance) */}
          <div className="flex md:hidden w-12 flex-shrink-0" />

          {/* Desktop: nav + logo + icons */}
          {/* Left nav — desktop only */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            <Link
              to="/catalog"
              className={`relative text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 py-1 ${
                location.pathname === '/catalog' ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Coleção
              {location.pathname === '/catalog' && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-primary" />
              )}
            </Link>
            <Link
              to="/personalizar"
              className={`relative text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 py-1 ${
                location.pathname.startsWith('/personalizar') ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Personalizar
              {location.pathname.startsWith('/personalizar') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-primary" />
              )}
            </Link>
            <Link
              to="/como-funciona"
              className={`relative text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 py-1 ${
                location.pathname === '/como-funciona' ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Como funciona
              {location.pathname === '/como-funciona' && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-primary" />
              )}
            </Link>
          </nav>

          {/* Logo — center (desktop only) */}
          <div className="hidden md:flex flex-shrink-0 md:flex-1 md:justify-center">
            <Link to="/" className="group flex items-center gap-2.5">
              <img src={logoImg} alt="rooudom" className="h-9 w-auto object-contain transition-all duration-300 group-hover:opacity-80" />
              <span className="text-primary font-black tracking-[0.2em] text-[13px] uppercase transition-opacity duration-300 group-hover:opacity-80" style={{ fontFamily: "'Grenze Gotisch', serif" }}>
                rooudom
              </span>
            </Link>
          </div>

          {/* Right icons — desktop only */}
          <div className="hidden md:flex items-center justify-end gap-3 flex-1">
            {/* Search */}
            <button
              onClick={() => { setSearchOpen(v => !v); setFavOpen(false) }}
              className="relative text-muted-foreground hover:text-primary transition-all duration-200 p-2.5 rounded-full hover:bg-secondary/50"
              aria-label="Buscar"
            >
              <Search size={17} strokeWidth={1.5} />
            </button>

            {/* Favorites */}
            <div className="relative" ref={favRef}>
              <button
                onClick={() => { setFavOpen(v => !v); setSearchOpen(false) }}
                className="relative text-muted-foreground hover:text-primary transition-all duration-200 p-2.5 rounded-full hover:bg-secondary/50"
                aria-label="Favoritos"
              >
                <Heart size={17} strokeWidth={1.5} />
                {favorites.size > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-[7px] font-black rounded-full w-3.5 h-3.5 flex items-center justify-center ring-2 ring-background">
                    {favorites.size}
                  </span>
                )}
              </button>

              {/* Favorites dropdown */}
              {favOpen && (
                <div className="absolute right-0 top-full mt-3 w-80 bg-background border border-secondary/60 shadow-xl z-50 rounded-sm overflow-hidden">
                  <div className="p-5 border-b border-secondary/60">
                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.25em]">Favoritos</p>
                    <p className="text-muted-foreground text-[9px] uppercase tracking-[0.1em] mt-0.5">{favorites.size} {favorites.size === 1 ? 'peça' : 'peças'}</p>
                  </div>
                  {favProducts.length === 0 ? (
                    <div className="p-8 text-center">
                      <Heart size={24} className="text-secondary mx-auto mb-3" strokeWidth={1} />
                      <p className="text-secondary text-[10px] uppercase tracking-[0.15em]">Nenhum favorito ainda</p>
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto">
                      {favProducts.map(product => (
                        <Link
                          key={product.id}
                          to={`/produto/${product.id}`}
                          onClick={() => setFavOpen(false)}
                          className="flex items-center gap-4 p-4 hover:bg-secondary/30 transition-colors border-b border-secondary/40 last:border-0"
                        >
                          <div className="w-14 h-20 bg-secondary overflow-hidden flex-shrink-0 rounded-sm">
                            <ImageWithFallback
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-muted-foreground text-[8px] uppercase tracking-[0.2em]">{product.category}</p>
                            <p className="text-primary text-[11px] font-black uppercase tracking-[0.05em] truncate mt-0.5">{product.name}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-muted-foreground hover:text-primary transition-all duration-200 p-2.5 rounded-full hover:bg-secondary/50 items-center"
              aria-label="Carrinho"
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-[7px] font-black rounded-full w-3.5 h-3.5 flex items-center justify-center ring-2 ring-background">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Divider */}
            <div className="w-px h-6 bg-secondary/60 mx-1" />
          </div>
        </div>
      </div>

      {/* Search bar + results */}
      {searchOpen && (
        <div className="bg-background/95 backdrop-blur-md border-b border-secondary/60 px-5 md:px-10 py-4 animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              <Search size={15} className="text-muted-foreground flex-shrink-0" strokeWidth={1.5} />
              <input
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar peças..."
                className="flex-1 bg-transparent text-primary text-sm placeholder:text-secondary outline-none border-none"
              />
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery('') }}
                className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-full hover:bg-secondary/50"
              >
                <X size={15} strokeWidth={1.5} />
              </button>
            </div>

            {/* Search results */}
            {searchQuery.trim() && (
              <div className="mt-4 border-t border-secondary/60 pt-4">
                {searchResults.length === 0 ? (
                  <p className="text-secondary text-[10px] uppercase tracking-[0.15em] text-center py-6">
                    Nenhuma peça encontrada
                  </p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {searchResults.map(product => (
                      <button
                        key={product.id}
                        onClick={() => handleSearchSelect(product.id)}
                        className="flex items-center gap-3 p-3 hover:bg-secondary/30 transition-colors text-left border border-secondary/40 rounded-sm"
                      >
                        <div className="w-12 h-16 bg-secondary overflow-hidden flex-shrink-0 rounded-sm">
                          <ImageWithFallback
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-muted-foreground text-[7px] uppercase tracking-[0.2em]">{product.gender}</p>
                          <p className="text-primary text-[10px] font-black uppercase tracking-[0.05em] truncate mt-0.5">{product.name}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
