
export function formatarIdade(meses) {
  if (meses == null) return "—"
  const m = Number(meses)
  if (isNaN(m) || m < 0) return "—"
  if (m === 0) return "Recém-nascido"

  const anos = Math.floor(m / 12)
  const restoMeses = m % 12

  const partes = []
  if (anos > 0) partes.push(`${anos} ${anos === 1 ? "ano" : "anos"}`)
  if (restoMeses > 0) partes.push(`${restoMeses} ${restoMeses === 1 ? "mês" : "meses"}`)

  return partes.join(" e ")
}


export function mesesParaAnosMeses(mesesTotais) {
  const m = Number(mesesTotais) || 0
  return {
    anos: Math.floor(m / 12),
    meses: m % 12
  }
}


export function anosMesesParaMeses(anos, meses) {
  return (parseInt(anos) || 0) * 12 + (parseInt(meses) || 0)
}


export const OPCOES_ANOS = Array.from({ length: 26 }, (_, i) => i)  
export const OPCOES_MESES = Array.from({ length: 12 }, (_, i) => i) 