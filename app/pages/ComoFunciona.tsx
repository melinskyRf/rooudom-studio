import { Link } from 'react-router'
import { MessageCircle, Palette, Package, Truck, Shield, Heart, Star, Sparkles, MapPin, Eye, Type, Image, CheckCircle } from 'lucide-react'
import { ScrollReveal } from '../components/ScrollReveal'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../components/ui/accordion'
import logoImg from '../../imports/logo.png'

const steps = [
  {
    num: '01',
    icon: Package,
    title: 'Escolha sua peça',
    desc: 'Navegue pelo catálogo e escolha entre camisetas oversized masculinas ou femininas. Temos várias estampas prontas ou você pode criar a sua.',
    details: ['Cores: preto e branco', 'Tamanhos: P ao GG', 'Gênero: masculino e feminino'],
  },
  {
    num: '02',
    icon: Palette,
    title: 'Personalize',
    desc: 'Use o nosso editor para adicionar texto, imagem ou estampa na roupa. Você vê um preview em tempo real antes de finalizar.',
    details: ['Texto com fontes personalizadas', 'Upload de imagens PNG/JPG', 'Estampas prontas para usar'],
  },
  {
    num: '03',
    icon: MessageCircle,
    title: 'Finalize pelo WhatsApp',
    desc: 'Depois de montar sua peça, envie direto pelo WhatsApp para confirmar o pedido. É rápido e sem complicação.',
    details: ['Envie: peça, personalização e tamanho', 'Informe seu endereço completo', 'Confirme forma de pagamento'],
  },
  {
    num: '04',
    icon: Truck,
    title: 'Produção e envio',
    desc: 'Sua peça é produzida sob encomenda com materiais de alta qualidade. Enviamos para todo o Brasil com rastreamento.',
    details: ['Prazo: 5 a 10 dias úteis', 'Rastreamento incluso', 'Embalagem sustentável'],
  },
]

const faqs = [
  {
    q: 'Qual o prazo de produção?',
    a: 'O prazo médio é de 5 a 10 dias úteis, dependendo da personalização. Peças mais complexas podem levar um pouco mais.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'O pagamento é feito diretamente pelo WhatsApp após a confirmação do pedido. Aceitamos Pix, cartão de crédito e boleto.',
  },
  {
    q: 'Posso trocar ou devolver?',
    a: 'Como as peças são personalizadas, não aceitamos trocas por arrependimento. Caso tenha algum defeito de produção, fazemos a substituição sem custo.',
  },
  {
    q: 'Vocês enviam para todo o Brasil?',
    a: 'Sim! Enviamos para qualquer lugar do Brasil. O frete é calculado no momento do pedido pelo WhatsApp.',
  },
  {
    q: 'Quais tamanhos disponíveis?',
    a: 'Temos do P ao GG. Consulte nossa tabela de medidas detalhada na página de cada produto para escolher o tamanho ideal.',
  },
  {
    q: 'Quais cores de camiseta?',
    a: 'Trabalhamos com camisetas brancas e pretas, disponíveis nos gêneros masculino e feminino.',
  },
  {
    q: 'Posso usar minha própria imagem?',
    a: 'Sim! O editor permite upload de imagens nos formatos PNG e JPG. Para melhor resultado, use imagens com fundo transparente.',
  },
  {
    q: 'Qual o material da camiseta?',
    a: 'Nossas camisetas são de algodão 100% premium, com gramatura de 220g. Lavagem resistente que não desbota nem encolhe.',
  },
  {
    q: 'Como saber meu tamanho?',
    a: 'Na página de cada produto há uma tabela de medidas completa. Recomendamos comparar com uma camiseta que você já tem em casa.',
  },
  {
    q: 'Posso fazer pedidos para presente?',
    a: 'Claro! Enviamos para qualquer endereço do Brasil. Basta informar o endereço de entrega no momento do pedido pelo WhatsApp.',
  },
]

