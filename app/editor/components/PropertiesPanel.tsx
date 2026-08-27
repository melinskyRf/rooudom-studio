import { useEffect, useState } from 'react'
import * as fabric from 'fabric'
import {
  Copy,
  Trash2,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronUp,
  ChevronDown,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Download,
  Sparkles,
} from 'lucide-react'
import { FONTS, FONT_CATEGORIES } from '../config/fonts'
import { useObjectSelection } from '../hooks/useObjectSelection'
import { EXPORT_DPI } from '../config/editorConfig'

const LABEL = 'text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400'
const SUBSECTION = 'text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-3'

type Props = {
  getCanvas: () => fabric.Canvas | null
  productName: string
  colorLabel: string
  tamanho: string
  onExport: () => void
}

export function PropertiesPanel({ getCanvas, productName, colorLabel, tamanho, onExport }: Props) {
  const {
    selected,
    version,
    selectionKey,
    isText,
    updateProp,
    duplicate,
    remove,
    bringForward,
    sendBackwards,
    bringToFront,
    sendToBack,
  } = useObjectSelection(getCanvas)

  if (!selected)
    return (
      <ExportView
        productName={productName}
        colorLabel={colorLabel}
        tamanho={tamanho}
        onExport={onExport}
      />
    )

  return (
    <div key={selectionKey}>
      <PropertiesView
        selected={selected}
        version={version}
        isText={isText}
        updateProp={updateProp}
        duplicate={duplicate}
        remove={remove}
        bringForward={bringForward}
        sendBackwards={sendBackwards}
        bringToFront={bringToFront}
        sendToBack={sendToBack}
      />
    </div>
  )
}

/* ────────────────────── ExportView ────────────────────── */

function ExportView({
  productName,
  colorLabel,
  tamanho,
  onExport,
}: {
  productName: string
  colorLabel: string
  tamanho: string
  onExport: () => void
}) {
  return (
    <div className="flex flex-col divide-y divide-zinc-100">

      {/* Summary */}
      <div className="p-5">
        <p className={`${LABEL} mb-4`}>Resumo do pedido</p>
        <dl className="flex flex-col gap-0 divide-y divide-zinc-100">
          <SummaryRow k="Produto" v={productName} />
          <SummaryRow k="Cor" v={colorLabel} />
          <SummaryRow k="Tamanho" v={tamanho} />
        </dl>
      </div>

      {/* Export */}
      <div className="p-5">
        <p className={`${LABEL} mb-4`}>Exportar personalização</p>
        <button
          onClick={onExport}
          className="w-full flex items-center justify-center gap-2.5 text-[11px] font-black uppercase tracking-[0.15em] bg-zinc-900 text-white px-4 py-3.5 hover:bg-zinc-700 transition-colors"
        >
          <Download size={13} />
          Baixar PNG
        </button>
        <p className="mt-3 text-[8px] uppercase tracking-[0.1em] text-zinc-400 leading-relaxed">
          {EXPORT_DPI} DPI · Anexe na conversa do WhatsApp ao finalizar
        </p>
      </div>

      {/* Hint */}
      <div className="p-5 bg-zinc-50">
        <p className="text-[9px] uppercase tracking-[0.1em] text-zinc-400 leading-relaxed">
          Selecione um elemento na tela para editar suas propriedades.
        </p>
      </div>
    </div>
  )
}

/* ────────────────────── PropertiesView ────────────────────── */

