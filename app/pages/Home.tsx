import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, RotateCcw, Truck, Star, Shield, Instagram } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'
import { ScrollReveal } from '../components/ScrollReveal'
import { MarqueeText } from '../components/MarqueeText'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import logoImg from '../../imports/logo.png'
import estampa1Img from '../../imports/1.png'
import estampa2Img from '../../imports/2.png'
import estampa3Img from '../../imports/3.png'
import estampa4Img from '../../imports/4.png'
import estampa5Img from '../../imports/5.png'
import estampa6Img from '../../imports/6.png'
import estampa7Img from '../../imports/7.png'
import estampa8Img from '../../imports/8.png'
import estampa9Img from '../../imports/9.png'
import refeImg from '../../imports/refe.png'
import heroImg from '../../imports/fundo-hero.png'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '../components/ui/carousel'

/* ── rAF-based continuous marquee ──────────────────── */
/* Autoplays infinitely. Clicking a nav button stops the spin
   and animates exactly one card in the chosen direction. */
function useMarquee(speed = 0.5) {
  const trackRef = useRef<HTMLDivElement>(null)
  const posRef   = useRef(0)
  const playingRef = useRef(true)
  const rafRef   = useRef<number>()

  // manual one-step tween state
  const animFromRef  = useRef(0)
  const animToRef    = useRef(0)
  const animStartRef = useRef(0)
  const animDurRef   = useRef(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const render = (p: number) => {
      const half = el.scrollWidth / 2
      if (half <= 0) return
      let norm = p % half
      if (norm < 0) norm += half
      posRef.current = norm
      el.style.transform = `translateX(-${norm}px)`
    }

    const step = (ts: number) => {
      if (animDurRef.current > 0) {
        // running a manual nudge tween
        const elapsed = ts - animStartRef.current
        const t = Math.min(1, elapsed / animDurRef.current)
        const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
        render(animFromRef.current + (animToRef.current - animFromRef.current) * eased)
        if (t >= 1) animDurRef.current = 0
      } else if (playingRef.current) {
        // continuous autoplay
        render(posRef.current + speed)
      }
      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [speed])

  // Stop the autoplay and move one card in the chosen direction.
  const nudge = (dir: 'prev' | 'next') => {
    const el = trackRef.current
    if (!el) return
    playingRef.current = false // stop the automatic spin
    const first = el.firstElementChild as HTMLElement | null
    const stepPx = first ? first.offsetWidth + 16 : 200 // card width + right margin
    animFromRef.current = posRef.current
    animToRef.current = posRef.current + (dir === 'next' ? stepPx : -stepPx)
    animStartRef.current = performance.now()
    animDurRef.current = 480
  }

  return { trackRef, nudge }
}

/* ── images ─────────────────────────────────────────── */
const HERO_MAIN = heroImg

const NEW_VIBES_IMG = refeImg

/* ── marquee items (duplicated for seamless loop) ──── */
const marqueeBase = [
  { id: 'camiseta-branca-estampa-1', label: 'ESTAMPA I', tag: 'Branca', img: estampa1Img },
  { id: 'camiseta-branca-estampa-2', label: 'ESTAMPA II', tag: 'Branca', img: estampa2Img },
  { id: 'camiseta-branca-estampa-3', label: 'ESTAMPA III', tag: 'Branca', img: estampa3Img },
  { id: 'camiseta-branca-estampa-4', label: 'ESTAMPA IV', tag: 'Branca', img: estampa4Img },
  { id: 'camiseta-branca-estampa-5', label: 'ESTAMPA V', tag: 'Branca', img: estampa5Img },
  { id: 'camiseta-branca-estampa-6', label: 'ESTAMPA VI', tag: 'Branca', img: estampa6Img },
  { id: 'camiseta-branca-estampa-7', label: 'ESTAMPA VII', tag: 'Branca', img: estampa7Img },
  { id: 'camiseta-branca-estampa-8', label: 'ESTAMPA VIII', tag: 'Branca', img: estampa8Img },
  { id: 'camiseta-branca-estampa-9', label: 'ESTAMPA IX', tag: 'Branca', img: estampa9Img },
]
// duplicate for seamless infinite loop
const marqueeItems = [...marqueeBase, ...marqueeBase]

const infoStrip = [
  { icon: RotateCcw, label: 'Troca Fácil',   sub: 'Sem complicação' },
  { icon: Truck,     label: 'Envio Rápido',  sub: 'Para todo Brasil' },
  { icon: Star,      label: 'Qualidade',     sub: 'Materiais premium' },
  { icon: Shield,    label: 'Personalizado', sub: 'Feito pra você' },
]

const bestOfProducts = products.filter(p => p.id.includes('estampa'))

/* ── Autoplay — always spinning, pauses on nav click then resumes ── */
function useAutoplay(api: CarouselApi | undefined, delay = 3000) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const resumeRef  = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (resumeRef.current)   clearTimeout(resumeRef.current)
  }

  const startInterval = (apiRef: CarouselApi) => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      if (apiRef.canScrollNext()) apiRef.scrollNext()
      else apiRef.scrollTo(0)
    }, delay)
  }

  useEffect(() => {
    if (!api) return
    startInterval(api)
    return clearAll
  }, [api, delay])

  // call this from button clicks: pause then auto-resume
  const nudge = (apiRef: CarouselApi, dir: 'prev' | 'next') => {
    clearAll()
    if (dir === 'next') {
      if (apiRef.canScrollNext()) apiRef.scrollNext()
      else apiRef.scrollTo(0)
    } else {
      if (apiRef.canScrollPrev()) apiRef.scrollPrev()
      else apiRef.scrollTo(apiRef.scrollSnapList().length - 1)
    }
    resumeRef.current = setTimeout(() => startInterval(apiRef), 3000)
  }

  return nudge
}

