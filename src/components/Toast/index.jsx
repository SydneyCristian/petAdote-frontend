export default function Toast({ toasts }) {
  if (!toasts.length) return null

  const styles = {
    success: { bg: "bg-[#EAF3DE] border-[#639922] text-[#27500A]", icon: "✅" },
    error:   { bg: "bg-[#FCEBEB] border-[#E24B4A] text-[#791F1F]", icon: "❌" },
    warning: { bg: "bg-[#FAEEDA] border-[#BA7517] text-[#633806]", icon: "⚠️" },
  }

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center pointer-events-none">
      {toasts.map(t => {
        const s = styles[t.type] || styles.success
        return (
          <div key={t.id} className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold shadow-lg ${s.bg} animate-fade-in`}>
            <span>{s.icon}</span>
            <span>{t.message}</span>
          </div>
        )
      })}
    </div>
  )
}