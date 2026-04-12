import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Edit2, Trash2, User } from 'lucide-react';

const ranks = ['Recruta', 'Cabo', 'Sargento', 'Tenente', 'Capitão', 'Major', 'Coronel', 'Comandante'];
const roles = ['Operador', 'Atirador de Precisão', 'Médico de Combate', 'Especialista em Explosivos', 'Instrutor', 'Comando'];
const levels = ['Recruta', 'Operador', 'Instrutor', 'Comando'];
const statuses = ['Ativo', 'Inativo', 'Suspensão', 'Afastamento'];

const emptyForm = { war_name: '', full_name: '', rank: 'Recruta', role: 'Operador', badge_number: '', discord_id: '', status: 'Ativo', access_level: 'Recruta', photo_url: '', join_date: '', notes: '' };

export default function AdminOfficials() {
  const [officials, setOfficials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => base44.entities.Official.list('-created_date', 100).then(d => { setOfficials(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (o) => { setEditing(o); setForm({ ...o }); setShowForm(true); };

  const handleSave = async () => {
    if (editing) {
      await base44.entities.Official.update(editing.id, form);
    } else {
      await base44.entities.Official.create(form);
    }
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (confirm('Confirmar remoção?')) {
      await base44.entities.Official.delete(id);
      load();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Gestão de Pessoal</h2>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
          <Plus size={14} /> Novo Oficial
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="font-rajdhani font-bold text-lg text-foreground mb-4">{editing ? 'Editar Oficial' : 'Novo Oficial'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[['Nome de Guerra', 'war_name'], ['Nome Completo', 'full_name'], ['Nº Distintivo', 'badge_number'], ['Discord ID', 'discord_id'], ['Foto URL', 'photo_url'], ['Data Ingresso', 'join_date', 'date']].map(([label, name, type]) => (
              <div key={name}>
                <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{label}</label>
                <input type={type || 'text'} name={name} value={form[name] || ''} onChange={handleChange}
                  className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
              </div>
            ))}
            {[['Patente', 'rank', ranks], ['Função', 'role', roles], ['Status', 'status', statuses], ['Nível de Acesso', 'access_level', levels]].map(([label, name, options]) => (
              <div key={name}>
                <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{label}</label>
                <select name={name} value={form[name]} onChange={handleChange}
                  className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                  {options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Observações</label>
              <textarea name="notes" value={form.notes || ''} onChange={handleChange} rows={2}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors resize-none" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSave} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
              {editing ? 'Guardar' : 'Criar'}
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground transition-all">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['Oficial', 'Patente', 'Função', 'Status', 'Acesso', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-rajdhani font-bold text-muted-foreground uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {officials.map(o => (
                <tr key={o.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden">
                        {o.photo_url ? <img src={o.photo_url} className="w-full h-full object-cover" /> : <User size={14} className="text-muted-foreground" />}
                      </div>
                      <div>
                        <p className="font-rajdhani font-bold text-foreground">{o.war_name}</p>
                        {o.full_name && <p className="text-xs text-muted-foreground font-inter">{o.full_name}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-rajdhani font-semibold text-primary">{o.rank}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-inter">{o.role}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${o.status === 'Ativo' ? 'text-green-400 bg-green-400/10' : 'text-muted-foreground bg-muted'}`}>{o.status}</span></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-inter">{o.access_level}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(o)} className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(o.id)} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}