import { Instagram, Youtube } from 'lucide-react'
import { config } from '../../config'
import { Marca } from './Marca'

export function Rodape() {
  return (
    <footer className="escuro bg-noite py-14 text-sm text-areia/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 text-xl font-bold text-linho"><Marca claro />Prosa Aí</p>
          <p className="mt-3 max-w-xs">Tecnologia com humanização: a máquina cuida do repetitivo e devolve tempo para quem atende.</p>
          {(config.redes.youtube || config.redes.instagram) && (
            <ul className="mt-4 flex gap-2" aria-label="Redes da Prosa Aí">
              {config.redes.youtube.startsWith('https://') && (
                <li><a href={config.redes.youtube} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full ring-1 ring-borda-noite hover:bg-linho/10 hover:text-linho" aria-label="Canal da Prosa Aí no YouTube (abre em outra aba)"><Youtube aria-hidden className="size-5" /></a></li>
              )}
              {config.redes.instagram.startsWith('https://') && (
                <li><a href={config.redes.instagram} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full ring-1 ring-borda-noite hover:bg-linho/10 hover:text-linho" aria-label="Instagram da Prosa Aí (abre em outra aba)"><Instagram aria-hidden className="size-5" /></a></li>
              )}
            </ul>
          )}
        </div>
        <div>
          <p className="font-semibold text-linho">Sobre os números deste site</p>
          <p className="mt-2">O painel e as ferramentas mostram estimativas feitas com suposições que você pode ajustar. Não é promessa de resultado. Conversas, relatório e negócios mostrados são exemplos inventados.</p>
        </div>
        <div>
          <p className="font-semibold text-linho">Privacidade</p>
          <p className="mt-2">Sem cookies, sem rastreadores e sem formulário. Detalhes em <a className="underline underline-offset-2 hover:text-linho" href="#seguranca">Segurança e privacidade</a>.</p>
          {config.email && <p className="mt-2">Contato: <a className="underline underline-offset-2 hover:text-linho" href={`mailto:${config.email}`}>{config.email}</a></p>}
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-5 text-areia/55 sm:px-8">© {new Date().getFullYear()} Prosa Aí</p>
    </footer>
  )
}
