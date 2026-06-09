import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { PawPrint } from "lucide-react"
import Toast from "../../components/Toast"
import { useToast } from "../../hooks/useToast"
import { cadastrarUsuario } from "../../services/api"

export default function Cadastrar() {
  const navigate = useNavigate()
  const { toasts, showToast } = useToast()
  const [form, setForm] = useState({ nome: "", email: "", senha: "", telefone: "" })
  const [erro, setErro] = useState("")

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleCadastrar() {
    if (!form.nome || !form.email || !form.senha) return setErro("Nome, email e senha são obrigatórios")
    try {
      await cadastrarUsuario(form.nome, form.email, form.senha, form.telefone)
      showToast("success", "Conta criada com sucesso! Faça login.")
      setTimeout(() => navigate("/login"), 1500)
    } catch (e) {
      setErro(e.erro || "Erro ao cadastrar")
      showToast("error", e.erro || "Erro ao cadastrar")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <Toast toasts={toasts} />
      <div className="bg-white rounded-xl drop-shadow-md p-8 w-full max-w-sm flex flex-col gap-4">
        <div className="flex flex-col gap-1 mb-2">
          <small className="font-medium text-sm text-orange-500 flex items-center gap-1">
            <PawPrint size={14} /> PetAdote
          </small>
          <h1 className="font-bold text-2xl text-gray-800">Criar conta</h1>
        </div>

        {[
          { name: "nome",     label: "Nome",     type: "text",     placeholder: "" },
          { name: "email",    label: "E-mail",   type: "email",    placeholder: "seu@email.com" },
          { name: "senha",    label: "Senha",    type: "password", placeholder: "••••••••" },
          { name: "telefone", label: "Telefone", type: "text",     placeholder: "(83) 99999-0000" },
        ].map((campo) => (
          <div key={campo.name} className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">{campo.label}</label>
            <input
              type={campo.type}
              name={campo.name}
              placeholder={campo.placeholder}
              className="border border-gray-200 p-3 rounded-xl bg-slate-50 outline-none focus:border-orange-500 transition-colors"
              value={form[campo.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        {erro && <p className="text-red-600 text-sm">{erro}</p>}

        <button onClick={handleCadastrar} className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer">
          Cadastrar
        </button>

        <p className="text-sm text-center text-slate-500">
          Já tem conta?{" "}
          <Link to="/login" className="text-orange-500 font-medium hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  )
}