import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { useAppAuth } from '@/lib/AppAuthContext';
import { GraduationCap, Clock, CheckCircle, XCircle, ChevronRight, BookOpen } from 'lucide-react';
import ExamView from '../components/ExamView';

const categoryColor = {
  'Doutrina': 'text-yellow-400 bg-yellow-400/10',
  'Código Q': 'text-blue-400 bg-blue-400/10',
  'Tática': 'text-red-400 bg-red-400/10',
  'Médico de Combate': 'text-green-400 bg-green-400/10',
  'Armamento': 'text-orange-400 bg-orange-400/10',
  'Liderança': 'text-purple-400 bg-purple-400/10',
};

export default function Academy() {
  const { currentUser, loading: authLoading } = useAppAuth();
  const navigate = useNavigate();
  const userKey = currentUser?.username || currentUser?.id || '';

  useEffect(() => {
    if (!authLoading && !currentUser) navigate('/acesso');
  }, [authLoading, currentUser]);
  const [exams, setExams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeExam, setActiveExam] = useState(null);
  const [activeTab, setActiveTab] = useState('available');

  useEffect(() => {
    Promise.all([
      base44.entities.Exam.filter({ is_active: true }, 'title', 50),
      base44.entities.ExamSubmission.filter({ official_email: userKey }, '-created_date', 50),
    ]).then(([e, s]) => {
      setExams(e);
      setSubmissions(s);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [currentUser]);

  const getSubmission = (examId) => submissions.find(s => s.exam_id === examId);

  const resultIcon = { 'Apto': CheckCircle, 'Inapto': XCircle, 'Pendente Correção': Clock };
  const resultColor = { 'Apto': 'text-green-400', 'Inapto': 'text-red-400', 'Pendente Correção': 'text-yellow-400' };

  if (activeExam) {
    return <ExamView exam={activeExam} onBack={() => {
      setActiveExam(null);
      setLoading(true);
      base44.entities.ExamSubmission.filter({ official_email: userKey }, '-created_date', 50)
        .then(s => { setSubmissions(s); setLoading(false); })
        .catch(() => setLoading(false));
    }} userEmail={currentUser?.username} />;
  }

  return (
    <div className="min-h-full bg-background px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-2">Área Restrita</p>
          <h1 className="font-rajdhani font-bold text-4xl text-foreground tracking-wide mb-2">Academia Militar</h1>
          <p className="text-muted-foreground font-inter text-sm">Exames e avaliações para progressão na carreira.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {[['available', 'Exames Disponíveis'], ['history', 'Histórico']].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded text-xs font-rajdhani font-bold tracking-wider uppercase transition-all ${activeTab === key ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-primary/40'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : activeTab === 'available' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exams.length === 0 ? (
              <div className="col-span-2 text-center py-20 text-muted-foreground font-inter">
                <GraduationCap size={48} className="mx-auto mb-4 opacity-30" />
                <p>Sem exames disponíveis.</p>
              </div>
            ) : exams.map(exam => {
              const sub = getSubmission(exam.id);
              return (
                <div key={exam.id} className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${categoryColor[exam.category]}`}>
                      {exam.category}
                    </span>
                    {exam.time_limit_minutes && (
                      <span className="text-xs text-muted-foreground font-inter flex items-center gap-1">
                        <Clock size={10} />
                        {exam.time_limit_minutes} min
                      </span>
                    )}
                  </div>
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <BookOpen size={20} className="text-primary" />
                  </div>
                  <h3 className="font-rajdhani font-bold text-lg text-foreground tracking-wide mb-1">{exam.title}</h3>
                  {exam.description && <p className="text-xs text-muted-foreground font-inter mb-4 line-clamp-2">{exam.description}</p>}
                  {exam.passing_score && <p className="text-xs text-muted-foreground font-inter mb-4">Pontuação mínima: <span className="text-primary">{exam.passing_score}%</span></p>}
                  {sub ? (
                    <div className={`flex items-center gap-2 text-sm font-rajdhani font-semibold ${resultColor[sub.result]}`}>
                      {(() => { const Icon = resultIcon[sub.result]; return <Icon size={16} />; })()}
                      {sub.result}
                      {sub.score !== undefined && <span className="text-xs font-inter">— {sub.score}%</span>}
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveExam(exam)}
                      className="flex items-center gap-2 text-sm text-primary font-rajdhani font-semibold tracking-wider uppercase hover:text-primary/80 transition-colors"
                    >
                      Iniciar Exame <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground font-inter">
                <GraduationCap size={48} className="mx-auto mb-4 opacity-30" />
                <p>Sem provas no histórico.</p>
              </div>
            ) : submissions.map(sub => {
              const exam = exams.find(e => e.id === sub.exam_id);
              const Icon = resultIcon[sub.result];
              return (
                <div key={sub.id} className="bg-card border border-border rounded-lg p-5 flex items-center justify-between">
                  <div>
                    <p className="font-rajdhani font-bold text-base text-foreground">{exam?.title || 'Exame'}</p>
                    <p className="text-xs text-muted-foreground font-inter mt-0.5">
                      {new Date(sub.created_date).toLocaleDateString('pt-PT')}
                    </p>
                    {sub.instructor_feedback && (
                      <p className="text-xs text-muted-foreground font-inter mt-2 italic">"{sub.instructor_feedback}"</p>
                    )}
                  </div>
                  <div className={`flex items-center gap-2 font-rajdhani font-bold text-sm ${resultColor[sub.result]}`}>
                    <Icon size={18} />
                    <div className="text-right">
                      <div>{sub.result}</div>
                      {sub.score !== undefined && <div className="text-xs font-inter">{sub.score}%</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}