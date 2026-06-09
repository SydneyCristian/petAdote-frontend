import { AlertTriangle, X } from "lucide-react"

export default function ModalConfirmacao({
  aberto,
  titulo = "Tem certeza?",
  mensagem = "",
  textoConfirmar = "Confirmar",
  onConfirmar,
  onCancelar,
  perigo = true,
}) {
  if (!aberto) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${perigo ? "bg-red-50 text-red-500" : "bg-orange-50 text-orange-500"}`}>
              <AlertTriangle size={20} />
            </div>
            <h2 className="font-black text-lg text-gray-900">{titulo}</h2>
          </div>
          <button onClick={onCancelar} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {mensagem && <p className="text-sm text-gray-500 leading-relaxed">{mensagem}</p>}

        <div className="flex gap-2 mt-2">
          <button
            onClick={onCancelar}
            className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className={`flex-1 text-white font-bold py-3 rounded-xl transition-colors cursor-pointer ${perigo ? "bg-red-500 hover:bg-red-600" : "bg-orange-500 hover:bg-orange-600"}`}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}