export default function Home() {
  const { trackRef: novaTrackRef, nudge: nudgeNova } = useMarquee()

  const [bestOfApi, setBestOfApi] = useState<CarouselApi>()
  const nudgeBest = useAutoplay(bestOfApi, 3200)

  return (
    <div className="bg-background text-foreground">
      <SEO
        title="Moda Personalizada Sob Encomenda | Coleção 2026"
        description="rooudom — Peças sob encomenda personalizadas do seu jeito. Camisetas oversized com estampas autoriais. Monte sua peça e finalize pelo WhatsApp."
        keywords="moda personalizada, camiseta personalizada, estampa personalizada, oversized, sob encomenda, rooudom, moda autoral, camiseta oversized"
        url="/"
      />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="pt-[72px] md:pt-[88px] relative min-h-[85vh] md:min-h-screen flex items-center overflow-hidden bg-primary">
        {/* Full-bleed background image */}
        <ImageWithFallback
          src={HERO_MAIN}
          alt="rooudom — Coleção 2026"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay for legibility */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.45) 40%, rgba(10,10,10,0.82) 100%)' }}
          aria-hidden
        />

        {/* Gradient transition to next section */}
        <SectionGradient from="transparent" to="#EBE7E6" />

        {/* Oversized headline overflowing the viewport */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none select-none overflow-hidden" aria-hidden>
          <h1
            className="font-black uppercase text-primary-foreground/[0.06] leading-none whitespace-nowrap text-[4rem] md:text-[8rem] lg:text-[12rem]"
            style={{ letterSpacing: '-0.04em', fontFamily: "'Bebas Neue', sans-serif" }}
          >
            rooudom
          </h1>
        </div>

        {/* Foreground content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full py-16 md:py-28">
          <ScrollReveal direction="up" duration={0.9} delay={0.1}>
            <div className="text-center md:text-left">
              <p className="text-primary-foreground/60 text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6 md:mb-12">
                Coleção 2026
              </p>
              <h1
                className="font-black uppercase text-primary-foreground leading-[0.82] mb-6 md:mb-8 text-[2.5rem] md:text-[5rem] lg:text-[7rem]"
                style={{ letterSpacing: '-0.035em', fontFamily: "'Bebas Neue', sans-serif" }}
              >
                rooudom
              </h1>
              <p className="text-primary-foreground/70 text-xs md:text-base mb-8 md:mb-10 max-w-xs leading-relaxed mx-auto md:mx-0">
                Moda que faz parte de quem você é.<br />
                Sua peça única, feita pra você.
              </p>
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center md:justify-start">
                <Link
                  to="/catalog"
                  className="inline-flex items-center gap-3 bg-background text-foreground text-[11px] md:text-xs font-black uppercase tracking-[0.15em] px-5 py-3 md:px-7 md:py-3.5 hover:bg-secondary transition-colors duration-200"
                >
                  Ver Coleção
                </Link>
                <Link
                  to="/personalizar/camiseta-oversized-preta"
                  className="inline-flex items-center gap-2 text-primary-foreground/70 text-[11px] md:text-xs font-black uppercase tracking-[0.15em] hover:text-primary-foreground transition-colors duration-200 py-3 px-2"
                >
                  Personalizar <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── NOVA COLEÇÃO ─────────────────────────────────── */}
      <section className="relative py-14 border-b border-secondary">
        {/* Gradient transition to next section */}
        <SectionGradient from="#EBE7E6" to="#440206" />
        
        <ScrollReveal direction="up" delay={0.05}>
          <div className="px-5 md:px-10 max-w-7xl mx-auto mb-8 flex flex-col md:flex-row items-center md:items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <p className="text-muted-foreground text-xs uppercase tracking-[0.35em]">Peças</p>
              <span className="text-secondary text-xs">—</span>
              <h2 className="font-black uppercase text-primary text-xl md:text-2xl tracking-tight">
                Nova Coleção
              </h2>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => nudgeNova('prev')}
                className="size-10 sm:size-9 flex items-center justify-center border border-secondary bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                aria-label="Anterior"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2L4 7l5 5"/></svg>
              </button>
              <button
                onClick={() => nudgeNova('next')}
                className="size-10 sm:size-9 flex items-center justify-center border border-secondary bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                aria-label="Próximo"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 2l5 5-5 5"/></svg>
              </button>
                <Link
                  to="/catalog"
                  className="text-muted-foreground text-xs uppercase tracking-[0.15em] hover:text-primary transition-colors flex items-center gap-1.5 ml-1 p-2"
                >
                  Ver tudo <ArrowRight size={12} />
                </Link>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.15}>
          <div className="overflow-hidden">
            <div ref={novaTrackRef} className="flex will-change-transform">
              {marqueeItems.map((item, i) => (
                <div key={i} className="flex-none" style={{ width: 'clamp(140px, 22vw, 190px)', marginRight: '12px' }}>
                  <Link to={`/produto/${item.id}`} className="group/card block">
                    <div className="aspect-[3/4] overflow-hidden bg-secondary mb-2.5">
                      <ImageWithFallback
                        src={item.img}
                        alt={item.label}
                        className="w-full h-full object-cover transition-all duration-500 group-hover/card:scale-105 object-top"
                      />
                    </div>
                    <p className="text-muted-foreground text-[10px] md:text-xs uppercase tracking-[0.2em] mb-0.5">{item.tag}</p>
                    <p className="text-primary text-[11px] md:text-xs font-black uppercase tracking-[0.08em]">{item.label}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── TEXT MARQUEE divider ────────────────────────── */}
      <MarqueeText
        text="SUA PEÇA · SUA CARA"
        className="bg-primary border-b border-primary text-primary-foreground"
      />

      {/* ── NEW VIBES (editorial dark) ──────────────────── */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden">
        {/* Gradient transition to next section */}
        <SectionGradient from="#440206" to="#440206" />
        
        {/* no grain texture — clean background */}

        {/* large background watermark text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden>
          <span
            className="text-primary-foreground/[0.02] uppercase whitespace-nowrap text-[5rem] md:text-[15rem] lg:text-[20rem]"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '-0.02em' }}
          >
            2026
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-40 relative">
          <div className="grid md:grid-cols-12 gap-10 md:gap-6 items-center">

            {/* ─── Image side ─── */}
            <ScrollReveal direction="right" delay={0.15} className="order-1 md:col-span-7">
              <div className="relative group">
                {/* Main image */}
                <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden">
                  <ImageWithFallback
                    src={NEW_VIBES_IMG}
                    alt="Nova coleção rooudom"
                    className="w-full h-full object-cover object-center transition-transform duration-[2s] ease-out group-hover:scale-[1.04]"
                  />
                  {/* no gradient overlays — clean image */}
                </div>

                {/* Floating label — top left */}
                <div className="absolute top-3 left-3 md:top-7 md:left-7">
                  <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-2.5 py-1.5 md:px-3 md:py-1.5 border border-primary-foreground/10">
                    <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="text-primary-foreground/80 text-[9px] md:text-[10px] uppercase tracking-[0.3em]">Nova chegada</span>
                  </div>
                </div>

                {/* Floating tag — bottom right */}
                <div className="absolute bottom-3 right-3 md:bottom-7 md:right-7">
                  <div className="bg-background text-foreground px-4 py-2.5 md:px-6 md:py-4 shadow-2xl">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-0.5">Edição limitada</p>
                    <p className="text-[11px] md:text-xs font-black uppercase tracking-[0.1em]">rooudom</p>
                  </div>
                </div>

                {/* Decorative border offset */}
                <div className="absolute -inset-2 md:-inset-3 border border-primary-foreground/[0.06] pointer-events-none transition-all duration-700 group-hover:inset-3 md:group-hover:inset-4" aria-hidden />
              </div>
            </ScrollReveal>

            {/* ─── Text side ─── */}
            <ScrollReveal direction="up" delay={0.25} className="order-2 md:col-span-5 text-center md:text-left">
              {/* Label */}
              <div className="mb-6 md:mb-8">
                <div className="inline-flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-primary-foreground/30" />
                  <p className="text-primary-foreground/40 text-[10px] md:text-xs uppercase tracking-[0.5em]">Coleção 2026</p>
                </div>

                {/* Title */}
                <h2 className="font-black uppercase text-primary-foreground leading-[0.82] mb-0 text-[2.5rem] md:text-[4rem] lg:text-[5rem]">
                  NOVA
                </h2>
                <h2 className="font-black uppercase text-primary-foreground/20 leading-[0.82] mb-6 text-[2.5rem] md:text-[4rem] lg:text-[5rem]">
                  COLEÇÃO
                </h2>
              </div>

              {/* Description */}
              <p className="text-primary-foreground/45 text-xs md:text-sm leading-[2] max-w-[260px] mx-auto md:mx-0 mb-8 md:mb-10">
                Peças que não existem em lugar nenhum. Você manda a ideia,
               a gente produz do zero — sem estoque, sem repetição.
              </p>

              {/* Process steps */}
              <div className="space-y-0 mb-10 max-w-[260px] mx-auto md:mx-0">
                {[
                  { num: '01', title: 'Modelo', desc: 'Escolha entre camisetas oversized' },
                  { num: '02', title: 'Design', desc: 'Texto, estampa ou sua arte' },
                  { num: '03', title: 'Produção', desc: 'Feita sob encomenda pra você' },
                ].map(({ num, title, desc }, i) => (
                  <div key={num} className="relative flex items-start gap-4 py-4 group">
                    {/* connecting line */}
                    {i < 2 && (
                      <div className="absolute left-[7px] top-[28px] w-px h-[calc(100%-12px)] bg-primary-foreground/[0.08]" />
                    )}
                    <span className="text-primary-foreground/20 text-[10px] md:text-xs font-black tracking-wider mt-0.5 group-hover:text-accent transition-colors duration-300 relative z-10 bg-primary w-4 text-center flex-shrink-0">
                      {num}
                    </span>
                    <div>
                      <p className="text-primary-foreground text-[11px] md:text-xs font-black uppercase tracking-[0.12em] mb-0.5">{title}</p>
                      <p className="text-primary-foreground/30 text-[10px] md:text-xs tracking-[0.02em] leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
                <Link
                  to="/catalog"
                  className="group relative inline-flex items-center gap-3 bg-background text-foreground text-xs font-black uppercase tracking-[0.15em] px-6 md:px-8 py-3 md:py-4 hover:bg-secondary transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">Ver coleção</span>
                  <ArrowRight size={14} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/personalizar/camiseta-oversized-preta"
                  className="group inline-flex items-center gap-2 text-primary-foreground/40 text-xs font-black uppercase tracking-[0.15em] hover:text-primary-foreground transition-all duration-300 py-3 md:py-4"
                >
                  Personalizar
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ───────────────────────────────────── */}
      <section className="relative bg-primary text-primary-foreground">
        {/* Gradient transition to next section */}
        <SectionGradient from="#440206" to="#D7C6A8" />
        
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-4">
          {infoStrip.map(({ icon: Icon, label, sub }, i) => (
            <ScrollReveal
              key={label}
              direction="up"
              delay={i * 0.08}
              className={`group relative flex items-center gap-5 md:flex-col md:items-center md:text-center px-5 py-7 md:py-16 overflow-hidden border-white/10 ${
                i > 0 ? 'border-t md:border-t-0 md:border-l' : ''
              }`}
            >
              {/* hover sweep */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(circle at center, rgba(255,255,255,0.07) 0%, transparent 65%)' }}
                aria-hidden
              />

              {/* icon tile */}
              <div className="relative size-12 md:size-16 flex-shrink-0 flex items-center justify-center border border-white/15 bg-background/[0.03] transition-all duration-300 group-hover:bg-background group-hover:border-white">
                <Icon
                  size={20}
                  className="text-primary-foreground/70 transition-colors duration-300 group-hover:text-primary"
                  strokeWidth={1.5}
                />
              </div>

              {/* text */}
              <div className="relative text-left md:text-center">
                <p className="text-primary-foreground text-xs md:text-sm font-black uppercase tracking-[0.12em] leading-tight">{label}</p>
                <p className="text-primary-foreground/45 text-[11px] mt-1 tracking-[0.05em]">{sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── TEXT MARQUEE divider ────────────────────────── */}
      <MarqueeText
        text="PERSONALIZE"
        className="bg-secondary border-y border-secondary text-primary"
      />

      {/* ── BEST OF ───────────────────────────────────────── */}
      <section className="relative py-16 bg-secondary border-b border-secondary">
        {/* Gradient transition to next section */}
        <SectionGradient from="#D7C6A8" to="#440206" />
        
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <ScrollReveal direction="up" delay={0.05}>
            <div className="flex flex-col items-center md:flex-row md:justify-between mb-8 gap-4 text-center md:text-left">
              <div className="flex items-baseline gap-3">
                <p className="text-muted-foreground text-xs uppercase tracking-[0.35em]">Destaques</p>
                <span className="text-secondary text-xs">—</span>
                <h2 className="font-black uppercase text-primary text-xl md:text-2xl tracking-tight">
                  Mais Vendidos
                </h2>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <Carousel
              opts={{ align: 'start', loop: true, dragFree: true, skipSnaps: true, duration: 22 }}
              setApi={setBestOfApi}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {bestOfProducts.map(product => (
                  <CarouselItem key={product.id} className="pl-4 basis-[80%] sm:basis-[50%] md:basis-[33%] lg:basis-[25%]">
                    <ProductCard product={product} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex items-center gap-2 mt-8 justify-center md:justify-start">
                <button
                  onClick={() => bestOfApi && nudgeBest(bestOfApi, 'prev')}
                  className="size-11 md:size-9 flex items-center justify-center border border-secondary bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                  aria-label="Anterior"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2L4 7l5 5"/></svg>
                </button>
                <button
                  onClick={() => bestOfApi && nudgeBest(bestOfApi, 'next')}
                  className="size-11 md:size-9 flex items-center justify-center border border-secondary bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                  aria-label="Próximo"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 2l5 5-5 5"/></svg>
                </button>
                <Link
                  to="/catalog"
                  className="text-muted-foreground text-xs uppercase tracking-[0.15em] hover:text-primary transition-colors flex items-center gap-1.5 ml-2"
                >
                  Explorar tudo <ArrowRight size={12} />
                </Link>
              </div>
            </Carousel>
          </ScrollReveal>
        </div>
      </section>

      {/* ── PERSONALIZAÇÃO CTA (dark) ───────────────────── */}
      <section className="relative bg-primary text-primary-foreground py-12 md:py-24 px-5 md:px-10">
        {/* Gradient transition to next section */}
        <SectionGradient from="#440206" to="#D7C6A8" />
        
        <ScrollReveal direction="up" delay={0.1}>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-primary-foreground/50 text-[10px] md:text-xs uppercase tracking-[0.4em] mb-4 md:mb-5">O diferencial</p>
            <h2 className="font-black uppercase text-primary-foreground leading-none mb-5 md:mb-6 text-[1.8rem] md:text-[3rem] lg:text-[4rem]">
              CADA PEÇA,<br />DO SEU JEITO
            </h2>
            <p className="text-primary-foreground/60 text-xs md:text-sm leading-relaxed mb-8 md:mb-10 max-w-md mx-auto">
              Escolha sua peça, personalize do seu jeito e feche direto pelo WhatsApp. Simples, rápido e sem enrolação.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-3 bg-background text-foreground text-[11px] md:text-xs font-black uppercase tracking-[0.15em] px-5 py-3 md:px-10 md:py-4 hover:bg-secondary transition-colors"
            >
              Escolher uma peça <ArrowRight size={12} />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ── INSTAGRAM CTA ────────────────────────────── */}
      <section className="relative bg-secondary py-10 px-5 md:px-10 border-t border-secondary">
        {/* Gradient transition from previous section */}
        <SectionGradient from="#D7C6A8" to="#D7C6A8" />
        
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground text-xs uppercase tracking-[0.35em] mb-4">Siga no Instagram</p>
          <a
            href="https://instagram.com/rooudomshop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.15em] hover:text-primary/80 transition-colors"
          >
            <Instagram size={16} /> @rooudomshop
          </a>
        </div>
      </section>

      {/* Footer is rendered globally in Root.tsx */}
    </div>
  )
}
