import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Edit2, Trash2, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

const categories = ['Doutrina', 'Código Q', 'Tática', 'Médico de Combate', 'Armamento', 'Liderança'];
const levels = ['Recruta', 'Operador', 'Instrutor', 'Comando'];
const emptyExam = { title: '', description: '', category: 'Doutrina', access_level_required: 'Recruta', time_limit_minutes: 60, passing_score: 70, is_active: true };
const emptyQ = { question_text: '', question_type: 'Múltipla Escolha', options: ['', '', '', ''], correct_answer: '', points: 10, order: 1 };

export default function AdminExams() {
  const [exams, setExams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyExam);
  const [editing, setEditing] = useState(null);
  const [expandedExam, setExpandedExam] = useState(null);
  const [questions, setQuestions] = useState({});
  const [showQForm, setShowQForm] = useState(null);
  const [qForm, setQForm] = useState(emptyQ);
  const [activeSubTab, setActiveSubTab] = useState('exams');
  const [gradingId, setGradingId] = useState(null);
  const [gradeFeedback, setGradeFeedback] = useState({});

  const load = () => Promise.all([
    base44.entities.Exam.list('title', 100),
    base44.entities.ExamSubmission.list('-created_date', 100),
  ]).then(([e, s]) => { setExams(e); setSubmissions(s); setLoading(false); });

  useEffect(() => { load(); }, []);

  const loadQuestions = async (examId) => {
    if (questions[examId]) return;
    const qs = await base44.entities.ExamQuestion.filter({ exam_id: examId }, 'order', 100);
    setQuestions(p => ({ ...p, [examId]: qs }));
  };

  const toggleExam = (id) => {
    if (expandedExam === id) { setExpandedExam(null); } else { setExpandedExam(id); loadQuestions(id); }
  };

  const handleSaveExam = async () => {
    if (editing) { await base44.entities.Exam.update(editing.id, form); } else { await base44.entities.Exam.create(form); }
    setShowForm(false); setEditing(null); load();
  };

  const handleDeleteExam = async (id) => { if (confirm('Eliminar exame?')) { await base44.entities.Exam.delete(id); load(); } };

  const handleSaveQuestion = async (examId) => {
    const q = { ...qForm, exam_id: examId, options: qForm.question_type === 'Múltipla Escolha' ? qForm.options.filter(Boolean) : [] };
    await base44.entities.ExamQuestion.create(q);
    setQuestions(p => ({ ...p, [examId]: undefined }));
    setShowQForm(null);
    loadQuestions(examId);
  };

  const handleGrade = async (sub) => {
    const fb = gradeFeedback[sub.id] || {};
    await base44.entities.ExamSubmission.update(sub.id, { result: fb.result || sub.result, score: fb.score !== undefined ? Number(fb.score) : sub.score, instructor_feedback: fb.feedback || sub.instructor_feedback });
    setGradingId(null);
    load();
  };

  return (
    <div>
      <div className="flex gap-2 mb-6 border-b border-border pb-4">
        {[['exams', 'Exames'], ['submissions', 'Submissões']].map(([k, l]) => (
          <button key={k} onClick={() => setActiveSubTab(k)}
            className={`px-4 py-2 text-xs font-rajdhani font-bold tracking-widest uppercase rounded transition-all ${activeSubTab === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
            {l}
          </button>
        ))}
      </div>

      {activeSubTab === 'exams' && (
        <>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide">Gestão de Exames</h2>
            <button onClick={() => { setEditing(null); setForm(emptyExam); setShowForm(true); }}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
              <Plus size={14} /> Novo Exame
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
                <div className="sm:col-span-2">
                  <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Descrição</label>
                  <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2}
                    className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors resize-none" />
                </div>
                {[['Categoria', 'category', categories], ['Nível', 'access_level_required', levels]].map(([l, n, opts]) => (
                  <div key={n}>
                    <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{l}</label>
                    <select value={form[n]} onChange={e => setForm(p => ({ ...p, [n]: e.target.value }))}
                      className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                      {opts.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
                <div>
                  <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Tempo (min)</label>
                  <input type="number" value={form.time_limit_minutes} onChange={e => setForm(p => ({ ...p, time_limit_minutes: Number(e.target.value) }))}
                    className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Pontuação Mínima (%)</label>
                  <input type="number" value={form.passing_score} onChange={e => setForm(p => ({ ...p, passing_score: Number(e.target.value) }))}
                    className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={handleSaveExam} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Guardar</button>
                <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground">Cancelar</button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {exams.map(exam => (
              <div key={exam.id} className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-muted/30" onClick={() => toggleExam(exam.id)}>
                  <div>
                    <p className="font-rajdhani font-bold text-foreground">{exam.title}</p>
                    <p className="text-xs text-muted-foreground font-inter">{exam.category} • {exam.access_level_required}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={e => { e.stopPropagation(); setEditing(exam); setForm({ ...exam }); setShowForm(true); }} className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                    <button onClick={e => { e.stopPropagation(); handleDeleteExam(exam.id); }} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                    {expandedExam === exam.id ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                  </div>
                </div>
                {expandedExam === exam.id && (
                  <div className="px-5 pb-5 border-t border-border/50 pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-rajdhani font-bold text-muted-foreground uppercase tracking-widest">Questões</p>
                      <button onClick={() => { setShowQForm(exam.id); setQForm({ ...emptyQ, order: (questions[exam.id]?.length || 0) + 1 }); }}
                        className="flex items-center gap-1 text-xs text-primary font-rajdhani font-semibold hover:text-primary/80 transition-colors">
                        <Plus size={12} /> Adicionar
                      </button>
                    </div>
                    {showQForm === exam.id && (
                      <div className="bg-background border border-border rounded-lg p-4 mb-4 space-y-3">
                        <div>
                          <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Questão</label>
                          <textarea value={qForm.question_text} onChange={e => setQForm(p => ({ ...p, question_text: e.target.value }))} rows={2}
                            className="w-full mt-1 bg-card border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 resize-none transition-colors" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Tipo</label>
                            <select value={qForm.question_type} onChange={e => setQForm(p => ({ ...p, question_type: e.target.value }))}
                              className="w-full mt-1 bg-card border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                              <option>Múltipla Escolha</option>
                              <option>Dissertativa</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Pontos</label>
                            <input type="number" value={qForm.points} onChange={e => setQForm(p => ({ ...p, points: Number(e.target.value) }))}
                              className="w-full mt-1 bg-card border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                          </div>
                        </div>
                        {qForm.question_type === 'Múltipla Escolha' && (
                          <div className="space-y-2">
                            {qForm.options.map((opt, i) => (
                              <div key={i} className="flex gap-2 items-center">
                                <span className="text-xs text-muted-foreground font-rajdhani w-4">{String.fromCharCode(65 + i)}.</span>
                                <input value={opt} onChange={e => { const o = [...qForm.options]; o[i] = e.target.value; setQForm(p => ({ ...p, options: o })); }}
                                  placeholder={`Opção ${String.fromCharCode(65 + i)}`}
                                  className="flex-1 bg-card border border-border rounded px-3 py-1.5 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                                <button onClick={() => setQForm(p => ({ ...p, correct_answer: opt }))}
                                  className={`text-xs transition-colors ${qForm.correct_answer === opt ? 'text-green-400' : 'text-muted-foreground hover:text-green-400'}`}>
                                  <CheckCircle size={14} />
                                </button>
                              </div>
                            ))}
                            <p className="text-xs text-muted-foreground font-inter">Clica no ✓ para marcar a resposta correta</p>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button onClick={() => handleSaveQuestion(exam.id)} className="px-3 py-1.5 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Guardar</button>
                          <button onClick={() => setShowQForm(null)} className="px-3 py-1.5 bg-muted text-muted-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:text-foreground">Cancelar</button>
                        </div>
                      </div>
                    )}
                    <div className="space-y-2">
                      {(questions[exam.id] || []).map((q, i) => (
                        <div key={q.id} className="bg-background border border-border/50 rounded p-3">
                          <p className="text-sm text-foreground font-inter"><span className="text-primary font-rajdhani font-bold mr-2">{i + 1}.</span>{q.question_text}</p>
                          <p className="text-xs text-muted-foreground font-inter mt-1">{q.question_type} • {q.points} pts</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {activeSubTab === 'submissions' && (
        <div>
          <h2 className="font-rajdhani font-bold text-xl text-foreground tracking-wide mb-6">Submissões de Exames</h2>
          <div className="space-y-3">
            {submissions.map(sub => {
              const exam = exams.find(e => e.id === sub.exam_id);
              const isGrading = gradingId === sub.id;
              return (
                <div key={sub.id} className="bg-card border border-border rounded-lg p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-rajdhani font-bold text-foreground">{exam?.title || sub.exam_id}</p>
                      <p className="text-xs text-muted-foreground font-inter">{sub.official_email} • {new Date(sub.created_date).toLocaleDateString('pt-PT')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${sub.result === 'Apto' ? 'text-green-400 bg-green-400/10' : sub.result === 'Inapto' ? 'text-red-400 bg-red-400/10' : 'text-yellow-400 bg-yellow-400/10'}`}>{sub.result}</span>
                      {sub.score !== undefined && <span className="text-xs text-primary font-rajdhani font-bold">{sub.score}%</span>}
                      <button onClick={() => { setGradingId(isGrading ? null : sub.id); setGradeFeedback(p => ({ ...p, [sub.id]: { result: sub.result, score: sub.score, feedback: sub.instructor_feedback || '' } })); }}
                        className="text-xs text-primary font-rajdhani font-semibold hover:text-primary/80 transition-colors">
                        {isGrading ? 'Fechar' : 'Avaliar'}
                      </button>
                    </div>
                  </div>
                  {isGrading && (
                    <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Resultado</label>
                        <select value={gradeFeedback[sub.id]?.result || sub.result} onChange={e => setGradeFeedback(p => ({ ...p, [sub.id]: { ...p[sub.id], result: e.target.value } }))}
                          className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors">
                          <option>Apto</option><option>Inapto</option><option>Pendente Correção</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Nota (%)</label>
                        <input type="number" value={gradeFeedback[sub.id]?.score ?? sub.score ?? ''} onChange={e => setGradeFeedback(p => ({ ...p, [sub.id]: { ...p[sub.id], score: e.target.value } }))}
                          className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">Feedback</label>
                        <input value={gradeFeedback[sub.id]?.feedback || ''} onChange={e => setGradeFeedback(p => ({ ...p, [sub.id]: { ...p[sub.id], feedback: e.target.value } }))}
                          className="w-full mt-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground font-inter focus:outline-none focus:border-primary/60 transition-colors" />
                      </div>
                      <div className="sm:col-span-3">
                        <button onClick={() => handleGrade(sub)} className="px-4 py-2 bg-primary text-primary-foreground font-rajdhani font-bold text-xs tracking-widest uppercase rounded hover:bg-primary/90">Guardar Avaliação</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}