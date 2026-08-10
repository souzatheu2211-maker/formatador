import React from 'react';
import { BookOpen, Plus, FileCheck, ArrowRight, Sparkles, Instagram, LogIn, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { createNewProject, saveActiveProject } from '@/lib/storage/localStorage';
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
  const handleCreateNew = () => {
    const proj = createNewProject('Novo Trabalho Acadêmico');
    onOpenProject(proj);
  };

  const handleLoadSample = () => {
    saveActiveProject(SAMPLE_PROJECT);
    onOpenProject(SAMPLE_PROJECT);
    showSuccess('Exemplo completo carregado!');
  };

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden">
      
      {/* Background Soft Navy Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-sky-900/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Clean Header Bar */}
      <header className="bg-[#081224]/80 backdrop-blur-xl border-b border-white/10 py-4 px-4 sm:px-8 sticky top-0 z-50 shadow-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Icon and Matheus Souza Tag */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-white tracking-tight">
                Formatador
              </h1>
              <p className="text-[10px] sm:text-xs text-cyan-400 font-medium">
                Desenvolvido por Matheus Souza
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
              className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold shadow-lg shadow-cyan-500/20 text-xs sm:text-sm px-4 rounded-xl"
            >
              <Plus className="w-4 h-4 mr-1" />
              Novo Trabalho
            </Button>
          </div>
        </div>
      </header>

      {/* Main Hero Card Presentation */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10 my-6">
        <div className="max-w-3xl w-full bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 sm:p-10 lg:p-12 rounded-3xl shadow-2xl text-center space-y-8 relative">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Criado para você estudante</span>
          </div>

          {/* Hero Main Message */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Cansado de se estressar com tantas regras da <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-indigo-300 bg-clip-text text-transparent">ABNT</span>?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-xl mx-auto">
              Te trouxe a solução! Criei um appweb que faz todo trabalho formatado pra vc e te devolve em PDF.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={handleCreateNew}
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold px-8 py-6 rounded-2xl shadow-xl shadow-cyan-500/25 text-xs sm:text-sm transition-all hover:scale-105"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleLoadSample}
              className="w-full sm:w-auto bg-slate-900/90 border-white/15 text-slate-200 hover:bg-white/10 hover:text-white px-6 py-6 rounded-2xl text-xs sm:text-sm font-semibold"
            >
              <FileCheck className="w-4 h-4 mr-2 text-cyan-400" />
              Ver Exemplo Pronto
            </Button>
          </div>

        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};