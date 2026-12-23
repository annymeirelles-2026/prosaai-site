/**
 * Foto de perfil da Romana: a ilustração oficial enviada pela Prosa Aí, recortada no rosto.
 * Arquivos em public/romana.jpg (192 px) e public/romana-grande.jpg (480 px).
 */
export function AvatarRomana({ tamanho = 40, className = '' }: { tamanho?: number; className?: string }) {
  const arquivo = tamanho > 96 ? 'romana-grande.jpg' : 'romana.jpg'
  return (
    <img
      src={`/${arquivo}`}
      alt=""
      width={tamanho}
      height={tamanho}
      loading="lazy"
      decoding="async"
      className={`shrink-0 rounded-full object-cover ring-2 ring-white/20 ${className}`}
      style={{ width: tamanho, height: tamanho }}
    />
  )
}
