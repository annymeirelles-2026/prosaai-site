/** '5522999739934' -> '(22) 99973-9934' */
export function numeroBonito(n: string): string {
  const d = n.replace(/\D/g, '').replace(/^55/, '')
  if (d.length < 10) return n
  const ddd = d.slice(0, 2), resto = d.slice(2)
  return `(${ddd}) ${resto.slice(0, resto.length - 4)}-${resto.slice(-4)}`
}