function PropertiesView({
  selected,
  version,
  isText,
  updateProp,
  duplicate,
  remove,
  bringForward,
  sendBackwards,
  bringToFront,
  sendToBack,
}: {
  selected: fabric.FabricObject
  version: number
  isText: boolean
  updateProp: (key: string, value: unknown) => void
  duplicate: () => void
  remove: () => void
  bringForward: () => void
  sendBackwards: () => void
  bringToFront: () => void
  sendToBack: () => void
}) {
  return (
    <div className="flex flex-col divide-y divide-zinc-100">

      {/* Type badge */}
      <div className="px-5 py-3 bg-zinc-50 flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-zinc-900 inline-block" />
        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-900">
          {isText ? 'Texto selecionado' : 'Imagem selecionada'}
        </p>
      </div>

      {/* Text-specific props */}
      {isText && (
        <TextProperties
          selected={selected as fabric.FabricText}
          updateProp={updateProp}
        />
      )}

      {/* Text effects */}
      {isText && (
        <TextEffects
          selected={selected as fabric.FabricText}
          updateProp={updateProp}
        />
      )}

      {/* Common transform */}
      <div className="p-5 space-y-4">
        <p className={SUBSECTION}>Transformar</p>

        <Field label="Rotação">
          <NumInput
            value={selected.angle ?? 0}
            onChange={v => updateProp('angle', v)}
            min={-360}
            max={360}
            suffix="°"
          />
        </Field>

        <Field label="Escala">
          <NumInput
            value={Math.round((selected.scaleX ?? 1) * 100)}
            onChange={v => {
              const s = v / 100
              updateProp('scaleX', s)
              updateProp('scaleY', s)
            }}
            min={1}
            max={500}
            suffix="%"
          />
        </Field>

        <Field label="Opacidade">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round((selected.opacity ?? 1) * 100)}
              onChange={e => updateProp('opacity', parseInt(e.target.value) / 100)}
              className="flex-1 accent-zinc-900 h-[3px] cursor-pointer"
            />
            <span className="text-[10px] font-black text-zinc-500 w-8 text-right tabular-nums">
              {Math.round((selected.opacity ?? 1) * 100)}%
            </span>
          </div>
        </Field>
      </div>

      {/* Actions */}
      <div className="p-5 space-y-3">
        <p className={SUBSECTION}>Ações</p>
        <div className="flex gap-2">
          <ActionBtn onClick={duplicate} icon={<Copy size={12} />} label="Duplicar" />
          <ActionBtn onClick={remove} icon={<Trash2 size={12} />} label="Excluir" danger />
        </div>
      </div>

      {/* Layer order */}
      <div className="p-5 space-y-3">
        <p className={SUBSECTION}>Ordem das camadas</p>
        <div className="grid grid-cols-2 gap-1.5">
          <ZBtn onClick={bringToFront} icon={<ArrowUpToLine size={11} />} label="Frente" />
          <ZBtn onClick={sendToBack} icon={<ArrowDownToLine size={11} />} label="Trás" />
          <ZBtn onClick={bringForward} icon={<ChevronUp size={11} />} label="Avançar" />
          <ZBtn onClick={sendBackwards} icon={<ChevronDown size={11} />} label="Recuar" />
        </div>
      </div>
    </div>
  )
}

/* ────────────────────── TextProperties ────────────────────── */

