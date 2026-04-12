import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import { base44 } from '@/api/base44Client';
import {
  Shield, Home, Users, FileText, BookOpen,
  GraduationCap, Settings, Menu, X, ChevronRight,
  Bell, LogOut, Target, Radio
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
  const { currentUser } = useAuth();

  const isLoggedIn = !!currentUser;
  const isAdmin = currentUser?.role === 'admin';

  const handleLogout = () => base44.auth.logout('/');

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      onClick={() => setSidebarOpen(false)}
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 group font-rajdhani font-medium text-sm tracking-wider uppercase',
        location.pathname === item.path
          ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(212,175,55,0.3)]'
          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground'
      )}
    >
      <item.icon size={18} />
      <span>{item.label}</span>
      {location.pathname === item.path && <ChevronRight size={14} className="ml-auto" />}
    </Link>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
            <Shield size={22} className="text-primary-foreground" />
          </div>
          <div>
            <div className="font-rajdhani font-bold text-lg text-foreground tracking-widest uppercase">COE</div>
            <div className="text-xs text-muted-foreground font-inter tracking-wider">PMESP • FiveM</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="mb-4">
          <p className="text-xs text-muted-foreground font-inter uppercase tracking-widest px-4 mb-2">Portal</p>
          {publicNav.map(item => <NavLink key={item.path} item={item} />)}
        </div>

        {isLoggedIn && (
          <div className="mb-4 border-t border-sidebar-border pt-4">
            <p className="text-xs text-muted-foreground font-inter uppercase tracking-widest px-4 mb-2">Área Restrita</p>
            {internalNav.map(item => <NavLink key={item.path} item={item} />)}
          </div>
        )}

        {isAdmin && (
          <div className="border-t border-sidebar-border pt-4">
            <p className="text-xs text-muted-foreground font-inter uppercase tracking-widest px-4 mb-2">Comando</p>
            {adminNav.map(item => <NavLink key={item.path} item={item} />)}
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        {isLoggedIn ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                <span className="text-primary text-xs font-bold font-rajdhani">
                  {currentUser?.full_name?.charAt(0) || 'O'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate font-rajdhani">{currentUser?.full_name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentUser?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground hover:text-destructive transition-colors font-inter rounded-md hover:bg-destructive/10"
            >
              <LogOut size={14} />
              <span>Sair</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() => base44.auth.redirectToLogin()}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs font-rajdhani font-semibold tracking-wider uppercase hover:bg-primary/90 transition-all"
          >
            <Radio size={14} />
            Acesso Restrito
          </button>
        )}
        <p className="text-center text-xs text-muted-foreground mt-3 font-inter italic">
          "Pelo nome, pela glória!"
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden font-inter">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-sidebar border-r border-sidebar-border flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile */}
      <aside className={cn(
        'fixed left-0 top-0 h-full w-72 bg-sidebar border-r border-sidebar-border z-30 transition-transform duration-300 lg:hidden flex flex-col',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <X size={20} />
        </button>
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4 bg-card flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-muted-foreground hover:text-foreground"
          >
            <Menu size={22} />
          </button>
          <div className="lg:hidden flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <span className="font-rajdhani font-bold tracking-widest text-sm uppercase">COE-PMESP</span>
          </div>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">
                <Bell size={18} />
              </Link>
            )}
            {!isLoggedIn && (
              <button
                onClick={() => base44.auth.redirectToLogin()}
                className="px-4 py-1.5 border border-primary text-primary text-xs font-rajdhani font-semibold tracking-wider uppercase rounded hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Login
              </button>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}