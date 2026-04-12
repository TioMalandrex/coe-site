import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronDown, ChevronUp } from 'lucide-react';

const statusColor = {
  'Pendente': 'text-yellow-400 bg-yellow-400/10',
  'Em Análise': 'text-blue-400 bg-blue-400/10',
  'Aprovado': 'text-green-400 bg-green-400/10',
  'Reprovado': 'text-red-400 bg-red-400/10',
};

export default function AdminRecruitment() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [notes, setNotes] = useState({});

  const load = () => base44.entities.RecruitmentApplication.list('-created_date', 100).then(d => { setApplications(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await base44.entities.RecruitmentApplication.update(id, { status, reviewer_notes: notes[id] || '' });
    load();
  };

  return (
    <div>
      <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide mb-6">Candidaturas de Recrutamento</h2>
      {loading ? (
        <div className="flex justify-center py-10"><div className="w-6 h-6 border-4 border-border border-t-primary rounded-full animate-spin" /></div>
      ) : applications.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground font-inter">Nenhuma candidatura.</div>
      ) : (
        <div className="space-y-3">
          {applications.map(app => (
            <div key={app.id} className="bg-card border border-border rounded-lg overflow-hidden">
              <div
                className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setExpanded(expanded === app.id ? null : app.id)}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-rajdhani font-bold text-foreground">{app.name}</p>
                    <p className="text-xs text-muted-foreground font-inter">{app.discord_link} • {app.age} anos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${statusColor[app.status]}`}>{app.status}</span>
                  {expanded === app.id ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                </div>
              </div>
              {expanded === app.id && (
                <div className="px-5 pb-5 border-t border-border/50 pt-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider mb-1">Tempo de Cidade</p>
                      <p className="text-foreground font-inter">{app.city_time || '—'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider mb-1">Disponibilidade</p>
                      <p className="text-foreground font-inter">{app.availability}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider mb-1">Motivação</p>
                      <p className="text-foreground font-inter text-sm leading-relaxed">{app.motivation}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Notas do Revisor</label>
                    <textarea
                      rows={2}
                      value={notes[app.id] !== undefined ? notes[app.id] : (app.reviewer_notes || '')}
                      onChange={e => setNotes(p => ({ ...p, [app.id]: e.target.value }))}
                      className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors resize-none"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['Em Análise', 'Aprovado', 'Reprovado', 'Pendente'].map(s => (
                      <button key={s} onClick={() => updateStatus(app.id, s)}
                        className={`px-3 py-1.5 text-xs font-rajdhani font-bold tracking-widest uppercase rounded transition-all ${app.status === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}