import { Camera, ChevronDown, ChevronLeft, Mic, Phone, Play, Plus, Sticker, UserRound } from 'lucide-react'
import type { ReactNode } from 'react'
import { AvatarRomana } from './AvatarRomana'

/**
 * Celular com a tela do WhatsApp, visto pelo cliente: as mensagens do cliente saem em verde, à direita;
 * as da Romana chegam em branco, à esquerda. Cores tiradas do próprio aplicativo (modo claro).
 */
interface Props {
  negocio: string
  status: ReactNode
  hora?: string
  children: ReactNode
  /** Rodapé no lugar da barra de digitar (ex.: perguntas para tocar) */
  rodape?: ReactNode
  /** Altura da área de conversa */
  alturaConversa?: string
  rotulo?: string
  ariaLive?: 'polite' | 'off'
}

function BarraDeStatus({ hora }: { hora: string }) {
  return (
    <div aria-hidden className="flex items-center justify-between bg-[#F6F3EF] px-6 pb-1 pt-3 text-[0.78rem] font-semibold text-black">
      <span>{hora}</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg viewBox="0 0 16 12" className="h-2.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1 4.5a10 10 0 0 1 14 0M3.6 7.2a6.3 6.3 0 0 1 8.8 0" /><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" /></svg>
        <svg viewBox="0 0 26 12" className="h-2.5 w-5"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2.5" y="2.5" width="15" height="7" rx="1.5" fill="currentColor" /><rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" /></svg>
      </span>
    </div>
  )
}

export function TelaWhatsApp({ negocio, status, hora = '23:14', children, rodape, alturaConversa = 'h-[26rem] sm:h-[29rem]', rotulo, ariaLive = 'polite' }: Props) {
  return (
    <figure className="relative mx-auto w-full max-w-[22rem]" aria-label={rotulo}>
      {/* moldura do celular */}
      <div className="relative rounded-[2.7rem] bg-[#0A0F16] p-[0.6rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.75),0_0_0_1px_rgb(155_231_240/0.18),inset_0_0_0_1.5px_rgb(255_255_255/0.08)]">
        <span aria-hidden className="absolute left-1/2 top-[0.95rem] z-20 h-[1.35rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-[#0A0F16]" />
        <div className="relative flex flex-col overflow-hidden rounded-[2.15rem] bg-white">
          <BarraDeStatus hora={hora} />
          {/* cabeçalho da conversa, como no WhatsApp do iPhone */}
          <div className="flex items-center gap-2 bg-[#F6F3EF] px-2.5 pb-2.5 pt-1.5 text-black">
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.12)]"><ChevronLeft className="size-5" /></span>
            <AvatarRomana tamanho={36} className="ring-0!" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="flex items-center gap-1 truncate text-[0.95rem] font-semibold">
                <span className="truncate">{negocio.replace(/ \(exemplo\)$/, '')}</span>
                <svg aria-label="Conta comercial" role="img" viewBox="0 0 20 20" className="size-3.5 shrink-0"><path fill="#25D366" d="M10 0l2.4 2.1 3.2-.3.7 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.7 3.1-3.2-.3L10 20l-2.4-2.1-3.2.3-.7-3.1-2.8-1.6 1.2-3-1.2-3 2.8-1.6.7-3.1 3.2.3z" /><path d="M6 10.2l2.6 2.6L14 7.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </p>
              <p className="truncate text-[0.72rem] text-[#667781]" aria-live={ariaLive}>{status}</p>
            </div>
            <span aria-hidden className="flex h-9 shrink-0 items-center gap-0.5 rounded-full bg-white px-3 shadow-[0_1px_3px_rgb(0_0_0/0.12)]"><Phone className="size-4" /><ChevronDown className="size-3" /></span>
          </div>
          {/* conversa */}
          <div className={`papel-whatsapp relative flex flex-col justify-end overflow-hidden px-2.5 py-3 ${alturaConversa}`}>
            {children}
          </div>
          {/* rodapé */}
          {rodape ?? (
            <div aria-hidden className="flex items-center gap-1.5 bg-[#F6F3EF] px-2 pb-4 pt-2 text-[#111B21]">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.12)]"><Plus className="size-5" /></span>
              <div className="flex h-9 flex-1 items-center justify-end rounded-full bg-white px-3 shadow-[0_1px_3px_rgb(0_0_0/0.12)]"><Sticker className="size-[1.1rem] text-[#3B4A54]" /></div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.12)]"><Camera className="size-[1.1rem]" /></span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#1DAA61] text-white"><Mic className="size-[1.1rem]" /></span>
            </div>
          )}
        </div>
      </div>
    </figure>
  )
}

