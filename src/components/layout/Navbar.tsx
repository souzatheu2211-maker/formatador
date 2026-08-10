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
    { num: 1, label: '1. Config' },
    { num: 2, label: '2. Sumário' },
    { num: 3, label: '3. Redação' },
    { num: 4, label: '4. Referências' },
    { num: 5, label: '5. Validação' },
    { num: 6, label: '6. PDF' },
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
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Logo & Back button */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToDashboard}
              className="text-slate-600 hover:text-slate-900 px-2 sm:px-3 text-xs"
              title="Voltar aos meus projetos"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              <span className="hidden sm:inline">Início</span>
            </Button>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight">ABNT Fácil</span>
            </div>
          </div>

          {/* Project Title & AutoSave Badge */}
          <div className="hidden md:flex items-center space-x-2 max-w-xs truncate">
            <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-medium text-xs text-slate-700 truncate" title={project.academic.title || project.title}>
              {project.academic.title || project.title}
            </span>
            <div className="flex items-center space-x-1 text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
              {saveStatus === 'saving' ? (
                <>
                  <Save className="w-3 h-3 animate-spin text-indigo-600" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700 font-medium">Salvo</span>
                </>
              )}
            </div>
          </div>

          {/* Actions: Backup JSON import/export */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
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
              className="hidden sm:inline-flex text-xs text-slate-600 h-8 px-2.5"
              title="Importar backup .json"
            >
              <Upload className="w-3.5 h-3.5 mr-1" />
              Importar
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleExportJson}
              className="hidden sm:inline-flex text-xs text-slate-600 h-8 px-2.5"
              title="Baixar backup .json"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Backup
            </Button>

            <Button
              size="sm"
              onClick={() => setStep(6)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs h-8 px-3"
            >
              Prévia / PDF
            </Button>
          </div>
        </div>

        {/* Stepper tabs bar */}
        <div className="flex space-x-1 overflow-x-auto py-1.5 border-t border-slate-100 scrollbar-none">
          {steps.map((step) => {
            const isActive = currentStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setStep(step.num)}
                className={`flex-1 min-w-[80px] sm:min-w-[110px] text-center px-2 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all shrink-0 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-xs font-semibold'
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