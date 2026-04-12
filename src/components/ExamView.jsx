import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, Send, Clock } from 'lucide-react';

export default function ExamView({ exam, onBack, userEmail }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    base44.entities.ExamQuestion.filter({ exam_id: exam.id }, 'order', 100).then(q => {
      setQuestions(q);
      setLoading(false);
    });
  }, [exam.id]);

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const answersArray = questions.map(q => ({ question_id: q.id, answer: answers[q.id] || '' }));

    // Auto-score multiple choice
    let score = null;
    const mcQuestions = questions.filter(q => q.question_type === 'Múltipla Escolha');
    if (mcQuestions.length > 0 && mcQuestions.every(q => q.correct_answer)) {
      const totalPoints = mcQuestions.reduce((s, q) => s + (q.points || 10), 0);
      const earnedPoints = mcQuestions.reduce((s, q) => {
        return s + (answers[q.id] === q.correct_answer ? (q.points || 10) : 0);
      }, 0);
      score = Math.round((earnedPoints / totalPoints) * 100);
    }

    const hasEssay = questions.some(q => q.question_type === 'Dissertativa');
    const result = hasEssay ? 'Pendente Correção' : (score >= (exam.passing_score || 70) ? 'Apto' : 'Inapto');

    await base44.entities.ExamSubmission.create({
      exam_id: exam.id,
      official_email: userEmail,
      answers: answersArray,
      score,
      result,
      submitted_at: new Date().toISOString(),
    });
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="min-h-full bg-background flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send size={36} className="text-primary" />
          </div>
          <h2 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide mb-4">Exame Submetido!</h2>
          <p className="text-muted-foreground font-inter text-sm mb-8">
            As tuas respostas foram enviadas com sucesso. O instrutor irá avaliar e atribuir o resultado brevemente.
          </p>
          <button onClick={onBack} className="px-6 py-3 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
            Voltar à Academia
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-background px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-inter text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Voltar
        </button>

        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h1 className="font-rajdhani font-bold text-2xl text-foreground tracking-wide mb-2">{exam.title}</h1>
          {exam.description && <p className="text-muted-foreground font-inter text-sm mb-3">{exam.description}</p>}
          <div className="flex items-center gap-4 text-xs text-muted-foreground font-inter">
            {exam.time_limit_minutes && (
              <span className="flex items-center gap-1"><Clock size={12} /> {exam.time_limit_minutes} minutos</span>
            )}
            {exam.passing_score && <span>Mínimo: {exam.passing_score}%</span>}
            <span>{questions.length} questões</span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            {questions.map((q, idx) => (
              <div key={q.id} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <p className="font-rajdhani font-semibold text-base text-foreground flex-1 pr-4">
                    <span className="text-primary mr-2">{idx + 1}.</span> {q.question_text}
                  </p>
                  <span className="text-xs text-muted-foreground font-inter flex-shrink-0">{q.points || 10} pts</span>
                </div>

                {q.question_type === 'Múltipla Escolha' && q.options?.length > 0 ? (
                  <div className="space-y-2">
                    {q.options.map((opt, i) => (
                      <label key={i} className={`flex items-center gap-3 p-3 rounded border cursor-pointer transition-all ${answers[q.id] === opt ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/40 text-foreground'}`}>
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          checked={answers[q.id] === opt}
                          onChange={() => handleAnswer(q.id, opt)}
                          className="sr-only"
                        />
                        <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${answers[q.id] === opt ? 'border-primary' : 'border-muted-foreground'}`}>
                          {answers[q.id] === opt && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </div>
                        <span className="font-inter text-sm">{opt}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={4}
                    placeholder="Escreve a tua resposta..."
                    value={answers[q.id] || ''}
                    onChange={e => handleAnswer(q.id, e.target.value)}
                    className="w-full bg-background border border-border rounded px-4 py-3 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
                  />
                )}
              </div>
            ))}

            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full py-4 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              <Send size={16} />
              {submitting ? 'A submeter...' : 'Submeter Exame'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}