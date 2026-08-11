import React, { useState, useEffect } from 'react';
import {
  Plus,
  FolderOpen,
  FileText,
  User,
  LogOut,
  Download,
  Trash2,
  Edit3,
  GraduationCap,
  Sparkles,
  HeartPulse,
  Scale,
  Calculator,
  Brain,
  Laptop,
  Cog,
  Briefcase,
  CheckCircle2,
  Menu,
  Save,
  Upload,
  Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { exportDocumentToWord } from '@/lib/export/wordExporter';
import { FSSS_TEMPLATES, FsssCourseTemplate } from '@/lib/abnt/fsssTemplates';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { showSuccess, showError } from '@/utils/toast';

interface DashboardPageProps {
  currentUser: any;
  onOpenProject: (project: AbntProject) => void;
  onLogout: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  onOpenProject,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trabalhos' | 'modelos' | 'perfil'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projects, setProjects] = useState<AbntProject[]>([]);

  // Profile Edit State
  const [nickname, setNickname] = useState(
    currentUser?.user_metadata?.nickname || currentUser?.email?.split('@')[0] || 'Estudante'
  );
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    setProjects(getSavedProjects());
  }, []);

  const handleCreateNew = () => {
    const proj = createNewProject('Novo Trabalho Acadêmico');
    onOpenProject(proj);
  };

  const handleOpenTemplate = (template: FsssCourseTemplate) => {
    const newProj = {
      ...template.project,
      id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveActiveProject(newProj);
    setProjects(getSavedProjects());
    onOpenProject(newProj);
    showSuccess(`Modelo ${template.courseName} (FSSS) salvo e aberto com sucesso!`);
  };

  const handleDelete = (id: string) => {
    const updated = deleteProject(id);
    setProjects(updated);
    showSuccess('Trabalho removido.');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setAvatarUrl(url);
        showSuccess('Foto de perfil atualizada!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    showSuccess('Perfil atualizado com sucesso!');
  };

  const renderCourseIcon = (id: string) => {
    switch (id) {
      case 'enfermagem':
        return <HeartPulse className="w-5 h-5 text-red-400" />;
      case 'direito':
        return <Scale className="w-5 h-5 text-amber-400" />;
      case 'contabeis':
        return <Calculator className="w-5 h-5 text-emerald-400" />;
      case 'pedagogia':
        return <GraduationCap className="w-5 h-5 text-pink-400" />;
      case 'psicologia':
        return <Brain className="w-5 h-5 text-purple-400" />;
      case 'si':
        return <Laptop className="w-5 h-5 text-cyan-400" />;
      case 'eng-producao':
        return <Cog className="w-5 h-5 text-blue-400" />;
      case 'administracao':
        return <Briefcase className="w-5 h-5 text-indigo-400" />;
      default:
        return <GraduationCap className="w-5 h-5 text-cyan-400" />;
    }
  };

  const userInitial = nickname ? nickname.charAt(0).toUpperCase() : 'E';

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      <div className="absolute inset-0 bg-[#050b14]/80 backdrop-blur-[2px] pointer-events-none" />

      {/* Sliding Sidebar Overlay Drawer */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        currentUser={{ ...currentUser, email: currentUser?.email, nickname }}
        onLogout={onLogout}
      />

      {/* Top Header Bar */}
      <header className="bg-[#081224]/85 backdrop-blur-2xl border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-2.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(true)}
            className="text-white hover:bg-white/10 h-8 w-8 rounded-xl bg-white/5 border border-white/10 shrink-0"
            title="Menu"
          >
            <Menu className="w-4 h-4" />
          </Button>

          <div className="flex items-center space-x-2 truncate">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-cyan-400 shrink-0" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-cyan-600 text-white font-black text-xs flex items-center justify-center shadow-md shrink-0">
                {userInitial}
              </div>
            )}
            <div className="truncate">
              <h1 className="text-xs font-bold text-white truncate capitalize">
                {nickname}
              </h1>
              <p className="text-[10px] text-cyan-400 truncate">
                Formatador
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleCreateNew}
          size="sm"
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-2.5 rounded-xl shrink-0"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          + Trabalho
        </Button>
      </header>

      {/* Main Tab Contents */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-3 sm:p-6 space-y-5 z-10">
        
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-[#0a152a]/85 backdrop-blur-2xl border border-white/15 p-5 rounded-3xl shadow-2xl space-y-3">
              <div className="inline-flex items-center space-x-2 bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 px-3 py-0.5 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bem-vindo</span>
              </div>

              <h2 className="text-lg sm:text-2xl font-black text-white capitalize">
                Olá, {nickname}!
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Escolha um dos modelos oficiais da FSSS ou crie do zero para preencher e exportar em Word ou PDF.
              </p>

              <div className="pt-1 flex flex-wrap gap-2">
                <Button
                  onClick={handleCreateNew}
                  size="sm"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Novo Trabalho
                </Button>

                <Button
                  onClick={() => setActiveTab('modelos')}
                  variant="outline"
                  size="sm"
                  className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-xs h-8 px-3 rounded-xl"
                >
                  <GraduationCap className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                  Modelos FSSS
                </Button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#0a152a]/70 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-base">
                  {projects.length}
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">Trabalhos Salvos</h4>
                  <p className="text-[10px] text-slate-400">No seu painel</p>
                </div>
              </div>

              <div className="bg-[#0a152a]/70 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-base">
                  8
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">Modelos FSSS 2026</h4>
                  <p className="text-[10px] text-slate-400">Com logo e normativas</p>
                </div>
              </div>

              <div className="bg-[#0a152a]/70 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">PDF & Word</h4>
                  <p className="text-[10px] text-slate-400">Prontos para entregar</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MEUS TRABALHOS (MOBILE CARDS + DESKTOP TABLE) */}
        {activeTab === 'trabalhos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-cyan-400" />
                  Meus Trabalhos Salvos
                </h2>
              </div>

              <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl">
                <Plus className="w-3.5 h-3.5 mr-1" />
                Novo
              </Button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-10 bg-[#0a152a]/70 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 space-y-3">
                <FileText className="w-10 h-10 text-slate-500 mx-auto" />
                <p className="text-slate-300 font-medium text-xs">
                  Nenhum trabalho salvo ainda.
                </p>
                <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 text-white text-xs font-bold h-8 px-3 rounded-xl">
                  Criar Trabalho
                </Button>
              </div>
            ) : (
              /* Mobile Card Stack + Desktop Table */
              <div className="space-y-3">
                {/* Mobile Touch Cards */}
                <div className="grid grid-cols-1 gap-3 sm:hidden">
                  {projects.map((proj) => (
                    <div key={proj.id} className="bg-[#0a152a]/85 backdrop-blur-2xl border border-white/15 p-4 rounded-2xl space-y-3 shadow-xl">
                      <div>
                        <span className="bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded text-[10px] font-bold">
                          {proj.academic.workType}
                        </span>
                        <h3 className="font-extrabold text-white text-sm mt-1.5 leading-snug">
                          {proj.academic.title || proj.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {proj.institution.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/10 gap-2">
                        <Button
                          size="sm"
                          onClick={() => onOpenProject(proj)}
                          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl flex-1"
                        >
                          <Edit3 className="w-3.5 h-3.5 mr-1" />
                          Editar
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => exportDocumentToWord(proj)}
                          className="bg-white/10 border-white/20 text-white hover:bg-white/20 text-xs h-8 px-3 rounded-xl"
                        >
                          <Download className="w-3.5 h-3.5 mr-1 text-blue-400" />
                          Word
                        </Button>

                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(proj.id)}
                          className="text-slate-400 hover:text-red-400 h-8 w-8 p-0 rounded-xl bg-white/5"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-xl overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-200">
                    <thead className="bg-slate-900/80 text-cyan-300 font-bold border-b border-white/10 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Título</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3">Instituição</th>
                        <th className="p-3">Atualizado</th>
                        <th className="p-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {projects.map((proj) => (
                        <tr key={proj.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-3 font-bold text-white max-w-xs truncate">
                            {proj.academic.title || proj.title}
                          </td>
                          <td className="p-3">
                            <span className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded text-[10px] font-semibold">
                              {proj.academic.workType}
                            </span>
                          </td>
                          <td className="p-3 text-slate-400 text-[11px] truncate max-w-[120px]">
                            {proj.institution.name}
                          </td>
                          <td className="p-3 text-slate-400 text-[11px]">
                            {new Date(proj.updatedAt).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="p-3 text-right space-x-1 shrink-0">
                            <Button
                              size="sm"
                              onClick={() => onOpenProject(proj)}
                              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] h-7 px-2.5 rounded-lg"
                            >
                              <Edit3 className="w-3 h-3 mr-1" />
                              Editar
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => exportDocumentToWord(proj)}
                              className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-[11px] h-7 px-2.5 rounded-lg"
                            >
                              <Download className="w-3 h-3 mr-1 text-blue-400" />
                              Word
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(proj.id)}
                              className="text-slate-400 hover:text-red-400 h-7 w-7 p-0 rounded-lg"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MODELOS PRONTOS FSSS */}
        {activeTab === 'modelos' && (
          <div className="space-y-4">
            <div className="bg-[#0a152a]/85 backdrop-blur-2xl border border-white/15 p-4 sm:p-5 rounded-2xl space-y-2">
              <div className="flex items-center space-x-3">
                <img
                  src="/logo_fsss.png"
                  alt="Logo FSSS"
                  className="h-10 w-auto bg-white p-1 rounded-lg shrink-0"
                />
                <div>
                  <h2 className="text-base font-black text-white">
                    Faculdade Santíssimo Sacramento (FSSS)
                  </h2>
                  <p className="text-[11px] text-cyan-300">
                    Alagoinhas - BA • Modelos 2026
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FSSS_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => handleOpenTemplate(tpl)}
                  className="bg-[#0a1428]/80 backdrop-blur-2xl border border-white/15 hover:border-cyan-500/50 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-lg"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                        {renderCourseIcon(tpl.id)}
                      </div>
                      <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                        2026
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-white text-sm">
                        {tpl.courseName}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        FSSS Alagoinhas-BA
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-cyan-600/90 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-8"
                  >
                    <Save className="w-3.5 h-3.5 mr-1" />
                    Salvar e Usar →
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MEU PERFIL (FOTO & NICKNAME) */}
        {activeTab === 'perfil' && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="bg-[#0a152a]/85 backdrop-blur-2xl border border-white/15 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-5">
              <div className="text-center space-y-3 border-b border-white/10 pb-4">
                
                {/* Photo Upload Avatar */}
                <div className="relative inline-block">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Foto de Perfil" className="w-20 h-20 rounded-full object-cover border-2 border-cyan-400 mx-auto shadow-lg" />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-cyan-600 text-white flex items-center justify-center font-black text-2xl mx-auto shadow-lg border-2 border-white/20">
                      {userInitial}
                    </div>
                  )}

                  <label className="absolute bottom-0 right-0 bg-cyan-500 hover:bg-cyan-400 text-white p-1.5 rounded-full cursor-pointer shadow-md border border-white">
                    <Camera className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarUpload}
                    />
                  </label>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-white capitalize">
                    {nickname}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    {currentUser?.email || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-xs font-bold text-slate-200">
                    Seu Apelido / Nome no App
                  </Label>
                  <Input
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="bg-slate-900/80 border-white/15 text-white text-xs rounded-xl h-9"
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-xs font-bold text-slate-400">
                    Seu E-mail (Não alterável)
                  </Label>
                  <Input
                    value={currentUser?.email || ''}
                    disabled
                    className="bg-slate-900/40 border-white/10 text-slate-400 text-xs rounded-xl h-9 cursor-not-allowed font-mono"
                  />
                </div>

                <Button
                  onClick={handleSaveProfile}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-9 rounded-xl shadow-lg shadow-cyan-500/20"
                >
                  Salvar Perfil
                </Button>
              </div>

              {/* Developer credits block */}
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/10 space-y-0.5 text-center">
                <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest">
                  CRIADO POR MATHEUS SOUZA
                </p>
                <p className="text-[10px] text-slate-300">
                  DESENVOLVEDOR DE SISTEMAS
                </p>
              </div>

              <Button
                onClick={onLogout}
                variant="destructive"
                className="w-full text-xs font-bold h-9 rounded-xl"
              >
                <LogOut className="w-3.5 h-3.5 mr-1.5" />
                Sair da Conta
              </Button>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};