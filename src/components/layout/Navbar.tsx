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
    <header className="bg-[#070e1c]/90 border-b border-white/15 text-white sticky top-0 z-40 shadow-2xl backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Back button and clean app icon */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToDashboard}
              className="text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 sm:px-3 text-xs rounded-xl"
              title="Voltar aos meus projetos"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span>Início</span>
            </Button>

            <div className="h-5 w-px bg-white/15 hidden sm:block" />

            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-xs sm:text-sm tracking-tight hidden sm:inline-block">
                Editor
              </span>
            </div>
          </div>

          {/* Project Title & AutoSave Badge */}
          <div className="flex items-center space-x-2 max-w-xs truncate">
            <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0 hidden sm:inline-block" />
            <span className="font-semibold text-xs text-slate-100 truncate" title={project.academic.title || project.title}>
              {project.academic.title || project.title}
            </span>
            <div className="flex items-center space-x-1 text-[10px] text-slate-300 bg-black/60 px-2 py-0.5 rounded-full shrink-0 border border-white/10">
              {saveStatus === 'saving' ? (
                <>
                  <Save className="w-3 h-3 animate-spin text-cyan-400" />
                  <span>Salvando</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Salvo</span>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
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
              className="hidden md:inline-flex text-xs bg-white/10 border-white/20 text-slate-100 hover:bg-white/20 h-8 px-2.5 rounded-xl"
              title="Importar backup .json"
            >
              <Upload className="w-3.5 h-3.5 mr-1" />
              Importar
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleExportJson}
              className="hidden md:inline-flex text-xs bg-white/10 border-white/20 text-slate-100 hover:bg-white/20 h-8 px-2.5 rounded-xl"
              title="Baixar backup .json"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Backup
            </Button>

            <Button
              size="sm"
              onClick={() => setStep(6)}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-8 px-3 rounded-xl shadow-md"
            >
              Prévia / PDF
            </Button>
          </div>
        </div>

        {/* Stepper tabs bar */}
        <div className="flex space-x-1 overflow-x-auto py-2 border-t border-white/10 scrollbar-none">
          {steps.map((step) => {
            const isActive = currentStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setStep(step.num)}
                className={`flex-1 min-w-[80px] sm:min-w-[105px] text-center px-2 py-1.5 text-xs font-bold rounded-xl transition-all shrink-0 ${
                  isActive
                    ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/50 shadow-md scale-[1.02]'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white bg-white/5 border border-white/10'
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