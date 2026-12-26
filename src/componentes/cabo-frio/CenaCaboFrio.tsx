/**
 * Fim de tarde em Cabo Frio, desenhado no próprio código (sem imagem de fora):
 * céu com estrelas ligadas como rede, lua, gaivotas, as dunas com coqueiros à esquerda,
 * o Forte São Mateus sobre a pedra à direita e o mar em três ondas que se movem devagar.
 * A última onda tem a cor da seção seguinte, para o topo "desaguar" nela.
 */
export function CenaCaboFrio({ corFinal = '#041D33' }: { corFinal?: string }) {
  // uma onda que se repete a cada 720 unidades: o desenho tem 2880 de largura e desliza 720
  const onda = (y: number, a: number) => {
    let d = `M0 ${y}`
    for (let x = 0; x <= 2880; x += 24) d += ` L${x} ${(y + a * Math.sin((x / 720) * Math.PI * 2)).toFixed(1)}`
    return `${d} V 420 H 0 Z`
  }
  return (
    <svg aria-hidden viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-x-0 bottom-0 h-[15rem] w-full sm:h-[19rem] lg:h-[24rem]">
      <defs>
        <radialGradient id="cf-lua" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E1F0FA" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#E1F0FA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cf-pedra" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#123F63" />
          <stop offset="100%" stopColor="#03182B" />
        </linearGradient>
      </defs>

      {/* lua e o reflexo dela */}
      <circle cx="1160" cy="70" r="70" fill="url(#cf-lua)" />
      <circle cx="1160" cy="70" r="22" fill="#E1F0FA" />
      <circle cx="1170" cy="64" r="20" fill="#0A2F50" opacity="0.18" />

      {/* gaivotas */}
      <g className="cf-gaivotas" fill="none" stroke="#9BE7F0" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <path d="M640 92 q8 -8 16 0 q8 -8 16 0" />
        <path d="M690 118 q6 -6 12 0 q6 -6 12 0" />
        <path d="M600 130 q5 -5 10 0 q5 -5 10 0" />
      </g>

      {/* dunas do Peró, ao fundo */}
      <path d="M0 268 C 120 220, 230 214, 340 246 S 560 318, 680 340 L 680 420 L 0 420 Z" fill="#0A3556" />
      <path d="M0 292 C 90 262, 200 258, 300 280 S 470 326, 560 342 L 560 420 L 0 420 Z" fill="#0D416A" />

      {/* coqueiros */}
      <g stroke="#06243D" strokeLinecap="round" fill="none">
        <path d="M150 284 C 154 250, 160 222, 176 196" strokeWidth="6" />
        <path d="M232 278 C 230 252, 236 236, 246 218" strokeWidth="5" />
      </g>
      <g fill="#06243D">
        <path d="M176 196 c -26 -6 -46 6 -56 22 c 22 -10 38 -12 56 -22z" />
        <path d="M176 196 c 22 -12 46 -8 58 6 c -24 -4 -40 -2 -58 -6z" />
        <path d="M176 196 c -8 -22 -30 -32 -46 -28 c 18 8 30 16 46 28z" />
        <path d="M176 196 c 12 -20 34 -26 48 -18 c -20 4 -32 10 -48 18z" />
        <path d="M176 196 c -2 18 -14 34 -26 40 c 8 -14 14 -26 26 -40z" />
        <path d="M246 218 c -20 -4 -36 4 -44 16 c 18 -8 30 -8 44 -16z" />
        <path d="M246 218 c 16 -10 36 -6 44 4 c -18 -2 -30 0 -44 -4z" />
        <path d="M246 218 c -4 -18 -22 -26 -36 -22 c 14 6 24 12 36 22z" />
        <path d="M246 218 c 10 -16 28 -20 38 -14 c -16 4 -26 8 -38 14z" />
      </g>

      {/* pedra e Forte São Mateus */}
      <path d="M990 330 C 1020 270, 1070 244, 1130 242 C 1200 240, 1262 262, 1310 330 L 1330 420 L 980 420 Z" fill="url(#cf-pedra)" />
      <path d="M1040 276 C 1070 254, 1110 246, 1150 246" stroke="#2BC8DA" strokeOpacity="0.25" strokeWidth="2" fill="none" />
      <g fill="#E7EEF3" opacity="0.92">
        <rect x="1080" y="214" width="150" height="34" rx="2" />
        {/* ameias */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={1082 + i * 19} y="204" width="10" height="10" rx="1" />)}
        {/* guarita com cúpula */}
        <rect x="1210" y="180" width="22" height="34" rx="2" />
        <path d="M1206 182 Q 1221 160 1236 182 Z" />
        {/* portão */}
      </g>
      <rect x="1146" y="226" width="16" height="20" rx="8" fill="#0A2F50" />
      <rect x="1216" y="192" width="10" height="8" rx="1" fill="#F2C14E" opacity="0.9" />

      {/* reflexo da lua na água */}
      <g stroke="#E1F0FA" strokeLinecap="round" opacity="0.35">
        <path d="M1120 322 h80" strokeWidth="3" />
        <path d="M1132 338 h56" strokeWidth="2.5" />
        <path d="M1144 352 h32" strokeWidth="2" />
      </g>

      {/* o mar */}
      <g className="cf-onda cf-onda-1"><path d={onda(318, 10)} fill="#0A5C8E" opacity="0.55" /></g>
      <g className="cf-onda cf-onda-2"><path d={onda(346, 12)} fill="#0D6E9F" opacity="0.6" /></g>
      <g className="cf-onda cf-onda-3"><path d={onda(370, 9)} fill="#2BC8DA" opacity="0.22" /></g>
      <g className="cf-onda cf-onda-4"><path d={onda(394, 8)} fill={corFinal} /></g>
    </svg>
  )
}

