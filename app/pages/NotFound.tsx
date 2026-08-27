import { Link } from 'react-router'
import { Instagram } from 'lucide-react'
import { SEO } from '../components/SEO'
import { SectionGradient } from '../components/SectionGradient'
import logoImg from '../../imports/logo.png'

export default function NotFound() {
  return (
    <div className="relative bg-background text-foreground min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <SectionGradient from="#EBE7E6" to="#EBE7E6" />
      <SEO
        title="Página não encontrada"
        description="A página que você procura não existe ou foi movida. Volte para a página inicial."
        url="/404"
      />
      <img src={logoImg} alt="rooudom" className="h-10 w-auto object-contain mb-8" />
      <p className="text-secondary font-black uppercase tracking-[0.3em] text-[10px] mb-4">Erro</p>
      <h1
        className="font-black uppercase leading-none mb-6 text-foreground"
        style={{ fontSize: 'clamp(4rem, 15vw, 12rem)', letterSpacing: '-0.04em' }}
      >
        404
      </h1>
      <p className="text-muted-foreground text-xs uppercase tracking-[0.25em] mb-10">Página não encontrada</p>
      <Link
        to="/"
        className="inline-flex items-center gap-3 border border-secondary text-foreground text-[11px] font-black uppercase tracking-[0.2em] px-8 py-3.5 hover:border-foreground transition-colors"
      >
        Voltar pra Home
      </Link>
      <a
        href="https://instagram.com/rooudomshop"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-muted-foreground text-[10px] uppercase tracking-[0.15em] hover:text-primary transition-colors mt-8"
      >
        <Instagram size={14} /> @rooudomshop
      </a>
    </div>
  )
}