/** Duas marquinhas azuis: mensagem lida */
function Lido() {
  return (
    <svg aria-hidden viewBox="0 0 18 11" className="ml-1 inline-block h-[0.65rem] w-4 align-baseline text-[#53BDEB]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l3 3 6-7" /><path d="M7 8l1 1 6-7" />
    </svg>
  )
}

interface BalaoProps {
  /** Mensagem de áudio: a duração (ex.: "0:04"); o texto vira a transcrição */
  audio?: string
  lado: 'entrada' | 'saida'
  hora: string
  quem: string
  children: ReactNode
  /** Mensagem da equipe do negócio (pessoa), com faixa coral */
  equipe?: boolean
}

/** Balão no formato do WhatsApp, com a "pontinha" e a hora no canto */
export function BalaoWhatsApp({ lado, hora, quem, children, equipe, audio }: BalaoProps) {
  const saida = lado === 'saida'
  return (
    <div className={`relative max-w-[84%] rounded-[1.1rem] px-3 pb-1.5 pt-2 text-[0.88rem] leading-snug text-[#111B21] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)] ${saida ? 'self-end rounded-br-[0.3rem] bg-[#DCF8C6]' : 'self-start rounded-bl-[0.3rem] bg-white'}`}>
      {equipe && <span className="mb-0.5 block text-[0.74rem] font-bold text-terracota-texto">Equipe do negócio</span>}
      <span className="sr-only">{quem}{audio ? ' mandou um áudio' : ''}, às {hora}: </span>
      {audio ? (
        <>
          <span aria-hidden className="flex items-center gap-2.5 py-0.5">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-[#CFD8DC] text-white"><UserRound className="size-6" /><Mic className="absolute -bottom-0.5 -right-1 size-4 text-[#1DAA61]" /></span>
            <Play className="size-5 shrink-0 fill-[#54656F] text-[#54656F]" />
            <span className="flex h-6 items-center gap-[2px]">
              <span className="mr-1 size-2.5 rounded-full bg-[#1DAA61]" />
              {[3, 6, 9, 5, 12, 16, 10, 7, 14, 18, 11, 8, 15, 12, 6, 9, 13, 7, 4, 8, 5, 3].map((h, i) => <span key={i} className="w-[2px] rounded-full bg-[#7C9A87]" style={{ height: h }} />)}
            </span>
          </span>
          <span aria-hidden className="block pl-[3.6rem] text-[0.66rem] text-[#667781]">{audio}</span>
          <span className="mt-1 block border-t border-black/5 pt-1 text-[0.76rem] italic text-[#54656F]"><span className="not-italic font-semibold">Transcrição: </span>{children}</span>
        </>
      ) : <span className="whitespace-pre-line">{children}</span>}
      <span aria-hidden className="float-right ml-2 mt-1.5 translate-y-0.5 text-[0.66rem] text-[#667781]">{hora}{saida && <Lido />}</span>
    </div>
  )
}

/** Etiqueta de dia no meio da conversa (ex.: "SEXTA") */
export function EtiquetaDia({ children }: { children: ReactNode }) {
  return <span className="my-1.5 self-center rounded-full bg-white px-5 py-1 text-[0.72rem] font-semibold capitalize text-[#111B21] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">{children}</span>
}

/** Bolinha de "digitando…" do lado da Romana */
export function Digitando() {
  return (
    <div className="digitando relative self-start rounded-[1.1rem] rounded-bl-[0.3rem] bg-white px-3 py-2.5 shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]" aria-hidden>
      <span /><span /><span />
    </div>
  )
}
