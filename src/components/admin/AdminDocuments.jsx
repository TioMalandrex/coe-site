import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const categories = ['Manual de Doutrina', 'Código Q', 'Progressão em Favela', 'Resgate de Reféns', 'POP', 'Outro'];
const levels = ['Recruta', 'Operador', 'Instrutor', 'Comando'];
const emptyForm = { title: '', description: '', category: 'Manual de Doutrina', file_url: '', access_level_required: 'Recruta', is_active: true };

export default function AdminDocuments() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => base44.entities.Document.list('title', 100).then(d => { setDocs(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    if (editing) { await base44.entities.Document.update(editing.id, form); } else { await base44.entities.Document.create(form); }
    setShowForm(false); setEditing(null); load();
  };

  const handleDelete = async (id) => { if (confirm('Eliminar documento?')) { await base44.entities.Document.delete(id); load(); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Biblioteca Tática</h2>
        <button onClick={() => { setEditing(null); setForm(emptyForm); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
          <Plus size={14} /> Novo Documento
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Título</label>
              <input name="title" value={form.title} onChange={handleChange}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Descrição</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={2}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors resize-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">URL do Ficheiro (PDF/Link)</label>
              <input name="file_url" value={form.file_url} onChange={handleChange}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
            </div>
            {[['Categoria', 'category', categories], ['Nível de Acesso', 'access_level_required', levels]].map(([l, n, opts]) => (
              <div key={n}>
                <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{l}</label>
                <select name={n} value={form[n]} onChange={handleChange}
                  className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                  {opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSave} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Guardar</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div> : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['Título', 'Categoria', 'Acesso', 'Status', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-rajdhani font-bold text-muted-foreground uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {docs.map(doc => (
                <tr key={doc.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-rajdhani font-bold text-foreground">{doc.title}</p>
                    {doc.description && <p className="text-xs text-muted-foreground font-inter truncate max-w-xs">{doc.description}</p>}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-inter">{doc.category}</td>
                  <td className="px-4 py-3 text-xs text-primary font-rajdhani font-semibold">{doc.access_level_required}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${doc.is_active ? 'text-green-400 bg-green-400/10' : 'text-muted-foreground bg-muted'}`}>{doc.is_active ? 'Ativo' : 'Inativo'}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => { setEditing(doc); setForm({ ...doc }); setShowForm(true); }} className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(doc.id)} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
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