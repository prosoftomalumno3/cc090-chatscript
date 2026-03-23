import { Link } from 'react-router-dom'
import { demoStats, demoGenerations } from '../lib/demoData'
export default function DashboardPage() {
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Tu centro de generación de chat scripts</p></div><Link to="/generator" className="btn-primary text-sm">💬 Nuevo Script</Link></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '💬', label: 'Scripts generados', value: demoStats.totalScripts },
          { icon: '✅', label: 'Compliance medio', value: demoStats.avgCompliance },
          { icon: '📋', label: 'Copiados', value: demoStats.scriptsCopied },
          { icon: '⚡', label: 'Créditos', value: demoStats.creditsLeft, change: 'PRO' },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5"><div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">{s.change}</span>}</div><p className="text-2xl font-bold text-text-primary">{s.value}</p><p className="text-xs text-text-secondary mt-1">{s.label}</p></div>
        ))}
      </div>
      <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos scripts</h2><div className="space-y-3">{demoGenerations.map((g) => (
        <div key={g.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle"><div className="flex items-center justify-between mb-2"><div><h3 className="text-sm font-medium text-text-primary">{g.context}</h3><div className="flex items-center gap-2 mt-1"><span className="badge badge-active text-xs">{g.platform === 'whatsapp' ? '💬 WhatsApp' : '📱 Messenger'}</span><span className="badge badge-pro text-xs">Compliance: {g.compliance_score}%</span><span className="text-xs text-text-muted">{new Date(g.created_at).toLocaleDateString('es-ES')}</span></div></div></div><p className="text-xs text-text-secondary line-clamp-2 mt-1 font-mono">{g.output.slice(0, 120)}...</p></div>
      ))}</div></div>
    </div>
  )
}
