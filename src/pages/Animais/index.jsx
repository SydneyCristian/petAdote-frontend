import { useEffect, useState } from "react"
import Header from "../../components/Header"
import Card from "../../components/Card"
import Filter from "../../components/Filter"
import AnimalCard from "../../components/AnimalCard"
import Modal from "../../components/Modal"
import ModalDetalhe from "../../components/ModalDetalhe"
import Toast from "../../components/Toast"
import { useToast } from "../../hooks/useToast"
import { listarAnimais, deletarAnimal, buscarNotificacoes, marcarNotificacoesVistas } from "../../services/api"
import { useAuth } from "../../context/AuthContext"

export default function Animais() {
  const { toasts, showToast } = useToast()
  const { usuario } = useAuth()
  const [animais, setAnimais] = useState([])
  const [filtro, setFiltro] = useState("disponivel")
  const [termoBusca, setTermoBusca] = useState("")
  const [filtrosExtra, setFiltrosExtra] = useState({ especie: "", raca: "", idadeMin: "", idadeMax: "" })
  const [animalDetalhe, setAnimalDetalhe] = useState(null)
  const [animalAdotar, setAnimalAdotar] = useState(null)
  const [totais, setTotais] = useState({ disponiveis: 0, adotados: 0 })
  const [especies, setEspecies] = useState([])

  async function buscarAnimais() {
    try {
      const data = await listarAnimais(filtro, termoBusca, filtrosExtra)
      setAnimais(data.animais)
      setTotais({ disponiveis: data.qtd_disponiveis, adotados: data.qtd_adotados })
      if (data.especies) setEspecies(data.especies)
    } catch (error) {
      console.error("Erro ao buscar animais:", error)
    }
  }

  useEffect(() => { buscarAnimais() }, [filtro, termoBusca, filtrosExtra])

  useEffect(() => {
    if (!usuario) return
    async function checarNotificacoes() {
      try {
        const data = await buscarNotificacoes()
        if (data.notificacoes && data.notificacoes.length > 0) {
          data.notificacoes.forEach((n) => {
            if (n.status === "aprovada") {
              showToast("success", `Sua solicitação para ${n.animal_nome} foi aprovada! 🎉`)
            } else if (n.status === "recusada") {
              showToast("warning", `Sua solicitação para ${n.animal_nome} foi recusada.`)
            }
          })
          await marcarNotificacoesVistas()
        }
      } catch (e) {
        console.error("Erro ao buscar notificações:", e)
      }
    }
    checarNotificacoes()
  }, [usuario])

  async function handleDeletar(id) {
    if (!confirm("Tem certeza que deseja remover este animal?")) return
    try {
      await deletarAnimal(id)
      setAnimais((atual) => atual.filter((a) => a.id !== id))
      showToast("success", "Animal removido com sucesso!")
    } catch (error) {
      showToast("error", "Erro ao remover animal.")
    }
  }

  function handleAdotarDoDetalhe() {
    setAnimalAdotar(animalDetalhe)
    setAnimalDetalhe(null)
  }

  function handleFecharAdotar() {
    setAnimalAdotar(null)
    buscarAnimais()
  }

  return (
    <div className="min-h-screen bg-[#FDFAF6]">
      <Toast toasts={toasts} />
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
        <Header />
        <div className="grid grid-cols-1 gap-2 mt-4 sm:grid-cols-3">
          <Card titulo="Total de animais" total={totais.disponiveis + totais.adotados} />
          <Card titulo="Disponíveis" total={totais.disponiveis} />
          <Card titulo="Adotados" total={totais.adotados} />
        </div>
        <Filter filtro={filtro} setFiltro={setFiltro} termoBusca={termoBusca} setTermoBusca={setTermoBusca} especies={especies} filtrosExtra={filtrosExtra} setFiltrosExtra={setFiltrosExtra} />
        <div className="flex flex-col gap-3 mt-4">
          {animais.length === 0 && <p className="text-center text-gray-400 py-8">Nenhum animal encontrado.</p>}
          {animais.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onDeletar={() => handleDeletar(animal.id)}
              onSolicitar={() => setAnimalAdotar(animal)}
              onDetalhe={() => setAnimalDetalhe(animal)}
              onAtualizar={buscarAnimais}
            />
          ))}
        </div>
      </div>

      {animalDetalhe && (
        <ModalDetalhe
          animal={animalDetalhe}
          onFechar={() => setAnimalDetalhe(null)}
          onAdotar={handleAdotarDoDetalhe}
        />
      )}

      {animalAdotar && <Modal animal={animalAdotar} onFechar={handleFecharAdotar} />}
    </div>
  )
}