import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Users, FileText, GraduationCap, Bell, Calendar, UserCog } from 'lucide-react';
import { useAppAuth } from '@/lib/AppAuthContext';
import AdminUsers from '../components/admin/AdminUsers';
import AdminOfficials from '../components/admin/AdminOfficials';
import AdminExams from '../components/admin/AdminExams';
import AdminDocuments from '../components/admin/AdminDocuments';
import AdminRecruitment from '../components/admin/AdminRecruitment';
import AdminAlerts from '../components/admin/AdminAlerts';
import AdminCalendar from '../components/admin/AdminCalendar';

const tabs = [
  { key: 'officials', label: 'Pessoal', icon: Users, component: AdminOfficials },
  { key: 'users', label: 'Utilizadores', icon: UserCog, component: AdminUsers },
  { key: 'recruitment', label: 'Recrutamento', icon: FileText, component: AdminRecruitment },
  { key: 'exams', label: 'Exames', icon: GraduationCap, component: AdminExams },
  { key: 'documents', label: 'Biblioteca', icon: FileText, component: AdminDocuments },
  { key: 'alerts', label: 'Alertas', icon: Bell, component: AdminAlerts },
  { key: 'calendar', label: 'Agenda', icon: Calendar, component: AdminCalendar },
];

export default function Admin() {
  const { currentUser, loading: authLoading } = useAppAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && (!currentUser || currentUser.role !== 'admin')) navigate('/');
  }, [authLoading, currentUser]);

  const [activeTab, setActiveTab] = useState('officials');
  const ActiveComponent = tabs.find(t => t.key === activeTab)?.component;

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <Settings size={20} className="text-primary" />
            <h1 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide">Painel de Administração</h1>
          </div>
          <p className="text-muted-foreground font-inter text-sm ml-8">Gestão operacional e académica do batalhão.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 flex-wrap mb-8 border-b border-border pb-4">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-rajdhani font-bold tracking-wider uppercase transition-all ${
                activeTab === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  );
}