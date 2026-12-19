import { useNavigate } from 'react-router'
import { MessageCircle } from 'lucide-react'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'
import { ScrollReveal } from '../components/ScrollReveal'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import frenteImg from '../../imports/frente.png'
import logoImg from '../../imports/logo.png'
import { WHATSAPP_NUMBER } from '../data/products'

const options = [
  { id: 'camiseta-oversized-preta', label: 'Masculina', gender: 'masculina' },
  { id: 'camiseta-oversized-feminina', label: 'Feminina', gender: 'feminina' },
]

export default function PersonalizarPicker() {
  const navigate = useNavigate()

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SEO
        title="Personalize Sua Peça"
        description="Escolha sua peça e personalize do seu jeito. Adicione texto, imagem ou estampa e finalize pelo WhatsApp. Simples e rápido."
        keywords="personalizar camiseta, estampa personalizada, texto personalizado, moda sob encomenda, rooudom"
        url="/personalizar"
      />

      <ScrollReveal direction="up" delay={0.05}>
        <div className="relative pt-32 pb-8 px-5 md:px-10 max-w-7xl mx-auto border-b border-secondary">
          <SectionGradient from="#EBE7E6" to="#EBE7E6" />
          <img src={logoImg} alt="rooudom" className="h-6 w-auto object-contain mb-2" />
          <div className="flex items-end justify-between gap-4">
            <h1
              className="font-black uppercase text-foreground leading-none"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', letterSpacing: '-0.03em' }}
            >
              Personalizar
            </h1>
            <span className="text-muted-foreground text-xs mb-2">Escolha uma peça</span>
          </div>
        </div>
      </ScrollReveal>

      {/* Pedido rápido via WhatsApp — top */}
      <div className="relative px-5 md:px-10 py-10 max-w-4xl mx-auto overflow-hidden">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <div className="border border-secondary p-5 md:p-6">
          <p className="text-foreground text-[10px] font-black uppercase tracking-[0.2em] mb-1">Já sabe o que quer?</p>
          <p className="text-muted-foreground text-[9px] uppercase tracking-[0.1em] mb-5 leading-relaxed">
            Se você já tem uma peça em mente — cor, estampa, texto — manda direto pro WhatsApp e a gente resolve na hora.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Quero pedir uma peça da rooudom.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 text-[11px] font-black uppercase tracking-[0.15em] bg-[#25D366] text-primary-foreground px-4 py-4 hover:bg-[#1ea952] transition-colors mb-6"
          >
            <MessageCircle size={14} />
            Pedir pelo WhatsApp
          </a>

          <div className="border-t border-secondary pt-5">
            <p className="text-foreground text-[9px] font-black uppercase tracking-[0.2em] mb-3">Como funciona</p>
            <div className="flex flex-col gap-3">
              <div className="flex gap-3 items-start">
                <span className="text-secondary text-[11px] font-black">01</span>
                <p className="text-muted-foreground text-[10px] leading-relaxed">
                  <span className="font-black text-foreground">Coleção:</span> Escolha uma peça pronta do catálogo e peça direto pelo WhatsApp.
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <span className="text-secondary text-[11px] font-black">02</span>
                <p className="text-muted-foreground text-[10px] leading-relaxed">
                  <span className="font-black text-foreground">Personalização:</span> Use o editor pra colocar texto, imagem ou estampa na roupa e finalize pelo WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Roupas pra personalizar — bottom */}
      <div className="px-5 md:px-10 pb-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {options.map((option, i) => (
            <ScrollReveal key={option.id} direction="up" delay={i * 0.1}>
              <button
                onClick={() => navigate(`/personalizar/${option.id}`)}
                className="group text-left w-full"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-3">
                  <ImageWithFallback
                    src={frenteImg as string}
                    alt={`Camiseta ${option.label}`}
                    className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-full bg-primary text-primary-foreground text-[10px] md:text-[11px] font-black uppercase tracking-[0.15em] text-center py-3 md:py-3.5">
                      Personalizar
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-[9px] uppercase tracking-[0.2em] mb-1">
                  Camiseta
                </p>
                <p className="text-foreground text-[11px] font-black uppercase tracking-[0.08em] truncate group-hover:text-muted-foreground transition-colors">
                  {option.label}
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
