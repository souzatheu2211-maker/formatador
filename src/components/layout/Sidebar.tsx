import React from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  GraduationCap,
  User,
  X,
  BookOpen,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeTab: 'dashboard' | 'trabalhos' | 'modelos' | 'perfil';
  setActiveTab: (tab: 'dashboard' | 'trabalhos' | 'modelos' | 'perfil') => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  currentUser: any;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  currentUser,
  onLogout,
}) => {
  const userInitial = currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'E';
  const userName = currentUser?.email ? currentUser.email.split('@')[0] : 'Estudante';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'trabalhos', label: 'Meus Trabalhos', icon: FolderOpen },
    { id: 'modelos', label: 'Modelos Prontos (FSSS)', icon: GraduationCap },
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

      {/* Floating Overlay Drawer */}
      <aside className="fixed inset-y-0 left-0 w-72 bg-[#070e1c]/95 backdrop-blur-2xl border-r border-white/15 text-slate-100 flex flex-col justify-between z-50 shadow-2xl animate-slideRight">
        <div>
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <span className="font-extrabold text-sm text-white tracking-tight">Painel Principal</span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white h-8 w-8 rounded-xl bg-white/5 hover:bg-white/10"
              title="Fechar menu"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* User Profile Avatar Card */}
          <div className="p-4 border-b border-white/10 bg-white/5 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-lg">
              {userInitial}
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate capitalize">{userName}</p>
              <p className="text-[11px] text-cyan-400 truncate font-medium">Estudante FSSS</p>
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
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-lg'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => {
              onLogout();
              setIsOpen(false);
            }}
            className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sair da Conta</span>
          </button>
        </div>
      </aside>
    </>
  );
};