import React from 'react';
import {
  GraduationCap,
  ArrowRight,
  Sparkles,
  Flame,
  Building2,
  Award,
  BookMarked,
  CheckCircle2,
  Instagram,
  Code2,
  Zap,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  const institutionCards = [
    {
      id: 'fsaa',
      name: 'FACULDADE SANTO ANTÔNIO',
      acronym: 'FSAA',
      city: 'Alagoinhas - BA',
      logo: '/logo_fsaa.png',
      badge: 'FSAA 2026',
      colorBorder: 'border-cyan-500/40 hover:border-cyan-400',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
      courses: 'Direito, Enfermagem, Odontologia, ADS, Administração +9 cursos',
      icon: BookMarked,
    },
    {
      id: 'fsss',
      name: 'FACULDADE SANTÍSSIMO SACRAMENTO',
      acronym: 'FSSS',
      city: 'Alagoinhas - BA',
      logo: '/logo_fsss.png',
      badge: 'FSSS 2026',
      colorBorder: 'border-cyan-500/40 hover:border-cyan-400',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
      courses: 'Enfermagem, Direito, Psicologia, SI, Contábeis +4 cursos',
      icon: GraduationCap,
    },
    {
      id: 'cetass',
      name: 'CENTRO TECNOLÓGICO SRA. SANTANA',
      acronym: 'CETASS',
      city: 'Alagoinhas - BA',
      logo: '/logo_cetass.png',
      badge: 'CETASS 2026',
      colorBorder: 'border-emerald-500/40 hover:border-emerald-400',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
      courses: 'Técnico em Enfermagem, Radiologia, Nutrição +13 cursos',
      icon: Building2,
    },
    {
      id: 'fatec',
      name: 'FACULDADE DE TECNOLOGIA DA BAHIA',
      acronym: 'FATEC',
      city: 'Alagoinhas - BA',
      logo: '/logo_fatec.png',
      badge: 'FATEC 2026',
      colorBorder: 'border-blue-500/40 hover:border-blue-400',
      badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-400/40',
      courses: 'Engenharias, Direito, Administração, Odonto +8 cursos',
      icon: Award,
    },
  ];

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
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
              <GraduationCap className="w-5 h-5" />
            </div>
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
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8 z-10 my-auto">
        
        {/* Main Hero Card */}
        <div className="bg-[#081224]/85 backdrop-blur-xl border border-cyan-500/30 p-6 sm:p-8 rounded-3xl shadow-2xl text-center space-y-5 relative overflow-hidden">
          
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
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight uppercase drop-shadow-md">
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

          {/* Action Button */}
          <div className="pt-2 max-w-md mx-auto">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-6 py-5 rounded-2xl shadow-xl shadow-cyan-500/30 text-xs sm:text-sm border border-cyan-300/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-4 h-4 ml-2 animate-pulse" />
            </Button>
          </div>

        </div>

        {/* CARDS DOS MODELOS DE FACULDADES NA PÁGINA INICIAL */}
        <div className="space-y-4">
          <div className="text-center space-y-1">
            <div className="inline-flex items-center space-x-1.5 bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 px-3 py-0.5 rounded-full text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Modelos Prontos 2026</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight">
              Modelos de Capa e Folha de Rosto das Faculdades
            </h3>
            <p className="text-xs text-slate-300">
              Clique no modelo da sua faculdade para acessar e formatar direto:
            </p>
          </div>

          {/* GRID COM OS CARDS DAS FACULDADES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {institutionCards.map((inst) => {
              const IconComponent = inst.icon;
              return (
                <div
                  key={inst.id}
                  onClick={onGoToAuth}
                  className={`bg-[#081224]/90 backdrop-blur-xl border ${inst.colorBorder} p-5 rounded-3xl transition-all cursor-pointer shadow-xl hover:scale-[1.03] flex flex-col justify-between space-y-4 group relative overflow-hidden`}
                >
                  <div className="space-y-3">
                    {/* Badge e Ícone */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${inst.badgeBg}`}>
                        {inst.badge}
                      </span>
                      <IconComponent className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                    </div>

                    {/* Logo Box */}
                    <div className="bg-white p-3 rounded-2xl border border-white/20 shadow-md flex items-center justify-center h-20">
                      <img
                        src={inst.logo}
                        alt={`Logo ${inst.acronym}`}
                        className="max-h-14 w-auto object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Nome e Cidade */}
                    <div>
                      <h4 className="font-extrabold text-white text-xs sm:text-sm leading-tight uppercase group-hover:text-cyan-300 transition-colors">
                        {inst.name}
                      </h4>
                      <p className="text-[10px] text-cyan-300/80 font-bold mt-1">
                        {inst.city}
                      </p>
                    </div>

                    {/* Descrição dos Cursos */}
                    <div className="pt-1 border-t border-white/10 flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-slate-300 leading-snug">
                        {inst.courses}
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-cyan-600/90 hover:bg-cyan-500 text-white font-extrabold text-xs rounded-xl h-8.5 shadow-md mt-2"
                  >
                    Usar Modelo {inst.acronym} →
                  </Button>
                </div>
              );
            })}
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