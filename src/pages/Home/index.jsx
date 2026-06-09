import { Link } from "react-router-dom"
import { PawPrint, Heart, Shield, Search, ArrowRight } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

export default function Home() {
  const { usuario } = useAuth()

  return (
    <div className="min-h-screen bg-[#FDFAF6] font-sans">

      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-16">
        <div className="flex items-center gap-2">
          <PawPrint size={22} className="text-orange-500" />
          <span className="font-black text-xl text-gray-900 tracking-tight">PetAdote</span>
        </div>
        <div className="flex items-center gap-3">
          {usuario ? (
            <Link
              to="/animais"
              className="bg-orange-500 text-white font-semibold px-5 py-2 rounded-full hover:bg-orange-600 transition-colors text-sm"
            >
              Ver animais
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors">
                Entrar
              </Link>
              <Link
                to="/cadastrar"
                className="bg-orange-500 text-white font-semibold px-5 py-2 rounded-full hover:bg-orange-600 transition-colors text-sm"
              >
                Cadastrar-se
              </Link>
            </>
          )}
        </div>
      </nav>

      
      <section className="px-6 md:px-16 pt-10 pb-16 flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <div className="flex-1 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full w-fit">
            <Heart size={14} fill="currentColor" /> Adoção responsável
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
            Todo pet merece<br />
            <span className="text-orange-500">um lar cheio</span><br />
            de amor. 🐾
          </h1>
          <p className="text-lg text-gray-500 max-w-md leading-relaxed">
            Conectamos animais que precisam de um lar com pessoas que têm amor para dar. Simples, rápido e gratuito.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/animais"
              className="flex items-center gap-2 bg-orange-500 text-white font-bold px-7 py-3.5 rounded-full hover:bg-orange-600 hover:scale-105 transition-all shadow-lg shadow-orange-200"
            >
              Ver animais disponíveis <ArrowRight size={18} />
            </Link>
            {!usuario && (
              <Link
                to="/cadastrar"
                className="flex items-center gap-2 bg-white border-2 border-gray-200 text-gray-700 font-bold px-7 py-3.5 rounded-full hover:border-orange-400 hover:scale-105 transition-all"
              >
                Criar conta grátis
              </Link>
            )}
          </div>

          
          <div className="flex items-center gap-3 mt-2">
            <div className="flex -space-x-2">
              {["🐶", "🐱", "🐰"].map((emoji, i) => (
                <div key={i} className="w-9 h-9 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center text-base">
                  {emoji}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-800">+100 animais</span> já encontraram um lar
            </p>
          </div>
        </div>

        
        <div className="flex-1 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-orange-100 rounded-full" />
            <div className="absolute inset-0 flex items-center justify-center text-9xl md:text-[10rem] select-none">
              🐶
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-orange-100">
              <span className="text-2xl">🐱</span>
              <div>
                <p className="text-xs font-bold text-gray-800">Mimi</p>
                <p className="text-xs text-green-600 font-medium">Disponível</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-orange-100">
              <span className="text-2xl">🐰</span>
              <div>
                <p className="text-xs font-bold text-gray-800">Fofão</p>
                <p className="text-xs text-green-600 font-medium">Disponível</p>
              </div>
            </div>
            <div className="absolute top-1/2 -right-10 bg-orange-500 rounded-2xl shadow-xl p-3 text-white">
              <Heart size={20} fill="white" />
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-white py-16 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-bold text-orange-500 uppercase tracking-widest text-center mb-3">Como funciona</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 text-center mb-12">
            Adotar é mais fácil do que você imagina
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Search size={24} />, step: "01", title: "Explore os pets", desc: "Navegue pelos animais disponíveis e encontre aquele que combina com você." },
              { icon: <Heart size={24} />, step: "02", title: "Solicite a adoção", desc: "Preencha um breve questionário sobre seu perfil e envie sua solicitação." },
              { icon: <Shield size={24} />, step: "03", title: "Realize o sonho", desc: "O tutor analisa sua solicitação e você leva seu novo amigo para casa!" },
            ].map((item) => (
              <div key={item.step} className="flex flex-col gap-4 p-6 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-black text-gray-100">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 px-6 md:px-16 bg-[#FDFAF6]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-3">Por que o PetAdote?</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
              Feito com amor,<br /> para pets e pessoas
            </h2>
            <div className="flex flex-col gap-4">
              {[
                { icon: "🆓", title: "100% gratuito", desc: "Sem taxas, sem cobranças. Adotar um pet não deveria custar nada além de amor." },
                { icon: "🔒", title: "Seguro e confiável", desc: "Cadastro com verificação para garantir adoções responsáveis." },
                { icon: "⚡", title: "Rápido e simples", desc: "Em menos de 5 minutos você já pode solicitar uma adoção." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-2 gap-4">
            {[
              { emoji: "🐶", label: "Cães disponíveis" },
              { emoji: "🐱", label: "Gatos disponíveis" },
              { emoji: "❤️", label: "Adoções felizes" },
              { emoji: "👥", label: "Tutores cadastrados" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-1 hover:shadow-md transition-shadow">
                <span className="text-3xl">{s.emoji}</span>
                <p className="text-xs text-gray-500 font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="bg-orange-500 py-16 px-6 md:px-16">
        <div className="max-w-2xl mx-auto text-center flex flex-col gap-6 items-center">
          <div className="text-6xl">🐾</div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Pronto para mudar uma vida?
          </h2>
          <p className="text-orange-100 text-lg">
            Milhares de animais esperam por uma família. O seu próximo melhor amigo pode estar aqui.
          </p>
          <Link
            to="/animais"
            className="bg-white text-orange-500 font-black px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-xl flex items-center gap-2"
          >
            Conhecer os pets <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      
      <footer className="bg-gray-900 py-8 px-6 md:px-16 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <PawPrint size={16} className="text-orange-400" />
          <span className="font-black text-white">PetAdote</span>
        </div>
        <p className="text-gray-500 text-sm">Todo animal merece um lar cheio de amor. 🐾</p>
      </footer>

    </div>
  )
}