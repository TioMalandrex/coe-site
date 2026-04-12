import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2 } from 'lucide-react';

const eventTypes = ['Reunião', 'Curso', 'Exame Prático', 'Operação', 'Treinamento'];
const levels = ['Todos', 'Recruta', 'Operador', 'Instrutor', 'Comando'];
const emptyForm = { title: '', description: '', event_type: 'Reunião', event_date: '', event_time: '', location: '', target_level: 'Todos' };

export default function AdminCalendar() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);

  const load = () => base44.entities.CalendarEvent.list('event_date', 100).then(d => { setEvents(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    await base44.entities.CalendarEvent.create(form);
    setForm(emptyForm); setShowForm(false); load();
  };

  const handleDelete = async (id) => { if (confirm('Eliminar evento?')) { await base44.entities.CalendarEvent.delete(id); load(); } };

  const typeColor = { 'Reunião': 'text-blue-400', 'Curso': 'text-purple-400', 'Exame Prático': 'text-orange-400', 'Operação': 'text-red-400', 'Treinamento': 'text-green-400' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Calendário Operacional</h2>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
          <Plus size={14} /> Novo Evento
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Título</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            {[['Tipo', 'event_type', eventTypes], ['Destinatário', 'target_level', levels]].map(([l, n, opts]) => (
              <div key={n}>
                <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{l}</label>
                <select value={form[n]} onChange={e => setForm(p => ({ ...p, [n]: e.target.value }))}
                  className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Data</label>
              <input type="date" value={form.event_date} onChange={e => setForm(p => ({ ...p, event_date: e.target.value }))}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Horário</label>
              <input value={form.event_time} onChange={e => setForm(p => ({ ...p, event_time: e.target.value }))} placeholder="Ex: 21:00"
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Local</label>
              <input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} placeholder="Ex: Discord / Servidor FiveM"
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Descrição</label>
              <input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleCreate} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Criar</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div> : (
        <div className="space-y-3">
          {events.sort((a, b) => a.event_date > b.event_date ? 1 : -1).map(ev => (
            <div key={ev.id} className="bg-card border border-border rounded-lg p-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-rajdhani font-bold uppercase tracking-wider ${typeColor[ev.event_type]}`}>{ev.event_type}</span>
                  <span className="text-xs text-muted-foreground font-inter">→ {ev.target_level}</span>
                </div>
                <p className="font-rajdhani font-bold text-foreground">{ev.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground font-inter">
                  <span>{ev.event_date}</span>
                  {ev.event_time && <span>• {ev.event_time}</span>}
                  {ev.location && <span>• {ev.location}</span>}
                </div>
              </div>
              <button onClick={() => handleDelete(ev.id)} className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}