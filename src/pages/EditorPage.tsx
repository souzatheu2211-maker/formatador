import React, { useState, useEffect } from 'react';
import { AbntProject } from '@/types/abnt';
import { saveActiveProject } from '@/lib/storage/localStorage';
import { Navbar } from '@/components/layout/Navbar';
import { ConfigurationForm } from '@/components/forms/ConfigurationForm';
import { StructureEditor } from '@/components/editor/StructureEditor';
import { ContentEditor } from '@/components/editor/ContentEditor';
import { ReferencesManager } from '@/components/references/ReferencesManager';
import { DocumentSettingsPanel } from '@/components/document/DocumentSettingsPanel';
import { AbntValidator } from '@/components/document/AbntValidator';
import { DocumentPreview } from '@/components/preview/DocumentPreview';
import { Button } from '@/components/ui/button';

interface EditorPageProps {
  initialProject: AbntProject;
  onBackToHome: () => void;
}

export const EditorPage: React.FC<EditorPageProps> = ({
  initialProject,
  onBackToHome,
}) => {
  const [project, setProject] = useState<AbntProject>(initialProject);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  // Auto-save logic to localStorage on project changes
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      saveActiveProject(project);
      setSaveStatus('saved');
    }, 600);

    return () => clearTimeout(timer);
  }, [project]);

  const handleUpdateProject = (updated: AbntProject) => {
    setProject(updated);
  };

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      <div className="absolute inset-0 bg-[#050b14]/75 backdrop-blur-[2px] pointer-events-none" />

      <Navbar
        project={project}
        saveStatus={saveStatus}
        onBackToDashboard={onBackToHome}
        onProjectUpdated={handleUpdateProject}
        currentStep={currentStep}
        setStep={setCurrentStep}
      />

      <main className="flex-1 p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full z-10">
        {currentStep === 1 && (
          <ConfigurationForm
            project={project}
            onChange={handleUpdateProject}
            onNext={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 2 && (
          <StructureEditor
            project={project}
            onChange={handleUpdateProject}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
          />
        )}

        {currentStep === 3 && (
          <ContentEditor
            project={project}
            onChange={handleUpdateProject}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 4 && (
          <ReferencesManager
            project={project}
            onChange={handleUpdateProject}
            onNext={() => setCurrentStep(5)}
            onBack={() => setCurrentStep(3)}
          />
        )}

        {currentStep === 5 && (
          <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <DocumentSettingsPanel
              project={project}
              onChange={handleUpdateProject}
            />
            <AbntValidator
              project={project}
              onChange={handleUpdateProject}
            />
            <div className="flex justify-between pt-4 gap-2">
              <Button variant="outline" size="sm" onClick={() => setCurrentStep(4)} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
                ← Referências
              </Button>
              <Button
                onClick={() => setCurrentStep(6)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs px-6 rounded-xl shadow-lg shadow-cyan-500/20"
              >
                Gerar Prévia Final e PDF →
              </Button>
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <DocumentPreview
            project={project}
            onBack={() => setCurrentStep(5)}
          />
        )}
      </main>
    </div>
  );
};