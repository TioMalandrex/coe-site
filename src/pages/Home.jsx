import { Link } from 'react-router-dom';
import { Shield, Target, Users, ChevronRight, Star, Crosshair, Radio } from 'lucide-react';

const courses = [
  { icon: Crosshair, title: 'Atirador de Precisão', desc: 'Engajamento de alvos a longa distância, posicionamento e sigilo.', level: 'Avançado' },
  { icon: Shield, title: 'Operações de Entrada', desc: 'Técnicas de CQB, varredura de ambientes e controle de reféns.', level: 'Intermediário' },
  { icon: Radio, title: 'Comunicações Táticas', desc: 'Código Q, protocolos de rádio e gestão de comunicação sob pressão.', level: 'Básico' },
  { icon: Target, title: 'Liderança Operacional', desc: 'Comando em campo, gestão de equipa e tomada de decisão.', level: 'Comando' },
];

const levelColor = { 'Básico': 'text-green-400', 'Intermediário': 'text-yellow-400', 'Avançado': 'text-orange-400', 'Comando': 'text-red-400' };

export default function Home() {
  return (
    <div className="min-h-full bg-background">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521791055366-0d553872952f?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-primary/40 rounded-full text-primary text-xs font-rajdhani tracking-widest uppercase mb-8 bg-primary/5">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Batalhão Virtual • FiveM • PMESP
          </div>

          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-primary/10 border-2 border-primary rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.3)]">
              <Shield size={40} className="text-primary" />
            </div>
          </div>

          <h1 className="font-rajdhani font-bold text-5xl md:text-7xl text-foreground tracking-widest uppercase mb-4 leading-none">
            COE
          </h1>
          <h2 className="font-rajdhani font-semibold text-xl md:text-2xl text-primary tracking-[0.3em] uppercase mb-6">
            Comando de Operações Especiais
          </h2>
          <p className="font-inter text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Unidade de elite da Polícia Militar do Estado de São Paulo no universo virtual do FiveM. 
            Formamos operadores de excelência para missões de alta complexidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/recruitment"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]"
            >
              <Target size={16} />
              Alistar-se
            </Link>
            <Link
              to="/officers"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-border text-foreground font-rajdhani font-semibold text-sm tracking-widest uppercase rounded hover:border-primary hover:text-primary transition-all"
            >
              <Users size={16} />
              Quadro de Oficiais
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-3">Nossa História</p>
            <h3 className="font-rajdhani font-bold text-3xl md:text-4xl text-foreground tracking-wide mb-6 leading-tight">
              Forjados para a<br />
              <span className="text-primary">Excelência Operacional</span>
            </h3>
            <div className="space-y-4 text-muted-foreground font-inter text-sm leading-relaxed">
              <p>
                O Comando de Operações Especiais da PMESP foi fundado com um único propósito: 
                criar a unidade de elite mais treinada e disciplinada do universo FiveM.
              </p>
              <p>
                Baseados nos protocolos reais do COE, nossos operadores passam por rigoroso 
                processo de seleção e treinamento contínuo, dominando técnicas de CQB, 
                operações noturnas e gestão de crises.
              </p>
              <p>
                Cada missão é planeada com precisão militar, cada operador é um profissional 
                comprometido com o realismo e a excelência tática.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Operadores Ativos', value: '24+' },
              { label: 'Missões Concluídas', value: '180+' },
              { label: 'Taxa de Sucesso', value: '94%' },
              { label: 'Anos de Operação', value: '3' },
            ].map((stat) => (
              <div key={stat.label} className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/40 transition-colors">
                <div className="font-rajdhani font-bold text-4xl text-primary mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-inter uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="px-6 py-20 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-rajdhani text-sm tracking-widest uppercase mb-3">Academia Militar</p>
            <h3 className="font-rajdhani font-bold text-3xl md:text-4xl text-foreground tracking-wide">
              Cursos de Especialização
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((c) => (
              <div key={c.title} className="bg-background border border-border rounded-lg p-6 hover:border-primary/40 transition-all group hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <c.icon size={24} className="text-primary" />
                </div>
                <div className={`text-xs font-rajdhani font-semibold tracking-widest uppercase mb-2 ${levelColor[c.level]}`}>{c.level}</div>
                <h4 className="font-rajdhani font-bold text-base text-foreground mb-2 tracking-wide">{c.title}</h4>
                <p className="text-xs text-muted-foreground font-inter leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-primary/10 border border-primary/40 rounded-full flex items-center justify-center mx-auto mb-6">
            <Star size={28} className="text-primary" />
          </div>
          <h3 className="font-rajdhani font-bold text-3xl text-foreground tracking-wide mb-4">
            Pronto para Servir?
          </h3>
          <p className="text-muted-foreground font-inter text-sm mb-8">
            O COE seleciona apenas os melhores. Se tens o perfil, a dedicação e a vontade de fazer parte da elite, submete a tua candidatura.
          </p>
          <Link
            to="/recruitment"
            className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-rajdhani font-bold text-sm tracking-widest uppercase rounded hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Iniciar Processo de Seleção
            <ChevronRight size={16} />
          </Link>
          <p className="mt-6 text-xs text-muted-foreground font-inter italic">"Pelo nome, pela glória!"</p>
        </div>
      </section>
    </div>
  );
}