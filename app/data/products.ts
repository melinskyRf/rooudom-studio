import frenteBranca from '../../imports/frente-branca.jpg'
import versoBranca from '../../imports/verso-branca.jpg'
import estampa1 from '../../imports/1.png'
import estampa2 from '../../imports/2.png'
import estampa3 from '../../imports/3.png'
import estampa4 from '../../imports/4.png'
import estampa5 from '../../imports/5.png'
import estampa6 from '../../imports/6.png'
import estampa7 from '../../imports/7.png'
import estampa8 from '../../imports/8.png'
import estampa9 from '../../imports/9.png'

// ── Nova Coleção — Roupas de Casal ──────────────────
import casal1 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.33.jpeg'
import casal2 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.34.jpeg'
import casal3 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.34 (1).jpeg'
import casal4 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.34 (2).jpeg'
import casal5 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.34 (3).jpeg'
import casal6 from '../../imports/outras/WhatsApp Image 2026-07-26 at 11.04.34 (4).jpeg'

export type ProductCategory = 'camiseta' | 'casal'
export type ProductGender = 'masculina' | 'feminina'

export type Product = {
  id: string
  name: string
  category: ProductCategory
  gender: ProductGender
  basePrice: number | null  // null = preço a consultar
  description: string
  imageUrl: string
  colors: string[]
  bestSeller?: boolean
  collection?: 'nova-colecao'
}

export type CustomizationState = {
  productId: string
  color: string
  estampa: string | null
  texto: string
  posicaoTexto: 'peito-esquerdo' | 'costas' | 'manga'
  tamanho: 'P' | 'M' | 'G' | 'GG'
}

export const COLOR_OPTIONS = [
  { label: 'Preto', value: '#0a0a0a' },
  { label: 'Branco', value: '#f5f5f5' },
]

export const ESTAMPA_OPTIONS = [
  { label: 'Nenhuma', value: null },
  { label: 'Logo JS', value: 'logo' },
  { label: 'Pattern I', value: 'pattern1' },
  { label: 'Pattern II', value: 'pattern2' },
]

export const POSICAO_OPTIONS = [
  { label: 'Peito esquerdo', value: 'peito-esquerdo' },
  { label: 'Costas', value: 'costas' },
  { label: 'Manga', value: 'manga' },
]

export const TAMANHO_OPTIONS: Array<'P' | 'M' | 'G' | 'GG'> = ['P', 'M', 'G', 'GG']

