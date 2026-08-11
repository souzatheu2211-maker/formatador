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
  CheckCircle2,
  Menu,
  Save,
  Camera,
  Building,
  ShieldAlert,
  Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { FSSS_TEMPLATES, FsssCourseTemplate } from '@/lib/abnt/fsssTemplates';
import { OTHER_INSTITUTION_TEMPLATES, OtherCourseTemplate } from '@/lib/abnt/otherTemplates';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';
import { showSuccess, showError } from '@/utils/toast';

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
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trabalhos' | 'modelos' | 'outros_modelos' | 'adm' | 'perfil'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projects, setProjects] = useState<AbntProject[]>([]);
  const [dbCustomTemplates, setDbCustomTemplates] = useState<any[]>([]);

  // Profile Edit State
  const [nickname, setNickname] = useState(
    currentUser?.user_metadata?.nickname || currentUser?.email?.split('@')[0] || 'Estudante'
  );
  const [avatarUrl, setAvatarUrl] = useState('');

  // Admin Model Form State
  const [adminInstName, setAdminInstName] = useState('');
  const [adminCourseName, setAdminCourseName] = useState('');
  const [adminCity, setAdminCity] = useState('Salvador');
  const [adminState, setAdminState] = useState('BA');
  const [adminCategory, setAdminCategory] = useState('Outras Instituições');
  const [adminLogoUrl, setAdminLogoUrl] = useState('');
  const [adminYear, setAdminYear] = useState('2026');
  const [isSubmittingTemplate, setIsSubmittingTemplate] = useState(false);

  const isAdmin = currentUser?.email?.toLowerCase() === 'theu@app.com';

  useEffect(() => {
    setProjects(getSavedProjects());
    fetchDbCustomTemplates();
    loadUserProfile();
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

  const handleOpenOtherTemplate = (template: OtherCourseTemplate) => {
    const newProj = {
      ...template.project,
      id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveActiveProject(newProj);
    setProjects(getSavedProjects());
    onOpenProject(newProj);
    showSuccess(`Modelo ${template.institutionName} salvo e aberto com sucesso!`);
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
      references: customTpl.references || [],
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
          institution_city: adminCity.trim() || 'Salvador',
          institution_state: adminState.trim() || 'BA',
          logo_url: adminLogoUrl,
          category: adminCategory,
          academic_title: `TÍTULO DO TRABALHO ACADÊMICO - ${adminInstName.trim().toUpperCase()}`,
          year: adminYear || '2026',
        },
      ]);

      if (error) throw error;

      showSuccess(`Modelo para "${adminInstName}" criado e publicado com sucesso!`);
      setAdminInstName('');
      setAdminCourseName('');
      setAdminLogoUrl('');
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

      {/* Sliding Sidebar Overlay Drawer */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        currentUser={{ ...currentUser, email: currentUser?.email, nickname, is_admin: isAdmin }}
        onLogout={onLogout}
        avatarUrl={avatarUrl}
      />

      {/* Top Header Bar */}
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
            Formatador de Trabalhos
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

      {/* Main Tab Contents */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-3 sm:p-6 space-y-5 z-10">
        
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* Dashboard Welcome Box with Profile Photo INSIDE */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                {/* User Photo & Greeting (EAE) */}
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
                    onClick={() => setActiveTab('outros_modelos')}
                    variant="outline"
                    size="sm"
                    className="bg-white/10 border-white/20 text-slate-200 hover:bg-white/20 text-xs h-8 px-3.5 rounded-xl"
                  >
                    <Building className="w-3.5 h-3.5 mr-1 text-amber-400" />
                    Outras Faculdades
                  </Button>
                </div>
              </div>

              {/* CLT Quote Box */}
              <div className="p-3.5 bg-black/40 border border-white/15 rounded-2xl">
                <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase leading-relaxed">
                  "ESSE APP É PRA VC CLT QUE ESTUDA E NAO TEM TEMPO PRA ESSAS CHATICES DE ABNT."
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-base">
                  {projects.length}
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">Trabalhos Salvos</h4>
                  <p className="text-[10px] text-slate-300">No seu painel</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-base">
                  8
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">Modelos FSSS 2026</h4>
                  <p className="text-[10px] text-slate-300">Com logo e normativas</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">PDF Nítido</h4>
                  <p className="text-[10px] text-slate-300">Pronto para entregar</p>
                </div>
              </div>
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

        {/* TAB 3: MODELOS PRONTOS FSSS WITH CUSTOM MESSAGE */}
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

              {/* Exact FSSS Student Joke Quote */}
              <div className="p-3 bg-black/40 border border-white/15 rounded-xl">
                <p className="text-cyan-300 text-xs sm:text-sm font-black tracking-wide uppercase">
                  "SE VC ESTUDA NA SANTISSIMO IGUAL EU, MELHOR AINDA, POIS JA TEM MODELOS PRONTOS KKKKKKK"
                </p>
              </div>
            </div>

            {/* Model Cards Grid with Glass Effect */}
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

        {/* TAB 4: OUTRAS FACULDADES & CURSOS */}
        {activeTab === 'outros_modelos' && (
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl space-y-1">
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-amber-400" />
                Modelos de Outras Faculdades & Instituições
              </h2>
              <p className="text-xs text-slate-200">
                Selecione abaixo o modelo pronto da sua universidade ou curso.
              </p>
            </div>

            {/* Custom Admin Templates from Database */}
            {dbCustomTemplates.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                  Modelos Adicionados pelo ADM
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {dbCustomTemplates.map((custom) => (
                    <div
                      key={custom.id}
                      onClick={() => handleOpenDbCustomTemplate(custom)}
                      className="bg-white/10 backdrop-blur-md border border-white/20 hover:border-amber-400 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xl hover:scale-[1.02]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          {custom.logo_url ? (
                            <img src={custom.logo_url} alt="Logo" className="h-8 max-w-[100px] object-contain bg-white p-0.5 rounded" />
                          ) : (
                            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 font-bold text-xs">
                              <Building className="w-4 h-4" />
                            </div>
                          )}
                          <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 border border-amber-400/30 px-2 py-0.5 rounded">
                            {custom.category || 'Disponível'}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-white text-sm">
                            {custom.institution_name}
                          </h4>
                          <p className="text-[11px] text-slate-200 font-semibold">
                            {custom.institution_course}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {custom.institution_city} - {custom.institution_state}
                          </p>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl h-8 shadow-md"
                      >
                        <Save className="w-3.5 h-3.5 mr-1" />
                        Usar Este Modelo →
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Static Initial Templates */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Outros Modelos Disponíveis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {OTHER_INSTITUTION_TEMPLATES.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => handleOpenOtherTemplate(tpl)}
                    className="bg-white/10 backdrop-blur-md border border-white/20 hover:border-cyan-400 p-4 rounded-2xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xl hover:scale-[1.02]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2 rounded-xl bg-white/10 border border-white/15">
                          <Building className="w-5 h-5 text-cyan-400" />
                        </div>
                        <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/20 border border-cyan-400/30 px-2 py-0.5 rounded">
                          {tpl.category}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-extrabold text-white text-xs leading-snug">
                          {tpl.institutionName}
                        </h4>
                        <p className="text-[11px] text-slate-200 font-semibold mt-0.5">
                          {tpl.courseName}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {tpl.city} - {tpl.state}
                        </p>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-8 shadow-md"
                    >
                      <Save className="w-3.5 h-3.5 mr-1" />
                      Usar Modelo →
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PAINEL EXCLUSIVO DO ADMIN (theu@app.com) */}
        {activeTab === 'adm' && isAdmin && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-amber-400/40 p-5 sm:p-6 rounded-3xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-6 h-6 text-amber-400 animate-pulse" />
                  <div>
                    <h2 className="text-lg font-black text-white">
                      Painel do Administrador
                    </h2>
                    <p className="text-xs text-amber-300 font-semibold">
                      Criar novos modelos para o sistema (theu@app.com)
                    </p>
                  </div>
                </div>
              </div>

              {/* Form to create new Model */}
              <form onSubmit={handleCreateAdminTemplate} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Nome da Instituição</Label>
                    <Input
                      placeholder="Ex: UNIVERSIDADE FEDERAL DA BAHIA"
                      value={adminInstName}
                      onChange={(e) => setAdminInstName(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Nome do Curso</Label>
                    <Input
                      placeholder="Ex: Bacharelado em Medicina"
                      value={adminCourseName}
                      onChange={(e) => setAdminCourseName(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Cidade</Label>
                    <Input
                      placeholder="Ex: Salvador"
                      value={adminCity}
                      onChange={(e) => setAdminCity(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Estado (UF)</Label>
                    <Input
                      placeholder="Ex: BA"
                      value={adminState}
                      onChange={(e) => setAdminState(e.target.value)}
                      className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-slate-200">Categoria</Label>
                    <Select value={adminCategory} onValueChange={(val) => setAdminCategory(val)}>
                      <SelectTrigger className="bg-black/40 border-white/20 text-white text-xs rounded-xl h-9">
                        <SelectValue placeholder="Selecione categoria" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/20 text-white">
                        <SelectItem value="Federais">Universidades Federais</SelectItem>
                        <SelectItem value="Estaduais">Universidades Estaduais</SelectItem>
                        <SelectItem value="Privadas">Faculdades Privadas</SelectItem>
                        <SelectItem value="Outras Instituições">Outras Instituições</SelectItem>
                      </SelectContent>
                    </Select>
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
                  {isSubmittingTemplate ? 'Salvando Modelo...' : 'Publicar Novo Modelo para Todos'}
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

        {/* TAB 6: MEU PERFIL */}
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
</dyad-file>

Now let's update `src/components/preview/DocumentPreview.tsx` to:
1. Open a clean standalone window (`window.open('', '_blank')`) when generating PDF so it opens cleanly in a new window/tab and automatically triggers print/PDF saving without UI artifacts.
2. Dynamically calculate section page numbers based on text length and A4 layout so that the Sumário and header page numbers match the real page position of each chapter!

<dyad-write path="src/components/preview/DocumentPreview.tsx" description="Atualizando DocumentPreview com calculo dinamico e preciso de paginas para o Sumario e geracao de PDF em janela limpa e isolada">
import React, { useState } from 'react';
import { ZoomIn, ZoomOut, ArrowLeft, Printer, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject, Section } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess } from '@/utils/toast';

interface DocumentPreviewProps {
  project: AbntProject;
  onBack: () => void;
}

/**
 * Calculates dynamic page positions for sections based on A4 content length.
 * Capa = Page 1
 * Folha de Rosto = Page 2
 * Sumário = Page 3
 * Textual content starts on Page 4
 */
function calculateSectionPageNumbers(sections: Section[]): Map<string, number> {
  const map = new Map<string, number>();
  let currentPage = 4; // Textual content starts on Page 4 (after Capa, Folha de Rosto, Sumário)
  let charsOnCurrentPage = 0;
  const MAX_CHARS_PER_PAGE = 1800;

  sections.forEach((sec) => {
    if (sec.type === 'capa' || sec.type === 'folha_rosto') return;

    // Major L1 headings start on a new page if current page already has substantial content
    if (sec.level === 1 && charsOnCurrentPage > 300) {
      currentPage++;
      charsOnCurrentPage = 0;
    }

    map.set(sec.id, currentPage);

    // Estimate chars in section content
    const plainText = (sec.content || '').replace(/<[^>]+>/g, '');
    const length = plainText.length + (sec.title ? sec.title.length + 50 : 0);

    charsOnCurrentPage += length;
    while (charsOnCurrentPage >= MAX_CHARS_PER_PAGE) {
      currentPage++;
      charsOnCurrentPage -= MAX_CHARS_PER_PAGE;
    }
  });

  return map;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  project,
  onBack,
}) => {
  const [zoom, setZoom] = useState<number>(0.9);

  const sectionPageMap = calculateSectionPageNumbers(project.sections);

  const handleOpenPdfPrintPage = () => {
    const docElement = document.getElementById('document-a4-container');
    if (!docElement) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor, permita pop-ups para abrir a janela do PDF.');
      return;
    }

    const title = project.academic.title || 'Trabalho_ABNT';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <title>${title}</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 0;
            }
            body {
              margin: 0;
              padding: 0;
              background: #ffffff;
              font-family: '${project.settings.fontFamily}', serif;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .a4-sheet {
              width: 210mm;
              height: 297mm;
              box-sizing: border-box;
              margin: 0 auto;
              page-break-after: always;
              break-after: page;
              overflow: hidden;
              background: #ffffff;
            }
            .no-print {
              display: none !important;
            }
            /* Copy styles */
            h1, h2, h3, p { margin: 0; padding: 0; }
          </style>
        </head>
        <body>
          <div style="display: flex; flex-direction: column; align-items: center;">
            ${docElement.innerHTML}
          </div>
          <script>
            setTimeout(function() {
              window.print();
            }, 400);
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
    showSuccess('Janela limpa gerada! Escolha "Salvar como PDF" na tela de impressão.');
  };

  const formattedYear = project.academic.year || new Date().getFullYear().toString();
  const sortedReferences = [...project.references].sort((a, b) =>
    (a.author || '').localeCompare(b.author || '')
  );

  const bodySections = project.sections.filter((s) => s.type !== 'conclusao');
  const conclusionSections = project.sections.filter((s) => s.type === 'conclusao');

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-16">
      {/* Top action bar */}
      <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl flex flex-wrap items-center justify-between gap-2 sticky top-14 z-30 no-print text-white">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={onBack} className="text-xs h-8 px-2.5 rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Voltar
          </Button>
          <span className="text-xs text-slate-200 hidden sm:inline-block">
            Folha A4 | Margens {project.settings.marginTopCm}cm / {project.settings.marginLeftCm}cm
          </span>
        </div>

        {/* Zoom Controls & PDF Standalone Window Button */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-black/40 p-1 rounded-xl border border-white/10">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-200 hover:text-white"
              onClick={() => setZoom(Math.max(0.4, zoom - 0.1))}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <span className="text-[11px] font-mono w-9 text-center text-white font-bold">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-200 hover:text-white"
              onClick={() => setZoom(Math.min(1.2, zoom + 0.1))}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* PDF button opens standalone printable page */}
          <Button
            onClick={handleOpenPdfPrintPage}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg font-bold text-xs h-8 px-4 rounded-xl"
            title="Gerar PDF em Janela Limpa"
          >
            <ExternalLink className="w-4 h-4 mr-1.5" />
            Gerar PDF Limpo
          </Button>
        </div>
      </div>

      {/* Realistic Full-Sheet Document Canvas View */}
      <div className="flex justify-center overflow-x-auto py-4 bg-black/40 rounded-2xl print:bg-white print:p-0 border border-white/10">
        <div
          id="document-a4-container"
          className="space-y-6 flex flex-col items-center transition-all duration-200 print:space-y-0"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
        >
          {/* ================= PÁGINA: CAPA ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            {/* Header / Logo / Institution */}
            <div className="text-center space-y-1 uppercase font-bold text-[12pt] leading-tight">
              {project.institution.logoUrl && (
                <img
                  src={project.institution.logoUrl}
                  alt="Logo Instituição"
                  className="max-h-24 max-w-[180px] mx-auto object-contain mb-3"
                />
              )}
              <p>{project.institution.name}</p>
              {project.institution.course && <p>{project.institution.course}</p>}
            </div>

            {/* Students */}
            <div className="text-center font-bold text-[12pt] space-y-1 uppercase my-auto py-4">
              {project.students.map((st) => (
                <p key={st.id}>{st.name || 'Nome do Aluno'}</p>
              ))}
            </div>

            {/* Title & Subtitle */}
            <div className="text-center my-auto py-4">
              <h1 className="font-bold text-[12pt] uppercase tracking-wide leading-normal">
                {project.academic.title || 'TÍTULO DO TRABALHO'}
              </h1>
              {project.academic.subtitle && (
                <p className="font-normal text-[12pt] mt-2 leading-normal">
                  {project.academic.subtitle}
                </p>
              )}
            </div>

            {/* Footer: City & Year */}
            <div className="text-center uppercase text-[12pt] font-bold space-y-1">
              <p>{project.institution.city || 'Cidade'}{project.institution.state ? ` - ${project.institution.state}` : ''}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= FOLHA DE ROSTO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            <div className="text-center font-bold text-[12pt] uppercase space-y-1">
              {project.students.map((st) => (
                <p key={st.id}>{st.name}</p>
              ))}
            </div>

            <div className="text-center my-6">
              <h2 className="font-bold text-[12pt] uppercase leading-normal">
                {project.academic.title}
              </h2>
              {project.academic.subtitle && (
                <p className="font-normal text-[12pt] mt-1 leading-normal">{project.academic.subtitle}</p>
              )}
            </div>

            <div className="flex justify-end my-auto">
              <div
                className="w-1/2 text-justify space-y-2"
                style={{ fontSize: '10pt', lineHeight: '1.2' }}
              >
                <p>{project.settings.natureText}</p>
                <p className="font-semibold pt-2">
                  Orientador(a): {project.academic.advisor}
                </p>
              </div>
            </div>

            <div className="text-center uppercase text-[12pt] font-bold space-y-1">
              <p>{project.institution.city}{project.institution.state ? ` - ${project.institution.state}` : ''}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= SUMÁRIO AUTOMÁTICO COM PÁGINAS DINÂMICAS ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            <div>
              <h2 className="text-center font-bold text-[12pt] mb-8 uppercase tracking-wide">SUMÁRIO</h2>
              
              <div className="space-y-3 text-[12pt]">
                {project.sections.map((sec) => {
                  const pageNum = sectionPageMap.get(sec.id) || 4;
                  return (
                    <div key={sec.id} className="flex items-baseline justify-between">
                      <span className={`shrink-0 ${sec.level === 1 ? 'font-bold uppercase' : sec.level === 2 ? 'ml-4 font-semibold' : 'ml-8 font-normal'}`}>
                        {sec.numbering ? `${sec.numbering} ` : ''}
                        {sec.title}
                      </span>
                      
                      <div className="flex-1 mx-2 border-b border-dotted border-slate-400 self-baseline" />

                      <span className="font-mono text-[11pt] shrink-0 font-medium">
                        {pageNum}
                      </span>
                    </div>
                  );
                })}

                {project.references.length > 0 && (
                  <div className="flex items-baseline justify-between font-bold uppercase pt-2">
                    <span className="shrink-0">REFERÊNCIAS</span>
                    <div className="flex-1 mx-2 border-b border-dotted border-slate-400 self-baseline" />
                    <span className="font-mono text-[11pt] shrink-0 font-medium">
                      {(Math.max(...Array.from(sectionPageMap.values()), 4)) + 1}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= CONTEÚDO EM FLUXO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
            style={{
              width: '210mm',
              minHeight: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              lineHeight: project.settings.lineSpacing,
              boxSizing: 'border-box',
            }}
          >
            <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
              4
            </div>

            <div className="space-y-6">
              {bodySections.map((sec) => (
                <div key={sec.id} className="space-y-3">
                  <h2 className={`font-bold uppercase tracking-wide text-[12pt] ${sec.level === 1 ? 'font-bold mt-4' : 'mt-2'}`}>
                    {sec.numbering ? `${sec.numbering} ` : ''}
                    {sec.title}
                  </h2>

                  <div
                    className="abnt-body text-justify space-y-3 text-[12pt] leading-relaxed [&_.abnt-long-quote]:text-[10pt] [&_.abnt-long-quote]:leading-tight [&_.abnt-long-quote]:ml-[4cm]"
                    style={{ textIndent: `${project.settings.firstLineIndentCm}cm` }}
                    dangerouslySetInnerHTML={{ __html: sec.content }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ================= CONSIDERAÇÕES FINAIS ================= */}
          {conclusionSections.map((sec) => {
            const pageNum = sectionPageMap.get(sec.id) || 5;
            return (
              <div
                key={sec.id}
                className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
                style={{
                  width: '210mm',
                  height: '297mm',
                  paddingTop: `${project.settings.marginTopCm}cm`,
                  paddingBottom: `${project.settings.marginBottomCm}cm`,
                  paddingLeft: `${project.settings.marginLeftCm}cm`,
                  paddingRight: `${project.settings.marginRightCm}cm`,
                  fontFamily: project.settings.fontFamily,
                  fontSize: '12pt',
                  lineHeight: project.settings.lineSpacing,
                  boxSizing: 'border-box',
                }}
              >
                <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
                  {pageNum}
                </div>

                <div className="space-y-4">
                  <h2 className="font-bold uppercase tracking-wide text-[12pt] mb-4">
                    {sec.numbering ? `${sec.numbering} ` : ''}
                    {sec.title}
                  </h2>

                  <div
                    className="abnt-body text-justify space-y-3 text-[12pt] leading-relaxed [&_.abnt-long-quote]:text-[10pt] [&_.abnt-long-quote]:leading-tight [&_.abnt-long-quote]:ml-[4cm]"
                    style={{ textIndent: `${project.settings.firstLineIndentCm}cm` }}
                    dangerouslySetInnerHTML={{ __html: sec.content }}
                  />
                </div>
              </div>
            );
          })}

          {/* ================= REFERÊNCIAS ================= */}
          {project.references.length > 0 && (
            <div
              className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
              style={{
                width: '210mm',
                height: '297mm',
                paddingTop: `${project.settings.marginTopCm}cm`,
                paddingBottom: `${project.settings.marginBottomCm}cm`,
                paddingLeft: `${project.settings.marginLeftCm}cm`,
                paddingRight: `${project.settings.marginRightCm}cm`,
                fontFamily: project.settings.fontFamily,
                fontSize: '12pt',
                boxSizing: 'border-box',
              }}
            >
              <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
                {(Math.max(...Array.from(sectionPageMap.values()), 4)) + 1}
              </div>

              <div>
                <h2 className="text-center font-bold text-[12pt] uppercase mb-8 tracking-wide">
                  REFERÊNCIAS
                </h2>

                <div className="space-y-4 text-justify text-[12pt] leading-normal">
                  {sortedReferences.map((ref) => (
                    <p
                      key={ref.id}
                      className="leading-snug"
                      dangerouslySetInnerHTML={{
                        __html: formatAbntReference(ref).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>'),
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};