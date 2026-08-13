import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Flame,
  ArrowRight,
  BookOpen,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Award,
  Instagram,
  Code2,
  FileCheck2,
  Star,
  Users,
  Building2,
  ChevronDown,
  Layers,
  Smartphone,
  Quote,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HomeProps {
  onGoToAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGoToAuth }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTabPreview, setActiveTabPreview] = useState<'sem_abnt' | 'com_abnt'>('com_abnt');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const features = [
    {
      icon: BookOpen,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-400/30',
      title: 'Sumário 100% Automático',
      desc: 'A numeração dos capítulos (1, 1.1, 1.1.1) e a paginação pontilhada são geradas na hora sem você mexer em nada.',
    },
    {
      icon: Building2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-400/30',
      title: 'Modelos das Suas Faculdades',
      desc: 'Capa e Folha de Rosto pré-configuradas para FSAA, FSSS, CETASS e FATEC em Alagoinhas-BA.',
    },
    {
      icon: Quote,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-400/30',
      title: 'Citação Longa com Recuo de 4cm',
      desc: 'Insira citações diretas com fonte 10pt e recuo ABNT exato de 4cm em 1 clique.',
    },
    {
      icon: FileCheck2,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-400/30',
      title: 'PDF Vetorial em Alta Definição',
      desc: 'Gere o arquivo PDF pronto para imprimir ou enviar no portal do aluno com texto nítido e sem quebras.',
    },
    {
      icon: Smartphone,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-400/30',
      title: 'Prático no Celular e no PC',
      desc: 'Escreva ou cole seu trabalho direto pelo smartphone na correria sem perder nenhuma formatação.',
    },
    {
      icon: ShieldCheck,
      color: 'text-cyan-300',
      bg: 'bg-cyan-500/10 border-cyan-400/30',
      title: 'Validador ABNT Automático',
      desc: 'Verifica margens (3-3-2-2), espaçamento 1,5, fontes oficiais e avisa se tiver algo fora da norma.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Escolha o Modelo ou Comece do Zero',
      desc: 'Selecione a sua faculdade (FSAA, FSSS, CETASS, FATEC) para carregar a capa e folha de rosto oficiais.',
    },
    {
      step: '02',
      title: 'Escreva ou Cole o Conteúdo',
      desc: 'Adicione os títulos e o texto dos capítulos. O sistema cria os tópicos e o sumário pontilhado na hora.',
    },
    {
      step: '03',
      title: 'Baixe o PDF Perfeito em ABNT',
      desc: 'Gere o PDF definitivo pronto para entregar ao seu professor com capa, folha de rosto, sumário e referências.',
    },
  ];

  const testimonials = [
    {
      name: 'Camila Santos',
      course: 'Bacharelado em Enfermagem (FSSS)',
      text: 'Economizei umas 4 horas que eu passava tentando alinhar o sumário no Word! O PDF saiu impecável, entreguei e fui aprovada sem nehuma correção da banca.',
      stars: 5,
    },
    {
      name: 'Lucas Almeida',
      course: 'Direito (FSAA)',
      text: 'O botão de colar e o formato das citações de 4cm salvaram meu TCC! Recomendo pra todo mundo da faculdade.',
      stars: 5,
    },
    {
      name: 'Juliana Lima',
      course: 'Técnico em Enfermagem (CETASS)',
      text: 'Fiz todo o meu relatório de estágio pelo celular no ônibus! Muito fácil e rápido de usar.',
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: 'O aplicativo segue o padrão ABNT NBR oficial?',
      a: 'Sim! O sistema aplica rigorosamente a NBR 14724 (Estrutura de Trabalhos Acadêmicos), NBR 6023 (Referências) e NBR 10520 (Citações), incluindo margem superior e esquerda de 3cm, inferior e direita de 2cm, espaçamento 1,5 e recuo de parágrafo de 1,25cm.',
    },
    {
      q: 'Possui os modelos oficiais das faculdades de Alagoinhas-BA?',
      a: 'Sim! Contamos com modelos pré-configurados com nomes de instituições e logos da FSAA (Faculdade Santo Antônio), FSSS (Faculdade Santíssimo Sacramento), CETASS (Sra. Santana) e FATEC.',
    },
    {
      q: 'Funciona no celular?',
      a: 'Com certeza! O aplicativo foi desenvolvido mobile-first para você escrever, editar e gerar o PDF direto do seu smartphone sem precisar de computador.',
    },
    {
      q: 'Como é gerado o arquivo PDF?',
      a: 'O PDF é gerado em formato vetorial nativo, o que garante texto super nítido na impressão, seleção de texto para copia e leitura em qualquer leitor de PDF.',
    },
  ];

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative bg-cover bg-center bg-fixed overflow-x-hidden"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[#040a16]/75 backdrop-blur-[2px] pointer-events-none" />

      {/* HEADER / NAVBAR */}
      <header className="bg-[#071122]/90 backdrop-blur-2xl border-b border-white/15 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30 border border-white/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight uppercase">
                THEU FORMATA PRA VC
              </h1>
              <p className="text-[10px] text-cyan-300 font-extrabold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Sistema Acadêmico ABNT 2026
              </p>
            </div>
          </div>

          {/* Action Header Button */}
          <div className="flex items-center space-x-3">
            <Button
              onClick={onGoToAuth}
              size="sm"
              className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black text-xs h-9 px-5 rounded-2xl shadow-lg shadow-cyan-500/25 border border-cyan-300/30 transition-all hover:scale-105"
            >
              Acessar Agora
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT HERO & SECTIONS */}
      <main className="flex-1 z-10 space-y-12 sm:space-y-20 py-8 sm:py-12">
        
        {/* HERO SECTION */}
        <section className="max-w-5xl mx-auto px-4 text-center space-y-6">
          
          {/* Floating Pill Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-black shadow-lg animate-pulseGlow">
            <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>Formatação ABNT Automática sem Estresse</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-[1.1] drop-shadow-lg">
            SEU TRABALHO PRONTO <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              NO PADRÃO ABNT SEM COMPLICAÇÃO
            </span>
          </h2>

          {/* Phrase Box */}
          <div className="max-w-2xl mx-auto p-4 sm:p-5 bg-black/60 border border-cyan-500/30 rounded-3xl shadow-2xl space-y-1">
            <p className="text-cyan-300 text-sm sm:text-base font-black tracking-wide uppercase leading-relaxed">
              "Seu trabalho merece mais do que um “Ctrl+C, Ctrl+V e seja o que Deus quiser”."
            </p>
            <p className="text-slate-300 text-xs sm:text-sm font-semibold">
              Menos briga com o Word. Mais tempo pra fazer qualquer outra coisa.
            </p>
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              size="lg"
              onClick={onGoToAuth}
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-8 py-6 rounded-2xl shadow-xl shadow-cyan-500/30 text-sm sm:text-base border border-cyan-300/30 transition-all hover:scale-105"
            >
              Começar Meu Trabalho Agora
              <ArrowRight className="w-5 h-5 ml-2 animate-pulse" />
            </Button>
          </div>

          {/* Quick Stats Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-slate-300 font-bold">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Norma ABNT NBR</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Modelos FSAA, FSSS, CETASS, FATEC</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Aprovado por Estudantes</span>
            </div>
          </div>
        </section>

        {/* INTERACTIVE COMPARISON SHOWCASE: ANTES VS DEPOIS */}
        <section className="max-w-5xl mx-auto px-4">
          <div className="bg-[#071326]/90 backdrop-blur-2xl border border-cyan-500/30 p-5 sm:p-8 rounded-3xl shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-400/30">
                Visualização do Resultado
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white uppercase">
                Veja a Diferença do Seu Trabalho Formatado
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Alterne abaixo e veja como o sistema organiza o texto bruto em um documento acadêmico profissional
              </p>
            </div>

            {/* Selector Tabs */}
            <div className="flex justify-center space-x-2">
              <button
                type="button"
                onClick={() => setActiveTabPreview('sem_abnt')}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                  activeTabPreview === 'sem_abnt'
                    ? 'bg-red-500/20 text-red-300 border border-red-400/50 shadow-md'
                    : 'bg-black/40 text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                ❌ Como o texto chega (Desorganizado)
              </button>

              <button
                type="button"
                onClick={() => setActiveTabPreview('com_abnt')}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                  activeTabPreview === 'com_abnt'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-md'
                    : 'bg-black/40 text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                ✅ Como o app entrega (100% ABNT NBR)
              </button>
            </div>

            {/* Preview Card Display */}
            <div className="p-4 sm:p-6 bg-black/60 border border-white/15 rounded-2xl font-serif text-slate-200 min-h-[220px] transition-all relative overflow-hidden">
              {activeTabPreview === 'sem_abnt' ? (
                <div className="space-y-2 opacity-80 text-xs sm:text-sm font-mono text-red-200">
                  <div className="text-red-400 font-bold">1. introducao ao estudo de enfermagem</div>
                  <p className="text-justify leading-normal">
                    a enfermagem e uma ciencia que cuida do individuo de forma holistica. sem margens nem espacamento de 1.5 nem recuo de paragrafo nem numeracao de pagina no canto superior direito...
                  </p>
                  <div className="p-2 bg-red-950/40 border border-red-500/30 rounded text-[11px] text-red-300 mt-2">
                    ⚠️ Problemas comuns: Margens erradas, sem recuo de 1,25cm, sem sumário pontilhado, título fora da norma.
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs sm:text-sm text-slate-100 bg-white text-slate-900 p-5 rounded-xl shadow-2xl font-serif">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono border-b pb-1 border-slate-200">
                    <span>Margem Superior: 3cm | Esquerda: 3cm</span>
                    <span className="font-bold">Pág. 4</span>
                  </div>

                  <div className="font-bold uppercase text-[13px] text-black tracking-wide">
                    1. INTRODUÇÃO
                  </div>

                  <p className="text-justify leading-relaxed indent-6 text-slate-800 text-[12px]">
                    A transformação digital no ambiente acadêmico redefiniu a velocidade na produção do conhecimento científico. Através da automação normativa, os processos de alinhamento e paginação garantem a padronização segundo as diretrizes da norma ABNT NBR 14724.
                  </p>

                  <div className="ml-12 pl-3 border-l-2 border-slate-400 text-[10px] italic leading-tight text-slate-700 bg-slate-50 p-2 rounded">
                    "O cuidado de enfermagem fundamenta-se no conhecimento científico e na escuta qualificada do indivíduo." (SILVA, 2024, p. 45)
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* LOGOS DAS FACULDADES EM DESTAQUE */}
        <section className="max-w-5xl mx-auto px-4 space-y-4">
          <div className="text-center space-y-1">
            <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">
              Instituições de Ensino Suportadas
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase">
              Modelos com Logos e Dados das Faculdades
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#081326]/90 border border-white/15 p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center shadow-lg">
              <div className="bg-white p-2 rounded-xl border border-white/20 w-full flex items-center justify-center h-14">
                <img src="/logo_fsaa.png" alt="FSAA" className="max-h-10 w-auto object-contain" />
              </div>
              <span className="text-xs font-extrabold text-white">FSAA</span>
              <span className="text-[10px] text-cyan-300">Santo Antônio</span>
            </div>

            <div className="bg-[#081326]/90 border border-white/15 p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center shadow-lg">
              <div className="bg-white p-2 rounded-xl border border-white/20 w-full flex items-center justify-center h-14">
                <img src="/logo_fsss.png" alt="FSSS" className="max-h-10 w-auto object-contain" />
              </div>
              <span className="text-xs font-extrabold text-white">FSSS</span>
              <span className="text-[10px] text-cyan-300">Santíssimo Sacr.</span>
            </div>

            <div className="bg-[#081326]/90 border border-white/15 p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center shadow-lg">
              <div className="bg-white p-2 rounded-xl border border-white/20 w-full flex items-center justify-center h-14">
                <img src="/logo_cetass.png" alt="CETASS" className="max-h-10 w-auto object-contain" />
              </div>
              <span className="text-xs font-extrabold text-white">CETASS</span>
              <span className="text-[10px] text-emerald-300">Sra. Santana</span>
            </div>

            <div className="bg-[#081326]/90 border border-white/15 p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center shadow-lg">
              <div className="bg-white p-2 rounded-xl border border-white/20 w-full flex items-center justify-center h-14">
                <img src="/logo_fatec.png" alt="FATEC" className="max-h-10 w-auto object-contain" />
              </div>
              <span className="text-xs font-extrabold text-white">FATEC</span>
              <span className="text-[10px] text-blue-300">Tecnologia BA</span>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="max-w-6xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">
              Recursos do Sistema
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Tudo O Que Você Precisa Para Seu Trabalho
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#071326]/90 backdrop-blur-xl border border-white/15 p-5 rounded-3xl shadow-xl space-y-3 hover:border-cyan-400/50 transition-all hover:scale-[1.02]"
                >
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${feat.bg}`}>
                    <Icon className={`w-5 h-5 ${feat.color}`} />
                  </div>
                  <h4 className="font-extrabold text-white text-base">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS (PASSO A PASSO) */}
        <section className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">
              Passo a Passo
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Como Funciona em 3 Passos Simples
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((st, i) => (
              <div
                key={i}
                className="bg-[#071326]/90 border border-cyan-500/20 p-6 rounded-3xl shadow-xl space-y-3 relative overflow-hidden"
              >
                <div className="text-3xl font-black text-cyan-400/40 font-mono">
                  {st.step}
                </div>
                <h4 className="font-extrabold text-white text-base">
                  {st.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="max-w-5xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">
              Depoimentos de Alunos
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Quem Usou, Aprovou Sem Correções
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-[#071326]/90 border border-white/15 p-5 rounded-3xl shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex text-amber-400">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-200 italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <h5 className="font-extrabold text-white text-xs">
                    {t.name}
                  </h5>
                  <p className="text-[10px] text-cyan-300 font-semibold">
                    {t.course}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="max-w-3xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">
              Dúvidas Frequentes
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Perguntas e Respostas
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-[#071326]/90 border border-white/15 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 text-left font-extrabold text-xs sm:text-sm text-white flex items-center justify-between gap-2 hover:bg-white/5"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-slate-300 border-t border-white/10 leading-relaxed bg-black/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION CARD */}
        <section className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-cyan-950/90 via-[#081b38]/95 to-indigo-950/90 backdrop-blur-2xl border border-cyan-400/40 p-6 sm:p-10 rounded-3xl shadow-2xl text-center space-y-5 relative overflow-hidden">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Pronto para Entregar Seu Trabalho?
              </h3>
              <p className="text-xs sm:text-sm text-cyan-200 max-w-lg mx-auto">
                Acesse agora gratuitamente e formate seu trabalho acadêmico em minutos sem esquentar a cabeça com o Word.
              </p>
            </div>

            <Button
              size="lg"
              onClick={onGoToAuth}
              className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-8 py-6 rounded-2xl shadow-xl shadow-cyan-500/30 text-sm sm:text-base border border-cyan-300/30 transition-all hover:scale-105"
            >
              Criar e Formatar Meu Trabalho
              <ArrowRight className="w-5 h-5 ml-2 animate-pulse" />
            </Button>
          </div>
        </section>

        {/* DEVELOPER CREDITS FOOTER BOX */}
        <section className="max-w-xl mx-auto px-4 pb-4">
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
              className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white font-extrabold text-[10px] px-3.5 py-1 rounded-xl shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@theu_souz2</span>
            </a>
          </div>
        </section>

      </main>
    </div>
  );
};