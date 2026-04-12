import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAppAuth } from '@/lib/AppAuthContext';
import { Shield, Bell, Calendar, AlertTriangle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const priorityColor = {
  'Urgente': 'border-red-500/40 bg-red-500/10 text-red-400',
  'Alta': 'border-orange-500/40 bg-orange-500/10 text-orange-400',
  'Média': 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400',
  'Baixa': 'border-green-500/40 bg-green-500/10 text-green-400',
};

const eventTypeColor = {
  'Reunião': 'bg-blue-500/20 text-blue-400',
  'Curso': 'bg-purple-500/20 text-purple-400',
  'Exame Prático': 'bg-orange-500/20 text-orange-400',
  'Operação': 'bg-red-500/20 text-red-400',
  'Treinamento': 'bg-green-500/20 text-green-400',
};

export default function Dashboard() {
  const { currentUser, loading: authLoading } = useAppAuth();
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !currentUser) navigate('/acesso');
  }, [authLoading, currentUser]);

  useEffect(() => {
    Promise.all([
      base44.entities.CommandAlert.filter({ is_active: true }, '-created_date', 10),
      base44.entities.CalendarEvent.list('event_date', 20),
    ]).then(([a, e]) => {
      setAlerts(a);
      setEvents(e.filter(ev => ev.event_date >= new Date().toISOString().split('T')[0]));
      setLoading(false);
    });
  }, []);

  const today = format(new Date(), "EEEE, dd 'de' MMMM", { locale: ptBR });

  return (
    <div className="min-h-full bg-background px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 flex items-start justify-between">
          <div>
            <p className="text-primary font-rajdhani text-sm tracking-widest uppercase capitalize">{today}</p>
            <h1 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide mt-1">
              Bom dia, <span className="text-primary">{currentUser?.display_name?.split(' ')[0] || currentUser?.username || 'Oficial'}</span>
            </h1>
            <p className="text-muted-foreground font-inter text-sm mt-1">Painel de controlo operacional</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center">
            <Shield size={24} className="text-primary" />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Bell size={18} className="text-primary" />
                <h2 className="font-rajdhani font-bold text-lg text-foreground tracking-wide uppercase">Alertas do Comando</h2>
                {alerts.length > 0 && (
                  <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-rajdhani font-bold rounded-full">{alerts.length}</span>
                )}
              </div>
              {alerts.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-8 text-center">
                  <Bell size={32} className="mx-auto mb-3 text-muted-foreground opacity-40" />
                  <p className="text-muted-foreground font-inter text-sm">Sem alertas activos.</p>
                </div>
              ) : (
                alerts.map(alert => (
                  <div key={alert.id} className={`rounded-lg border p-5 ${priorityColor[alert.priority]}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={16} />
                        <span className="font-rajdhani font-bold text-sm tracking-wide uppercase">{alert.title}</span>
                      </div>
                      <span className="text-xs font-rajdhani font-semibold uppercase tracking-wider opacity-70 flex-shrink-0">{alert.priority}</span>
                    </div>
                    <p className="text-sm font-inter mt-2 opacity-80 leading-relaxed">{alert.message}</p>
                    <p className="text-xs opacity-50 font-inter mt-2">
                      {format(new Date(alert.created_date), "dd/MM/yyyy 'às' HH:mm")}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <Calendar size={18} className="text-primary" />
                <h2 className="font-rajdhani font-bold text-lg text-foreground tracking-wide uppercase">Agenda</h2>
              </div>
              <div className="space-y-3">
                {events.length === 0 ? (
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <Calendar size={28} className="mx-auto mb-2 text-muted-foreground opacity-40" />
                    <p className="text-muted-foreground font-inter text-xs">Sem eventos próximos.</p>
                  </div>
                ) : (
                  events.slice(0, 8).map(ev => (
                    <div key={ev.id} className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-colors">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${eventTypeColor[ev.event_type] || 'bg-muted text-muted-foreground'}`}>
                          {ev.event_type}
                        </span>
                        {ev.event_time && (
                          <span className="text-xs text-muted-foreground font-inter flex items-center gap-1">
                            <Clock size={10} />
                            {ev.event_time}
                          </span>
                        )}
                      </div>
                      <p className="font-rajdhani font-semibold text-sm text-foreground">{ev.title}</p>
                      <p className="text-xs text-primary font-inter mt-1">
                        {format(new Date(ev.event_date + 'T12:00:00'), "dd 'de' MMM", { locale: ptBR })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}