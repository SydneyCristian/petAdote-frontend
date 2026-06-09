import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import RotaProtegida from "./components/RotaProtegida"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Cadastrar from "./pages/Cadastrar"
import Animais from "./pages/Animais"
import CadastrarAnimal from "./pages/CadastrarAnimal"
import Perfil from "./pages/Perfil"

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/cadastrar" element={<Cadastrar />} />
          <Route path="/animais" element={<Animais />} />
          <Route path="/cadastrar-animal" element={
            <RotaProtegida><CadastrarAnimal /></RotaProtegida>
          } />
          <Route path="/perfil" element={
            <RotaProtegida><Perfil /></RotaProtegida>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}