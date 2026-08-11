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
  LayoutDashboard,
  GraduationCap,
  Sparkles,
  HeartPulse,
  Scale,
  Calculator,
  Brain,
  Laptop,
  Cog,
  Briefcase,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { exportDocumentToWord } from '@/lib/export/wordExporter';
import { FSSS_TEMPLATES, FsssCourseTemplate } from '@/lib/abnt/fsssTemplates';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { showSuccess } from '@/utils/toast';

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
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [projects, setProjects] = useState<AbntProject[]>([]);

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
    onOpenProject(newProj);
    showSuccess(`Modelo ${template.courseName} (FSSS) carregado com sucesso!`);
  };

  const handleDelete = (id: string) => {
    const updated = deleteProject(id);
    setProjects(updated);
    showSuccess('Trabalho removido.');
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

  const userName = currentUser?.email ? currentUser.email.split('@')[0] : 'Estudante';
  const userInitial = currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'E';

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-row font-sans relative overflow-hidden">
      {/* Collapsible Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        currentUser={currentUser}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar with User Avatar & Name */}
        <header className="bg-[#081224]/80 backdrop-blur-xl border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
              {userInitial}
            </div>
            <div>
              <h1 className="text-xs sm:text-sm font-extrabold text-white capitalize">
                {userName}
              </h1>
              <p className="text-[10px] text-cyan-400">
                Painel do Estudante
              </p>
            </div>
          </div>

          <Button
            onClick={handleCreateNew}
            size="sm"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-lg shadow-md"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            + Trabalho
          </Button>
        </header>

        {/* Tab Contents */}
        <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 space-y-6 z-10">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 rounded-2xl shadow-2xl space-y-3">
                <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-3 py-0.5 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Bem-vindo</span>
                </div>

                <h2 className="text-lg sm:text-2xl font-black text-white">
                  Olá, {userName}!
                </h2>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  Crie novos trabalhos do zero ou selecione um dos modelos oficiais da FSSS para preencher e exportar em Word ou PDF.
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  <Button
                    onClick={handleCreateNew}
                    size="sm"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-4 rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Novo Trabalho
                  </Button>

                  <Button
                    onClick={() => setActiveTab('modelos')}
                    variant="outline"
                    size="sm"
                    className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-xs h-8 px-3 rounded-lg"
                  >
                    <GraduationCap className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                    Modelos FSSS
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-4 rounded-xl shadow-xl flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-base">
                    {projects.length}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Trabalhos Salvos</h4>
                    <p className="text-[10px] text-slate-400">No seu aplicativo</p>
                  </div>
                </div>

                <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-4 rounded-xl shadow-xl flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-base">
                    8
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Modelos FSSS 2026</h4>
                    <p className="text-[10px] text-slate-400">Com logo e normativas</p>
                  </div>
                </div>

                <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-4 rounded-xl shadow-xl flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">PDF & Word</h4>
                    <p className="text-[10px] text-slate-400">Exportação rápida</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MEUS TRABALHOS (TABLE & EDIT/DOWNLOAD) */}
          {activeTab === 'trabalhos' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-cyan-400" />
                    Meus Trabalhos Salvos
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Gerencie, edite e baixe seus trabalhos em PDF e Word.
                  </p>
                </div>

                <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-lg">
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Novo
                </Button>
              </div>

              {projects.length === 0 ? (
                <div className="text-center py-10 bg-[#0a152a]/60 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 space-y-3">
                  <FileText className="w-10 h-10 text-slate-500 mx-auto" />
                  <p className="text-slate-300 font-medium text-xs">
                    Nenhum trabalho salvo ainda.
                  </p>
                  <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 text-white text-xs font-bold h-8 px-3 rounded-lg">
                    Criar Trabalho
                  </Button>
                </div>
              ) : (
                <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-200">
                      <thead className="bg-slate-900/80 text-cyan-300 font-bold border-b border-white/10 uppercase text-[10px] tracking-wider">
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
                                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] h-7 px-2 rounded-lg"
                              >
                                <Edit3 className="w-3 h-3 mr-1" />
                                Editar
                              </Button>

                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => exportDocumentToWord(proj)}
                                className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-[11px] h-7 px-2 rounded-lg"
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
              <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-5 rounded-2xl space-y-2">
                <div className="flex items-center space-x-3">
                  <img
                    src="/logo_fsss.png"
                    alt="Logo FSSS"
                    className="h-10 w-auto bg-white p-1 rounded-lg"
                  />
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-white">
                      Faculdade Santíssimo Sacramento (FSSS)
                    </h2>
                    <p className="text-[11px] text-cyan-300">
                      Alagoinhas - BA • Modelos Oficiais 2026
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 pt-1">
                  Clique no seu curso abaixo para carregar o modelo pronto formatado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {FSSS_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => handleOpenTemplate(tpl)}
                    className="bg-[#0a1428]/60 backdrop-blur-2xl border border-white/10 hover:border-cyan-500/50 hover:bg-[#0f1d38] p-4 rounded-xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-lg"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2 rounded-lg bg-white/5 border border-white/10">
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
                      className="w-full bg-cyan-600/90 hover:bg-cyan-500 text-white font-bold text-[11px] rounded-lg h-7"
                    >
                      Usar Este Modelo →
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MEU PERFIL */}
          {activeTab === 'perfil' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 rounded-2xl shadow-xl space-y-4">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                    {userInitial}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white capitalize">
                      {userName}
                    </h3>
                    <p className="text-[11px] text-cyan-400">
                      Usuário Autenticado
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-slate-400">E-mail:</span>
                    <span className="font-mono text-white">{currentUser?.email || 'N/A'}</span>
                  </div>
                </div>

                {/* Developer credits block */}
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-1 text-center">
                  <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">
                    CRIADO POR MATHEUS SOUZA
                  </p>
                  <p className="text-[11px] text-slate-300">
                    DESENVOLVEDOR DE SISTEMAS
                  </p>
                  <p className="text-[10px] text-slate-400">
                    2026 TODOS OS DIREITOS RESERVADOS
                  </p>
                </div>

                <Button
                  onClick={onLogout}
                  variant="destructive"
                  size="sm"
                  className="w-full text-xs font-bold h-9 rounded-lg"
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
    </div>
  );
};