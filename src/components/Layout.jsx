import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAppAuth } from '@/lib/AppAuthContext';
import { base44 } from '@/api/base44Client';
import {
  Shield, Home, Users, FileText, BookOpen,
  GraduationCap, Settings, Menu, X,
  Bell, LogOut, Target, Radio, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const publicNav = [
  { label: 'Início', icon: Home, path: '/' },
  { label: 'Quadro de Oficiais', icon: Users, path: '/officers' },
  { label: 'Recrutamento', icon: Target, path: '/recruitment' },
];

const internalNav = [
  { label: 'Dashboard', icon: Shield, path: '/dashboard' },
  { label: 'Biblioteca Tática', icon: BookOpen, path: '/library' },
  { label: 'Academia Militar', icon: GraduationCap, path: '/academy' },
];

const adminNav = [
  { label: 'Administração', icon: Settings, path: '/admin' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { currentUser, logout } = useAppAuth();

  const isLoggedIn = !!currentUser;
  const isAdmin = currentUser?.role === 'admin';
  const displayName = currentUser?.display_name || currentUser?.username || 'O';

  const handleLogout = () => {
    if (confirm('Tens a certeza que queres sair?')) logout();
  };

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      onClick={() => setSidebarOpen(false)}
      className={cn(
        'flex items-center gap-3 px-5 py-3 transition-all duration-200 font-oswald font-medium text-sm tracking-widest uppercase border-l-2',
        location.pathname === item.path
          ? 'border-l-primary bg-primary/20 text-primary-foreground'
          : 'border-l-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:border-l-primary/50 hover:text-foreground'
      )}
    >
      <item.icon size={16} className="flex-shrink-0" />
      <span>{item.label}</span>
    </Link>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border text-center">
        <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
          <img
            src="https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/3fa82e888_generated_image.png"
            alt="COE Insignia"
            className="w-full h-full object-contain"
            style={{ mixBlendMode: 'screen' }}
          />
        </div>
        <div className="font-oswald font-bold text-xl text-foreground tracking-[0.2em] uppercase">COE</div>
        <div className="text-xs text-muted-foreground font-inter tracking-widest mt-0.5">Força de Elite • FiveM</div>
        <div className="mt-3 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="mb-2">
          <p className="text-xs text-muted-foreground font-oswald uppercase tracking-[0.2em] px-5 py-2">▶ Portal</p>
          {publicNav.map(item => <NavLink key={item.path} item={item} />)}
        </div>

        {isLoggedIn && (
          <div className="mt-4">
            <p className="text-xs text-muted-foreground font-oswald uppercase tracking-[0.2em] px-5 py-2">▶ Área Restrita</p>
            {internalNav.map(item => <NavLink key={item.path} item={item} />)}
          </div>
        )}

        {isAdmin && (
          <div className="mt-4">
            <p className="text-xs text-muted-foreground font-oswald uppercase tracking-[0.2em] px-5 py-2">▶ Comando</p>
            {adminNav.map(item => <NavLink key={item.path} item={item} />)}
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        {isLoggedIn ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2 py-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                <span className="text-primary text-xs font-bold font-oswald">
                  {displayName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground truncate font-oswald">{displayName}</p>
                <p className="text-xs text-muted-foreground truncate font-inter">{currentUser?.username}</p>
              </div>
            </div>
            <Link
              to="/dashboard"
              onClick={() => setSidebarOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-xs font-oswald font-semibold tracking-widest uppercase hover:bg-primary/90 transition-all"
            >
              <Shield size={13} />
              Painel do Oficial
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-5 py-2 text-xs text-muted-foreground hover:text-destructive transition-colors font-oswald uppercase tracking-widest"
            >
              <LogOut size={13} />
              <span>Sair</span>
            </button>
          </div>
        ) : (
          <Link
            to="/acesso"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-xs font-oswald font-semibold tracking-widest uppercase hover:bg-primary/90 transition-all"
          >
            <Radio size={13} />
            Acesso Restrito
          </Link>
        )}
        <p className="text-center text-xs text-muted-foreground mt-3 font-inter italic opacity-70">
          "Pelo nome, pela glória!"
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden font-inter">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/70 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-56 flex-col bg-sidebar border-r border-sidebar-border flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile */}
      <aside className={cn(
        'fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-30 transition-transform duration-300 lg:hidden flex flex-col',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <button onClick={() => setSidebarOpen(false)} aria-label="Fechar menu" className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X size={20} />
        </button>
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar mobile */}
        <header className="h-12 border-b border-border flex items-center justify-between px-4 bg-card flex-shrink-0 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} aria-label="Abrir menu" className="text-muted-foreground hover:text-foreground">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <img src="https://media.base44.com/images/public/69dbd188e17493e050fa8fcb/3fa82e888_generated_image.png" alt="COE" className="w-6 h-6 object-contain" />
            <span className="font-oswald font-bold tracking-widest text-sm uppercase">COE</span>
          </div>
          <div className="w-8" />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}