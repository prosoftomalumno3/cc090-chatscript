import { demoGenerations } from '../lib/demoData'
export default function HistoryPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Historial</h1><p className="text-sm text-text-secondary mt-1">Todos tus scripts generados</p></div>
      <div className="space-y-4">{demoGenerations.map((g) => (
        <div key={g.id} className="glass p-6">
          <div className="flex items-center justify-between mb-3"><div><h3 className="text-sm font-bold text-text-primary">{g.context}</h3><div className="flex items-center gap-2 mt-1"><span className="badge badge-active text-xs">{g.platform === 'whatsapp' ? '💬 WhatsApp' : '📱 Messenger'}</span><span className="badge badge-pro text-xs">Compliance: {g.compliance_score}%</span><span className="text-xs text-text-muted">{new Date(g.created_at).toLocaleDateString('es-ES')}</span></div></div><button onClick={() => navigator.clipboard.writeText(g.output)} className="btn-secondary text-xs">📋 Copiar</button></div>
          <div className="p-4 rounded-xl bg-surface-primary border border-border-subtle font-mono"><p className="text-xs text-text-primary whitespace-pre-line line-clamp-6">{g.output}</p></div>
        </div>
      ))}</div>
    </div>
  )
}
