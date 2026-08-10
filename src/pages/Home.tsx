import React from 'react';
import { BookOpen, Plus, FileCheck, ArrowRight, FolderOpen, Trash2, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { SAMPLE_PROJECT } from '@/lib/abnt/abntConfig';
import { showSuccess } from '@/utils/toast';

interface HomeProps {
  onOpenProject: (project: AbntProject) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenProject }) => {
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
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Banner Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">ABNT Fácil</h1>
              <p className="text-xs text-slate-500">
                Gerador e Formatador Automático de Trabalhos Acadêmicos
              </p>
            </div>
          </div>

          <Button
            onClick={handleCreateNew}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Novo trabalho
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-indigo-950 to-indigo-900 text-white py-16 px-6 shadow-inner">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block px-3 py-1 bg-indigo-800/80 border border-indigo-700/60 text-indigo-200 rounded-full text-xs font-semibold tracking-wide uppercase">
            Sem necessidade de cadastro • 100% no seu navegador
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Crie trabalhos acadêmicos formatados sem complicação.
          </h2>
          <p className="text-indigo-200 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Preencha seus dados e colha o documento com Capa, Folha de Rosto, Sumário automático, Margens e Citações 100% no padrão ABNT NBR.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={handleCreateNew}
              className="bg-white text-indigo-950 hover:bg-indigo-50 font-bold px-8 shadow-lg text-sm"
            >
              Começar Novo Trabalho
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleLoadSample}
              className="bg-indigo-900/50 text-indigo-100 border-indigo-700 hover:bg-indigo-800/70 text-sm"
            >
              <FileCheck className="w-4 h-4 mr-2 text-indigo-300" />
              Ver Exemplo Completo
            </Button>
          </div>
        </div>
      </section>

      {/* Step by Step Explanation */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-5 gap-<dyad-write path="src/pages/Home.tsx" description="Complete Home dashboard page with project history, sample loading, and 5-step workflow explainers">
import React from 'react';
import { BookOpen, Plus, FileCheck, ArrowRight, FolderOpen, Trash2, Calendar, FileText, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { getSavedProjects, createNewProject, deleteProject, saveActiveProject } from '@/lib/storage/localStorage';
import { SAMPLE_PROJECT } from '@/lib/abnt/abntConfig';
import { showSuccess } from '@/utils/toast';

interface HomeProps {
  onOpenProject: (project: AbntProject) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenProject }) => {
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

  const steps = [
    { num: '1', title: 'Configure', desc: 'Informe universidade, aluno, orientador e título' },
    { num: '2', title: 'Monte o Sumário', desc: 'Defina as seções e subseções com numeração ABNT' },
    { num: '3', title: 'Cole os Textos', desc: 'Digite ou cole o conteúdo em cada capítulo' },
    { num: '4', title: 'Confira a Prévia', desc: 'Veja o papel A4 com margens e paginação real' },
    { num: '5', title: 'Exporte em PDF', desc: 'Baixe o documento final pronto para entrega' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">ABNT Fácil</h1>
              <p className="text-xs text-slate-500">
                Gerador e Formatador Automático de Trabalhos Acadêmicos
              </p>
            </div>
          </div>

          <Button
            onClick={handleCreateNew}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Novo trabalho
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-indigo-950 to-indigo-900 text-white py-16 px-6 shadow-inner">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block px-3 py-1 bg-indigo-800/80 border border-indigo-700/60 text-indigo-200 rounded-full text-xs font-semibold tracking-wide uppercase">
            Sem cadastro • 100% no seu navegador com salvamento automático
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Crie trabalhos acadêmicos formatados sem complicação.
          </h2>
          <p className="text-indigo-200 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Preencha os dados da faculdade, estruture seus capítulos e obtenha o documento com Capa, Folha de Rosto, Sumário automático e Margens no padrão ABNT NBR.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={handleCreateNew}
              className="bg-white text-indigo-950 hover:bg-indigo-50 font-bold px-8 shadow-lg text-sm"
            >
              Começar Novo Trabalho
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleLoadSample}
              className="bg-indigo-900/50 text-indigo-100 border-indigo-700 hover:bg-indigo-800/70 text-sm"
            >
              <FileCheck className="w-4 h-4 mr-2 text-indigo-300" />
              Ver Exemplo Completo
            </Button>
          </div>
        </div>
      </section>

      {/* 5 Steps Workflow Explanation */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-5 gap-4">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center mb-2 shadow-xs">
                {step.num}
              </span>
              <h4 className="font-bold text-slate-800 text-sm">{step.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Projects Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 flex-1 w-full space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-indigo-600" />
              Meus Trabalhos Salvos
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Os trabalhos são armazenados de forma segura no seu navegador.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={handleCreateNew} className="text-xs">
            <Plus className="w-3.5 h-3.5 mr-1" />
            Criar Novo
          </Button>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-8 space-y-4">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="text-slate-600 font-medium text-sm">
              Nenhum trabalho encontrado no armazenamento local.
            </p>
            <Button onClick={handleCreateNew} className="bg-indigo-600 text-white text-xs">
              Criar o primeiro trabalho
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onOpenProject(proj)}
                className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {proj.academic.workType || 'Trabalho'}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleDelete(e, proj.id)}
                      className="h-7 w-7 text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Excluir trabalho"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base mt-2 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                    {proj.academic.title || proj.title}
                  </h4>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                    {proj.institution.name || 'Instituição não definida'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(proj.updatedAt).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="text-indigo-600 font-semibold text-xs flex items-center group-hover:translate-x-1 transition-transform">
                    Abrir →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500 space-y-1">
        <p className="font-medium text-slate-700">ABNT Fácil — Formatação Acadêmica Automática</p>
        <p className="max-w-xl mx-auto text-[11px] text-slate-400">
          Este modelo aplica configurações baseadas nas normas da ABNT. As exigências específicas podem variar conforme o manual da sua faculdade.
        </p>
      </footer>
    </div>
  );
};