function TextProperties({
  selected,
  updateProp,
}: {
  selected: fabric.FabricText
  updateProp: (key: string, value: unknown) => void
}) {
  const fill = selected.fill as string
  const isBold =
    selected.fontWeight === 'bold' ||
    selected.fontWeight === '700' ||
    selected.fontWeight === 700
  const isItalic = selected.fontStyle === 'italic'

  return (
    <div className="p-5 space-y-4">
      <p className={SUBSECTION}>Tipografia</p>

      <Field label="Fonte">
        <div className="relative">
          <select
            value={selected.fontFamily}
            onChange={e => updateProp('fontFamily', e.target.value)}
            className="w-full border border-zinc-200 px-3 py-2 text-[11px] font-medium text-zinc-900 bg-white outline-none focus:border-zinc-900 transition-colors appearance-none cursor-pointer pr-7"
          >
            {FONT_CATEGORIES.map(cat => {
              const fontsInCategory = FONTS.filter(f => f.category === cat.value)
              if (fontsInCategory.length === 0) return null
              return (
                <optgroup key={cat.value} label={cat.label}>
                  {fontsInCategory.map(f => (
                    <option key={f.family} value={f.family} style={{ fontFamily: f.family }}>
                      {f.label}
                    </option>
                  ))}
                </optgroup>
              )
            })}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 text-[9px]">▾</span>
        </div>
      </Field>

      <Field label="Tamanho">
        <NumInput
          value={selected.fontSize}
          onChange={v => updateProp('fontSize', Math.round(v))}
          min={1}
          max={999}
          suffix="px"
        />
      </Field>

      <Field label="Cor">
        <div className="flex items-center gap-2.5">
          <div className="relative w-9 h-9 border border-zinc-200 overflow-hidden flex-shrink-0">
            <input
              type="color"
              value={fill || '#0a0a0a'}
              onChange={e => updateProp('fill', e.target.value)}
              className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
            />
            <div
              className="absolute inset-0"
              style={{ backgroundColor: fill || '#0a0a0a' }}
            />
          </div>
          <code className="flex-1 text-[10px] font-mono text-zinc-500 border border-zinc-200 px-2.5 py-1.5">
            {fill}
          </code>
        </div>
      </Field>

      <Field label="Estilo">
        <div className="flex gap-1.5">
          <Toggle
            active={isBold}
            onClick={() => updateProp('fontWeight', isBold ? '400' : 'bold')}
          >
            <Bold size={11} />
          </Toggle>
          <Toggle
            active={isItalic}
            onClick={() => updateProp('fontStyle', isItalic ? 'normal' : 'italic')}
          >
            <Italic size={11} />
          </Toggle>
        </div>
      </Field>

      <Field label="Alinhamento">
        <div className="flex gap-1.5">
          {(['left', 'center', 'right'] as const).map(align => (
            <Toggle
              key={align}
              active={selected.textAlign === align}
              onClick={() => updateProp('textAlign', align)}
            >
              {align === 'left' ? (
                <AlignLeft size={11} />
              ) : align === 'center' ? (
                <AlignCenter size={11} />
              ) : (
                <AlignRight size={11} />
              )}
            </Toggle>
          ))}
        </div>
      </Field>

      <Field label="Espaçamento">
        <NumInput
          value={selected.charSpacing ?? 0}
          onChange={v => updateProp('charSpacing', Math.round(v))}
          min={-500}
          max={1000}
        />
      </Field>
    </div>
  )
}

/* ────────────────────── TextEffects ────────────────────── */