/** Estrelas do céu, ligadas em rede: o céu de Cabo Frio e o sinal de tecnologia juntos. */
export function CeuEstrelado() {
  const estrelas: [number, number, number][] = [[60, 40, 1.6], [180, 90, 1.2], [320, 30, 1.8], [450, 120, 1.1], [560, 50, 1.5], [700, 20, 1.2], [820, 100, 1.7], [960, 40, 1.2], [1060, 130, 1.4], [1300, 30, 1.6], [1380, 110, 1.2], [260, 160, 1], [900, 180, 1]]
  const ligacoes = [[2, 4], [4, 6], [6, 7], [7, 8], [0, 1], [1, 3]]
  return (
    <svg aria-hidden viewBox="0 0 1440 220" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-x-0 top-0 h-[14rem] w-full opacity-80">
      {ligacoes.map(([a, b]) => <line key={`${a}-${b}`} x1={estrelas[a][0]} y1={estrelas[a][1]} x2={estrelas[b][0]} y2={estrelas[b][1]} stroke="#2BC8DA" strokeOpacity="0.18" />)}
      {estrelas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#E1F0FA" className="cf-estrela" style={{ animationDelay: `${(i % 5) * 0.7}s` }} />)}
    </svg>
  )
}

/** Divisa em forma de onda entre duas seções de cores diferentes. */
export function Onda({ de, para, invertida = false }: { de: string; para: string; invertida?: boolean }) {
  return (
    <div aria-hidden style={{ background: de }} className="relative -mt-px leading-[0]">
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className={`block h-10 w-full sm:h-14 ${invertida ? '-scale-x-100' : ''}`}>
        <path d="M0 34 C 180 6, 360 6, 540 30 S 900 60, 1080 34 S 1340 8, 1440 26 V 64 H 0 Z" fill={para} opacity="0.35" />
        <path d="M0 44 C 200 20, 380 24, 560 42 S 920 64, 1100 44 S 1350 22, 1440 38 V 64 H 0 Z" fill={para} />
      </svg>
    </div>
  )
}
