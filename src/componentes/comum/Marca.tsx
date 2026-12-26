import { config } from '../../config'

/** Símbolo da Prosa Aí (caminho "Balão e mar", escolhido em 26/12/2026): balão de conversa com uma onda e o sol. */
export function Marca({ claro = false }: { claro?: boolean }) {
  if (config.logo) return <img src={config.logo} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="size-9">
      <path d="M50 8 C 77 8 94 25 94 47 C 94 69 77 86 50 86 C 43 86 37 85 31 82 L 12 92 L 18 74 C 10 67 6 58 6 47 C 6 25 23 8 50 8 Z" fill={claro ? '#2BC8DA' : '#0A5C8E'} />
      <path d="M22 50 C 30 40, 38 40, 46 50 S 62 60, 70 50 S 78 42, 80 44" stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="74" cy="28" r="7" fill="#F2C14E" />
    </svg>
  )
}