function TextEffects({
  selected,
  updateProp,
}: {
  selected: fabric.FabricText
  updateProp: (key: string, value: unknown) => void
}) {
  const hasStroke = (selected.strokeWidth ?? 0) > 0
  const strokeColor = (selected.stroke as string) || '#000000'
  const shadow = selected.shadow as fabric.Shadow | undefined

  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={12} className="text-zinc-400" />
        <p className={SUBSECTION}>Efeitos</p>
      </div>

      {/* Stroke / Outline */}
      <Field label="Contorno">
        <div className="flex items-center gap-2">
          <Toggle
            active={hasStroke}
            onClick={() => updateProp('strokeWidth', hasStroke ? 0 : 2)}
          >
            <span className="text-[10px] font-black">B</span>
          </Toggle>
          {hasStroke && (
            <>
              <div className="relative w-8 h-8 border border-zinc-200 overflow-hidden flex-shrink-0">
                <input
                  type="color"
                  value={strokeColor}
                  onChange={e => updateProp('stroke', e.target.value)}
                  className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
                />
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: strokeColor }}
                />
              </div>
              <NumInput
                value={selected.strokeWidth ?? 0}
                onChange={v => updateProp('strokeWidth', Math.max(0, v))}
                min={0}
                max={20}
                suffix="px"
              />
            </>
          )}
        </div>
      </Field>

      {/* Shadow */}
      <Field label="Sombra">
        <div className="flex items-center gap-2">
          <Toggle
            active={!!shadow}
            onClick={() => {
              if (shadow) {
                updateProp('shadow', null)
              } else {
                const newShadow = new fabric.Shadow({
                  color: 'rgba(0,0,0,0.5)',
                  offsetX: 3,
                  offsetY: 3,
                  blur: 6,
                })
                updateProp('shadow', newShadow)
              }
            }}
          >
            <span className="text-[10px]">S</span>
          </Toggle>
          {shadow && (
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-zinc-400 w-8">X</span>
                <NumInput
                  value={shadow.offsetX ?? 0}
                  onChange={v => {
                    const s = new fabric.Shadow({
                      color: shadow.color,
                      offsetX: v,
                      offsetY: shadow.offsetY,
                      blur: shadow.blur,
                    })
                    updateProp('shadow', s)
                  }}
                  min={-50}
                  max={50}
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-zinc-400 w-8">Y</span>
                <NumInput
                  value={shadow.offsetY ?? 0}
                  onChange={v => {
                    const s = new fabric.Shadow({
                      color: shadow.color,
                      offsetX: shadow.offsetX,
                      offsetY: v,
                      blur: shadow.blur,
                    })
                    updateProp('shadow', s)
                  }}
                  min={-50}
                  max={50}
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-zinc-400 w-8">Blur</span>
                <NumInput
                  value={shadow.blur ?? 0}
                  onChange={v => {
                    const s = new fabric.Shadow({
                      color: shadow.color,
                      offsetX: shadow.offsetX,
                      offsetY: shadow.offsetY,
                      blur: Math.max(0, v),
                    })
                    updateProp('shadow', s)
                  }}
                  min={0}
                  max={50}
                />
              </div>
            </div>
          )}
        </div>
      </Field>
    </div>
  )
}

/* ────────────────────── Micro-components ────────────────────── */

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={`${LABEL} block mb-1.5`}>{label}</label>
      {children}
    </div>
  )
}

function NumInput({
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  suffix?: string
}) {
  const [local, setLocal] = useState(String(value))
  useEffect(() => { setLocal(String(value)) }, [value])

  return (
    <div className="relative">
      <input
        type="number"
        value={local}
        min={min}
        max={max}
        onChange={e => setLocal(e.target.value)}
        onBlur={() => onChange(parseFloat(local) || 0)}
        className={`w-full border border-zinc-200 px-3 py-2 text-[11px] font-medium text-zinc-900 bg-transparent outline-none focus:border-zinc-900 transition-colors ${suffix ? 'pr-8' : ''}`}
      />
      {suffix && (
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-zinc-400 pointer-events-none">
          {suffix}
        </span>
      )}
    </div>
  )
}

function Toggle({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center w-8 h-8 text-[11px] transition-colors ${
        active
          ? 'bg-zinc-900 text-white'
          : 'border border-zinc-200 text-zinc-500 hover:border-zinc-900 hover:text-zinc-900'
      }`}
    >
      {children}
    </button>
  )
}

function ActionBtn({
  onClick,
  icon,
  label,
  danger,
}: {
  onClick: () => void
  icon: React.ReactNode
  label: string
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-1.5 border px-3 py-2.5 text-[9px] font-black uppercase tracking-[0.12em] transition-colors ${
        danger
          ? 'border-red-200 text-red-500 hover:border-red-500 hover:text-red-600'
          : 'border-zinc-200 text-zinc-500 hover:border-zinc-900 hover:text-zinc-900'
      }`}
    >
      {icon} {label}
    </button>
  )
}

function ZBtn({
  onClick,
  icon,
  label,
}: {
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-1.5 border border-zinc-200 px-2 py-2 text-[9px] font-black uppercase tracking-[0.1em] text-zinc-500 hover:border-zinc-900 hover:text-zinc-900 transition-colors"
    >
      {icon} {label}
    </button>
  )
}

function SummaryRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <dt className={LABEL}>{k}</dt>
      <dd className="text-[10px] font-black uppercase tracking-[0.05em] text-zinc-900 text-right">
        {v}
      </dd>
    </div>
  )
}
