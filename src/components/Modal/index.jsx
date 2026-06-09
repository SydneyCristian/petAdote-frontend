import { useState } from "react"
import { X } from "lucide-react"
import Toast from "../Toast"
import { useToast } from "../../hooks/useToast"
import { solicitarAdocao } from "../../services/api"

export default function Modal({ animal, onFechar }) {
  const { toasts, showToast } = useToast()
  const [mensagem, setMensagem] = useState("")
  const [temEspaco, setTemEspaco] = useState(false)
  const [temTempo, setTemTempo] = useState(false)
  const [temCondicoes, setTemCondicoes] = useState(false)
  const [erro, setErro] = useState("")

  async function handleSolicitar() {
    try {
      await solicitarAdocao(animal.id, {
        mensagem,
        tem_espaco: temEspaco,
        tem_tempo: temTempo,
        tem_condicoes: temCondicoes
      })
      showToast("success", "Solicitação enviada com sucesso!")
      setTimeout(() => onFechar(), 1500)
    } catch (e) {
      setErro(e.erro || "Erro ao enviar solicitação")
      showToast("error", e.erro || "Erro ao enviar solicitação")
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50">
      <Toast toasts={toasts} />
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-black text-gray-900">Solicitar adoção</h2>
            <p className="text-sm text-gray-500">Adotar <strong>{animal.nome}</strong></p>
          </div>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { state: temEspaco, setter: setTemEspaco, label: "Tenho espaço adequado para o animal" },
            { state: temTempo,  setter: setTemTempo,  label: "Tenho tempo para cuidar" },
            { state: temCondicoes, setter: setTemCondicoes, label: "Tenho condições financeiras" },
          ].map(({ state, setter, label }) => (
            <label key={label} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-orange-50 hover:border-orange-200 cursor-pointer transition-all">
              <input type="checkbox" checked={state} onChange={e => setter(e.target.checked)} className="w-4 h-4 accent-orange-500" />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}

          <textarea
            className="border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-orange-500 transition-colors mt-1 resize-none bg-slate-50"
            placeholder="Mensagem para o tutor (opcional)"
            rows={3}
            value={mensagem}
            onChange={e => setMensagem(e.target.value)}
          />

          {erro && <p className="text-red-600 text-sm">{erro}</p>}

          <div className="flex justify-end gap-2 mt-2">
            <button onClick={onFechar} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 cursor-pointer text-sm">
              Cancelar
            </button>
            <button onClick={handleSolicitar} className="px-5 py-2.5 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 cursor-pointer transition-all hover:scale-105 text-sm shadow-md shadow-orange-100">
              Enviar solicitação
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}