import { useRef, useState, type ReactNode } from 'react'
import { Type, Upload, Palette, Ruler, Heading1, Heading2, Text, ImagePlus, Sparkles, PenTool } from 'lucide-react'
import { COLOR_OPTIONS } from '../../data/products'
import type { PrintArea } from '../config/editorConfig'
import type { TextStyle } from '../utils/addText'

type Props = {
  printArea: PrintArea
  color: string
  tamanho: 'P' | 'M' | 'G' | 'GG'
  onAddText: (style?: TextStyle) => void
  onUploadImage: (file: File) => void
  onColorChange: (color: string) => void
  onTamanhoChange: (t: 'P' | 'M' | 'G' | 'GG') => void
  uploadError: string | null
}

const SECTION_LABEL = 'text-[9px] font-black uppercase tracking-[0.25em] text-zinc-900'

/**
 * Left-column tools. "Dumb" presentational component — all Fabric logic lives
 * in the parent (via callbacks wired to hooks/utils), per the spec.
 */
export function Toolbar(props: Props) {
  const fileInput = useRef<HTMLInputElement | null>(null)
  const [uploadHover, setUploadHover] = useState(false)

  return (
    <div className="flex flex-col divide-y divide-zinc-100">

      {/* ── Adicionar Texto ── */}
      <Section icon={<Type size={12} />} label="Adicionar Texto">
        <div className="flex flex-col gap-1.5">
          <TextStyleBtn
            onClick={() => props.onAddText('titulo')}
            icon={<Heading1 size={14} className="text-zinc-400" />}
            label="Título"
            hint="Grande destaque"
            weight={900}
            size={15}
          />
          <TextStyleBtn
            onClick={() => props.onAddText('subtitulo')}
            icon={<Heading2 size={14} className="text-zinc-400" />}
            label="Subtítulo"
            hint="Médio destaque"
            weight={700}
            size={12}
          />
          <TextStyleBtn
            onClick={() => props.onAddText('corpo')}
            icon={<Text size={14} className="text-zinc-400" />}
            label="Corpo"
            hint="Texto normal"
            weight={400}
            size={11}
          />
        </div>
      </Section>

      {/* ── Efeitos de Texto ── */}
      <Section icon={<Sparkles size={12} />} label="Efeitos de Texto">
        <div className="flex flex-col gap-1.5">
          <TextStyleBtn
            onClick={() => props.onAddText('outline')}
            icon={<span className="text-[11px] font-black text-zinc-400 border border-zinc-400 px-0.5">O</span>}
            label="Contorno"
            hint="Borda no texto"
            weight={400}
            size={13}
          />
          <TextStyleBtn
            onClick={() => props.onAddText('sombra')}
            icon={<span className="text-[11px] font-black text-zinc-400" style={{textShadow: '2px 2px 0 #d4d4d4'}}>S</span>}
            label="Sombra"
            hint="Efeito de sombra"
            weight={400}
            size={13}
          />
          <TextStyleBtn
            onClick={() => props.onAddText('graffiti')}
            icon={<PenTool size={14} className="text-zinc-400" />}
            label="Graffiti"
            hint="Estilo caligrafia"
            weight={400}
            size={13}
          />
        </div>
      </Section>

      {/* ── Upload de Imagem ── */}
      <Section icon={<Upload size={12} />} label="Upload de Imagem">
        <input
          ref={fileInput}
          type="file"
          accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
          className="hidden"
          onChange={e => {
            const f = e.target.files?.[0]
            if (f) props.onUploadImage(f)
            e.target.value = ''
          }}
        />
        <button
          onClick={() => fileInput.current?.click()}
          onMouseEnter={() => setUploadHover(true)}
          onMouseLeave={() => setUploadHover(false)}
          className={`w-full flex flex-col items-center gap-2.5 py-5 border-2 border-dashed transition-colors cursor-pointer ${
            uploadHover ? 'border-zinc-900 bg-zinc-50' : 'border-zinc-200 bg-white'
          }`}
        >
          <ImagePlus size={18} className={uploadHover ? 'text-zinc-900' : 'text-zinc-400'} />
          <div className="text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-zinc-900 mb-0.5">
              Escolher arquivo
            </p>
            <p className="text-[8px] uppercase tracking-[0.1em] text-zinc-400">
              PNG · JPG · SVG · até 10 MB
            </p>
          </div>
        </button>
        {props.uploadError && (
          <p className="mt-2 text-[10px] text-red-600">{props.uploadError}</p>
        )}
      </Section>

      {/* ── Cor da Peça ── */}
      <Section icon={<Palette size={12} />} label="Cor da Peça">
        <div className="flex gap-3 flex-wrap">
          {COLOR_OPTIONS.map(c => {
            const active = props.color === c.value
            return (
              <button
                key={c.value}
                onClick={() => props.onColorChange(c.value)}
                title={c.label}
                className="flex flex-col items-center gap-1.5 group"
              >
                <span
                  className={`block w-8 h-8 rounded-full transition-all duration-200 ${
                    active
                      ? 'ring-2 ring-offset-2 ring-zinc-900 scale-110'
                      : 'group-hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: c.value,
                    border: c.value === '#f5f5f5' ? '1px solid #d4d4d4' : 'none',
                  }}
                />
                <span
                  className={`text-[8px] uppercase tracking-[0.08em] transition-colors ${
                    active ? 'text-zinc-900 font-black' : 'text-zinc-400 group-hover:text-zinc-900'
                  }`}
                >
                  {c.label}
                </span>
              </button>
            )
          })}
        </div>
      </Section>

      {/* ── Tamanho ── */}
      <Section icon={<Ruler size={12} />} label="Tamanho">
        <div className="flex gap-1.5">
          {(['P', 'M', 'G', 'GG'] as const).map(size => (
            <button
              key={size}
              onClick={() => props.onTamanhoChange(size)}
              className={`flex-1 h-11 text-[11px] font-black uppercase transition-all duration-200 ${
                props.tamanho === size
                  ? 'bg-zinc-900 text-white'
                  : 'border border-zinc-200 text-zinc-900 hover:border-zinc-900'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </Section>
    </div>
  )
}

/* ── Section wrapper ── */
function Section({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-zinc-400">{icon}</span>
        <span className={SECTION_LABEL}>{label}</span>
      </div>
      {children}
    </div>
  )
}

/* ── Text style button with live preview ── */
function TextStyleBtn({
  onClick,
  icon,
  label,
  hint,
  weight,
  size,
}: {
  onClick: () => void
  icon: ReactNode
  label: string
  hint: string
  weight: number
  size: number
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 border border-zinc-200 px-3.5 py-2.5 hover:border-zinc-900 transition-colors group text-left w-full"
    >
      <span className="text-zinc-400 group-hover:text-zinc-900 transition-colors flex-shrink-0">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p
          className="text-zinc-900 leading-tight"
          style={{ fontSize: size, fontWeight: weight }}
        >
          {label}
        </p>
        <p className="text-[8px] text-zinc-400 uppercase tracking-[0.08em] mt-0.5">{hint}</p>
      </div>
    </button>
  )
}
