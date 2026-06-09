import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { PawPrint, X, ArrowLeft } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { redefinirSenha } from "../../services/api"
import Toast from "../../components/Toast"
import { useToast } from "../../hooks/useToast"

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { toasts, showToast } = useToast()
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState("")
  const [modalSenha, setModalSenha] = useState(false)

  async function handleLogin() {
    if (!email || !senha) return setErro("Preencha email e senha")
    try {
      await login(email, senha)
      navigate("/animais")
    } catch (e) {
      setErro(e.erro || "Email ou senha inválidos")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <Toast toasts={toasts} />
      <div className="bg-white rounded-xl drop-shadow-md p-8 w-full max-w-sm flex flex-col gap-4">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-orange-500 transition-colors font-medium w-fit"
        >
          <ArrowLeft size={16} /> Voltar ao início
        </Link>
        <div className="flex flex-col gap-1 mb-2">
          <small className="font-medium text-sm text-orange-500 flex items-center gap-1">
            <PawPrint size={14} /> PetAdote
          </small>
          <h1 className="font-bold text-2xl text-gray-800">Entrar na conta</h1>
          <p className="text-sm text-slate-500">Acesse para cadastrar e adotar pets</p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">E-mail</label>
          <input
            type="email"
            placeholder="seu@email.com"
            className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Senha</label>
          <input
            type="password"
            placeholder="••••••••"
            className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <button
            onClick={() => setModalSenha(true)}
            className="text-xs text-orange-500 font-semibold hover:underline self-end cursor-pointer"
          >
            Esqueci minha senha
          </button>
        </div>

        {erro && <p className="text-red-600 text-sm">{erro}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer"
        >
          Entrar
        </button>

        <p className="text-sm text-center text-slate-500">
          Não tem conta?{" "}
          <Link to="/cadastrar" className="text-orange-500 font-medium hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>

      {modalSenha && (
        <ModalEsqueciSenha onFechar={() => setModalSenha(false)} showToast={showToast} />
      )}
    </div>
  )
}


function ModalEsqueciSenha({ onFechar, showToast }) {
  const [email, setEmail] = useState("")
  const [novaSenha, setNovaSenha] = useState("")
  const [confirmar, setConfirmar] = useState("")
  const [erro, setErro] = useState("")
  const [enviando, setEnviando] = useState(false)

  async function handleRedefinir() {
    setErro("")
    if (!email || !novaSenha) return setErro("Preencha todos os campos")
    if (novaSenha !== confirmar) return setErro("As senhas não coincidem")
    setEnviando(true)
    try {
      await redefinirSenha(email, novaSenha, confirmar)
      showToast("success", "Senha redefinida! Faça login com a nova senha.")
      onFechar()
    } catch (e) {
      setErro(e?.erro || "Erro ao redefinir senha")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-black text-lg text-gray-900">Redefinir senha</h2>
          <button onClick={onFechar} className="text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
        </div>

        <p className="text-sm text-gray-500">Informe seu e-mail e crie uma nova senha.</p>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-700">E-mail</label>
          <input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-700">Nova senha</label>
          <input
            type="password"
            placeholder="••••••••"
            value={novaSenha}
            onChange={e => setNovaSenha(e.target.value)}
            className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-700">Confirmar nova senha</label>
          <input
            type="password"
            placeholder="••••••••"
            value={confirmar}
            onChange={e => setConfirmar(e.target.value)}
            className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors text-sm"
          />
        </div>

        {erro && <p className="text-red-600 text-sm">{erro}</p>}

        <button
          onClick={handleRedefinir}
          disabled={enviando}
          className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-60"
        >
          {enviando ? "Redefinindo..." : "Redefinir senha"}
        </button>
      </div>
    </div>
  )
}