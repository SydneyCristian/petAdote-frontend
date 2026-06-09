import { Search, SlidersHorizontal, X } from "lucide-react"
import { useState } from "react"
import { ESPECIES, LISTA_ESPECIES } from "../../constants/especies"

export default function Filter({ filtro, setFiltro, termoBusca, setTermoBusca, especies = [], filtrosExtra = { especie: "", raca: "", idadeMin: "", idadeMax: "" }, setFiltrosExtra }) {
  const [aberto, setAberto] = useState(false)

  const temFiltroAtivo = filtrosExtra.especie || filtrosExtra.raca || filtrosExtra.idadeMin || filtrosExtra.idadeMax

  function limparFiltros() {
    setFiltrosExtra({ especie: "", raca: "", idadeMin: "", idadeMax: "" })
  }

  
  function handleEspecie(valor) {
    setFiltrosExtra({ ...filtrosExtra, especie: valor, raca: "" })
  }

  const racasDisponiveis = filtrosExtra.especie ? (ESPECIES[filtrosExtra.especie] || []) : []

  return (
    <div className="flex flex-col gap-3 bg-white rounded-2xl drop-shadow-md p-4 mt-4 border border-gray-100">

      
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou espécie..."
            className="w-full border border-gray-200 pl-10 pr-4 py-3 rounded-xl bg-slate-50 outline-none focus:border-orange-400 transition-colors text-sm"
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
          />
        </div>
        <button
          onClick={() => setAberto(!aberto)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
            temFiltroAtivo
              ? "bg-orange-500 text-white border-orange-500"
              : "bg-gray-50 text-gray-600 border-gray-200 hover:border-orange-400"
          }`}
        >
          <SlidersHorizontal size={15} />
          Filtros
          {temFiltroAtivo && <span className="bg-white text-orange-500 text-xs font-black px-1.5 py-0.5 rounded-full">!</span>}
        </button>
      </div>

      
      <div className="flex items-center gap-2">
        {[
          { valor: "disponivel", label: "✅ Disponíveis" },
          { valor: "adotado", label: "🏠 Adotados" },
        ].map(({ valor, label }) => (
          <button
            key={valor}
            className={`px-4 py-2 rounded-full cursor-pointer text-sm font-semibold transition-all hover:scale-105 ${
              filtro === valor
                ? "bg-orange-500 text-white shadow-md shadow-orange-100"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
            onClick={() => setFiltro(valor)}
          >
            {label}
          </button>
        ))}
      </div>

      
      {aberto && (
        <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-gray-700">Filtros avançados</p>
            {temFiltroAtivo && (
              <button onClick={limparFiltros} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 cursor-pointer">
                <X size={12} /> Limpar filtros
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Espécie</label>
              <select
                value={filtrosExtra.especie}
                onChange={e => handleEspecie(e.target.value)}
                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50 outline-none focus:border-orange-400 transition-colors cursor-pointer"
              >
                <option value="">Todas</option>
                {LISTA_ESPECIES.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>

            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Raça</label>
              <select
                value={filtrosExtra.raca}
                onChange={e => setFiltrosExtra({ ...filtrosExtra, raca: e.target.value })}
                disabled={!filtrosExtra.especie}
                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50 outline-none focus:border-orange-400 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">{filtrosExtra.especie ? "Todas" : "Escolha a espécie"}</option>
                {racasDisponiveis.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Idade mínima (anos)</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={filtrosExtra.idadeMin}
                onChange={e => setFiltrosExtra({ ...filtrosExtra, idadeMin: e.target.value })}
                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50 outline-none focus:border-orange-400 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Idade máxima (anos)</label>
              <input
                type="number"
                min="0"
                placeholder="20"
                value={filtrosExtra.idadeMax}
                onChange={e => setFiltrosExtra({ ...filtrosExtra, idadeMax: e.target.value })}
                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50 outline-none focus:border-orange-400 transition-colors"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}