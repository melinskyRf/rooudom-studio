export type FontOption = {
  family: string
  label: string
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace'
}

export const FONTS: FontOption[] = [
  // Sans-serif
  { family: 'Archivo', label: 'Archivo', category: 'sans-serif' },
  { family: 'Oswald', label: 'Oswald', category: 'sans-serif' },
  { family: 'Rajdhani', label: 'Rajdhani', category: 'sans-serif' },
  { family: 'Inter', label: 'Inter', category: 'sans-serif' },
  { family: 'Montserrat', label: 'Montserrat', category: 'sans-serif' },
  // Display
  { family: 'Bebas Neue', label: 'Bebas Neue', category: 'display' },
  { family: 'Anton', label: 'Anton', category: 'display' },
  { family: 'Impact', label: 'Impact', category: 'display' },
  // Serif
  { family: 'Playfair Display', label: 'Playfair Display', category: 'serif' },
  { family: 'Merriweather', label: 'Merriweather', category: 'serif' },
  { family: 'Georgia', label: 'Georgia', category: 'serif' },
  // Handwriting
  { family: 'Dancing Script', label: 'Dancing Script', category: 'handwriting' },
  { family: 'Pacifico', label: 'Pacifico', category: 'handwriting' },
  { family: 'Caveat', label: 'Caveat', category: 'handwriting' },
  // Monospace
  { family: 'Fira Code', label: 'Fira Code', category: 'monospace' },
  { family: 'JetBrains Mono', label: 'JetBrains Mono', category: 'monospace' },
]

export const FONT_CATEGORIES = [
  { label: 'Sans Serif', value: 'sans-serif' },
  { label: 'Display', value: 'display' },
  { label: 'Serif', value: 'serif' },
  { label: 'Handwriting', value: 'handwriting' },
  { label: 'Monospace', value: 'monospace' },
] as const
