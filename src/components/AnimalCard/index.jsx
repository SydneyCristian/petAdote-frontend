import { Trash2, Heart, X, Eye } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { formatarIdade } from "../../constants/idade"
import { cancelarSolicitacao } from "../../services/api"

function getEmoji(especie) {
  if (!especie) return "🐾"
  const e = especie.toLowerCase()
  if (e.includes("gato") || e.includes("felino")) return "🐱"
  if (e.includes("cachorro") || e.includes("cão") || e.includes("cao")) return "🐶"
  if (e.includes("coelho")) return "🐰"
  if (e.includes("pássaro") || e.includes("passaro") || e.includes("ave")) return "🐦"
  return "🐾"
}

export default function AnimalCard({ animal, onDeletar, onSolicitar, onDetalhe, onAtualizar }) {
  const { usuario } = useAuth()

  const ehDono = usuario && animal.usuario_id === usuario.id
  const disponivel = animal.status === "disponivel"
  const minhaSolicitacao = animal.minha_solicitacao

  const podeAdotar = usuario && !ehDono && disponivel && !minhaSolicitacao

  async function handleCancelar() {
    if (!confirm("Deseja cancelar sua solicitação de adoção?")) return
    try {
      await cancelarSolicitacao(animal.id)
      if (onAtualizar) onAtualizar()
    } catch (e) {
      alert(e?.erro || "Erro ao cancelar solicitação")
    }
  }

  return (
    <div className="flex flex-col sm:flex-row bg-white rounded-2xl drop-shadow-md w-full overflow-hidden hover:shadow-lg transition-shadow border border-gray-100">

      
      <button
        onClick={onDetalhe}
        className={`flex items-center justify-center w-full sm:w-32 h-40 sm:h-auto shrink-0 overflow-hidden cursor-pointer ${disponivel ? "bg-orange-50" : "bg-gray-50"}`}
      >
        {animal.foto ? (
          <img src={animal.foto} alt={animal.nome} className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl">{getEmoji(animal.especie)}</span>
        )}
      </button>

      
      <div className="flex flex-col sm:flex-row justify-between w-full p-4 gap-3">
        
        <button onClick={onDetalhe} className="flex flex-col gap-1 justify-center text-left cursor-pointer">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-bold text-lg text-gray-900">{animal.nome}</h2>
            <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${disponivel ? "bg-green-500" : "bg-orange-400"}`}>
              {disponivel ? "✓ Disponível" : "🏠 Adotado"}
            </span>
          </div>
          <p className="text-sm text-gray-400">
            {animal.especie || "Espécie não informada"}
            {animal.raca ? ` · ${animal.raca}` : ""}
            {animal.idade != null ? ` · ${formatarIdade(animal.idade)}` : ""}
          </p>
          {animal.descricao && (
            <p className="text-sm text-gray-600 mt-1 leading-relaxed max-w-lg">{animal.descricao}</p>
          )}
          <span className="text-xs text-orange-500 font-semibold mt-1 flex items-center gap-1">
            <Eye size={12} /> Ver detalhes
          </span>
        </button>

        
        <div className="flex items-center gap-2 sm:flex-col sm:justify-center shrink-0 border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0">
          {podeAdotar && (
            <button
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 hover:scale-105 cursor-pointer transition-all text-sm shadow-md shadow-orange-100 whitespace-nowrap"
              onClick={onSolicitar}
            >
              <Heart size={14} fill="white" /> Adotar
            </button>
          )}

          {usuario && !ehDono && minhaSolicitacao && (
            <div className="flex flex-col items-center gap-1.5">
              <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${
                minhaSolicitacao.status === "aprovada" ? "bg-green-500" :
                minhaSolicitacao.status === "recusada" ? "bg-red-500" : "bg-yellow-400"
              }`}>
                {minhaSolicitacao.status === "aprovada" ? "✅ Aprovada" :
                 minhaSolicitacao.status === "recusada" ? "❌ Recusada" : "⏳ Pendente"}
              </span>
              {minhaSolicitacao.status === "pendente" && (
                <button
                  onClick={handleCancelar}
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <X size={12} /> Cancelar
                </button>
              )}
            </div>
          )}

          {ehDono && (
            <button
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-red-50 text-red-500 border border-red-200 font-semibold rounded-full hover:bg-red-500 hover:text-white hover:scale-105 cursor-pointer transition-all text-sm whitespace-nowrap"
              onClick={onDeletar}
            >
              <Trash2 size={14} /> Remover
            </button>
          )}

          {!usuario && disponivel && (
            <p className="text-xs text-gray-400 text-center max-w-24">
              <a href="/login" className="text-orange-500 font-semibold hover:underline">Entre</a> para adotar
            </p>
          )}
        </div>
      </div>
    </div>
  )
}