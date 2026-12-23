import { config } from '../../config'

/** Símbolo simples (folha sobre onda) enquanto a logo aprovada não é colocada em src/config.ts. */
export function Marca({ claro = false }: { claro?: boolean }) {
  if (config.logo) return <img src={config.logo} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
  return (
    <svg aria-hidden viewBox="0 0 40 40" className="size-9">
      <circle cx="20" cy="20" r="20" fill={claro ? '#F6F9FC' : '#0A5C8E'} />
      <path d="M11 25c4-9 12-13 19-13-1 8-7 15-15 15-2 0-3-1-4-2z" fill="#C87D55" />
      <path d="M8 29c4 0 6-2 9-2s5 2 9 2 6-2 9-2" stroke={claro ? '#0A5C8E' : '#F6F9FC'} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
