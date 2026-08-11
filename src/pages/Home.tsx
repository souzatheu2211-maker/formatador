import React from 'react';
import { BookOpen, ArrowRight, Sparkles, Instagram, ShieldCheck, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/layout/Footer';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden">
      
      {/* Background Animated Navy Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-sky-900/20 rounded-full blur-[160px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-blue-900/25 rounded-full blur-[160px] pointer-events-none" />

      {/* Clean Header Bar - Simplified */}
      <header className="bg-[#081224]/80 backdrop-blur-xl border-b border-white/10 py-4 px-4 sm:px-8 sticky top-0 z-50 shadow-xl transition-all">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Icon and Author Tag */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 transition-transform hover:rotate-6">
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

          {/* Right Header Instagram Button */}
          <a
            href="https://instagram.com/theu_souz2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 transition-all hover:scale-105 active:scale-95"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span className="hidden sm:inline">@theu_souz2</span>
          </a>
        </div>
      </header>

      {/* Main Hero Presentation Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10 my-8">
        <div className="max-w-3xl w-full bg-[#0a152a]/80 backdrop-blur-2xl border border-white/15 p-6 sm:p-12 rounded-3xl shadow-2xl text-center space-y-8 relative transition-all duration-300 hover:border-white/25">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-semibold shadow-inner">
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

          {/* Single Action Button: Start My Work Now -> Directs to Login */}
          <div className="pt-2">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-10 py-7 rounded-2xl shadow-2xl shadow-cyan-500/30 text-sm sm:text-base transition-all hover:scale-105 active:scale-95"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10 text-left">
            <div className="flex items-start space-x-2.5 p-2.5">
              <Zap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Prático e Rápido</p>
                <p className="text-[11px] text-slate-400">Preencha os dados e veja o PDF pronto.</p>
              </div>
            </div>

            <div className="flex items-start space-x-2.5 p-2.5">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Exportação Dupla</p>
                <p className="text-[11px] text-slate-400">Baixe em PDF vetorial ou Word (.doc).</p>
              </div>
            </div>

            <div className="flex items-start space-x-2.5 p-2.5">
              <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">Modelos FSSS</p>
                <p className="text-[11px] text-slate-400">Modelos prontos com a logo da faculdade.</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};