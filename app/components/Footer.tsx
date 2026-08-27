import { Link } from 'react-router'
import { MessageCircle, Instagram } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../data/products'
import logoImg from '../../imports/logo.png'

const shopLinks = [
  { label: 'Coleção', to: '/catalog' },
  { label: 'Personalizar', to: '/personalizar' },
  { label: 'Masculina', to: '/catalog?gender=masculina' },
  { label: 'Feminina', to: '/catalog?gender=feminina' },
]

const helpLinks = [
  { label: 'Como funciona', to: '/como-funciona' },
  { label: 'Prazos de produção', to: '/como-funciona' },
  { label: 'Trocas', to: '/como-funciona' },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src={logoImg} alt="rooudom" className="h-8 w-auto object-contain mb-4" style={{ filter: 'invert(1)' }} />
            <p className="text-primary-foreground/50 text-xs leading-relaxed max-w-[240px]">
              Peças sob encomenda, personalizadas do seu jeito. Da sua ideia pro seu armário.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.25em] mb-5">Shop</p>
            <ul className="flex flex-col gap-3">
              {shopLinks.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-primary-foreground/70 text-[11px] uppercase tracking-[0.1em] hover:text-primary-foreground transition-colors py-1.5 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.25em] mb-5">Ajuda</p>
            <ul className="flex flex-col gap-3">
              {helpLinks.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-primary-foreground/70 text-[11px] uppercase tracking-[0.1em] hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.25em] mb-5">Contato</p>
            <p className="text-primary-foreground/60 text-xs leading-relaxed mb-5 max-w-[240px]">
              Fala direto com a gente. É por aqui que o pedido sai.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] text-primary-foreground text-[11px] font-black uppercase tracking-[0.12em] px-6 py-4 hover:bg-[#1ea952] transition-colors w-full md:w-auto mb-3"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href="https://instagram.com/rooudomshop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/50 text-[10px] uppercase tracking-[0.15em] hover:text-primary-foreground transition-colors p-2 -ml-2"
            >
              <Instagram size={14} /> @rooudomshop
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 md:mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.2em]">
            © 2026 @rooudomshop — Todos os direitos reservados
          </p>
          <div className="flex items-center gap-4">
            <p className="text-primary-foreground/30 text-[10px] uppercase tracking-[0.15em]">
              Feito sob encomenda · Brasil
            </p>
            <a
              href="https://devmelinsky.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.15em] hover:text-primary-foreground transition-colors"
            >
              Dev: R.Melinsky
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
