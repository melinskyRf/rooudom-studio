import { Image, FileText, X } from 'lucide-react'

type Props = {
  open: boolean
  onClose: () => void
  onSelect: (format: 'png' | 'pdf') => void
}

export function ExportFormatModal({ open, onClose, onSelect }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white border border-zinc-200 w-[90vw] max-w-[380px] p-8 flex flex-col items-center gap-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-300 hover:text-zinc-900 transition-colors"
        >
          <X size={16} />
        </button>

        <p className="text-zinc-400 text-[9px] uppercase tracking-[0.35em]">Formato da imagem</p>
        <h2 className="font-black uppercase text-xl tracking-tight">Como deseja exportar?</h2>

        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={() => onSelect('png')}
            className="flex-1 flex flex-col items-center gap-3 border border-zinc-200 px-4 py-6 hover:border-zinc-900 hover:bg-zinc-50 transition-all group"
          >
            <Image size={28} strokeWidth={1.5} className="text-zinc-400 group-hover:text-zinc-900 transition-colors" />
            <div className="text-center">
              <span className="block text-[11px] font-black uppercase tracking-[0.12em]">PNG</span>
              <span className="block text-[8px] uppercase tracking-[0.1em] text-zinc-400 mt-1">Alta resolução</span>
            </div>
          </button>

          <button
            onClick={() => onSelect('pdf')}
            className="flex-1 flex flex-col items-center gap-3 border border-zinc-200 px-4 py-6 hover:border-zinc-900 hover:bg-zinc-50 transition-all group"
          >
            <FileText size={28} strokeWidth={1.5} className="text-zinc-400 group-hover:text-zinc-900 transition-colors" />
            <div className="text-center">
              <span className="block text-[11px] font-black uppercase tracking-[0.12em]">PDF</span>
              <span className="block text-[8px] uppercase tracking-[0.1em] text-zinc-400 mt-1">Pronto para impressão</span>
            </div>
          </button>
        </div>

        <p className="text-[8px] uppercase tracking-[0.1em] text-zinc-400 text-center leading-relaxed">
          Frente e verso serao baixados automaticamente.<br />
          Anexe no WhatsApp ao finalizar.
        </p>
      </div>
    </div>
  )
}
