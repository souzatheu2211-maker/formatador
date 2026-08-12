import React, { useState, useEffect } from 'react';
import {
  Plus,
  FolderOpen,
  FileText,
  Trash2,
  Edit3,
  GraduationCap,
  Sparkles,
  HeartPulse,
  Scale,
  Calculator,
  Brain,
  Laptop,
  Cog,
  Briefcase,
  Menu,
  Save,
  Camera,
  Building2,
  ShieldAlert,
  Upload,
  Check,
  MessageSquarePlus,
  Send,
  MessageCircle,
  UserCheck,
  Quote,
  RefreshCw,
  HelpCircle,
  ListTree,
  BookMarked,
  FileDown,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { FSSS_TEMPLATES, FsssCourseTemplate } from '@/lib/abnt/fsssTemplates';
import { CETASS_TEMPLATES, CetassCourseTemplate } from '@/lib/abnt/cetassTemplates';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';
import { showSuccess, showError } from '@/utils/toast';

const DAILY_QUOTES = [
  "Respira. O trabalho não vai se fazer sozinho… ou vai?",
  "Menos sofrimento, mais trabalho pronto.",
  "Seu professor pediu ABNT. Você pediu socorro.",
  "Calma, ainda dá tempo de entregar.",
  "Mais um trabalho salvo da formatação.",
  "O conteúdo é seu. A formatação é comigo.",
  "Seu trabalho merece mais que 2h da manhã.",
  "Café na mão, trabalho na tela.",
  "Hoje você entrega. Amanhã você dorme.",
  "A missão: tirar esse trabalho da sua cabeça.",
  "Seu TCC agradece. Seu sono também.",
  "Porque formatar trabalho não deveria ser matéria da faculdade.",
  "Professor: ‘Está nas normas?’ Você: ‘Claro.’",
  "Mais organização, menos desespero.",
  "Um trabalho por vez. Um surto por semestre.",
  "Aquele trabalho que você deixou pra última hora?",
  "Não prometemos nota 10. Mas a formatação vai.",
  "Seu trabalho, agora com cara de trabalho sério.",
  "Chega de brigar com margem, recuo e sumário.",
  "Você escreve. A gente deixa bonito.",
];

function getQuoteIndexForToday(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return dayOfYear % DAILY_QUOTES.length;
}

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
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trabalhos' | 'modelos' | 'cetass' | 'adm' | 'perfil' | 'tutorial'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projects, setProjects] = useState<AbntProject[]>([]);
  const [dbCustomTemplates, setDbCustomTemplates] = useState<any[]>([]);

  // Sistema de Frase do Dia
  const [quoteIndex, setQuoteIndex] = useState<number>(getQuoteIndexForToday());

  // Sugestões enviadas pelos estudantes (para visualização do ADM)
  const [suggestionsList, setSuggestionsList] = useState<any[]>([]);
  const [userSuggestionText, setUserSuggestionText] = useState('');
  const [isSendingSuggestion, setIsSendingSuggestion] = useState(false);

  // Profile Edit State
  const [nickname, setNickname] = useState(
    currentUser?.user_metadata?.nickname || currentUser?.email?.split('@')[0] || 'Estudante'
  );
  const [avatarUrl, setAvatarUrl] = useState('');

  // Admin Model Form State
  const [adminInstName, setAdminInstName] = useState('CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA');
  const [adminCourseName, setAdminCourseName] = useState('');
  const [adminCity, setAdminCity] = useState('Alagoinhas');
  const [adminState, setAdminState] = useState('BA');
  const [adminCategory, setAdminCategory] = useState('CETASS');
  const [adminLogoUrl, setAdminLogoUrl] = useState('/logo_cetass.png');
  const [adminYear, setAdminYear] = useState('2026');
  const [isSubmittingTemplate, setIsSubmittingTemplate] = useState(false);

  const isAdmin = currentUser?.email?.toLowerCase() === 'theu@app.com';

  const presetInstitutions = [
    'CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA',
    'FACULDADE SANTÍSSIMO SACRAMENTO',
    'FACULDADE DE TECNOLOGIA DA BAHIA',
  ];

  useEffect(() => {
    setProjects(getSavedProjects());
    fetchDbCustomTemplates();
    loadUserProfile();
    fetchSuggestions();
  }, [currentUser]);

  const loadUserProfile = async () => {
    if (!currentUser?.id) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .single();

      if (!error && data) {
        if (data.nickname) setNickname(data.nickname);
        if (data.avatar_url) setAvatarUrl(data.avatar_url);
      }
    } catch (err) {
      console.error('Error fetching profile from Supabase', err);
    }
  };

  const saveUserProfileToDb = async (newNickname: string, newAvatarUrl: string) => {
    if (!currentUser?.id) return;
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: currentUser.id,
          email: currentUser.email,
          nickname: newNickname,
          avatar_url: newAvatarUrl,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      showSuccess('Perfil salvo e sincronizado com sucesso!');
    } catch (err: any) {
      console.error('Failed to sync profile with DB', err);
      showError('Erro ao salvar perfil no banco de dados.');
    }
  };

  const fetchDbCustomTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from('custom_templates')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setDbCustomTemplates(data);
      }
    } catch (err) {
      console.error('Failed to load custom templates from Supabase', err);
    }
  };

  const fetchSuggestions = async () => {
    try {
      const { data, error } = await supabase
        .from('suggestions')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setSuggestionsList(data);
      }
    } catch (err) {
      console.error('Failed to load suggestions from Supabase', err);
    }
  };

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % DAILY_QUOTES.length);
  };

  const handleSendSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userSuggestionText.trim()) {
      showError('Escreva a sua sugestão antes de enviar.');
      return;
    }

    setIsSendingSuggestion(true);

    try {
      const { error } = await supabase.from('suggestions').insert([
        {
          user_id: currentUser?.id || null,
          user_name: nickname || 'Estudante Anônimo',
          user_email: currentUser?.email || 'Sem e-mail',
          content: userSuggestionText.trim(),
        },
      ]);

      if (error) throw error;

      showSuccess('Obrigado! Sua sugestão foi enviada diretamente para o Matheus Souza.');
      setUserSuggestionText('');
      fetchSuggestions();
    } catch (err: any) {
      console.error(err);
      showError('Erro ao enviar sugestão. Tente novamente.');
    } finally {
      setIsSendingSuggestion(false);
    }
  };

  const handleDeleteSuggestion = async (id: string) => {
    try {
      const { error } = await supabase.from('suggestions').delete().eq('id', id);
      if (error) throw error;
      showSuccess('Sugestão apagada.');
      fetchSuggestions();
    } catch (err) {
      showError('Erro ao deletar mensagem.');
    }
  };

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
    setProjects(getSavedProjects());
    onOpenProject(newProj);
    showSuccess(`Modelo ${template.courseName} (FSSS) salvo e aberto com sucesso!`);
  };

  const handleOpenCetassTemplate = (template: CetassCourseTemplate) => {
    const newProj = {
      ...template.project,
      id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveActiveProject(newProj);
    setProjects(getSavedProjects());
    onOpenProject(newProj);
    showSuccess(`Modelo ${template.courseName} (CETASS) salvo e aberto com sucesso!`);
  };

  const handleOpenDbCustomTemplate = (customTpl: any) => {
    const newProj: AbntProject = {
      id: 'proj-' + Date.now(),
      title: `Trabalho Acadêmico - ${customTpl.institution_name}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      institution: {
        name: customTpl.institution_name.toUpperCase(),
        course: `CURSO DE ${customTpl.institution_course.toUpperCase()}`,
        city: customTpl.institution_city.toUpperCase(),
        state: customTpl.institution_state.toUpperCase(),
        logoUrl: customTpl.logo_url || '',
      },
      students: [{ id: 'st-custom-1', name: 'NOME DO ESTUDANTE' }],
      academic: {
        discipline: 'Metodologia Científica',
        advisor: 'Prof. Dr. Orientador',
        title: customTpl.academic_title || `TÍTULO DO TRABALHO ACADÊMICO - ${customTpl.institution_name.toUpperCase()}`,
        subtitle: customTpl.academic_subtitle || 'Subtítulo explicativo do trabalho',
        workType: (customTpl.work_type as any) || 'Trabalho acadêmico',
        year: customTpl.year || '2026',
        useOnlyYear: true,
      },
      settings: {
        paperSize: 'A4',
        marginTopCm: 3,
        marginBottomCm: 2,
        marginLeftCm: 3,
        marginRightCm: 2,
        fontFamily: 'Times New Roman',
        fontSizePt: 12,
        lineSpacing: '1.5',
        firstLineIndentCm: 1.25,
        pageNumberPosition: 'top-right',
        showPageNumbersOnPreTextual: false,
        natureText: 'Trabalho acadêmico apresentado como requisito parcial para obtenção de nota na disciplina.',
      },
      sections: customTpl.sections && customTpl.sections.length > 0 ? customTpl.sections : [
        {
          id: 'sec-custom-intro',
          title: 'INTRODUÇÃO',
          level: 1,
          type: 'introducao',
          order: 1,
          content: `<p>Este trabalho é desenvolvido no âmbito do ${customTpl.institution_course} da ${customTpl.institution_name}.</p>`,
        },
        {
          id: 'sec-custom-obj',
          title: 'OBJETIVOS',
          level: 1,
          type: 'secao',
          order: 2,
          content: '<p>Apresentam-se a seguir os objetivos deste estudo.</p>',
        },
        {
          id: 'sec-custom-concl',
          title: 'CONSIDERAÇÕES FINAIS',
          level: 1,
          type: 'conclusao',
          order: 3,
          content: '<p>Síntese das considerações finais do trabalho.</p>',
        },
      ],
      references: customTpl.reference_items || customTpl.references || [],
    };

    saveActiveProject(newProj);
    setProjects(getSavedProjects());
    onOpenProject(newProj);
    showSuccess(`Modelo ${customTpl.institution_name} carregado e aberto com sucesso!`);
  };

  const handleDelete = (id: string) => {
    const updated = deleteProject(id);
    setProjects(updated);
    showSuccess('Trabalho removido.');
  };

  const handleSelectPresetInst = (instName: string) => {
    setAdminInstName(instName);
    setAdminCity('Alagoinhas');
    setAdminState('BA');
    setAdminYear('2026');
    setAdminCategory('Alagoinhas - BA');
    showSuccess(`Selecionado: ${instName} (Alagoinhas - BA 2026)`);
  };

  const handleAdminLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAdminLogoUrl(event.target?.result as string);
        showSuccess('Logo da instituição carregada!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateAdminTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminInstName.trim() || !adminCourseName.trim()) {
      showError('Informe o Nome da Instituição e o Nome do Curso.');
      return;
    }

    setIsSubmittingTemplate(true);

    try {
      const { error } = await supabase.from('custom_templates').insert([
        {
          institution_name: adminInstName.trim(),
          institution_course: adminCourseName.trim(),
          institution_city: adminCity.trim() || 'Alagoinhas',
          institution_state: adminState.trim() || 'BA',
          logo_url: adminLogoUrl,
          category: adminCategory || 'CETASS',
          academic_title: `TÍTULO DO TRABALHO ACADÊMICO - ${adminInstName.trim().toUpperCase()}`,
          year: adminYear || '2026',
        },
      ]);

      if (error) throw error;

      showSuccess(`Modelo de "${adminCourseName}" para "${adminInstName}" criado com sucesso!`);
      setAdminCourseName('');
      fetchDbCustomTemplates();
    } catch (err: any) {
      console.error(err);
      showError(err.message || 'Erro ao criar modelo no banco de dados.');
    } finally {
      setIsSubmittingTemplate(false);
    }
  };

  const handleDeleteCustomTemplate = async (templateId: string) => {
    try {
      const { error } = await supabase
        .from('custom_templates')
        .delete()
        .eq('id', templateId);

      if (error) throw error;

      showSuccess('Modelo removido do sistema.');
      fetchDbCustomTemplates();
    } catch (err: any) {
      showError('Falha ao deletar modelo.');
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setAvatarUrl(url);
        saveUserProfileToDb(nickname, url);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    saveUserProfileToDb(nickname, avatarUrl);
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

  const userInitial = nickname ? nickname.charAt(0).toUpperCase() : 'E';

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      <div className="absolute inset-0 bg-[#050b14]/75 backdrop-blur-[2px] pointer-events-none" />

      {/* Drawer do Menu Lateral */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        currentUser={{ ...currentUser, email: currentUser?.email, nickname, is_admin: isAdmin }}
        onLogout={onLogout}
        avatarUrl={avatarUrl}
      />

      {/* Bar Superior Header */}
      <header className="bg-[#081224]/85 backdrop-blur-2xl border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(true)}
            className="text-white hover:bg-white/10 h-8 w-8 rounded-xl bg-white/5 border border-white/10 shrink-0"
            title="Menu"
          >
            <Menu className="w-4 h-4" />
          </Button>

          <span className="font-extrabold text-xs sm:text-sm text-white tracking-tight uppercase">
            THEU FORMATA PRA VC
          </span>
        </div>

        <Button
          onClick={handleCreateNew}
          size="sm"
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl shrink-0"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          + Trabalho
        </Button>
      </header>

      {/* Conteúdo das Abas */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-3 sm:p-6 space-y-5 z-10">
        
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* Dashboard Boas-Vindas */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* Usuário Foto & Saudação */}
                <div className="flex items-center space-x-3.5">
                  <div className="relative">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Foto de Perfil" className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400 shadow-xl shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white font-black text-xl flex items-center justify-center shadow-xl border border-white/20 shrink-0">
                        {userInitial}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="inline-flex items-center space-x-1.5 bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      <span>Painel do Estudante</span>
                    </div>

                    <h2 className="text-lg sm:text-2xl font-black text-white capitalize mt-0.5">
                      Eae, {nickname}!
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={handleCreateNew}
                    size="sm"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3.5 rounded-xl"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Novo Trabalho
                  </Button>

                  <Button
                    onClick={() => setActiveTab('modelos')}
                    variant="outline"
                    size="sm"
                    className="bg-white/10 border-white/20 text-slate-200 hover:bg-white/20 text-xs h-8 px-3.5 rounded-xl"
                  >
                    <GraduationCap className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                    Modelos FSSS
                  </Button>

                  <Button
                    onClick={() => setActiveTab('cetass')}
                    variant="outline"
                    size="sm"
                    className="bg-white/10 border-white/20 text-slate-200 hover:bg-white/20 text-xs h-8 px-3.5 rounded-xl"
                  >
                    <Building2 className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                    Modelos CETASS
                  </Button>
                </div>
              </div>

              {/* Frase Fatos */}
              <div className="p-3.5 bg-black/40 border border-white/15 rounded-2xl">
                <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase leading-relaxed">
                  "ESSE APP É PRA VC CLT QUE ESTUDA E NAO TEM TEMPO PRA ESSAS CHATICES DE ABNT."
                </p>
              </div>
            </div>

            {/* CARD DESTACADO DA FRASE DO DIA DINÂMICA */}
            <div className="bg-gradient-to-r from-cyan-950/90 via-[#07152b]/95 to-indigo-950/90 backdrop-blur-xl border border-cyan-400/40 p-5 sm:p-6 rounded-3xl shadow-2xl relative overflow-hidden space-y-3">
              <div className="flex items-center justify-between border-b border-cyan-500/30 pb-2">
                <div className="flex items-center space-x-2">
                  <Quote className="w-5 h-5 text-cyan-400" />
                  <span className="text-xs font-black uppercase text-cyan-300 tracking-wider">
                    FRASE DO DIA (#{quoteIndex + 1} DE 20)
                  </span>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNextQuote}
                  className="text-xs bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-400/30 h-7 px-3 rounded-xl font-bold flex items-center gap-1.5"
                  title="Ver outra frase do dia"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Outra Frase</span>
                </Button>
              </div>

              <div className="py-2 px-1">
                <p className="text-base sm:text-xl font-black text-white italic leading-relaxed tracking-tight drop-shadow-md">
                  "{DAILY_QUOTES[quoteIndex]}"
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-cyan-300/80 pt-1 font-semibold">
                <span>Modo de Rotação Automática Ativado</span>
                <span>Uma frase motivacional nova a cada dia!</span>
              </div>
            </div>

            {/* CAIXINHA DE SUGESTÃO PARA O CRIADOR DO APP */}
            <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-2xl space-y-3">
              <div className="flex items-center space-x-2">
                <MessageSquarePlus className="w-5 h-5 text-cyan-400" />
                <h3 className="font-extrabold text-white text-sm sm:text-base">
                  Mande uma Sugestão ou Ideia para o Criador (Matheus Souza)
                </h3>
              </div>
              <p className="text-xs text-slate-300">
                Tem alguma ideia de recurso, modelo ou melhoria para o app? Digite abaixo e o criador receberá sua mensagem diretamente no painel de controle!
              </p>

              <form onSubmit={handleSendSuggestion} className="space-y-3 pt-1">
                <textarea
                  value={userSuggestionText}
                  onChange={(e) => setUserSuggestionText(e.target.value)}
                  placeholder="Ex: Matheus, podia colocar um modelo para o curso X ou um botão para..."
                  rows={3}
                  className="w-full p-3 bg-black/60 border border-white/20 text-white rounded-2xl text-xs focus:ring-2 focus:ring-cyan-400 focus:outline-none placeholder-slate-400"
                />

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={isSendingSuggestion}
                    size="sm"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-9 px-4 rounded-xl shadow-lg shadow-cyan-500/20"
                  >
                    {isSendingSuggestion ? (
                      'Enviando...'
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 mr-1.5" />
                        Enviar Sugestão
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>

          </div>
        )}

        {/* TAB 2: MEUS TRABALHOS */}
        {activeTab === 'trabalhos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-cyan-400" />
                  Meus Trabalhos Salvos
                </h2>
              </div>

              <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl">
                <Plus className="w-3.5 h-3.5 mr-1" />
                Novo
              </Button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-10 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 space-y-3">
                <FileText className="w-10 h-10 text-slate-400 mx-auto" />
                <p className="text-slate-200 font-medium text-xs">
                  Nenhum trabalho salvo ainda.
                </p>
                <Button onClick={handleCreateNew} size="sm" className="bg-cyan-600 text-white text-xs font-bold h-8 px-3 rounded-xl">
                  Criar Trabalho
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Mobile Touch Cards */}
                <div className="grid grid-cols-1 gap-3 sm:hidden">
                  {projects.map((proj) => (
                    <div key={proj.id} className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl space-y-3 shadow-xl">
                      <div>
                        <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-2 py-0.5 rounded text-[10px] font-bold">
                          {proj.academic.workType}
                        </span>
                        <h3 className="font-extrabold text-white text-sm mt-1.5 leading-snug">
                          {proj.academic.title || proj.title}
                        </h3>
                        <p className="text-[11px] text-slate-300 mt-0.5">
                          {proj.institution.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/10 gap-2">
                        <Button
                          size="sm"
                          onClick={() => onOpenProject(proj)}
                          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl flex-1"
                        >
                          <Edit3 className="w-3.5 h-3.5 mr-1" />
                          Editar Trabalho
                        </Button>

                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(proj.id)}
                          className="text-slate-300 hover:text-red-400 h-8 w-8 p-0 rounded-xl bg-white/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-200">
                    <thead className="bg-black/40 text-cyan-300 font-bold border-b border-white/10 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Título</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3">Instituição</th>
                        <th className="p-3">Atualizado</th>
                        <th className="p-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {projects.map((proj) => (
                        <tr key={proj.id} className="hover:bg-white/10 transition-colors">
                          <td className="p-3 font-bold text-white max-w-xs truncate">
                            {proj.academic.title || proj.title}
                          </td>
                          <td className="p-3">
                            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-2 py-0.5 rounded text-[10px] font-semibold">
                              {proj.academic.workType}
                            </span>
                          </td>
                          <td className="p-3 text-slate-300 text-[11px] truncate max-w-[120px]">
                            {proj.institution.name}
                          </td>
                          <td className="p-3 text-slate-300 text-[11px]">
                            {new Date(proj.updatedAt).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="p-3 text-right space-x-1 shrink-0">
                            <Button
                              size="sm"
                              onClick={() => onOpenProject(proj)}
                              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] h-7 px-3 rounded-lg"
                            >
                              <Edit3 className="w-3 h-3 mr-1" />
                              Editar
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(proj.id)}
                              className="text-slate-300 hover:text-red-400 h-7 w-7 p-0 rounded-lg"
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
            
            {/* Header Box */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-3">
                <img
                  src="/logo_fsss.png"
                  alt="Logo FSSS"
                  className="h-10 w-auto bg-white p-1 rounded-lg shrink-0"
                />
                <div>
                  <h2 className="text-base font-black text-white">
                    Faculdade Santíssimo Sacramento (FSSS)
                  </h2>
                  <p className="text-[11px] text-cyan-300 font-semibold">
                    Alagoinhas - BA • Modelos 2026
                  </p>
                </div>
              </div>

              {/* Quote FSSS */}
              <div className="p-3 bg-black/40 border border-white/15 rounded-xl">
                <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase">
                  "SE VC ESTUDA NA SANTISSIMO IGUAL EU, MELHOR AINDA, POIS JA TEM MODELOS PRONTOS KKKKKKK"
                </p>
              </div>
            </div>

            {/* Model Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FSSS_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => handleOpenTemplate(tpl)}
                  className="bg-white/10 backdrop-blur-md border border-white/20 hover:border-cyan-400 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xl hover:scale-[1.02]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-white/10 border border-white/15">
                        {renderCourseIcon(tpl.id)}
                      </div>
                      <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/20 border border-cyan-400/30 px-2 py-0.5 rounded">
                        2026
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-white text-sm">
                        {tpl.courseName}
                      </h4>
                      <p className="text-[11px] text-slate-300">
                        FSSS Alagoinhas-BA
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-8 shadow-md"
                  >
                    <Save className="w-3.5 h-3.5 mr-1" />
                    Salvar e Usar →
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MODELOS CETASS */}
        {activeTab === 'cetass' && (
          <div className="space-y-4">
            
            {/* Header Box CETASS */}
            <div className="bg-white/10 backdrop-blur-md border border-emerald-400/30 p-4 sm:p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-3">
                <img
                  src="/logo_cetass.png"
                  alt="Logo CETASS"
                  className="h-12 w-auto bg-white p-1 rounded-xl shrink-0 shadow-md"
                />
                <div>
                  <h2 className="text-base font-black text-white">
                    CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA (CETASS)
                  </h2>
                  <p className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">
                    ALAGOINHAS - BA • MODELOS 2026
                  </p>
                </div>
              </div>

              <div className="p-3 bg-black/40 border border-emerald-500/30 rounded-xl">
                <p className="text-emerald-300 text-xs sm:text-sm font-black tracking-wide uppercase">
                  "MODELOS TÉCNICOS E DE ESPECIALIZAÇÃO DO CETASS PRONTOS COM FORMATO OFICIAL ABNT."
                </p>
              </div>
            </div>

            {/* Custom Admin Templates for CETASS if created */}
            {dbCustomTemplates.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                  Modelos Adicionados no Banco de Dados
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {dbCustomTemplates.map((custom) => (
                    <div
                      key={custom.id}
                      onClick={() => handleOpenDbCustomTemplate(custom)}
                      className="bg-white/10 backdrop-blur-md border border-white/20 hover:border-emerald-400 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xl hover:scale-[1.02]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          {custom.logo_url ? (
                            <img src={custom.logo_url} alt="Logo" className="h-8 max-w-[120px] object-contain bg-white p-0.5 rounded" />
                          ) : (
                            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                              <Building2 className="w-4 h-4" />
                            </div>
                          )}
                          <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 rounded">
                            {custom.year || '2026'}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-white text-sm">
                            {custom.institution_course}
                          </h4>
                          <p className="text-[11px] text-slate-300">
                            {custom.institution_name}
                          </p>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl h-8 shadow-md"
                      >
                        <Save className="w-3.5 h-3.5 mr-1" />
                        Usar Modelo →
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* List of Official CETASS Courses */}
            <div className="space-y-2 pt-1">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Cursos do CETASS (Alagoinhas - BA 2026)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CETASS_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => handleOpenCetassTemplate(tpl)}
                    className="bg-white/10 backdrop-blur-md border border-white/20 hover:border-emerald-400 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xl hover:scale-[1.02]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 rounded">
                          CETASS 2026
                        </span>
                      </div>

                      <div>
                        <h4 className="font-extrabold text-white text-xs sm:text-sm leading-snug">
                          {tpl.courseName}
                        </h4>
                        <p className="text-[10px] text-slate-300 mt-1">
                          CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA
                        </p>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl h-8 shadow-md"
                    >
                      <Save className="w-3.5 h-3.5 mr-1" />
                      Usar Modelo CETASS →
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: TUTORIAL PASSO A PASSO */}
        {activeTab === 'tutorial' && (
          <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
            
            {/* Tutorial Header */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-2">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                    Tutorial Passo a Passo: Como Criar Seu Trabalho
                  </h2>
                  <p className="text-xs text-slate-300">
                    Aprenda a usar todas as etapas do editor para entregar seu trabalho no padrão ABNT sem complicação!
                  </p>
                </div>
              </div>
            </div>

            {/* Passos do Tutorial */}
            <div className="space-y-4">
              
              {/* Passo 1 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    1
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      Passo 1: Criar um Novo Trabalho ou Usar um Modelo Pronto
                    </h3>
                    <p className="text-xs text-cyan-300">Escolha a melhor opção para começar</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-2 pl-2">
                  <p>• <strong>Opção A (Do Zero):</strong> Clique em <strong>"+ Novo Trabalho"</strong> no topo do app para começar um projeto em branco.</p>
                  <p>• <strong>Opção B (Modelo Pronto):</strong> Acesse as abas <strong>"Modelos FSSS"</strong> ou <strong>"Modelos CETASS"</strong> e selecione o modelo do seu curso para já começar com a instituição e estrutura pré-preenchidas.</p>
                </div>
              </div>

              {/* Passo 2 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    2
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-cyan-400" />
                      Passo 2: Configuração Geral do Trabalho (Etapa 1 do Editor)
                    </h3>
                    <p className="text-xs text-cyan-300">Preencha os dados da capa e folha de rosto</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-1.5 pl-2">
                  <p>• Informe o <strong>Nome da Instituição</strong> (Ex: CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA), Nome do Curso, Cidade e Estado.</p>
                  <p>• Adicione os <strong>Alunos/Autores</strong> do trabalho. Se for em grupo, clique em "+ Aluno".</p>
                  <p>• Digite o <strong>Título</strong> do Trabalho, <strong>Orientador(a)</strong> e personalize a <strong>Natureza do Trabalho</strong> se necessário.</p>
                  <p>• Você também pode enviar a <strong>Logo da Instituição</strong> no formato PNG ou JPG.</p>
                </div>
              </div>

              {/* Passo 3 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    3
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <ListTree className="w-4 h-4 text-cyan-400" />
                      Passo 3: Estrutura e Sumário Automático (Etapa 2 do Editor)
                    </h3>
                    <p className="text-xs text-cyan-300">Organize os capítulos e subseções</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-1.5 pl-2">
                  <p>• Use os <strong>Atalhos Rápidos</strong> (+ INTRODUÇÃO, + OBJETIVOS, + METODOLOGIA) para montar seu sumário em 1 clique.</p>
                  <p>• Defina a hierarquia escolhendo <strong>Nível 1</strong> (Capítulo Principal Ex: 1. INTRODUÇÃO) ou <strong>Nível 2</strong> (Subtópico Ex: 1.1 Objetivo Geral).</p>
                  <p>• <strong>Dica com IA:</strong> Clique no botão <strong>"Organizar com IA"</strong> para colar o texto do seu trabalho e deixar o sistema gerar o sumário sozinho!</p>
                </div>
              </div>

              {/* Passo 4 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    4
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-400" />
                      Passo 4: Redação dos Capítulos e Citações (Etapa 3 do Editor)
                    </h3>
                    <p className="text-xs text-cyan-300">Escreva livremente o seu conteúdo</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-1.5 pl-2">
                  <p>• Selecione o capítulo no menu à esquerda e digite ou cole seu texto normalmente.</p>
                  <p>• Clique em <strong>"Expandir (Pop-Up)"</strong> para abrir um editor em tela cheia super espaçoso para escrever com conforto.</p>
                  <p>• <strong>Citações Longas (+3 linhas):</strong> Clique no botão <strong>"+ Citação Longa (4cm)"</strong> para inserir trechos que exigem recuo oficial ABNT de 4cm da margem e fonte menor (10pt).</p>
                </div>
              </div>

              {/* Passo 5 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    5
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <BookMarked className="w-4 h-4 text-cyan-400" />
                      Passo 5: Referências Bibliográficas (Etapa 4 do Editor)
                    </h3>
                    <p className="text-xs text-cyan-300">Norma NBR 6023 em ordem alfabética</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-1.5 pl-2">
                  <p>• Cadastre os Livros, Artigos e Sites consultados preenchendo o formulário guiado ou colando a referência pronta em modo manual.</p>
                  <p>• O sistema ordena automaticamente todas as referências em ordem alfabética no final do seu documento conforme a norma oficial.</p>
                </div>
              </div>

              {/* Passo 6 */}
              <div className="bg-[#0b162b]/85 backdrop-blur-md border border-cyan-500/30 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center space-x-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-2xl bg-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                    6
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-sm sm:text-base flex items-center gap-2">
                      <FileDown className="w-4 h-4 text-cyan-400" />
                      Passo 6: Validação & Download do PDF Vetorial (Etapas 5 e 6)
                    </h3>
                    <p className="text-xs text-cyan-300">Gere e baixe seu trabalho finalizado</p>
                  </div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-1.5 pl-2">
                  <p>• Na etapa de Validação, o app verifica as margens (3cm superior/esquerda e 2cm inferior/direita) e font-family (Times New Roman / Arial).</p>
                  <p>• Na etapa de Prévia, confira as folhas A4 e clique no botão <strong>"Gerar e Baixar PDF"</strong> para baixar o documento vetorial com texto pesquisável e perfeito para impressão e envio ao professor!</p>
                </div>
              </div>

              {/* Action Start Button */}
              <div className="pt-3 text-center">
                <Button
                  onClick={handleCreateNew}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black px-6 py-4 rounded-2xl shadow-xl text-xs sm:text-sm"
                >
                  Entendi tudo! Criar Meu Trabalho Agora
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

            </div>

          </div>
        )}

        {/* TAB 6: PAINEL EXCLUSIVO DO ADMIN (theu@app.com) */}
        {activeTab === 'adm' && isAdmin && (
          <div className="space-y-6 max-w-4xl mx-auto">
            
            {/* CAIXINHA DE SUGESTÕES RECEBIDAS DOS ALUNOS */}
            <div className="bg-[#0b162b]/90 backdrop-blur-md border border-cyan-400/40 p-5 rounded-3xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5 text-cyan-400" />
                  <div>
                    <h3 className="text-base font-black text-white">
                      Sugestões e Mensagens Recebidas ({suggestionsList.length})
                    </h3>
                    <p className="text-xs text-slate-300">
                      Mensagens enviadas pelos alunos com ideias de melhoria para o app
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={fetchSuggestions}
                  className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 h-8 rounded-xl"
                >
                  Atualizar Lista
                </Button>
              </div>

              {suggestionsList.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2 text-center">
                  Nenhuma sugestão enviada por alunos até o momento.
                </p>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {suggestionsList.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-3.5 bg-black/50 border border-white/15 rounded-2xl flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center space-x-2">
                          <UserCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span className="font-extrabold text-white text-xs">{msg.user_name}</span>
                          <span className="text-[11px] text-cyan-300 font-mono">({msg.user_email})</span>
                          <span className="text-[10px] text-slate-400 ml-auto">
                            {new Date(msg.created_at).toLocaleDateString('pt-BR')} às {new Date(msg.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-200 text-xs bg-white/5 p-2.5 rounded-xl border border-white/10 leading-relaxed font-sans">
                          "{msg.content}"
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSuggestion(msg.id)}
                        className="text-red-400 hover:bg-red-500/20 h-8 w-8 p-0 rounded-xl shrink-0 self-end sm:self-start"
                        title="Apagar mensagem"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* PAINEL DE CRIAÇÃO DE MODELOS DO ADM */}
            <div className="bg-white/10 backdrop-blur-md border border-amber-400/40 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-6 h-6 text-amber-400 animate-pulse" />
                  <div>
                    <h2 className="text-lg font-black text-white">
                      Painel do Administrador
                    </h2>
                    <p className="text-xs text-amber-300 font-semibold">
                      Cadastrar novos cursos e modelos (Alagoinhas - BA 2026)
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Preset Institution Buttons */}
              <div className="space-y-2">
                <Label className="text-xs font-bold text-cyan-300 uppercase tracking-wide">
                  Clique para Selecionar a Instituição (Alagoinhas - BA 2026):
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {presetInstitutions.map((inst) => {
                    const isSelected = adminInstName === inst;
                    return (
                      <button
                        key={inst}
                        type="button"
                        onClick={() => handleSelectPresetInst(inst)}
                        className={`p-3 rounded-2xl text-xs font-extrabold text-left border transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-amber-500/25 border-amber-400 text-amber-300 shadow-lg'
                            : 'bg-black/40 border-white/15 text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        <span className="leading-tight">{inst}</span>
                        {isSelected && <Check className="w-4 h-4 text-amber-400 shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form to create new Model */}
              <form onSubmit={handleCreateAdminTemplate} className="space-y-4 pt-2 border-t border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-bold text-slate-200">Nome da Instituição Selecionada</Label>
                    <Input
                      placeholder="Ex: CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA"
                      value={adminInstName}
                      onChange={(e) => setAdminInstName(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9 font-bold"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-bold text-amber-300 uppercase">
                      Digite o Nome do Novo Curso (Ex: Técnico em Enfermagem):
                    </Label>
                    <Input
                      placeholder="Ex: Técnico em Enfermagem"
                      value={adminCourseName}
                      onChange={(e) => setAdminCourseName(e.target.value)}
                      className="bg-black/60 border-amber-400/50 text-white text-xs rounded-xl h-10 focus:ring-2 focus:ring-amber-400"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Cidade</Label>
                    <Input
                      placeholder="Alagoinhas"
                      value={adminCity}
                      onChange={(e) => setAdminCity(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Estado (UF)</Label>
                    <Input
                      placeholder="BA"
                      value={adminState}
                      onChange={(e) => setAdminState(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Categoria</Label>
                    <Input
                      value={adminCategory}
                      onChange={(e) => setAdminCategory(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Ano</Label>
                    <Input
                      placeholder="2026"
                      value={adminYear}
                      onChange={(e) => setAdminYear(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>
                </div>

                {/* Logo Upload for Admin Model */}
                <div className="pt-2">
                  <Label className="text-xs font-bold text-slate-200 block mb-1.5">Logo da Instituição (Opcional)</Label>
                  {adminLogoUrl ? (
                    <div className="flex items-center space-x-3 p-2 bg-black/40 border border-white/20 rounded-xl">
                      <img src={adminLogoUrl} alt="Logo" className="h-10 w-auto bg-white p-1 rounded" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => setAdminLogoUrl('')}
                        className="text-[10px] h-7 px-2"
                      >
                        Remover Logo
                      </Button>
                    </div>
                  ) : (
                    <div className="border border-dashed border-white/20 rounded-xl p-3 text-center bg-black/30">
                      <label htmlFor="admin-logo-file" className="cursor-pointer inline-flex items-center space-x-2 text-xs text-amber-300 font-bold hover:underline">
                        <Upload className="w-4 h-4" />
                        <span>Carregar Imagem da Logo</span>
                        <input
                          id="admin-logo-file"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleAdminLogoUpload}
                        />
                      </label>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmittingTemplate}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs h-10 rounded-xl shadow-lg shadow-amber-500/20"
                >
                  {isSubmittingTemplate ? 'Salvando Modelo...' : 'Publicar Novo Modelo no Sistema'}
                </Button>
              </form>
            </div>

            {/* List of Models created by Admin */}
            {dbCustomTemplates.length > 0 && (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl space-y-3">
                <h3 className="text-sm font-bold text-amber-300 border-b border-white/10 pb-2">
                  Modelos Publicados ({dbCustomTemplates.length})
                </h3>

                <div className="space-y-2">
                  {dbCustomTemplates.map((custom) => (
                    <div key={custom.id} className="p-3 bg-black/40 border border-white/15 rounded-2xl flex items-center justify-between">
                      <div>
                        <p className="font-extrabold text-white text-xs">{custom.institution_name}</p>
                        <p className="text-[11px] text-slate-300">{custom.institution_course} • {custom.institution_city}/{custom.institution_state}</p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteCustomTemplate(custom.id)}
                        className="text-red-400 hover:bg-red-500/20 h-8 w-8 p-0 rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: MEU PERFIL */}
        {activeTab === 'perfil' && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-5">
              <div className="text-center space-y-3 border-b border-white/10 pb-4">
                
                {/* Photo Upload Avatar */}
                <div className="relative inline-block">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Foto de Perfil" className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-400 mx-auto shadow-lg" />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center font-black text-2xl mx-auto shadow-lg border-2 border-white/20">
                      {userInitial}
                    </div>
                  )}

                  <label className="absolute bottom-0 right-0 bg-cyan-500 hover:bg-cyan-400 text-white p-1.5 rounded-full cursor-pointer shadow-md border border-white">
                    <Camera className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarUpload}
                    />
                  </label>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-white capitalize">
                    {nickname}
                  </h3>
                  <p className="text-xs text-slate-300 font-mono">
                    {currentUser?.email || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-xs font-bold text-slate-200">
                    Seu Apelido / Nome no App
                  </Label>
                  <Input
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-xs font-bold text-slate-400">
                    Seu E-mail (Não alterável)
                  </Label>
                  <Input
                    value={currentUser?.email || ''}
                    disabled
                    className="bg-black/20 border-white/10 text-slate-400 text-xs rounded-xl h-9 cursor-not-allowed font-mono"
                  />
                </div>

                <Button
                  onClick={handleSaveProfile}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-9 rounded-xl shadow-lg shadow-cyan-500/20"
                >
                  Salvar Perfil Permanentemente
                </Button>
              </div>

              {/* Developer credits block */}
              <div className="p-3 rounded-2xl bg-black/40 border border-white/15 space-y-0.5 text-center">
                <p className="text-[11px] font-black text-indigo-300 uppercase tracking-widest">
                  CRIADO POR MATHEUS SOUZA
                </p>
                <p className="text-[10px] text-slate-300">
                  DESENVOLVEDOR DE SISTEMAS
                </p>
              </div>

              <Button
                onClick={onLogout}
                variant="destructive"
                className="w-full text-xs font-bold h-9 rounded-xl"
              >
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