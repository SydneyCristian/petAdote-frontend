import { Plus, PawPrint, LogOut, User } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

export default function Header({ simplificado = false }) {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-2 w-full min-w-0">
        <Link
          to="/"
          className="font-black text-lg sm:text-xl text-orange-500 flex items-center gap-2 w-fit hover:text-orange-600 transition-colors"
        >
          <PawPrint size={20} /> PetAdote
        </Link>
        {!simplificado && (
          <>
            <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800">Animais para adoção</h1>
            <p className="font-thin text-sm text-slate-500">
              Encontre um pet para chamar de seu!
            </p>
          </>
        )}
      </div>

      <div className="flex gap-2 w-full sm:w-auto flex-wrap sm:flex-nowrap shrink-0">
        {usuario ? (
          <>
            <Link
              to="/cadastrar-animal"
              className="flex items-center justify-center gap-1 bg-orange-500 rounded-full text-white drop-shadow-md px-3 sm:px-4 py-2 hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer whitespace-nowrap text-sm font-semibold"
            >
              <Plus size={16} />
              <span>Novo Animal</span>
            </Link>
            <Link
              to="/perfil"
              className="flex items-center justify-center gap-1 bg-white border border-gray-200 rounded-full text-gray-700 drop-shadow-md px-3 sm:px-4 py-2 hover:border-orange-400 hover:scale-105 transition-all cursor-pointer whitespace-nowrap text-sm font-semibold max-w-32 sm:max-w-none"
            >
              <User size={16} className="shrink-0" />
              <span className="truncate">{usuario.nome.split(" ")[0]}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1 bg-white border border-gray-200 rounded-full text-gray-500 drop-shadow-md px-3 py-2 hover:border-red-400 hover:text-red-500 hover:scale-105 transition-all cursor-pointer shrink-0"
            >
              <LogOut size={16} />
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="flex items-center justify-center gap-1 bg-orange-500 rounded-full text-white drop-shadow-md px-4 py-2 hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer text-sm font-semibold"
          >
            Entrar
          </Link>
        )}
      </div>
    </header>
  )
}