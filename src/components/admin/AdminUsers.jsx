import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Edit2, Trash2, UserCheck, Eye, EyeOff, KeyRound } from 'lucide-react';

const emptyForm = { username: '', password: '', display_name: '', role: 'user' };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);

  const load = () =>
    base44.entities.AppUser.list('-created_date', 100).then(d => {
      setUsers(d);
      setLoading(false);
    });

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowPassword(false); setShowForm(true); };
  const openEdit = (u) => { setEditing(u); setForm({ ...u }); setShowPassword(false); setShowForm(true); };

  const handleSave = async () => {
    if (!form.username || !form.display_name || (!editing && !form.password)) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }
    if (editing) {
      const data = { ...form };
      if (!data.password) delete data.password; // keep old password if blank
      await base44.entities.AppUser.update(editing.id, data);
    } else {
      await base44.entities.AppUser.create(form);
    }
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (confirm('Remover este utilizador do sistema?')) {
      await base44.entities.AppUser.delete(id);
      load();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Utilizadores do Sistema</h2>
          <p className="text-xs text-muted-foreground font-inter mt-0.5">Gerir contas de login para a área restrita.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all"
        >
          <Plus size={14} /> Novo Utilizador
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-primary/30 rounded-lg p-6 mb-6">
          <h3 className="font-rajdhani font-bold text-lg text-foreground mb-4 flex items-center gap-2">
            <KeyRound size={16} className="text-primary" />
            {editing ? 'Editar Utilizador' : 'Criar Utilizador'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Nome de Exibição *</label>
              <input
                type="text" name="display_name" value={form.display_name} onChange={handleChange}
                placeholder="Ex: Sgt. Silva"
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Utilizador (login) *</label>
              <input
                type="text" name="username" value={form.username} onChange={handleChange}
                placeholder="Ex: silva.sgt"
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">
                Senha {editing ? '(deixar vazio para manter)' : '*'}
              </label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password" value={form.password || ''} onChange={handleChange}
                  placeholder={editing ? '••••••••' : 'senha123'}
                  className="w-full bg-background border border-border rounded px-3 py-2 pr-9 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors"
                />
                <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Nível de Acesso</label>
              <select
                name="role" value={form.role} onChange={handleChange}
                className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors"
              >
                <option value="user">Utilizador</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} className="px-5 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
              {editing ? 'Guardar Alterações' : 'Criar Utilizador'}
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground transition-all">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div>
      ) : users.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <UserCheck size={36} className="mx-auto mb-3 text-muted-foreground opacity-40" />
          <p className="text-muted-foreground font-inter text-sm">Nenhum utilizador criado ainda.</p>
          <button onClick={openCreate} className="mt-4 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
            Criar Primeiro Utilizador
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['Nome', 'Utilizador', 'Nível', 'Criado em', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-rajdhani font-bold text-muted-foreground uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                        <span className="text-primary text-xs font-bold font-oswald">{(u.display_name || u.username)?.charAt(0).toUpperCase()}</span>
                      </div>
                      <span className="font-rajdhani font-semibold text-foreground">{u.display_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-inter">{u.username}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${u.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      {u.role === 'admin' ? 'Admin' : 'Utilizador'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-inter">
                    {u.created_date ? new Date(u.created_date).toLocaleDateString('pt-BR') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(u)} className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(u.id)} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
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