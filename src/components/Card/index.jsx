export default function Card({ titulo, total }) {
  function config() {
    switch (titulo) {
      case "Total de animais":
        return { cor: "text-gray-800", bg: "bg-gray-50", emoji: "🐾" }
      case "Disponíveis":
        return { cor: "text-green-600", bg: "bg-green-50", emoji: "✅" }
      case "Adotados":
        return { cor: "text-orange-500", bg: "bg-orange-50", emoji: "🏠" }
      default:
        return { cor: "text-gray-800", bg: "bg-gray-50", emoji: "🐾" }
    }
  }

  const { cor, bg, emoji } = config()

  return (
    <div className={`${bg} rounded-2xl p-4 w-full flex items-center gap-4 border border-gray-100`}>
      <span className="text-3xl">{emoji}</span>
      <div>
        <p className="font-medium text-xs text-slate-400 uppercase tracking-wide">{titulo}</p>
        <h2 className={`font-black text-3xl ${cor}`}>{total}</h2>
      </div>
    </div>
  )
}