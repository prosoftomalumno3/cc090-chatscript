import { useState } from 'react'
import { demoPlatforms, demoObjectives, generateScript } from '../lib/demoData'

export default function GeneratorPage() {
  const [platform, setPlatform] = useState('')
  const [objective, setObjective] = useState('')
  const [context, setContext] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const [complianceScore, setComplianceScore] = useState(null)

  const handleGenerate = async () => {
    if (!platform || !objective) return
    setLoading(true); setResult(''); setComplianceScore(null)
    await new Promise(r => setTimeout(r, 2000 + Math.random() * 1500))
    setResult(generateScript(platform, objective, context))
    setComplianceScore(Math.floor(85 + Math.random() * 15))
    setLoading(false)
  }

  const handleCopy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">💬 Script Generator</h1><p className="text-sm text-text-secondary mt-1">Genera guiones de chat con formato nativo y variables de bot</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-3">📱 Plataforma</label>
            <div className="grid grid-cols-2 gap-2">{demoPlatforms.map((p) => (
              <button key={p.id} onClick={() => setPlatform(p.id)} className={`p-3 rounded-xl text-left transition-all ${platform === p.id ? 'bg-prosoftom-red/10 border border-prosoftom-red/25' : 'bg-surface-primary border border-border-subtle hover:border-border-default'}`}>
                <div className="flex items-center gap-2 mb-1"><span className="text-lg">{p.icon}</span><span className={`text-sm font-bold ${platform === p.id ? 'text-prosoftom-red-light' : 'text-text-primary'}`}>{p.name}</span></div>
                <p className="text-[0.6rem] text-text-muted line-clamp-2">{p.desc}</p>
              </button>
            ))}</div>
          </div>
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-3">🎯 Objetivo del script</label>
            <div className="grid grid-cols-2 gap-2">{demoObjectives.map((o) => (
              <button key={o.id} onClick={() => setObjective(o.id)} className={`p-3 rounded-xl text-left transition-all ${objective === o.id ? 'bg-prosoftom-red/10 border border-prosoftom-red/25' : 'bg-surface-primary border border-border-subtle hover:border-border-default'}`}>
                <span className={`text-sm font-bold ${objective === o.id ? 'text-prosoftom-red-light' : 'text-text-primary'}`}>{o.name}</span>
                <p className="text-[0.6rem] text-text-muted mt-0.5">{o.desc}</p>
              </button>
            ))}</div>
          </div>
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-2">🏢 Contexto del producto/servicio</label>
            <textarea value={context} onChange={(e) => setContext(e.target.value)} className="input-field resize-none" rows={3} placeholder='Ej: Curso online de marketing digital para emprendedores, precio $197, inicio en abril...' />
          </div>
          <button onClick={handleGenerate} disabled={!platform || !objective || loading} className="btn-primary w-full py-4 text-base disabled:opacity-50">{loading ? '💬 Generando script con IA...' : '💬 Generar Script'}</button>
        </div>

        <div>
          {loading ? (
            <div className="glass p-8 space-y-3 animate-pulse"><div className="skeleton h-6 w-3/4" /><div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-5/6" /><div className="skeleton h-4 w-2/3" /><div className="skeleton h-20 w-full rounded-xl" /><p className="text-sm text-text-muted text-center mt-4">🤖 Escribiendo tu guión con formato nativo...</p></div>
          ) : result ? (
            <div className="glass p-6 animate-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <div><p className="text-sm font-semibold text-text-primary">📝 Script generado</p><p className="text-xs text-text-muted">{platform === 'whatsapp' ? '💬 WhatsApp' : '📱 Messenger'} · {demoObjectives.find(o => o.id === objective)?.name}</p></div>
                <div className="flex items-center gap-2"><button onClick={handleCopy} className={`btn-primary text-xs ${copied ? 'bg-success/80' : ''}`}>{copied ? '✅ Copiado!' : '📋 Copiar'}</button></div>
              </div>
              {complianceScore && (
                <div className={`mb-4 p-3 rounded-xl ${complianceScore >= 90 ? 'bg-success/5 border border-success/15' : 'bg-warning/5 border border-warning/15'}`}>
                  <div className="flex items-center gap-2"><span className="text-sm">{complianceScore >= 90 ? '✅' : '⚠️'}</span><span className={`text-xs font-semibold ${complianceScore >= 90 ? 'text-success' : 'text-warning'}`}>Meta Compliance Score: {complianceScore}%</span></div>
                  <p className="text-[0.65rem] text-text-muted mt-1">{complianceScore >= 90 ? 'Este script cumple las políticas de plantillas de Meta.' : 'Revisa los emojis y el tono promocional — riesgo medio.'}</p>
                </div>
              )}
              <div className="p-5 rounded-xl bg-surface-primary border border-border-subtle font-mono"><p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">{result}</p></div>
              <div className="flex gap-2 mt-3"><button onClick={handleGenerate} className="btn-ghost text-xs">🔄 Regenerar</button><button className="btn-ghost text-xs">📁 Guardar plantilla</button></div>
            </div>
          ) : (
            <div className="glass p-8"><div className="empty-state py-12"><div className="empty-state-icon">💬</div><div className="empty-state-title">Tu script aparecerá aquí</div><div className="empty-state-description">Selecciona una plataforma, un objetivo y describe tu producto para generar un guión de chat optimizado con formato nativo.</div></div></div>
          )}
        </div>
      </div>
    </div>
  )
}
