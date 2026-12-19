import { Download } from 'lucide-react'
import { EXPORT_DPI } from '../config/editorConfig'

type Props = {
  productName: string
  colorLabel: string
  tamanho: string
  onExport: () => void
}

const LABEL = 'text-[9px] uppercase tracking-[0.12em] text-zinc-400'

/**
 * Right-column summary + export action. Phase 1 is intentionally light: the
 * full properties panel (color/font/size/rotation/etc.) arrives in a later
 * phase.
 */
export function ExportBar({ productName, colorLabel, tamanho, onExport }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className={LABEL + ' mb-3'}>Resumo</p>
        <dl className="flex flex-col gap-2">
          <Row k="Produto" v={productName} />
          <Row k="Cor" v={colorLabel} />
          <Row k="Tamanho" v={tamanho} />
        </dl>
      </div>

      <div className="border-t border-zinc-200 pt-5">
        <p className={LABEL + ' mb-3'}>Exportar</p>
        <button
          onClick={onExport}
          className="w-full flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.12em] bg-zinc-900 text-white px-4 py-3 hover:bg-zinc-700 transition-colors"
        >
          <Download size={14} /> Baixar PNG
        </button>
        <p className="mt-3 text-[9px] uppercase tracking-[0.1em] text-zinc-400 leading-relaxed">
          {EXPORT_DPI} DPI (resolução de impressão). Anexe a imagem baixada na
          conversa do WhatsApp ao finalizar.
        </p>
      </div>
    </div>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className={LABEL}>{k}</dt>
      <dd className="text-[10px] font-black uppercase tracking-[0.05em] text-zinc-900 text-right">
        {v}
      </dd>
    </div>
  )
}
