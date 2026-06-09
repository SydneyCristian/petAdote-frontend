import { Plus, PawPrint, LogOut, User } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

export default function Header() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <header className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="flex flex-col gap-2 w-full">
        <small className="font-medium text-sm text-orange-500 flex items-center gap-1">
          <PawPrint size={14} /> PetAdote
        </small>
        <h1 className="font-bold text-4xl text-gray-800">Animais para adoção</h1>
        <p className="font-thin text-sm text-slate-500">
          Encontre um pet para chamar de seu!
        </p>
      </div>

      <div className="flex gap-2 w-full sm:w-auto">
        {usuario ? (
          <>
            <Link
              to="/cadastrar-animal"
              className="flex items-center justify-center gap-1 bg-orange-500 rounded-md text-white drop-shadow-md px-4 py-2 hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus size={18} />
              Novo Animal
            </Link>
            <Link
              to="/perfil"
              className="flex items-center justify-center gap-1 bg-white border border-gray-200 rounded-md text-gray-700 drop-shadow-md px-4 py-2 hover:border-orange-400 hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
            >
              <User size={18} />
              {usuario.nome.split(" ")[0]}
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1 bg-white border border-gray-200 rounded-md text-gray-500 drop-shadow-md px-3 py-2 hover:border-red-400 hover:text-red-500 hover:scale-105 transition-all cursor-pointer"
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="flex items-center justify-center gap-1 bg-orange-500 rounded-md text-white drop-shadow-md px-4 py-2 hover:bg-orange-600 hover:scale-105 transition-all cursor-pointer"
          >
            Entrar
          </Link>
        )}
      </div>
    </header>
  )
}
