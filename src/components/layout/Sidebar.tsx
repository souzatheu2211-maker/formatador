import React from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  GraduationCap,
  User,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeTab: 'dashboard' | 'trabalhos' | 'modelos' | 'perfil';
  setActiveTab: (tab: 'dashboard' | 'trabalhos' | 'modelos' | 'perfil') => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  currentUser: any;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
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

  return (
    <aside
      className={`bg-[#070e1c] border-r border-white/10 text-slate-100 flex flex-col justify-between transition-all duration-300 z-40 relative shadow-2xl ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div>
        {/* Toggle Collapse Button */}
        <div className="p-3 border-b border-white/10 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-cyan-600 flex items-center justify-center text-white">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-bold text-xs text-white">Painel</span>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-slate-400 hover:text-white h-7 w-7 rounded-lg mx-auto"
            title={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>

        {/* User Info Avatar Banner */}
        <div className="p-3 border-b border-white/10 bg-white/5 flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md">
            {userInitial}
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate">{userName}</p>
              <p className="text-[10px] text-cyan-400 truncate font-medium">Estudante FSSS</p>
            </div>
          )}
        </div>

        {/* Navigation items */}
        <nav className="p-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                title={item.label}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Logout */}
      <div className="p-2 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          title="Sair da Conta"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Sair</span>}
        </button>
      </div>
    </aside>
  );
};