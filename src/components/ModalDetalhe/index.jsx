import { X, Heart } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { formatarIdade } from "../../constants/idade"

function getEmoji(especie) {
  if (!especie) return "🐾"
  const e = especie.toLowerCase()
  if (e.includes("gato") || e.includes("felino")) return "🐱"
  if (e.includes("cachorro") || e.includes("cão") || e.includes("cao")) return "🐶"
  if (e.includes("coelho")) return "🐰"
  if (e.includes("pássaro") || e.includes("passaro") || e.includes("ave")) return "🐦"
  return "🐾"
}

export default function ModalDetalhe({ animal, onFechar, onAdotar }) {
  const { usuario } = useAuth()
  if (!animal) return null

  const ehDono = usuario && animal.usuario_id === usuario.id
  const disponivel = animal.status === "disponivel"
  const minhaSolicitacao = animal.minha_solicitacao
  const podeAdotar = usuario && !ehDono && disponivel && !minhaSolicitacao

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">

        {/* Foto/emoji */}
        <div className={`relative flex items-center justify-center overflow-hidden ${disponivel ? "bg-orange-50" : "bg-gray-50"}`} style={{ minHeight: "10rem" }}>
          {animal.foto ? (
            <img src={animal.foto} alt={animal.nome} className="w-full h-52 object-cover" />
          ) : (
            <span className="text-7xl py-10">{getEmoji(animal.especie)}</span>
          )}
          <button
            onClick={onFechar}
            className="absolute top-3 right-3 bg-white/90 text-gray-600 rounded-full p-1.5 hover:bg-white cursor-pointer shadow-md"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-black text-2xl text-gray-900">{animal.nome}</h2>
            <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${disponivel ? "bg-green-500" : "bg-orange-400"}`}>
              {disponivel ? "✓ Disponível" : "🏠 Adotado"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Espécie</p>
              <p className="font-semibold text-gray-800">{animal.especie || "—"}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Raça</p>
              <p className="font-semibold text-gray-800">{animal.raca || "—"}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Idade</p>
              <p className="font-semibold text-gray-800">{animal.idade != null ? formatarIdade(animal.idade) : "—"}</p>
            </div>
          </div>

          {animal.descricao && (
            <div className="bg-orange-50 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Descrição</p>
              <p className="text-sm text-gray-700 leading-relaxed">{animal.descricao}</p>
            </div>
          )}

          
          {animal.dono_nome && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-gray-400 text-xs mb-1">Doado por</p>
              <p className="font-semibold text-gray-800">{animal.dono_nome}</p>
            </div>
          )}

          
          <div className="mt-2">
            {podeAdotar && (
              <button
                onClick={onAdotar}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-all hover:scale-[1.02] cursor-pointer shadow-md shadow-orange-100"
              >
                <Heart size={16} fill="white" /> Quero adotar
              </button>
            )}

            {usuario && !ehDono && minhaSolicitacao && (
              <div className={`text-center py-3 rounded-xl font-bold text-sm ${
                minhaSolicitacao.status === "aprovada" ? "bg-green-100 text-green-700" :
                minhaSolicitacao.status === "recusada" ? "bg-red-100 text-red-600" : "bg-yellow-50 text-yellow-600 border border-yellow-200"
              }`}>
                {minhaSolicitacao.status === "aprovada" ? "✅ Você adotou este animal!" :
                 minhaSolicitacao.status === "recusada" ? "❌ Solicitação recusada" : "⏳ Solicitação pendente"}
              </div>
            )}

            {ehDono && (
              <p className="text-center text-sm text-gray-400">Este animal é seu.</p>
            )}

            {!usuario && (
              <a href="/login" className="block text-center bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors">
                Entre para adotar
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}