export default function ComoFunciona() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <SEO
        title="Como Funciona | Do Pedido à Entrega"
        description="Saiba como funciona a rooudom. Escolha, personalize e finalize pelo WhatsApp. Produção sob encomenda com envio para todo o Brasil."
        keywords="como funciona, personalização, sob encomenda, produção, envio, WhatsApp, rooudom"
        url="/como-funciona"
      />

      {/* Header */}
      <ScrollReveal direction="up" delay={0.05}>
        <div className="relative pt-32 pb-8 px-5 md:px-10 max-w-7xl mx-auto border-b border-secondary">
          <SectionGradient from="#EBE7E6" to="#EBE7E6" />
          <img src={logoImg} alt="rooudom" className="h-6 w-auto object-contain mb-2" />
          <div className="flex items-end justify-between gap-4">
            <h1
              className="font-black uppercase text-foreground leading-none"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', letterSpacing: '-0.03em' }}
            >
              Como funciona
            </h1>
            <span className="text-muted-foreground text-xs mb-2">Simples e rápido</span>
          </div>
        </div>
      </ScrollReveal>

      {/* Steps */}
      <div className="relative px-5 md:px-10 py-16 max-w-5xl mx-auto">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-14">
            <p className="text-muted-foreground text-xs uppercase tracking-[0.35em] mb-3">Processo</p>
            <h2 className="font-black uppercase text-primary text-2xl md:text-3xl tracking-tight">
              Do pedido à entrega
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {steps.map((step, i) => (
            <ScrollReveal key={step.num} direction="up" delay={0.1 + i * 0.1}>
              <div className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-secondary bg-secondary/50">
                    <step.icon size={20} className="text-primary" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-secondary text-xs font-black">{step.num}</span>
                    <h3 className="text-primary text-sm font-black uppercase tracking-[0.1em]">{step.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[320px] mb-3">
                    {step.desc}
                  </p>
                  <ul className="space-y-1.5">
                    {step.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-2 text-secondary text-xs">
                        <CheckCircle size={12} className="flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="relative px-5 md:px-10 py-16 max-w-5xl mx-auto">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-12">
            <p className="text-muted-foreground text-xs uppercase tracking-[0.35em] mb-3">Vantagens</p>
            <h2 className="font-black uppercase text-primary text-2xl md:text-3xl tracking-tight">
              Por que escolher a rooudom?
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {[
            { icon: Heart, title: 'Artesanal', desc: 'Feita à mão com atenção aos detalhes' },
            { icon: Star, title: 'Premium', desc: 'Algodão de alta qualidade e estampas duráveis' },
            { icon: Sparkles, title: 'Única', desc: 'Personalize como quiser, ninguém tem igual' },
            { icon: MapPin, title: 'Rastreável', desc: 'Acompanhe sua entrega do início ao fim' },
            { icon: Package, title: 'Sustentável', desc: 'Produção sob encomenda, sem desperdício' },
          ].map((benefit, i) => (
            <ScrollReveal key={benefit.title} direction="up" delay={0.1 + i * 0.08}>
              <div className="text-center p-3 md:p-4 border border-secondary bg-secondary/30">
                <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 flex items-center justify-center border border-secondary bg-secondary/50">
                  <benefit.icon size={18} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-primary text-xs font-black uppercase tracking-[0.1em] mb-1">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Tutorial */}
      <div className="relative bg-secondary border-y border-secondary">
        <SectionGradient from="#D7C6A8" to="#D7C6A8" />
        <div className="px-5 md:px-10 py-16 max-w-5xl mx-auto">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center mb-12">
              <p className="text-muted-foreground text-xs uppercase tracking-[0.35em] mb-3">Editor</p>
              <h2 className="font-black uppercase text-primary text-2xl md:text-3xl tracking-tight">
                Como usar o editor
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '1', icon: Palette, title: 'Escolha a cor', desc: 'Selecione entre camiseta preta ou branca' },
              { num: '2', icon: Type, title: 'Adicione texto', desc: 'Digite o que quiser, escolha fonte e cor' },
              { num: '3', icon: Image, title: 'Insira imagens', desc: 'Faça upload de fotos ou logos' },
              { num: '4', icon: Eye, title: 'Veja o resultado', desc: 'Preview em tempo real antes de enviar' },
            ].map((step, i) => (
              <ScrollReveal key={step.num} direction="up" delay={0.1 + i * 0.1}>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center border border-foreground bg-foreground text-background">
                      <span className="text-xs font-black">{step.num}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon size={14} className="text-primary" strokeWidth={1.5} />
                      <h3 className="text-primary text-xs font-black uppercase tracking-[0.1em]">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={0.5}>
            <div className="text-center mt-10">
              <Link
                to="/personalizar"
                className="inline-flex items-center gap-2 border border-foreground text-foreground text-xs font-black uppercase tracking-[0.15em] px-5 py-3 md:px-8 md:py-4 hover:bg-foreground hover:text-background transition-colors"
              >
                Testar agora
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* FAQ */}
      <div className="relative px-5 md:px-10 py-16 md:py-20 max-w-4xl mx-auto">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 md:w-12 h-px bg-primary/30" />
              <span className="text-primary text-xs uppercase tracking-[0.4em] font-black">Ajuda</span>
              <div className="w-10 md:w-12 h-px bg-primary/30" />
            </div>
            <h2 className="font-black uppercase text-primary text-2xl md:text-4xl tracking-tight mb-3">
              Perguntas frequentes
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Tire suas dúvidas sobre como funciona nosso processo de personalização
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} direction="up" delay={0.1 + i * 0.05}>
              <div className="border border-secondary/50 bg-secondary/20 hover:bg-secondary/40 transition-colors">
                <Accordion type="single" collapsible>
                  <AccordionItem value={`faq-${i}`} className="border-0">
                    <AccordionTrigger className="px-4 md:px-6 py-4 md:py-5 text-left hover:no-underline group">
                      <div className="flex items-center gap-3 md:gap-4">
                        <span className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-primary/30 text-primary text-xs font-black">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-primary text-sm md:text-base font-bold tracking-wide group-hover:text-primary/80 transition-colors">
                          {faq.q}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 md:px-6 pb-4 md:pb-5">
                      <div className="ml-10 md:ml-12 pl-4 border-l-2 border-primary/20">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="relative px-5 md:px-10 py-16 max-w-5xl mx-auto">
        <SectionGradient from="#EBE7E6" to="#EBE7E6" />
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-5">
              <div className="w-8 h-px bg-secondary" />
              <Shield size={16} className="text-secondary" />
              <div className="w-8 h-px bg-secondary" />
            </div>
            <h2 className="font-black uppercase text-primary text-2xl md:text-3xl tracking-tight mb-4">
              Pronto pra personalizar?
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md mx-auto">
              Escolha sua peça e comece a criar. É rápido, fácil e o resultado é único.
            </p>
            <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-xs font-black uppercase tracking-[0.15em] px-5 py-3 md:px-8 md:py-4 hover:bg-primary/90 transition-colors"
              >
                Ver catálogo
              </Link>
              <Link
                to="/personalizar"
                className="inline-flex items-center gap-2 border border-secondary text-foreground text-xs font-black uppercase tracking-[0.15em] px-5 py-3 md:px-8 md:py-4 hover:bg-secondary transition-colors"
              >
                Personalizar agora
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
