import React, { useState } from 'react';
import { Home } from './Home';
import { EditorPage } from './EditorPage';
import { AbntProject } from '@/types/abnt';
import { getActiveProject } from '@/lib/storage/localStorage';

const Index: React.FC = () => {
  const [activeProject, setActiveProject] = useState<AbntProject | null>(null);

  const handleOpenProject = (project: AbntProject) => {
    setActiveProject(project);
  };

  const handleBackToHome = () => {
    setActiveProject(null);
  };

  if (activeProject) {
    return (
      <EditorPage
        initialProject={activeProject}
        onBackToHome={handleBackToHome}
      />
    );
  }

  return <Home onOpenProject={handleOpenProject} />;
};

export default Index;