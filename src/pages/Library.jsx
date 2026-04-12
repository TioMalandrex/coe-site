import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAppAuth } from '@/lib/AppAuthContext';
import { BookOpen, FileText, ExternalLink, Lock, Search } from 'lucide-react';

const categories = ['Todos', 'Manual de Doutrina', 'Código Q', 'Progressão em Favela', 'Resgate de Reféns', 'POP', 'Outro'];

const catColor = {
  'Manual de Doutrina': 'text-yellow-400 bg-yellow-400/10',
  'Código Q': 'text-blue-400 bg-blue-400/10',
  'Progressão em Favela': 'text-red-400 bg-red-400/10',
  'Resgate de Reféns': 'text-orange-400 bg-orange-400/10',
  'POP': 'text-green-400 bg-green-400/10',
  'Outro': 'text-muted-foreground bg-muted',
};

export default function Library() {
  const { currentUser, loading: authLoading } = useAppAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !currentUser) navigate('/acesso');
  }, [authLoading, currentUser]);

  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [search, setSearch] = useState('');

  useEffect(() => {
    base44.entities.Document.filter({ is_active: true }, 'title', 100).then(data => {
      setDocs(data);
      setLoading(false);
    });
  }, []);

  const filtered = docs.filter(d =>
    (activeCategory === 'Todos' || d.category === activeCategory) &&
    (d.title.toLowerCase().includes(search.toLowerCase()) || (d.description || '').toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-full bg-background px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-2">Área Restrita</p>
          <h1 className="font-rajdhani font-bold text-4xl text-foreground tracking-wide mb-2">Biblioteca Tática</h1>
          <p className="text-muted-foreground font-inter text-sm">Materiais doutrinários e procedimentos operacionais padrão.</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Pesquisar documentos..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-card border border-border rounded-lg pl-11 pr-4 py-3 text-sm text-foreground font-inter placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-rajdhani font-semibold tracking-wider uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-inter">
            <FileText size={48} className="mx-auto mb-4 opacity-30" />
            <p>Nenhum documento encontrado.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(doc => (
              <div key={doc.id} className="bg-card border border-border rounded-lg p-5 hover:border-primary/40 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs px-2 py-0.5 rounded font-rajdhani font-semibold ${catColor[doc.category]}`}>
                    {doc.category}
                  </span>
                  {doc.access_level_required !== 'Recruta' && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Lock size={10} />
                      <span className="font-inter">{doc.access_level_required}</span>
                    </div>
                  )}
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <BookOpen size={20} className="text-primary" />
                </div>
                <h3 className="font-rajdhani font-bold text-base text-foreground tracking-wide mb-1">{doc.title}</h3>
                {doc.description && (
                  <p className="text-xs text-muted-foreground font-inter leading-relaxed mb-4 line-clamp-2">{doc.description}</p>
                )}
                {doc.file_url ? (
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-primary font-rajdhani font-semibold tracking-wider uppercase hover:text-primary/80 transition-colors"
                  >
                    <ExternalLink size={12} />
                    Abrir Documento
                  </a>
                ) : (
                  <span className="text-xs text-muted-foreground font-inter">Sem ficheiro anexado</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}