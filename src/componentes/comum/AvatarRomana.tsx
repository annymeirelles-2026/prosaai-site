/**
 * "Foto" da Romana: ilustração própria, desenhada aqui (não é foto de pessoa real).
 * Mulher de cabelo crespo com fone de atendimento, no azul do mar.
 */
export function AvatarRomana({ tamanho = 40, className = '' }: { tamanho?: number; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" width={tamanho} height={tamanho} className={`shrink-0 rounded-full ${className}`}>
      <defs>
        <linearGradient id="romana-fundo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2BC8DA" />
          <stop offset="1" stopColor="#0A5C8E" />
        </linearGradient>
        <clipPath id="romana-circulo"><circle cx="32" cy="32" r="32" /></clipPath>
      </defs>
      <g clipPath="url(#romana-circulo)">
        <rect width="64" height="64" fill="url(#romana-fundo)" />
        {/* cabelo crespo, atrás */}
        <g fill="#2A1A12">
          <circle cx="32" cy="24" r="17" />
          <circle cx="18" cy="28" r="9" />
          <circle cx="46" cy="28" r="9" />
          <circle cx="22" cy="14" r="8" />
          <circle cx="42" cy="14" r="8" />
          <circle cx="32" cy="10" r="9" />
          <circle cx="16" cy="38" r="7" />
          <circle cx="48" cy="38" r="7" />
        </g>
        {/* roupa */}
        <path d="M10 64c2-12 11-18 22-18s20 6 22 18z" fill="#F6F9FC" />
        <path d="M24 47c2 4 5 6 8 6s6-2 8-6" fill="none" stroke="#C87D55" strokeWidth="2.4" strokeLinecap="round" />
        {/* pescoço e rosto */}
        <rect x="27" y="38" width="10" height="10" rx="4" fill="#7A4A30" />
        <ellipse cx="32" cy="30" rx="10.5" ry="12" fill="#8C5638" />
        {/* olhos e sorriso */}
        <circle cx="28" cy="29" r="1.4" fill="#1B110C" />
        <circle cx="36" cy="29" r="1.4" fill="#1B110C" />
        <path d="M28 35c2.2 2 5.8 2 8 0" fill="none" stroke="#1B110C" strokeWidth="1.4" strokeLinecap="round" />
        {/* fone de atendimento */}
        <path d="M20 30c0-9 5-15 12-15s12 6 12 15" fill="none" stroke="#C87D55" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="17.5" y="27" width="5" height="8" rx="2.5" fill="#C87D55" />
        <rect x="41.5" y="27" width="5" height="8" rx="2.5" fill="#C87D55" />
        <path d="M44 34c0 5-4 7-8 7" fill="none" stroke="#C87D55" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="35.5" cy="41" r="1.8" fill="#C87D55" />
      </g>
    </svg>
  )
}
