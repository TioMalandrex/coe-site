import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppAuth } from '@/lib/AppAuthContext';
import { Shield, Eye, EyeOff, Lock, User } from 'lucide-react';

export default function Acesso() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, currentUser, loading: authLoading } = useAppAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && currentUser) navigate('/dashboard');
  }, [authLoading, currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/edec6b02d_generated_image.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />

      <div className="relative z-10 w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <img
              src="https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/3fa82e888_generated_image.png"
              alt="COE"
              className="w-full h-full object-contain"
              style={{ mixBlendMode: 'screen' }}
            />
          </div>
          <h1 className="font-oswald font-bold text-2xl text-foreground tracking-[0.2em] uppercase">COE</h1>
          <p className="text-xs text-muted-foreground font-inter tracking-widest mt-1">Área Restrita</p>
          <div className="mt-4 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </div>

        <div className="bg-card border border-border p-8">
          <h2 className="font-oswald font-semibold text-lg text-foreground tracking-widest uppercase mb-6 text-center">
            Acesso ao Sistema
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-oswald uppercase tracking-widest text-muted-foreground mb-2 block">
                Usuário
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="nome.guerra"
                  required
                  className="w-full bg-background border border-border pl-9 pr-4 py-2.5 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-oswald uppercase tracking-widest text-muted-foreground mb-2 block">
                Senha
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-background border border-border pl-9 pr-10 py-2.5 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="bg-destructive/10 border border-destructive/30 px-4 py-2.5 text-xs text-destructive font-inter">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-oswald font-semibold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all disabled:opacity-50 mt-2"
            >
              <Shield size={14} />
              {loading ? 'Verificando...' : 'Entrar'}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs text-muted-foreground hover:text-primary font-oswald uppercase tracking-widest transition-colors">
            ← Voltar ao Portal
          </Link>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 font-inter italic opacity-50">
          "Pelo nome, pela glória!"
        </p>
      </div>
    </div>
  );
}