import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { products, type ProductGender } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { ScrollReveal } from '../components/ScrollReveal'
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import logoImg from '../../imports/logo.png'

type FilterOption = { label: string; value: string }

const filters: FilterOption[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Masculina', value: 'masculina' },
  { label: 'Feminina', value: 'feminina' },
  { label: 'Roupas de Casal', value: 'casal' },
  { label: 'Nova Coleção ✨', value: 'nova-colecao' },
]

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const gender = searchParams.get('gender') ?? 'todos'

  const filtered = useMemo(() => {
    if (gender === 'todos') return products
    if (gender === 'nova-colecao') return products.filter(p => p.collection === 'nova-colecao')
    if (gender === 'casal') return products.filter(p => p.category === 'casal')
    return products.filter(p => p.gender === (gender as ProductGender) && p.category !== 'casal')
  }, [gender])

  const handleFilter = (value: string) => {
    if (value === 'todos') setSearchParams({})
    else setSearchParams({ gender: value })
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SEO
        title="Catálogo | Camisetas Oversized Personalizadas"
        description="Explore nossa coleção de camisetas oversized personalizadas. Peças autoriais sob encomenda com estampas únicas. Monte sua peça pelo WhatsApp."
        keywords="catálogo, camiseta oversized, moda personalizada, estampa autoral, sob encomenda"
        url="/catalog"
      />

      {/* Header */}
      <ScrollReveal direction="up" delay={0.05}>
        <div className="relative pt-28 md:pt-32 pb-6 md:pb-8 px-5 md:px-10 max-w-7xl mx-auto border-b border-secondary">
          <SectionGradient from="#EBE7E6" to="#EBE7E6" />
          <img src={logoImg} alt="rooudom" className="h-5 md:h-6 w-auto object-contain mb-2" />
          <div className="flex items-end justify-between gap-4">
            <h1 className="font-black uppercase text-foreground leading-none text-3xl md:text-5xl lg:text-6xl tracking-tight">
              Coleção
            </h1>
            <span className="text-muted-foreground text-xs md:text-sm mb-2">{filtered.length} peças</span>
          </div>
        </div>
      </ScrollReveal>

      {/* Filter tabs */}
      <div className="sticky top-[88px] z-40 bg-background border-b border-secondary overflow-x-auto">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <Tabs value={gender} onValueChange={handleFilter}>
            <TabsList className="bg-transparent h-11 gap-0 p-0 rounded-none w-full justify-start min-w-max">
              {filters.map(f => (
                <TabsTrigger
                  key={f.value}
                  value={f.value}
                  className="rounded-none bg-transparent text-muted-foreground text-xs uppercase tracking-[0.15em] h-11 px-5 md:px-5 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none hover:text-accent transition-colors flex-shrink-0"
                >
                  {f.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Grid */}
      <div className="px-5 md:px-10 py-10 max-w-7xl mx-auto">
        {filtered.length === 0 ? (
          <ScrollReveal direction="up">
            <div className="flex flex-col items-center justify-center py-16 md:py-32 text-center">
              <p className="text-secondary font-black uppercase text-xl md:text-3xl mb-3">Nenhuma peça</p>
              <p className="text-muted-foreground text-sm">Tente outra categoria.</p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} direction="up" delay={(i % 4) * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
