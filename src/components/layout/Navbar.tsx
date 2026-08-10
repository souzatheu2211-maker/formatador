import React, { useRef } from 'react';
import { BookOpen, Download, Upload, CheckCircle2, Save, FileText, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { showSuccess, showError } from '@/utils/toast';
import { AbntProject } from '@/types/abnt';
import { exportProjectToJson, importProjectFromJson } from '@/lib/storage/localStorage';

interface NavbarProps {
  project: AbntProject;
  saveStatus: 'saved' | 'saving';
  onBackToDashboard: () => void;
  onProjectUpdated: (project: AbntProject) => void;
  currentStep: number;
  setStep: (step: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  project,
  saveStatus,
  onBackToDashboard,
  onProjectUpdated,
  currentStep,
  setStep,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    { num: 1, label: '1. Configuração' },
    { num: 2, label: '2. Estrutura' },
    { num: 3, label: '3. Conteúdo' },
    { num: 4, label: '4. Referências' },
    { num: 5, label: '5. Config. & Validação' },
    { num: 6, label: '6. Prévia & PDF' },
  ];

  const handleExportJson = () => {
    exportProjectToJson(project);
    showSuccess('Backup do projeto (.json) baixado com sucesso!');
  };

  const handleImportJsonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        const imported = importProjectFromJson(content);
        if (imported) {
          onProjectUpdated(imported);
          showSuccess('Projeto importado com sucesso!');
        } else {
          showError('Arquivo JSON de projeto inválido.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Back button */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToDashboard}
              className="text-slate-600 hover:text-slate-900"
              title="Voltar aos meus projetos"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Início
            </Button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-lg tracking-tight">ABNT Fácil</span>
                <span className="hidden md:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Modelo NBR
                </span>
              </div>
            </div>
          </div>

          {/* Project Title & AutoSave Badge */}
          <div className="hidden lg:flex items-center space-x-3 max-w-md truncate">
            <FileText className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-medium text-slate-700 truncate" title={project.academic.title || project.title}>
              {project.academic.title || project.title}
            </span>
            <div className="flex items-center space-x-1 text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full shrink-0">
              {saveStatus === 'saving' ? (
                <>
                  <Save className="w-3 h-3 animate-spin text-indigo-600" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700 font-medium">Salvo agora</span>
                </>
              )}
            </div>
          </div>

          {/* Actions: Backup JSON import/export */}
          <div className="flex items-center space-x-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleImportJsonClick}
              className="hidden sm:inline-flex text-xs text-slate-600"
              title="Importar backup .json"
            >
              <Upload className="w-3.5 h-3.5 mr-1" />
              Importar JSON
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleExportJson}
              className="hidden sm:inline-flex text-xs text-slate-600"
              title="Baixar backup .json"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Backup (.json)
            </Button>

            <Button
              size="sm"
              onClick={() => setStep(6)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm"
            >
              Prévia / PDF
            </Button>
          </div>
        </div>

        {/* Stepper tabs bar */}
        <div className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-100 scrollbar-none">
          {steps.map((step) => {
            const isActive = currentStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setStep(step.num)}
                className={`flex-1 min-w-[120px] text-center px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};