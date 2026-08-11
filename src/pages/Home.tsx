import React from 'react';
import { BookOpen, ArrowRight, Sparkles, Instagram, GraduationCap, FileText, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/layout/Footer';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      {/* Dark Backdrop Overlay */}
      <div className="absolute inset-0 bg-[#050b14]/75 backdrop-blur-[2px] pointer-events-none" />

      {/* Header Bar */}
      <header className="bg-[#081224]/85 backdrop-blur-xl border-b border-white/10 py-3 px-4 sm:px-8 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo & App Title */}
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight uppercase">
                Formatador de Trabalhos
              </h1>
              <p className="text-[10px] text-cyan-400 font-semibold">
                Matheus Souza
              </p>
            </div>
          </div>

          {/* Instagram Tag */}
          <a
            href="https://instagram.com/theu_souz2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-[11px] text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-xl border border-white/15 transition-all"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>@theu_souz2</span>
          </a>
        </div>
      </header>

      {/* Hero Center Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10 my-6">
        <div className="max-w-2xl w-full bg-[#0a152a]/85 backdrop-blur-2xl border border-white/20 p-6 sm:p-10 rounded-3xl shadow-2xl text-center space-y-6 relative">
          
          {/* Student Badges */}
          <div className="flex justify-center items-center space-x-2">
            <div className="inline-flex items-center space-x-1.5 bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Pra Quem Quer Praticidade</span>
            </div>
          </div>

          {/* Tagline */}
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight uppercase">
              SEU TRABALHO PRONTO SEM ESTRESSE DA ABNT
            </h2>
            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-cyan-300 text-xs sm:text-sm font-extrabold tracking-wide uppercase">
                "CRIADO PARA VC QUE COMO EU TB TEM PREGUIÇA DE DIGITAR."
              </p>
            </div>
          </div>

          {/* Student Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-left">
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-[11px] font-bold text-white">Modelos FSSS</span>
            </div>
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
              <span className="text-[11px] font-bold text-white">Sumário ABNT</span>
            </div>
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-bold text-white">PDF Nítido</span>
            </div>
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-[11px] font-bold text-white">Baixar Word</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-8 py-6 rounded-2xl shadow-xl shadow-cyan-500/25 text-xs sm:text-sm transition-all hover:scale-105 active:scale-95"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};