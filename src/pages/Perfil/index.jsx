import { useEffect, useState, useRef } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, X, ChevronRight, Camera, Pencil, ImagePlus } from "lucide-react"
import { buscarPerfil, aprovarSolicitacao, recusarSolicitacao, editarPerfil, atualizarFotoPerfil, editarAnimal } from "../../services/api"
import { useAuth } from "../../context/AuthContext"
import { ESPECIES, LISTA_ESPECIES } from "../../constants/especies"
import { formatarIdade, mesesParaAnosMeses, anosMesesParaMeses, OPCOES_ANOS, OPCOES_MESES } from "../../constants/idade"
import Toast from "../../components/Toast"
import { useToast } from "../../hooks/useToast"

function getEmoji(especie) {
  if (!especie) return "🐾"
  const e = especie.toLowerCase()
  if (e.includes("gato") || e.includes("felino")) return "🐱"
  if (e.includes("cachorro") || e.includes("cão") || e.includes("cao")) return "🐶"
  if (e.includes("coelho")) return "🐰"
  if (e.includes("pássaro") || e.includes("passaro") || e.includes("ave")) return "🐦"
  return "🐾"
}

function ModalAnimal({ animal, onFechar, ehDono, onSalvar, showToast }) {
  const [editando, setEditando] = useState(false)
  const [form, setForm] = useState(null)
  const [foto, setFoto] = useState(null)
  const [salvando, setSalvando] = useState(false)
  const inputFotoRef = useRef(null)

  useEffect(() => {
    if (animal) {
      setForm({
        nome: animal.nome || "",
        especie: animal.especie || "",
        raca: animal.raca || "",
        anos: String(mesesParaAnosMeses(animal.idade).anos),
        meses: String(mesesParaAnosMeses(animal.idade).meses),
        descricao: animal.descricao || ""
      })
      setFoto(animal.foto || null)
      setEditando(false)
    }
  }, [animal])

  if (!animal || !form) return null

  function handleFoto(e) {
    const arquivo = e.target.files[0]
    if (!arquivo) return
    if (arquivo.size > 2 * 1024 * 1024) {
      showToast("error", "A imagem deve ter no máximo 2MB.")
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => setFoto(reader.result)
    reader.readAsDataURL(arquivo)
  }

  async function handleSalvar() {
    if (!form.nome || !form.especie) {
      showToast("error", "Nome e espécie são obrigatórios.")
      return
    }
    setSalvando(true)
    try {
      await editarAnimal(animal.id, {
        nome: form.nome,
        especie: form.especie,
        raca: form.raca,
        descricao: form.descricao,
        idade: anosMesesParaMeses(form.anos, form.meses),
        foto
      })
      showToast("success", "Animal atualizado com sucesso!")
      onSalvar()
    } catch (e) {
      showToast("error", e?.erro || "Erro ao atualizar animal.")
    } finally {
      setSalvando(false)
    }
  }

  const racasDisponiveis = form.especie ? (ESPECIES[form.especie] || []) : []

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">

        {/* Cabeçalho com foto/emoji */}
        <div className={`relative flex items-center justify-center overflow-hidden ${animal.status === "disponivel" ? "bg-orange-50" : "bg-gray-50"}`} style={{ minHeight: "8rem" }}>
          {(editando ? foto : animal.foto) ? (
            <img src={editando ? foto : animal.foto} alt={animal.nome} className="w-full h-40 object-cover" />
          ) : (
            <span className="text-6xl py-8">{getEmoji(form.especie)}</span>
          )}
          {editando && (
            <>
              <input ref={inputFotoRef} type="file" accept="image/*" onChange={handleFoto} className="hidden" />
              <button
                onClick={() => inputFotoRef.current?.click()}
                className="absolute bottom-2 right-2 bg-white/90 text-orange-500 rounded-full px-3 py-1.5 text-xs font-semibold flex items-center gap-1 hover:bg-white cursor-pointer shadow-md"
              >
                <ImagePlus size={14} /> Trocar foto
              </button>
            </>
          )}
        </div>

        <div className="p-6 flex flex-col gap-3">

          
          {!editando && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-black text-2xl text-gray-900">{animal.nome}</h2>
                <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${animal.status === "disponivel" ? "bg-green-500" : "bg-orange-400"}`}>
                  {animal.status === "disponivel" ? "✓ Disponível" : "🏠 Adotado"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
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
              {animal.adotante && (
                <div className="bg-green-50 rounded-xl p-3 border border-green-100">
                  <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">🏠 Adotado por</p>
                  <p className="font-bold text-gray-900">{animal.adotante.nome}</p>
                  <p className="text-sm text-gray-500">📧 {animal.adotante.email}</p>
                  {animal.adotante.telefone && <p className="text-sm text-gray-500">📞 {animal.adotante.telefone}</p>}
                </div>
              )}
              <div className="flex gap-2 mt-2">
                {ehDono && animal.status !== "adotado" && (
                  <button onClick={() => setEditando(true)} className="flex-1 flex items-center justify-center gap-1.5 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors cursor-pointer">
                    <Pencil size={16} /> Editar
                  </button>
                )}
                <button onClick={onFechar} className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer">
                  Fechar
                </button>
              </div>
              {ehDono && animal.status === "adotado" && (
                <p className="text-xs text-gray-400 text-center">Este animal já foi adotado e não pode mais ser editado.</p>
              )}
            </>
          )}

          
          {editando && (
            <>
              <h2 className="font-black text-xl text-gray-900 mb-1">✏️ Editar animal</h2>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Nome</label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={e => setForm({ ...form, nome: e.target.value })}
                  className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Espécie</label>
                <select
                  value={form.especie}
                  onChange={e => setForm({ ...form, especie: e.target.value, raca: "" })}
                  className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
                >
                  <option value="">Selecione</option>
                  {LISTA_ESPECIES.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Raça</label>
                <select
                  value={form.raca}
                  onChange={e => setForm({ ...form, raca: e.target.value })}
                  disabled={!form.especie}
                  className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer disabled:opacity-50"
                >
                  <option value="">{form.especie ? "Selecione" : "Escolha a espécie"}</option>
                  {racasDisponiveis.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Idade</label>
                <div className="flex gap-3">
                  <div className="flex-1 flex flex-col gap-1">
                    <span className="text-xs text-gray-400">Anos</span>
                    <select
                      value={form.anos}
                      onChange={e => setForm({ ...form, anos: e.target.value })}
                      className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
                    >
                      {OPCOES_ANOS.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div className="flex-1 flex flex-col gap-1">
                    <span className="text-xs text-gray-400">Meses</span>
                    <select
                      value={form.meses}
                      onChange={e => setForm({ ...form, meses: e.target.value })}
                      className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm cursor-pointer"
                    >
                      {OPCOES_MESES.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700">Descrição</label>
                <textarea
                  rows={3}
                  value={form.descricao}
                  onChange={e => setForm({ ...form, descricao: e.target.value })}
                  className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm resize-none"
                />
              </div>

              <div className="flex gap-2 mt-2">
                <button onClick={() => setEditando(false)} disabled={salvando} className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-60">
                  Cancelar
                </button>
                <button onClick={handleSalvar} disabled={salvando} className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60">
                  {salvando ? "Salvando..." : "Salvar"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}


function ModalSolicitacao({ solicitacao, usuarioId, onFechar, onAprovar, onRecusar }) {
  if (!solicitacao) return null
  const s = solicitacao
  const souAdotante = s.solicitante_id === usuarioId
  const aprovada = s.status === "aprovada"

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="bg-orange-50 px-6 py-5 flex items-center justify-between">
          <h2 className="font-black text-lg text-gray-900">Solicitação de adoção</h2>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">

          
          <div>
            <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-2">Animal</p>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
              {s.animal_foto ? (
                <img src={s.animal_foto} alt={s.animal_nome} className="w-12 h-12 rounded-lg object-cover shrink-0" />
              ) : (
                <span className="text-3xl">{getEmoji(s.animal_especie)}</span>
              )}
              <div>
                <p className="font-bold text-gray-900">{s.animal_nome}</p>
                <p className="text-xs text-gray-400">
                  {s.animal_especie}{s.animal_raca ? ` · ${s.animal_raca}` : ""}{s.animal_idade != null ? ` · ${formatarIdade(s.animal_idade)}` : ""}
                </p>
                {s.animal_descricao && <p className="text-xs text-gray-500 mt-1">{s.animal_descricao}</p>}
              </div>
            </div>
          </div>

          
          {!souAdotante && (
            <div>
              <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-2">Interessado em adotar</p>
              <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                <p className="font-bold text-gray-900">{s.solicitante_nome}</p>
                <p className="text-sm text-gray-500">📧 {s.solicitante_email}</p>
                {s.solicitante_telefone && <p className="text-sm text-gray-500">📞 {s.solicitante_telefone}</p>}
              </div>
            </div>
          )}

          
          {souAdotante && (
            <div>
              <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-2">Doador do animal</p>
              <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                <p className="font-bold text-gray-900">{s.doador_nome}</p>
                {aprovada ? (
                  <>
                    <p className="text-sm text-gray-500">📧 {s.doador_email}</p>
                    {s.doador_telefone && <p className="text-sm text-gray-500">📞 {s.doador_telefone}</p>}
                  </>
                ) : (
                  <p className="text-xs text-gray-400 italic">Os dados de contato serão liberados se a adoção for aprovada.</p>
                )}
              </div>
            </div>
          )}

          
          <div>
            <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-2">Questionário</p>
            <div className="flex flex-col gap-1">
              {[
                { label: "Tem espaço adequado?", valor: s.tem_espaco },
                { label: "Tem tempo para cuidar?", valor: s.tem_tempo },
                { label: "Tem condições financeiras?", valor: s.tem_condicoes },
              ].map(({ label, valor }) => (
                <div key={label} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                  <span className="text-sm text-gray-700">{label}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${valor ? "bg-green-100 text-green-700" : "bg-red-100 text-red-500"}`}>
                    {valor ? "✓ Sim" : "✗ Não"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {s.mensagem && (
            <div className="bg-orange-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">Mensagem do interessado</p>
              <p className="text-sm text-gray-700 italic">"{s.mensagem}"</p>
            </div>
          )}

          {s.status === "pendente" && !souAdotante && (
            <div className="flex gap-2 mt-2">
              <button onClick={() => onAprovar(s.id)} className="flex-1 bg-green-500 text-white font-bold py-3 rounded-xl hover:bg-green-600 transition-colors cursor-pointer">✅ Aprovar</button>
              <button onClick={() => onRecusar(s.id)} className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors cursor-pointer">❌ Recusar</button>
            </div>
          )}
          {s.status === "pendente" && souAdotante && (
            <div className="text-center py-3 rounded-xl font-bold text-sm bg-yellow-50 text-yellow-600 border border-yellow-200">
              ⏳ Sua solicitação está pendente. Aguarde a resposta do doador.
            </div>
          )}
          {s.status !== "pendente" && (
            <div className={`text-center py-3 rounded-xl font-bold text-sm ${aprovada ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
              {aprovada ? "✅ Solicitação aprovada! Parabéns 🎉" : "❌ Solicitação recusada"}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Perfil() {
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState(null)
  const [aba, setAba] = useState("animais")
  const [animalSelecionado, setAnimalSelecionado] = useState(null)
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState(null)
  const { toasts, showToast } = useToast()
  const inputFotoPerfilRef = useRef(null)
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", nova_senha: "", confirmar_senha: "" })
  const [salvando, setSalvando] = useState(false)
  const [msgSalvo, setMsgSalvo] = useState("")
  const [erroEditar, setErroEditar] = useState("")

  async function carregar() {
    try {
      const data = await buscarPerfil()
      setDados(data)
      setForm({ nome: data.usuario.nome || "", email: data.usuario.email || "", telefone: data.usuario.telefone || "", nova_senha: "", confirmar_senha: "" })
    } catch (err) {
      setErro(err?.erro || "Não foi possível carregar o perfil.")
    }
  }

  useEffect(() => { carregar() }, [])

  function handleTrocarFotoPerfil(e) {
    const arquivo = e.target.files[0]
    if (!arquivo) return
    if (arquivo.size > 2 * 1024 * 1024) {
      showToast("error", "A imagem deve ter no máximo 2MB.")
      return
    }
    const reader = new FileReader()
    reader.onloadend = async () => {
      try {
        await atualizarFotoPerfil(reader.result)
        showToast("success", "Foto de perfil atualizada!")
        carregar()
      } catch (err) {
        showToast("error", err?.erro || "Erro ao atualizar foto.")
      }
    }
    reader.readAsDataURL(arquivo)
  }

  async function handleRemoverFotoPerfil() {
    try {
      await atualizarFotoPerfil(null)
      showToast("success", "Foto removida.")
      carregar()
    } catch (err) {
      showToast("error", err?.erro || "Erro ao remover foto.")
    }
  }

  async function handleAprovar(id) {
    try {
      await aprovarSolicitacao(id)
      showToast("success", "Solicitação aprovada!")
    } catch (e) {
      showToast("error", e?.erro || "Erro ao aprovar.")
    }
    setSolicitacaoSelecionada(null)
    carregar()
  }

  async function handleRecusar(id) {
    try {
      await recusarSolicitacao(id)
      showToast("warning", "Solicitação recusada.")
    } catch (e) {
      showToast("error", e?.erro || "Erro ao recusar.")
    }
    setSolicitacaoSelecionada(null)
    carregar()
  }

  
  function temAlteracoes() {
    if (!dados) return false
    return (
      form.nome !== (dados.usuario.nome || "") ||
      form.email !== (dados.usuario.email || "") ||
      form.telefone !== (dados.usuario.telefone || "")
    )
  }

  async function handleSalvarPerfil() {
    setErroEditar("")
    setMsgSalvo("")

    if (!temAlteracoes()) {
      showToast("warning", "Nenhuma alteração para salvar.")
      return
    }

    setSalvando(true)
    try {
      await editarPerfil(form)
      setMsgSalvo("Dados atualizados com sucesso!")
      showToast("success", "Dados atualizados com sucesso!")
      carregar()
    } catch (err) {
      setErroEditar(err?.erro || "Erro ao salvar.")
    } finally {
      setSalvando(false)
    }
  }

  if (erro) return <div className="min-h-screen flex items-center justify-center"><p className="text-red-500 font-semibold">{erro}</p></div>
  if (!dados) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-400">Carregando...</p></div>

  const totalPendentes = dados.pendentes_para_mim.length

  const abas = [
    { id: "animais",     label: "Meus animais", icon: "🐾" },
    { id: "solicitacoes", label: `Solicitações${totalPendentes > 0 ? ` (${totalPendentes})` : ""}`, icon: "📋" },
    { id: "historico",   label: "Histórico",    icon: "🏠" },
    { id: "editar",      label: "Editar perfil", icon: "✏️" },
  ]

  return (
    <div className="min-h-screen bg-[#FDFAF6]">
      <Toast toasts={toasts} />
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Link to="/animais" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500 transition-colors font-medium">
          <ArrowLeft size={16} /> Voltar
        </Link>
        <span className="text-gray-200">|</span>
        <Link to="/" className="flex items-center gap-1 text-sm font-black text-orange-500 hover:text-orange-600 transition-colors">
          🐾 PetAdote
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8 flex flex-col gap-5 sm:gap-6">

        
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 flex items-center gap-4 sm:gap-5">
          <input ref={inputFotoPerfilRef} type="file" accept="image/*" onChange={handleTrocarFotoPerfil} className="hidden" />
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-2xl font-black text-orange-500 overflow-hidden">
              {dados.usuario.foto ? (
                <img src={dados.usuario.foto} alt={dados.usuario.nome} className="w-full h-full object-cover" />
              ) : (
                dados.usuario.nome?.[0]?.toUpperCase()
              )}
            </div>
            <button
              onClick={() => inputFotoPerfilRef.current?.click()}
              className="absolute -bottom-1 -right-1 bg-orange-500 text-white rounded-full p-1.5 hover:bg-orange-600 cursor-pointer shadow-md border-2 border-white"
              title="Trocar foto"
            >
              <Camera size={14} />
            </button>
          </div>
          <div className="min-w-0">
            <h1 className="font-black text-lg sm:text-xl text-gray-900 wrap-break-word">{dados.usuario.nome}</h1>
<p className="text-sm text-gray-400 wrap-break-word">{dados.usuario.email}</p>
            {dados.usuario.telefone && <p className="text-sm text-gray-400">📞 {dados.usuario.telefone}</p>}
            {dados.usuario.foto && (
              <button onClick={handleRemoverFotoPerfil} className="text-xs text-gray-400 hover:text-red-500 mt-1 cursor-pointer">
                Remover foto
              </button>
            )}
          </div>
        </div>

        
        <div className="flex gap-1.5 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5">
          {abas.map((a) => (
            <button key={a.id} onClick={() => setAba(a.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                aba === a.id ? "bg-orange-500 text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
              }`}>
              <span>{a.icon}</span>
              <span className="hidden sm:inline">{a.label}</span>
            </button>
          ))}
        </div>

        
        {aba === "animais" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-black text-lg text-gray-900 mb-4">🐾 Meus animais</h2>
            {dados.meus_animais.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-4xl mb-3">🐾</p>
                <p className="text-gray-400 text-sm">Nenhum animal cadastrado ainda.</p>
                <Link to="/cadastrar-animal" className="inline-block mt-3 text-orange-500 font-semibold text-sm hover:underline">Cadastrar animal →</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {dados.meus_animais.map(a => (
                  <button key={a.id} onClick={() => setAnimalSelecionado(a)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-all cursor-pointer text-left w-full">
                    {a.foto ? (
                      <img src={a.foto} alt={a.nome} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    ) : (
                      <span className="text-3xl">{getEmoji(a.especie)}</span>
                    )}
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{a.nome}</p>
                      <p className="text-xs text-gray-400">{a.especie}{a.raca ? ` · ${a.raca}` : ""}{a.idade != null ? ` · ${formatarIdade(a.idade)}` : ""}</p>
                      {a.adotante && <p className="text-xs text-green-600 font-semibold mt-0.5">🏠 Adotado por {a.adotante.nome}</p>}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white ${a.status === "disponivel" ? "bg-green-500" : "bg-orange-400"}`}>
                        {a.status === "disponivel" ? "Disponível" : "Adotado"}
                      </span>
                      <ChevronRight size={16} className="text-gray-300" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        
        {aba === "solicitacoes" && (
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-black text-lg text-gray-900 mb-4">
                📋 Solicitações para meus animais
                {dados.pendentes_para_mim.length > 0 && (
                  <span className="ml-2 text-sm bg-orange-500 text-white px-2 py-0.5 rounded-full">{dados.pendentes_para_mim.length}</span>
                )}
              </h2>
              {dados.pendentes_para_mim.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">Nenhuma solicitação pendente.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {dados.pendentes_para_mim.map(s => (
                    <button key={s.id} onClick={() => setSolicitacaoSelecionada(s)}
                      className="flex items-center gap-3 p-3 rounded-xl border border-orange-100 bg-orange-50 hover:border-orange-300 transition-all cursor-pointer text-left w-full">
                      <span className="text-2xl">{getEmoji(s.animal_especie)}</span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 text-sm">{s.solicitante_nome} quer adotar <span className="text-orange-500">{s.animal_nome}</span></p>
                        <p className="text-xs text-gray-400">📧 {s.solicitante_email}</p>
                      </div>
                      <ChevronRight size={16} className="text-gray-300 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-black text-lg text-gray-900 mb-4">📤 Minhas solicitações enviadas</h2>
              {dados.minhas_solicitacoes.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">Você ainda não enviou nenhuma solicitação.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {dados.minhas_solicitacoes.map(s => (
                    <button key={s.id} onClick={() => setSolicitacaoSelecionada(s)}
                      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-all cursor-pointer text-left w-full">
                      <span className="text-2xl">{getEmoji(s.animal_especie)}</span>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 text-sm">{s.animal_nome}</p>
                        <p className="text-xs text-gray-400">Clique para ver detalhes</p>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white shrink-0 ${
                        s.status === "aprovada" ? "bg-green-500" : s.status === "recusada" ? "bg-red-500" : "bg-yellow-400"
                      }`}>
                        {s.status === "aprovada" ? "✅ Aprovada" : s.status === "recusada" ? "❌ Recusada" : "⏳ Pendente"}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        
        {aba === "historico" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-black text-lg text-gray-900 mb-4">🏠 Histórico de adoções</h2>
            {(!dados.historico_adocoes || dados.historico_adocoes.length === 0) ? (
              <div className="text-center py-8">
                <p className="text-4xl mb-3">🏠</p>
                <p className="text-gray-400 text-sm">Você ainda não adotou nenhum animal.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {dados.historico_adocoes.map(s => (
                  <button key={s.id} onClick={() => setSolicitacaoSelecionada(s)}
                    className="flex items-center gap-4 p-4 rounded-xl bg-green-50 border border-green-100 hover:border-green-300 transition-all cursor-pointer text-left w-full">
                    {s.animal_foto ? (
                      <img src={s.animal_foto} alt={s.animal_nome} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    ) : (
                      <span className="text-4xl">{getEmoji(s.animal_especie)}</span>
                    )}
                    <div className="flex-1">
                      <p className="font-black text-gray-900">{s.animal_nome}</p>
                      <p className="text-xs text-gray-400">
                        {s.animal_especie}{s.animal_raca ? ` · ${s.animal_raca}` : ""}{s.animal_idade != null ? ` · ${formatarIdade(s.animal_idade)}` : ""}
                      </p>
                      {s.criado_em && (
                        <p className="text-xs text-gray-400 mt-0.5">
                          Adotado em {new Date(s.criado_em).toLocaleDateString('pt-BR')}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-500 text-white shrink-0">✅ Adotado</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        
        {aba === "editar" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-black text-lg text-gray-900 mb-6">✏️ Editar perfil</h2>
            <div className="flex flex-col gap-4">
              {[
                { label: "Nome", campo: "nome", type: "text" },
                { label: "E-mail", campo: "email", type: "email" },
                { label: "Telefone", campo: "telefone", type: "tel" },
              ].map(({ label, campo, type }) => (
                <div key={campo} className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">{label}</label>
                  <input type={type} value={form[campo]} onChange={e => setForm({ ...form, [campo]: e.target.value })}
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-slate-50 outline-none focus:border-orange-400 transition-colors" />
                </div>
              ))}
              {erroEditar && <p className="text-red-500 text-sm">{erroEditar}</p>}
              {msgSalvo && <p className="text-green-600 text-sm font-semibold">{msgSalvo}</p>}
              <button onClick={handleSalvarPerfil} disabled={salvando || !temAlteracoes()}
                className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                {salvando ? "Salvando..." : "Salvar alterações"}
              </button>
            </div>
          </div>
        )}

      </div>

      <ModalAnimal
        animal={animalSelecionado}
        ehDono={animalSelecionado ? animalSelecionado.usuario_id === dados.usuario.id : false}
        showToast={showToast}
        onFechar={() => setAnimalSelecionado(null)}
        onSalvar={() => { setAnimalSelecionado(null); carregar() }}
      />
      <ModalSolicitacao
        solicitacao={solicitacaoSelecionada}
        usuarioId={dados.usuario.id}
        onFechar={() => setSolicitacaoSelecionada(null)}
        onAprovar={handleAprovar}
        onRecusar={handleRecusar}
      />
    </div>
  )
}