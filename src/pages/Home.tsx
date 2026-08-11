import React from 'react';
import { BookOpen, ArrowRight, Sparkles, GraduationCap, FileText, Zap, Award, Flame, Instagram, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/layout/Footer';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  return (
    <div
      className="h-screen max-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative bg-cover bg-center bg-fixed overflow-hidden"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      {/* Subtle background overlay */}
      <div className="absolute inset-0 bg-[#050b14]/60 pointer-events-none" />

      {/* Header Bar */}
      <header className="bg-[#081224]/85 backdrop-blur-xl border-b border-white/15 py-3 px-4 sm:px-8 shrink-0 z-50 shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo & App Title */}
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-white tracking-tight uppercase">
                THEU FORMATA PRA VC
              </h1>
              <p className="text-[10px] text-cyan-300 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Sistema Acadêmico 2026
              </p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onGoToAuth}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-4 rounded-xl shadow-md"
          >
            Acessar
          </Button>
        </div>
      </header>

      {/* Hero Center Content (No scrolling) */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 z-10 my-auto">
        
        {/* Main Hero Card */}
        <div className="max-w-xl w-full bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-3xl shadow-2xl text-center space-y-5 relative">
          
          {/* Glowing Top Badge */}
          <div className="flex justify-center items-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold shadow-lg animate-pulseGlow">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>Formatador Acadêmico 2026</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight leading-tight uppercase drop-shadow-md">
            SEU TRABALHO PRONTO SEM ESTRESSE DA ABNT
          </h2>

          {/* Main Phrase Box */}
          <div className="p-3.5 bg-black/50 border border-white/20 rounded-2xl shadow-inner">
            <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase drop-shadow">
              "CRIADO PARA VC QUE COMO EU TB TEM PREGUIÇA DE DIGITAR."
            </p>
          </div>

          {/* Developer Credits Box directly below phrase box */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl shadow-lg flex items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5 text-left">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-black text-indigo-300 uppercase tracking-wider">
                  CRIADO POR MATHEUS SOUZA
                </p>
                <p className="text-[10px] text-slate-300 font-medium">
                  DESENVOLVEDOR DE SISTEMAS
                </p>
              </div>
            </div>

            <a
              href="https://instagram.com/theu_souz2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-xl shadow-md transition-transform hover:scale-105 active:scale-95 shrink-0"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@theu_souz2</span>
            </a>
          </div>

          {/* Student Feature Icons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left pt-1">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center space-x-2">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="text-[10px] font-bold text-white">Modelos FSSS</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center space-x-2">
              <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="text-[10px] font-bold text-white">Sumário ABNT</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center space-x-2">
              <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[10px] font-bold text-white">PDF Vetorial</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 flex items-center space-x-2">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[10px] font-bold text-white">100% ABNT</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-1">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-6 py-5 rounded-2xl shadow-xl shadow-cyan-500/30 text-xs sm:text-sm border border-cyan-300/30"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-4 h-4 ml-2 animate-pulse" />
            </Button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};