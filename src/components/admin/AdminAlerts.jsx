import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2 } from 'lucide-react';

const priorities = ['Baixa', 'Média', 'Alta', 'Urgente'];
const levels = ['Todos', 'Recruta', 'Operador', 'Instrutor', 'Comando'];
const emptyForm = { title: '', message: '', priority: 'Média', target_level: 'Todos', is_active: true };

export default function AdminAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);

  const load = () => base44.entities.CommandAlert.list('-created_date', 50).then(d => { setAlerts(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    await base44.entities.CommandAlert.create(form);
    setForm(emptyForm); setShowForm(false); load();
  };

  const handleDelete = async (id) => { if (confirm('Eliminar alerta?')) { await base44.entities.CommandAlert.delete(id); load(); } };
  const toggleActive = async (id, val) => { await base44.entities.CommandAlert.update(id, { is_active: !val }); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Alertas do Comando</h2>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
          <Plus size={14} /> Novo Alerta
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6 space-y-4">
          <div>
            <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Título</label>
            <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
              className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Mensagem</label>
            <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} rows={3}
              className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['Prioridade', 'priority', priorities], ['Destinatário', 'target_level', levels]].map(([l, n, opts]) => (
              <div key={n}>
                <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{l}</label>
                <select value={form[n]} onChange={e => setForm(p => ({ ...p, [n]: e.target.value }))}
                  className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={handleCreate} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Publicar</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div> : (
        <div className="space-y-3">
          {alerts.map(a => (
            <div key={a.id} className={`bg-card border rounded-lg p-4 flex items-start justify-between gap-4 ${a.is_active ? 'border-border' : 'border-border/30 opacity-50'}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${
                    a.priority === 'Urgente' ? 'text-red-400 bg-red-400/10' :
                    a.priority === 'Alta' ? 'text-orange-400 bg-orange-400/10' :
                    a.priority === 'Média' ? 'text-yellow-400 bg-yellow-400/10' :
                    'text-green-400 bg-green-400/10'}`}>{a.priority}</span>
                  <span className="text-xs text-muted-foreground font-inter">→ {a.target_level}</span>
                </div>
                <p className="font-rajdhani font-bold text-foreground">{a.title}</p>
                <p className="text-xs text-muted-foreground font-inter mt-1">{a.message}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => toggleActive(a.id, a.is_active)} className={`text-xs font-rajdhani font-semibold uppercase tracking-wider px-2 py-1 rounded transition-colors ${a.is_active ? 'text-green-400 hover:text-muted-foreground' : 'text-muted-foreground hover:text-green-400'}`}>
                  {a.is_active ? 'Ativo' : 'Inativo'}
                </button>
                <button onClick={() => handleDelete(a.id)} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}