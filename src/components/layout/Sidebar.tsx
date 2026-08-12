import React from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  GraduationCap,
  User,
  X,
  BookOpen,
  LogOut,
  ChevronRight,
  ShieldAlert,
  Building2,
  HelpCircle,
  Award,
  BookMarked
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeTab: 'dashboard' | 'trabalhos' | 'modelos' | 'cetass' | 'fatec' | 'fsaa' | 'adm' | 'perfil' | 'tutorial';
  setActiveTab: (tab: 'dashboard' | 'trabalhos' | 'modelos' | 'cetass' | 'fatec' | 'fsaa' | 'adm' | 'perfil' | 'tutorial') => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  currentUser: any;
  onLogout: () => void;
  avatarUrl?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  currentUser,
  onLogout,
  avatarUrl = '',
}) => {
  const userNickname = currentUser?.nickname || currentUser?.email?.split('@')[0] || 'Estudante';
  const userInitial = userNickname ? userNickname.charAt(0).toUpperCase() : 'E';
  const isAdmin = currentUser?.email?.toLowerCase() === 'theu@app.com' || currentUser?.is_admin;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'trabalhos', label: 'Meus Trabalhos', icon: FolderOpen },
    { id: 'modelos', label: 'Modelos FSSS', icon: GraduationCap },
    { id: 'cetass', label: 'Modelos CETASS', icon: Building2 },
    { id: 'fatec', label: 'Modelos FATEC', icon: Award },
    { id: 'fsaa', label: 'Modelos FSAA', icon: BookMarked },
    { id: 'tutorial', label: 'Tutorial Passo a Passo', icon: HelpCircle },
    { id: 'perfil', label: 'Meu Perfil', icon: User },
  ] as const;

  if (!isOpen) return null;

  return (
    <>
      {/* Semi-transparent Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity animate-fadeIn"
      />

      {/* Floating Glass Overlay Drawer */}
      <aside className="fixed inset-y-0 left-0 w-72 bg-[#070e1c]/85 backdrop-blur-2xl border-r border-white/20 text-slate-100 flex flex-col justify-between z-50 shadow-2xl animate-slideRight">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <span className="font-black text-sm text-white tracking-tight uppercase">Menu Principal</span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white h-8 w-8 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10"
              title="Fechar menu"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* User Profile Avatar Card in Sidebar */}
          <div className="p-4 border-b border-white/10 bg-white/10 flex items-center space-x-3">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Foto de perfil" className="w-11 h-11 rounded-2xl object-cover border-2 border-cyan-400 shrink-0 shadow-lg" />
            ) : (
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white font-black text-base flex items-center justify-center shrink-0 shadow-lg border border-white/20">
                {userInitial}
              </div>
            )}
            <div className="truncate">
              <div className="flex items-center space-x-1">
                <p className="text-xs font-black text-white truncate capitalize">{userNickname}</p>
                {isAdmin && (
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[9px] px-1.5 py-0.2 rounded font-bold uppercase">
                    ADM
                  </span>
                )}
              </div>
              <p className="text-[11px] text-cyan-300 truncate font-semibold">{currentUser?.email || 'Estudante'}</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/50 shadow-lg'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              );
            })}

            {/* Admin Exclusive Tab */}
            {isAdmin && (
              <button
                onClick={() => {
                  setActiveTab('adm');
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition-all ${
                  activeTab === 'adm'
                    ? 'bg-amber-500/25 text-amber-300 border border-amber-400/50 shadow-lg'
                    : 'text-amber-200/80 hover:text-amber-200 hover:bg-amber-500/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
                  <span>Painel ADM (Criar Modelos)</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            )}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => {
              onLogout();
              setIsOpen(false);
            }}
            className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-300 hover:text-red-400 hover:bg-red-500/15 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sair da Conta</span>
          </button>
        </div>
      </aside>
    </>
  );
};