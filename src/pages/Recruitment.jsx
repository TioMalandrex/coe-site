import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Target, CheckCircle, AlertCircle } from 'lucide-react';

export default function Recruitment() {
  const [form, setForm] = useState({
    name: '', age: '', discord_link: '', city_time: '', motivation: '', availability: ''
  });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await base44.entities.RecruitmentApplication.create({
        ...form,
        age: parseInt(form.age),
        status: 'Pendente'
      });
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'error') {
    return (
      <div className="min-h-full bg-background flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-destructive/10 border border-destructive/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={40} className="text-destructive" />
          </div>
          <h2 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide mb-4">Erro ao Enviar</h2>
          <p className="text-muted-foreground font-inter text-sm leading-relaxed mb-8">
            Ocorreu um erro ao enviar a sua candidatura. Por favor tenta novamente.
          </p>
          <button onClick={() => setStatus(null)} className="px-6 py-3 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all">
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-full bg-background flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h2 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide mb-4">Candidatura Enviada!</h2>
          <p className="text-muted-foreground font-inter text-sm leading-relaxed mb-8">
            A sua candidatura foi recebida com sucesso. O Comando irá analisá-la e entrará em contacto através do Discord.
          </p>
          <p className="text-primary font-rajdhani font-semibold tracking-widest text-sm uppercase italic">"Pelo nome, pela glória!"</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-background px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary/10 border border-primary/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target size={32} className="text-primary" />
          </div>
          <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-3">COE — Força de Elite</p>
          <h1 className="font-rajdhani font-bold text-4xl text-foreground tracking-wide mb-3">Processo de Seleção</h1>
          <p className="text-muted-foreground font-inter text-sm">
            Preenche o formulário com rigor e honestidade. O Comando analisa cada candidatura individualmente.
          </p>
          <div className="mt-4 p-3 bg-primary/10 border border-primary/30 rounded text-xs text-primary font-inter">
            ⚠️ Apenas candidatos com seriedade serão considerados. Dados falsos resultam em eliminação imediata.
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field label="Nome Completo" name="name" value={form.name} onChange={handleChange} placeholder="Teu nome completo" required />
            <Field label="Idade" name="age" type="number" value={form.age} onChange={handleChange} placeholder="Ex: 18" required />
          </div>
          <Field label="Link do Discord" name="discord_link" value={form.discord_link} onChange={handleChange} placeholder="discord.gg/... ou User#0000" required />
          <Field label="Tempo de Cidade (FiveM)" name="city_time" value={form.city_time} onChange={handleChange} placeholder="Ex: 6 meses, 1 ano..." />
          <TextareaField label="Motivação" name="motivation" value={form.motivation} onChange={handleChange} placeholder="Por que queres fazer parte do COE?" required rows={4} />
          <TextareaField label="Disponibilidade" name="availability" value={form.availability} onChange={handleChange} placeholder="Dias e horários disponíveis para treinos e operações..." required rows={3} />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
          >
            {loading ? 'A enviar...' : 'Submeter Candidatura'}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="block text-xs font-rajdhani font-semibold text-muted-foreground uppercase tracking-widest mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-background border border-border rounded px-4 py-3 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors"
      />
    </div>
  );
}

function TextareaField({ label, name, value, onChange, placeholder, required, rows = 3 }) {
  return (
    <div>
      <label className="block text-xs font-rajdhani font-semibold text-muted-foreground uppercase tracking-widest mb-2">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="w-full bg-background border border-border rounded px-4 py-3 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
      />
    </div>
  );
}