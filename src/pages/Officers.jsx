import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Shield, User } from 'lucide-react';

const rankOrder = ['Comandante', 'Coronel', 'Major', 'Capitão', 'Tenente', 'Sargento', 'Cabo', 'Recruta'];
const rankBadge = {
  'Comandante': 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10',
  'Coronel': 'text-yellow-300 border-yellow-300/40 bg-yellow-300/10',
  'Major': 'text-orange-400 border-orange-400/40 bg-orange-400/10',
  'Capitão': 'text-orange-300 border-orange-300/40 bg-orange-300/10',
  'Tenente': 'text-blue-400 border-blue-400/40 bg-blue-400/10',
  'Sargento': 'text-green-400 border-green-400/40 bg-green-400/10',
  'Cabo': 'text-muted-foreground border-border bg-muted',
  'Recruta': 'text-muted-foreground border-border bg-muted',
};

export default function Officers() {
  const [officials, setOfficials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Official.list('-created_date', 100).then(data => {
      setOfficials(data);
      setLoading(false);
    });
  }, []);

  const sorted = [...officials].sort((a, b) =>
    rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank)
  );

  const grouped = rankOrder.reduce((acc, rank) => {
    const members = sorted.filter(o => o.rank === rank && o.status === 'Ativo');
    if (members.length) acc[rank] = members;
    return acc;
  }, {});

  return (
    <div className="min-h-full bg-background px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-3">COE — Força de Elite</p>
          <h1 className="font-rajdhani font-bold text-4xl md:text-5xl text-foreground tracking-wide mb-4">
            Quadro de Oficiais
          </h1>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : Object.keys(grouped).length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-inter">
            <Shield size={48} className="mx-auto mb-4 opacity-30" />
            <p>Nenhum oficial registado.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(grouped).map(([rank, members]) => (
              <div key={rank}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`px-3 py-1 rounded border text-xs font-rajdhani font-bold tracking-widest uppercase ${rankBadge[rank]}`}>
                    {rank}
                  </div>
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground font-inter">{members.length} oficial{members.length > 1 ? 'is' : ''}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {members.map(official => (
                    <div key={official.id} className="bg-card border border-border rounded-lg p-5 text-center hover:border-primary/40 transition-all group">
                      <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden border-2 border-border group-hover:border-primary/40 transition-colors">
                        {official.photo_url ? (
                          <img src={official.photo_url} alt={official.war_name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <User size={24} className="text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <p className="font-rajdhani font-bold text-sm text-foreground tracking-wide uppercase">{official.war_name}</p>
                      {official.role && (
                        <p className="text-xs text-muted-foreground font-inter mt-1">{official.role}</p>
                      )}
                      {official.badge_number && (
                        <p className="text-xs text-primary/60 font-rajdhani mt-1">#{official.badge_number}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}