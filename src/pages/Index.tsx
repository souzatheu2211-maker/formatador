import React, { useState, useEffect } from 'react';
import { Home } from './Home';
import { AuthPage } from './AuthPage';
import { EditorPage } from './EditorPage';
import { AbntProject } from '@/types/abnt';
import { supabase } from '@/lib/supabase/client';
import { showSuccess } from '@/utils/toast';

const Index: React.FC = () => {
  const [activeProject, setActiveProject] = useState<AbntProject | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showAuthScreen, setShowAuthScreen] = useState(false);

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
    });

    // Listen to Auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleOpenProject = (project: AbntProject) => {
    setActiveProject(project);
  };

  const handleBackToHome = () => {
    setActiveProject(null);
    setShowAuthScreen(false);
  };

  const handleAuthSuccess = (user: any) => {
    setCurrentUser(user);
    setShowAuthScreen(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    showSuccess('Sessão encerrada.');
  };

  if (activeProject) {
    return (
      <EditorPage
        initialProject={activeProject}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (showAuthScreen) {
    return (
      <AuthPage
        onAuthSuccess={handleAuthSuccess}
        onBackToHome={handleBackToHome}
      />
    );
  }

  return (
    <Home
      currentUser={currentUser}
      onOpenProject={handleOpenProject}
      onGoToAuth={() => setShowAuthScreen(true)}
      onLogout={handleLogout}
    />
  );
};

export default Index;