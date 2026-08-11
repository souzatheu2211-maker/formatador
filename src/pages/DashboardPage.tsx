import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Plus,
  FolderOpen,
  FileText,
  User,
  LogOut,
  Download,
  Printer,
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
  FileCode,
  CheckCircle2,
  Calendar,
  Building
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { exportDocumentToWord } from '@/lib/export/wordExporter';
import { exportDocumentToPdf } from '@/lib/export/pdfExporter';
import { FSSS_TEMPLATES, FsssCourseTemplate } from '@/lib/abnt/fsssTemplates';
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

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Soft Navy Glows */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-cyan-900/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Logged In Top Navbar */}
      <header className="bg-[#081224]/90 backdrop-blur-2xl border-b border-white/10 py-3 px-4 sm:px-8 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                Painel do Estudante
              </h1>
              <p className="text-[10px] text-cyan-400">
                Matheus Souza • Desenvolvedor
              </p>
            </div>
          </div>

          {/* Quick Action Button */}
          <Button
            onClick={handleCreateNew}
            className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs px-3.5 h-9 rounded-xl shadow-lg shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4 mr-1" />
            Novo Trabalho
          </Button>
        </div>

        {/* Dashboard Tabs Bar */}
        <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-white/10 flex space-x-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeTab === 'dashboard'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('trabalhos')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeTab === 'trabalhos'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Meus Trabalhos ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('modelos')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeTab === 'modelos'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Modelos Prontos FSSS</span>
          </button>

          <button
            onClick={() => setActiveTab('perfil')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeTab === 'perfil'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Meu Perfil</span>
          </button>
        </div>
      </header>

      {/* Main Tab Contents */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6 z-10">
        
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Welcome Glass Banner */}
            <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-4">
              <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bem-vindo ao Formatador ABNT</span>
              </div>
              
              <h2 className="text-xl sm:text-3xl font-black text-white">
                Olá, {currentUser?.email ? currentUser.email.split('@')[0] : 'Estudante'}!
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Crie novos trabalhos do zero ou escolha um dos <strong>modelos oficiais da FSSS (Faculdade Santíssimo Sacramento)</strong> para preencher e baixar em Word ou PDF em instantes.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button
                  onClick={handleCreateNew}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4 mr-1.5" />
                  Iniciar Trabalho em Branco
                </Button>

                <Button
                  onClick={() => setActiveTab('modelos')}
                  variant="outline"
                  className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-xs px-4 py-2.5 rounded-xl"
                >
                  <GraduationCap className="w-4 h-4 mr-1.5 text-cyan-400" />
                  Ver Modelos da FSSS
                </Button>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg">
                  {projects.length}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Trabalhos Criados</h4>
                  <p className="text-xs text-slate-400">Armazenados no seu painel</p>
                </div>
              </div>

              <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                  8
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Modelos FSSS 2026</h4>
                  <p className="text-xs text-slate-400">Com logo da faculdade</p>
                </div>
              </div>

              <div className="bg-[#0a152a]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">PDF & Word (.doc)</h4>
                  <p className="text-xs text-slate-400">Download pronto</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MEUS TRABALHOS (TABLE & EDIT/DOWNLOAD) */}
        {activeTab === 'trabalhos' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-cyan-400" />
                  Meus Trabalhos Salvos
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Gerencie seus trabalhos, edite o conteúdo ou baixe em PDF e Word.
                </p>
              </div>

              <Button onClick={handleCreateNew} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl">
                <Plus className="w-4 h-4 mr-1" />
                Novo Trabalho
              </Button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-12 bg-[#0a152a]/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 space-y-4">
                <FileText className="w-12 h-12 text-slate-500 mx-auto" />
                <p className="text-slate-300 font-medium text-sm">
                  Nenhum trabalho criado ainda.
                </p>
                <Button onClick={handleCreateNew} className="bg-cyan-600 text-white text-xs font-bold rounded-xl">
                  Criar Primeiro Trabalho
                </Button>
              </div>
            ) : (
              /* Table View for Saved Works */
              <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm text-slate-200">
                    <thead className="bg-slate-900/80 text-cyan-300 font-bold border-b border-white/10 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="p-4">Título do Trabalho</th>
                        <th className="p-4">Tipo</th>
                        <th className="p-4">Instituição</th>
                        <th className="p-4">Última Atualização</th>
                        <th className="p-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {projects.map((proj) => (
                        <tr key={proj.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4 font-bold text-white max-w-xs truncate">
                            {proj.academic.title || proj.title}
                          </td>
                          <td className="p-4">
                            <span className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded text-[11px] font-semibold">
                              {proj.academic.workType}
                            </span>
                          </td>
                          <td className="p-4 text-slate-400 text-xs truncate max-w-[150px]">
                            {proj.institution.name}
                          </td>
                          <td className="p-4 text-slate-400 text-xs">
                            {new Date(proj.updatedAt).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="p-4 text-right space-x-1.5 shrink-0">
                            <Button
                              size="sm"
                              onClick={() => onOpenProject(proj)}
                              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-2.5 rounded-lg"
                              title="Editar trabalho"
                            >
                              <Edit3 className="w-3.5 h-3.5 mr-1" />
                              Editar
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => exportDocumentToWord(proj)}
                              className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-xs h-8 px-2.5 rounded-lg"
                              title="Baixar em Word (.doc)"
                            >
                              <Download className="w-3.5 h-3.5 mr-1 text-blue-400" />
                              Word
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(proj.id)}
                              className="text-slate-400 hover:text-red-400 h-8 w-8 p-0 rounded-lg"
                              title="Excluir"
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

        {/* TAB 3: MODELOS PRONTOS FSSS (8 COURSES) */}
        {activeTab === 'modelos' && (
          <div className="space-y-6">
            <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 rounded-3xl space-y-2">
              <div className="flex items-center space-x-3">
                <img
                  src="/logo_fsss.png"
                  alt="Logo FSSS"
                  className="h-12 w-auto bg-white p-1 rounded-lg"
                />
                <div>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-white">
                    Faculdade Santíssimo Sacramento (FSSS)
                  </h2>
                  <p className="text-xs text-cyan-300">
                    Alagoinhas - BA • Modelos Oficiais Formatados para 2026
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-300 pt-2">
                Clique no seu curso abaixo para carregar o modelo pronto com a logo da FSSS, cabeçalho oficial e sumário formatado!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FSSS_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => handleOpenTemplate(tpl)}
                  className="bg-[#0a1428]/60 backdrop-blur-2xl border border-white/10 hover:border-cyan-500/50 hover:bg-[#0f1d38] p-5 rounded-2xl shadow-xl transition-all cursor-pointer flex flex-col justify-between group space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        {renderCourseIcon(tpl.id)}
                      </div>
                      <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md">
                        2026
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-white text-base group-hover:text-cyan-300 transition-colors">
                        {tpl.courseName}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        FSSS Alagoinhas-BA
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-cyan-600/90 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-8"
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
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6">
              <div className="flex items-center space-x-4 border-b border-white/10 pb-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-600 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                  {currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">
                    {currentUser?.email || 'Estudante'}
                  </h3>
                  <p className="text-xs text-cyan-400 font-medium">
                    Usuário Autenticado no Supabase
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400">Status da Conta:</span>
                  <span className="font-bold text-emerald-400">Ativa / Pro</span>
                </div>

                <div className="flex justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400">E-mail:</span>
                  <span className="font-mono text-white">{currentUser?.email || 'N/A'}</span>
                </div>
              </div>

              {/* Developer credits block */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-1 text-center">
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
                className="w-full text-xs font-bold h-10 rounded-xl"
              >
                <LogOut className="w-4 h-4 mr-1.5" />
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