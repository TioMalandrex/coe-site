import { Link } from 'react-router-dom';
import { Shield, Target, Users, ChevronRight, Crosshair, Radio, BookOpen } from 'lucide-react';

const courses = [
  { icon: Crosshair, title: 'Atirador de Precisão', desc: 'Engajamento de alvos a longa distância, posicionamento e camuflagem.' },
  { icon: Shield, title: 'Operações de Entrada', desc: 'Técnicas de CQB, varredura de ambientes e controle de reféns.' },
  { icon: Radio, title: 'Comunicações Táticas', desc: 'Código Q, protocolos de rádio e gestão de comunicação sob pressão.' },
  { icon: BookOpen, title: 'Doutrina e Liderança', desc: 'Comando em campo, gestão de equipa e tomada de decisão crítica.' },
];

export default function Home() {
  return (
    <div className="min-h-full bg-background font-inter">

      {/* HERO — fullscreen photo com texto sobreposto, estilo do site referência */}
      <section className="relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/edec6b02d_generated_image.png')" }}
        />
        {/* Overlay escuro à esquerda para o texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

        {/* Linha tática no topo */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />

        <div className="relative z-10 px-8 py-20 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-oswald text-xs tracking-[0.3em] uppercase">Força de Elite • São Paulo</span>
          </div>

          <h1 className="font-oswald font-bold text-5xl md:text-7xl text-white tracking-wider uppercase leading-none mb-4">
            Bem-vindo ao<br />
            <span className="text-primary">COE</span>
          </h1>
          <h2 className="font-oswald text-xl md:text-2xl text-white/80 tracking-widest uppercase mb-2">
            Comandos e Operações Especiais
          </h2>
          <h3 className="font-oswald text-base text-primary tracking-[0.15em] uppercase mb-6">
            A Força de Elite da Polícia Militar Paulista
          </h3>

          <div className="h-0.5 w-16 bg-primary mb-6" />

          <p className="font-inter text-white/70 text-base md:text-lg mb-4 leading-relaxed max-w-xl">
            Este portal é a sua central de aprendizado e operações. Aqui você encontrará informações importantes sobre doutrina, tática e procedimentos do COE.
          </p>
          <p className="font-inter text-white/50 text-sm mb-10 leading-relaxed max-w-lg">
            Venha aprender tudo sobre o Comando de Operações Especiais e torne-se um operador de elite em nosso servidor FiveM.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/recruitment"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-oswald font-semibold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all"
            >
              <Target size={16} />
              Alistar-se
            </Link>
            <Link
              to="/officers"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-white/30 text-white font-oswald font-semibold text-sm tracking-widest uppercase hover:border-primary hover:text-primary transition-all"
            >
              <Users size={16} />
              Quadro de Oficiais
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION: Sobre o COE */}
      <section className="relative py-20 px-8 bg-card border-t-2 border-primary">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-primary" />
              <span className="font-oswald font-bold text-xl text-foreground tracking-widest uppercase">Sobre o COE</span>
            </div>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-72 overflow-hidden">
                <img
                  src="https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/ad8ff7c7b_generated_image.png"
                  alt="Operadores COE"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-px w-6 bg-primary" />
                <span className="text-primary font-oswald text-xs tracking-[0.25em] uppercase">Missão e Propósito</span>
              </div>
              <p className="font-oswald text-2xl text-foreground leading-tight mb-4">
                "Os Comandos e Operações Especiais existem para atuar onde outros não chegam — com precisão, disciplina e preparo absoluto."
              </p>
              <p className="font-inter text-muted-foreground text-sm leading-relaxed mb-4">
                Criado em 1970, o COE é a unidade de operações especiais da Polícia Militar do Estado de São Paulo. Seleto, sigiloso e altamente treinado — atua nas missões de maior complexidade e risco do estado.
              </p>
              <ul className="space-y-2 mb-6">
                {['Doutrina e Procedimentos Operacionais', 'Táticas de Combate em Ambiente Urbano', 'Gestão de Crises e Reféns'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground font-inter">
                    <div className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/library" className="inline-flex items-center gap-2 text-sm text-primary font-oswald font-semibold tracking-widest uppercase hover:text-primary/80 transition-colors">
                Ver Todos os Materiais <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Stats — faixa escura */}
      <section className="bg-primary py-10 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '24+', label: 'Operadores Ativos' },
            { value: '180+', label: 'Missões Concluídas' },
            { value: '94%', label: 'Taxa de Sucesso' },
            { value: '3', label: 'Anos de Operação' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="font-oswald font-bold text-4xl text-primary-foreground">{stat.value}</div>
              <div className="text-xs text-primary-foreground/70 font-oswald uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: Cursos */}
      <section className="py-20 px-8 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-3">
              <GraduationCapIcon size={20} className="text-primary" />
              <span className="font-oswald font-bold text-xl text-foreground tracking-widest uppercase">Cursos de Especialização</span>
            </div>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.map((c) => (
              <div key={c.title} className="flex gap-4 p-5 bg-card border border-border hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors">
                  <c.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-oswald font-semibold text-base text-foreground tracking-wide uppercase mb-1">{c.title}</h4>
                  <p className="text-xs text-muted-foreground font-inter leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Segunda imagem grande — igual ao site referência */}
      <section className="relative h-80 overflow-hidden">
        <img
          src="https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/f3ddcdbfe_generated_image.png"
          alt="Operação"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent flex items-center px-8">
          <div className="max-w-lg">
            <p className="font-oswald font-bold text-2xl md:text-3xl text-foreground leading-tight mb-4">
              "No COE-PMESP, acreditamos que <span className="text-primary">excelência</span> é o padrão mínimo aceitável."
            </p>
            <p className="text-muted-foreground font-inter text-sm mb-6 leading-relaxed">
              Nosso objetivo é proporcionar um treinamento completo e realista para os operadores do servidor FiveM.
            </p>
            <Link
              to="/recruitment"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-oswald font-semibold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all"
            >
              Recrutamento <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 px-8 text-center">
        <Shield size={28} className="text-primary mx-auto mb-3" />
        <p className="font-oswald font-bold text-lg text-foreground tracking-widest uppercase mb-1">COE</p>
        <p className="text-xs text-muted-foreground font-inter italic">"Pelo nome, pela glória!"</p>
        <div className="flex justify-center gap-6 mt-4">
          <Link to="/officers" className="text-xs text-muted-foreground hover:text-primary font-oswald uppercase tracking-wider transition-colors">Oficiais</Link>
          <Link to="/recruitment" className="text-xs text-muted-foreground hover:text-primary font-oswald uppercase tracking-wider transition-colors">Recrutamento</Link>
          <Link to="/library" className="text-xs text-muted-foreground hover:text-primary font-oswald uppercase tracking-wider transition-colors">Biblioteca</Link>
        </div>
      </footer>
    </div>
  );
}

// Helper local icon
function GraduationCapIcon({ size, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}