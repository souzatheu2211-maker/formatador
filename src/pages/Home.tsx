import React from 'react';
import { BookOpen, Plus, FileCheck, ArrowRight, FolderOpen, Trash2, Calendar, FileText, Sparkles, Instagram, ShieldCheck, Zap, Award, LogIn, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { SAMPLE_PROJECT } from '@/lib/abnt/abntConfig';
import { Footer } from '@/components/layout/Footer';
import { showSuccess } from '@/utils/toast';

interface HomeProps {
  currentUser: any;
  onOpenProject: (project: AbntProject) => void;
  onGoToAuth: () => void;
  onLogout: () => void;
}

export const Home: React.FC<HomeProps> = ({ currentUser, onOpenProject, onGoToAuth, onLogout }) => {
  const [projects, setProjects] = React.useState<AbntProject[]>([]);

  React.useEffect(() => {
    setProjects(getSavedProjects());
  }, []);

  const handleCreateNew = () => {
    const proj = createNewProject('Novo Trabalho Acadêmico');
    onOpenProject(proj);
  };

  const handleLoadSample = () => {
    saveActiveProject(SAMPLE_PROJECT);
    onOpenProject(SAMPLE_PROJECT);
    showSuccess('Exemplo completo carregado!');
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = deleteProject(id);
    setProjects(updated);
    showSuccess('Trabalho removido.');
  };

  return (
    <div className="min-h-screen bg-[#060c17] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden">
      
      {/* Background Deep Navy Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-indigo-900/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Glassmorphism */}
      <header className="bg-[#0a1428]/70 backdrop-blur-2xl border-b border-white/10 py-4 px-4 sm:px-8 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                ABNT Fácil
                <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full uppercase">
                  Navy Pro
                </span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400">
                Criado por Matheus Souza
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <a
              href="https://instagram.com/theu_souz2"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>@theu_souz2</span>
            </a>

            {currentUser ? (
              <div className="flex items-center space-x-2">
                <span className="hidden md:inline-block text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-xl border border-cyan-500/20">
                  <UserCheck className="w-3.5 h-3.5 inline mr-1" />
                  {currentUser.email}
                </span>
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 text-xs rounded-xl"
                >
                  Sair
                </Button>
              </div>
            ) : (
              <Button
                onClick={onGoToAuth}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm px-4 rounded-xl shadow-lg shadow-cyan-500/20"
              >
                <LogIn className="w-4 h-4 mr-1.5" />
                Entrar / Login
              </Button>
            )}

            <Button
              onClick={handleCreateNew}
              className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold shadow-lg shadow-cyan-500/20 text-xs sm:text-sm px-4 rounded-xl"
            >
              <Plus className="w-4 h-4 mr-1" />
              Novo Trabalho
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 max-w-5xl mx-auto text-center space-y-8 z-10">
        
        <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Criado para você estudante</span>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white drop-shadow-lg">
            Cansado de se estressar com tantas regras da <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-indigo-300 bg-clip-text text-transparent">ABNT</span>?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Te trouxe a solução! Criei um appweb que faz todo trabalho formatado pra vc e te devolve em PDF.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button
            size="lg"
            onClick={handleCreateNew}
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold px-8 py-6 rounded-2xl shadow-2xl shadow-cyan-500/25 text-sm transition-all hover:scale-105"
          >
            Começar Meu Trabalho Agora
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={handleLoadSample}
            className="w-full sm:w-auto bg-[#0b162c]/80 backdrop-blur-md border-white/15 text-slate-200 hover:bg-white/10 hover:text-white px-6 py-6 rounded-2xl text-sm"
          >
            <FileCheck className="w-4 h-4 mr-2 text-cyan-400" />
            Ver Exemplo Pronto
          </Button>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 text-left">
          <div className="bg-[#0a1428]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl hover:border-cyan-500/30 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-white text-sm">Automático & Rápido</h3>
            <p className="text-xs text-slate-400 mt-1">Capa, Folha de Rosto, Sumário e Margens 3x3x2x2 no padrão oficial ABNT.</p>
          </div>

          <div className="bg-[#0a1428]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl hover:border-cyan-500/30 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-white text-sm">PDF Vetorial Nítido</h3>
            <p className="text-xs text-slate-400 mt-1">Texto 100% pesquisável, selecionável e pronto para entrega na faculdade.</p>
          </div>

          <div className="bg-[#0a1428]/60 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-xl hover:border-cyan-500/30 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-white text-sm">Citações e Referências</h3>
            <p className="text-xs text-slate-400 mt-1">Citações com recuo de 4cm, tamanho 10pt e referências em ordem alfabética.</p>
          </div>
        </div>
      </section>

      {/* Saved Projects Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-6 z-10">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-cyan-400" />
              Meus Trabalhos Salvos
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Seus documentos ficam salvos no aplicativo.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={handleCreateNew} className="text-xs bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
            <Plus className="w-3.5 h-3.5 mr-1" />
            Criar Novo
          </Button>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12 bg-[#0a1428]/60 backdrop-blur-2xl rounded-2xl border border-white/10 p-8 space-y-4">
            <FileText className="w-12 h-12 text-slate-500 mx-auto" />
            <p className="text-slate-300 font-medium text-sm">
              Nenhum trabalho criado ainda.
            </p>
            <Button onClick={handleCreateNew} className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl">
              Criar meu primeiro trabalho
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onOpenProject(proj)}
                className="bg-[#0a1428]/60 backdrop-blur-2xl p-5 rounded-2xl border border-white/10 hover:border-cyan-500/50 hover:bg-[#0f1d38]/80 transition-all cursor-pointer flex flex-col justify-between group space-y-4 shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/20 border border-cyan-500/30 px-2.5 py-0.5 rounded-md">
                      {proj.academic.workType || 'Trabalho'}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleDelete(e, proj.id)}
                      className="h-7 w-7 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Excluir trabalho"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <h4 className="font-bold text-white text-base mt-3 line-clamp-2 leading-snug group-hover:text-cyan-300 transition-colors">
                    {proj.academic.title || proj.title}
                  </h4>

                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                    {proj.institution.name || 'Instituição não definida'}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {new Date(proj.updatedAt).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="text-cyan-400 font-bold text-xs flex items-center group-hover:translate-x-1 transition-transform">
                    Abrir →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};