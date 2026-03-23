import { demoGenerations } from '../lib/demoData'
export default function SavedPage() {
  const saved = demoGenerations.filter((_, i) => i === 0)
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">📁 Plantillas guardadas</h1><p className="text-sm text-text-secondary mt-1">Tus scripts favoritos listos para reutilizar</p></div>
      {saved.length > 0 ? (
        <div className="space-y-4">{saved.map((g) => (
          <div key={g.id} className="glass p-6">
            <div className="flex items-center justify-between mb-3"><div><h3 className="text-sm font-bold text-text-primary">⭐ {g.context}</h3><div className="flex items-center gap-2 mt-1"><span className="badge badge-active text-xs">{g.platform === 'whatsapp' ? '💬 WhatsApp' : '📱 Messenger'}</span><span className="text-xs text-text-muted">{g.objective}</span></div></div><div className="flex gap-2"><button onClick={() => navigator.clipboard.writeText(g.output)} className="btn-primary text-xs">📋 Copiar</button><button className="btn-ghost text-xs text-danger">🗑️ Eliminar</button></div></div>
            <div className="p-4 rounded-xl bg-surface-primary border border-border-subtle font-mono"><p className="text-xs text-text-primary whitespace-pre-line">{g.output}</p></div>
          </div>
        ))}</div>
      ) : (
        <div className="glass p-8"><div className="empty-state py-12"><div className="empty-state-icon">📁</div><div className="empty-state-title">Sin plantillas guardadas</div><div className="empty-state-description">Genera un script y haz clic en "Guardar plantilla" para añadirlo a tu colección.</div></div></div>
      )}
    </div>
  )
}
