import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Flame,
  Building2,
  Instagram,
  Code2,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative bg-cover bg-center bg-fixed overflow-y-auto"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#050b14]/75 pointer-events-none" />

      {/* Header Bar */}
      <header className="bg-[#081224]/90 backdrop-blur-xl border-b border-white/15 py-3 px-4 sm:px-8 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo & App Title */}
          <div className="flex items-center space-x-2.5">
            <img src="/app_icon.png" alt="THEU FORMATA PRA VC" className="w-9 h-9 rounded-2xl object-cover shadow-lg border border-cyan-400/30" />
            <div>
              <h1 className="text-base sm:text-lg font-black text-white tracking-tight uppercase">
                THEU FORMATA PRA VC
              </h1>
              <p className="text-[10px] text-cyan-300 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Formatação ABNT 2026
              </p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onGoToAuth}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-xs h-8 px-4 rounded-xl shadow-md border border-cyan-300/30"
          >
            Entrar / Cadastrar
          </Button>
        </div>
      </header>

      {/* Hero Body Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 space-y-6 z-10 my-auto">
        
        {/* Main Hero Card Central */}
        <div className="bg-[#081224]/85 backdrop-blur-xl border border-cyan-500/30 p-5 sm:p-8 rounded-3xl shadow-2xl text-center space-y-5 relative overflow-hidden">
          
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/15 blur-3xl rounded-full pointer-events-none" />

          {/* Glowing Top Badge */}
          <div className="flex justify-center items-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 border border-cyan-400/40 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-black shadow-lg">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>Formatador Acadêmico Automático 2026</span>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight uppercase drop-shadow-md">
              SEU TRABALHO PRONTO SEM ESTRESSE DA ABNT
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto">
              Capa, folha de rosto, sumário e referências gerados e formatados em PDF vetorial nítido em poucos cliques!
            </p>
          </div>

          {/* Main Phrase Box */}
          <div className="p-4 bg-black/60 border border-cyan-500/30 rounded-2xl shadow-inner max-w-xl mx-auto space-y-1">
            <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase">
              "CRIADO PARA VC QUE COMO EU TB TEM PREGUIÇA DE DIGITAR."
            </p>
            <p className="text-[11px] text-slate-300 font-semibold">
              Menos briga com o Word. Mais tempo pra fazer qualquer outra coisa.
            </p>
          </div>

          {/* MODELOS DE FACULDADE DE FORMA REDUZIDA E COMPACTA DENTRO DA CAIXA CENTRAL */}
          <div className="pt-2 space-y-2.5 max-w-xl mx-auto text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-cyan-300 uppercase tracking-tight flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-cyan-400" />
                MODELOS POR FACULDADE (CLIQUE PARA ACESSAR)
              </span>
              <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline">
                Modelos 2026
              </span>
            </div>

            {/* GRID COMPACTO DAS FACULDADES */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              
              {/* FSAA COMPACTO */}
              <button
                type="button"
                onClick={onGoToAuth}
                className="bg-[#0b1832] hover:bg-[#0d2242] border border-cyan-500/30 hover:border-cyan-400 p-2.5 rounded-2xl transition-all text-left shadow-lg hover:scale-[1.02] flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
                  <img src="/logo_fsaa.png" alt="FSAA" className="max-h-6 w-auto object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-white text-xs truncate group-hover:text-cyan-300">FSAA</h4>
                  <p className="text-[10px] text-cyan-300/80 font-bold truncate">Santo Antônio</p>
                </div>
              </button>

              {/* FSSS COMPACTO */}
              <button
                type="button"
                onClick={onGoToAuth}
                className="bg-[#0b1832] hover:bg-[#0d2242] border border-cyan-500/30 hover:border-cyan-400 p-2.5 rounded-2xl transition-all text-left shadow-lg hover:scale-[1.02] flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
                  <img src="/logo_fsss.png" alt="FSSS" className="max-h-6 w-auto object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-white text-xs truncate group-hover:text-cyan-300">FSSS</h4>
                  <p className="text-[10px] text-cyan-300/80 font-bold truncate">Santíssimo Sacr.</p>
                </div>
              </button>

              {/* CETASS COMPACTO */}
              <button
                type="button"
                onClick={onGoToAuth}
                className="bg-[#0b1832] hover:bg-[#0a2838] border border-emerald-500/30 hover:border-emerald-400 p-2.5 rounded-2xl transition-all text-left shadow-lg hover:scale-[1.02] flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
                  <img src="/logo_cetass.png" alt="CETASS" className="max-h-6 w-auto object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-white text-xs truncate group-hover:text-emerald-300">CETASS</h4>
                  <p className="text-[10px] text-emerald-300/80 font-bold truncate">Sra. Santana</p>
                </div>
              </button>

              {/* FATEC COMPACTO */}
              <button
                type="button"
                onClick={onGoToAuth}
                className="bg-[#0b1832] hover:bg-[#0c1f48] border border-blue-500/30 hover:border-blue-400 p-2.5 rounded-2xl transition-all text-left shadow-lg hover:scale-[1.02] flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
                  <img src="/logo_fatec.png" alt="FATEC" className="max-h-6 w-auto object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-extrabold text-white text-xs truncate group-hover:text-blue-300">FATEC</h4>
                  <p className="text-[10px] text-blue-300/80 font-bold truncate">Tecnologia BA</p>
                </div>
              </button>

            </div>
          </div>

          {/* Action Button */}
          <div className="pt-3 max-w-md mx-auto">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-6 py-4.5 rounded-2xl shadow-xl shadow-cyan-500/30 text-xs sm:text-sm border border-cyan-300/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-4 h-4 ml-2 animate-pulse" />
            </Button>
          </div>

        </div>

        {/* Developer Credits Box Aligned Vertically Below */}
        <div className="bg-[#040810]/85 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center space-y-2">
          <div className="space-y-0.5">
            <p className="text-[11px] font-black text-indigo-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-indigo-400" />
              CRIADO POR MATHEUS SOUZA
            </p>
            <p className="text-[10px] text-slate-300 font-medium">
              DESENVOLVEDOR DE SISTEMAS
            </p>
          </div>

          <a
            href="https://instagram.com/theu_souz2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-xl shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>@theu_souz2</span>
          </a>
        </div>

      </main>
    </div>
  );
};