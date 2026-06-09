import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { ImagePlus, X } from "lucide-react"
import Header from "../../components/Header"
import Toast from "../../components/Toast"
import { useToast } from "../../hooks/useToast"
import { cadastrarAnimal } from "../../services/api"
import { ESPECIES, LISTA_ESPECIES } from "../../constants/especies"
import { anosMesesParaMeses, OPCOES_ANOS, OPCOES_MESES } from "../../constants/idade"

export default function CadastrarAnimal() {
  const navigate = useNavigate()
  const { toasts, showToast } = useToast()
  const inputFotoRef = useRef(null)
  const [form, setForm] = useState({ nome: "", especie: "", raca: "", anos: "0", meses: "0", descricao: "" })
  const [foto, setFoto] = useState(null)
  const [erro, setErro] = useState("")

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleEspecie(e) {
    setForm({ ...form, especie: e.target.value, raca: "" })
  }

  function handleFoto(e) {
    const arquivo = e.target.files[0]
    if (!arquivo) return
    if (arquivo.size > 2 * 1024 * 1024) {
      setErro("A imagem deve ter no máximo 2MB.")
      showToast("error", "A imagem deve ter no máximo 2MB.")
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => setFoto(reader.result)
    reader.readAsDataURL(arquivo)
  }

  async function handleCadastrar() {
    if (!form.nome || !form.especie) return setErro("Nome e espécie são obrigatórios")
    const idadeMeses = anosMesesParaMeses(form.anos, form.meses)
    try {
      await cadastrarAnimal({
        nome: form.nome,
        especie: form.especie,
        raca: form.raca,
        descricao: form.descricao,
        idade: idadeMeses,
        foto
      })
      showToast("success", "Animal cadastrado com sucesso!")
      setTimeout(() => navigate("/animais"), 1500)
    } catch (e) {
      setErro(e.erro || "Erro ao cadastrar animal")
      showToast("error", e.erro || "Erro ao cadastrar animal")
    }
  }

  const racasDisponiveis = form.especie ? (ESPECIES[form.especie] || []) : []

  return (
    <div className="min-h-screen bg-[#FDFAF6]">
      <Toast toasts={toasts} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Header simplificado />
        <div className="mt-8 bg-white rounded-2xl drop-shadow-md p-8">
          <h2 className="font-black text-2xl text-gray-900 mb-6">🐾 Cadastrar animal</h2>
          <div className="flex flex-col gap-4">

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Foto do animal</label>
              <input ref={inputFotoRef} type="file" accept="image/*" onChange={handleFoto} className="hidden" />
              {foto ? (
                <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
                  <img src={foto} alt="Prévia" className="w-full h-full object-cover" />
                  <button
                    onClick={() => { setFoto(null); if (inputFotoRef.current) inputFotoRef.current.value = "" }}
                    className="absolute top-2 right-2 bg-white/90 text-red-500 rounded-full p-1.5 hover:bg-white cursor-pointer shadow-md"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => inputFotoRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 w-full h-40 border-2 border-dashed border-gray-200 rounded-xl bg-slate-50 hover:border-orange-400 hover:bg-orange-50 transition-all cursor-pointer text-gray-400"
                >
                  <ImagePlus size={28} />
                  <span className="text-sm font-medium">Clique para adicionar uma foto</span>
                  <span className="text-xs">JPG ou PNG, até 2MB</span>
                </button>
              )}
            </div>

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Nome do animal</label>
              <input
                type="text"
                name="nome"
                placeholder="Rex"
                className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm"
                value={form.nome}
                onChange={handleChange}
              />
            </div>

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Espécie</label>
              <select
                name="especie"
                value={form.especie}
                onChange={handleEspecie}
                className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
              >
                <option value="">Selecione a espécie</option>
                {LISTA_ESPECIES.map((e) => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Raça</label>
              <select
                name="raca"
                value={form.raca}
                onChange={handleChange}
                disabled={!form.especie}
                className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">{form.especie ? "Selecione a raça" : "Escolha a espécie primeiro"}</option>
                {racasDisponiveis.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Idade</label>
              <div className="flex gap-3">
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-xs text-gray-400">Anos</span>
                  <select
                    name="anos"
                    value={form.anos}
                    onChange={handleChange}
                    className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
                  >
                    {OPCOES_ANOS.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-xs text-gray-400">Meses</span>
                  <select
                    name="meses"
                    value={form.meses}
                    onChange={handleChange}
                    className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
                  >
                    {OPCOES_MESES.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
            </div>

            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Descrição</label>
              <textarea
                name="descricao"
                placeholder="Dócil, brincalhão, vacinado..."
                rows={3}
                className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm resize-none"
                value={form.descricao}
                onChange={handleChange}
              />
            </div>

            {erro && <p className="text-red-600 text-sm">{erro}</p>}

            <div className="flex gap-2 justify-end mt-2">
              <button onClick={() => navigate("/animais")} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 cursor-pointer transition-colors text-sm">
                Cancelar
              </button>
              <button onClick={handleCadastrar} className="px-5 py-2.5 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 cursor-pointer transition-all hover:scale-105 text-sm shadow-md shadow-orange-100">
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}