export const products: Product[] = [
  // ── Masculinas ─────────────────────────────────────
  {
    id: 'camiseta-oversized-preta',
    name: 'Camiseta Oversized Preta',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 89,
    description: 'Camiseta oversized em algodão premium 100%, caimento relaxado e confortável. Peça base perfeita para personalização.',
    imageUrl: 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHRzaGlydCUyMHN0cmVldHdlYXIlMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzgzOTA5MDkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#0a0a0a', '#f5f5f5'],
    bestSeller: true,
  },
  // ── Brancas com Estampa ─────────────────────────────
  {
    id: 'camiseta-branca-estampa-1',
    name: 'Camiseta Branca Estampa I',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa1,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-2',
    name: 'Camiseta Branca Estampa II',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa2,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-3',
    name: 'Camiseta Branca Estampa III',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa3,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-4',
    name: 'Camiseta Branca Estampa IV',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa4,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-5',
    name: 'Camiseta Branca Estampa V',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa5,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-6',
    name: 'Camiseta Branca Estampa VI',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa6,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-7',
    name: 'Camiseta Branca Estampa VII',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa7,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-8',
    name: 'Camiseta Branca Estampa VIII',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa8,
    colors: ['#f5f5f5'],
  },
  {
    id: 'camiseta-branca-estampa-9',
    name: 'Camiseta Branca Estampa IX',
    category: 'camiseta',
    gender: 'masculina',
    basePrice: 99,
    description: 'Camiseta branca com estampa autoral. Algodão premium, corte regular.',
    imageUrl: estampa9,
    colors: ['#f5f5f5'],
  },
  // ── Femininas ───────────────────────────────────────
  {
    id: 'camiseta-oversized-feminina',
    name: 'Camiseta Oversized Feminina',
    category: 'camiseta',
    gender: 'feminina',
    basePrice: 89,
    description: 'Camiseta oversized em algodão premium com caimento solto e moderno. Perfeita para o streetwear feminino.',
    imageUrl: 'https://images.unsplash.com/photo-1521572258650-e46d17d4b48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    colors: ['#0a0a0a', '#f5f5f5'],
    bestSeller: true,
  },
  {
    id: 'camiseta-cropped',
    name: 'Camiseta Cropped',
    category: 'camiseta',
    gender: 'feminina',
    basePrice: 69,
    description: 'Cropped em algodão penteado. Corte curto e moderno, ideal para compor looks urbanos.',
    imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    colors: ['#0a0a0a', '#f5f5f5'],
  },
  {
    id: 'camiseta-baby-look',
    name: 'Camiseta Baby Look',
    category: 'camiseta',
    gender: 'feminina',
    basePrice: 79,
    description: 'Camiseta baby look com modelagem ajustada. Decote arredondado e algodão premium.',
    imageUrl: 'https://images.unsplash.com/photo-1580652172688-7e3c5645e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    colors: ['#f5f5f5', '#0a0a0a'],
  },

  // ── Nova Coleção — Roupas de Casal ──────────────────
  {
    id: 'casal-nova-colecao-1',
    name: 'Conjunto Casal I',
    category: 'casal',
    gender: 'masculina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal1,
    colors: [],
    collection: 'nova-colecao',
  },
  {
    id: 'casal-nova-colecao-2',
    name: 'Conjunto Casal II',
    category: 'casal',
    gender: 'feminina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal2,
    colors: [],
    collection: 'nova-colecao',
  },
  {
    id: 'casal-nova-colecao-3',
    name: 'Conjunto Casal III',
    category: 'casal',
    gender: 'masculina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal3,
    colors: [],
    collection: 'nova-colecao',
  },
  {
    id: 'casal-nova-colecao-4',
    name: 'Conjunto Casal IV',
    category: 'casal',
    gender: 'feminina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal4,
    colors: [],
    collection: 'nova-colecao',
  },
  {
    id: 'casal-nova-colecao-5',
    name: 'Conjunto Casal V',
    category: 'casal',
    gender: 'masculina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal5,
    colors: [],
    collection: 'nova-colecao',
  },
  {
    id: 'casal-nova-colecao-6',
    name: 'Conjunto Casal VI',
    category: 'casal',
    gender: 'feminina',
    basePrice: null,
    description: 'Peça exclusiva da nova coleção. Consulte disponibilidade e valores pelo WhatsApp.',
    imageUrl: casal6,
    colors: [],
    collection: 'nova-colecao',
  },
]

export const WHATSAPP_NUMBER = '5511916365487'

export function buildWhatsAppUrl(product: Product, state: CustomizationState): string {
  const colorLabel = COLOR_OPTIONS.find(c => c.value === state.color)?.label ?? state.color
  const estampaLabel = ESTAMPA_OPTIONS.find(e => e.value === state.estampa)?.label ?? 'Nenhuma'
  const posicaoLabel = POSICAO_OPTIONS.find(p => p.value === state.posicaoTexto)?.label ?? ''

  const textoLine = state.texto
    ? `*Texto:* "${state.texto}" (posição: ${posicaoLabel})\n`
    : ''

  const message =
    `Olá! Quero personalizar uma peça da rooudom\n\n` +
    `*Produto:* ${product.name}\n` +
    `*Cor:* ${colorLabel}\n` +
    `*Estampa:* ${estampaLabel}\n` +
    textoLine +
    `*Tamanho:* ${state.tamanho}\n\n` +
    `Poderia me passar mais informações sobre prazo e valor?`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export type CartItemWhatsApp = {
  product: Product
  color: string
  tamanho: string
  quantidade: number
}

export function buildCartWhatsAppUrl(items: CartItemWhatsApp[]): string {
  const lines = items.map((item, i) => {
    const colorLabel = COLOR_OPTIONS.find(c => c.value === item.color)?.label ?? item.color
    return `${i + 1}. ${item.product.name} — Cor: ${colorLabel}, Tam: ${item.tamanho}, Qtd: ${item.quantidade}`
  })

  const message =
    `Olá! Quero fazer um pedido da rooudom\n\n` +
    `*Itens:*\n${lines.join('\n')}\n\n` +
    `Poderia me passar mais informações sobre prazo e valor?`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
