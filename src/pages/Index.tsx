import React, { useState, useEffect } from 'react';
import { Home } from './Home';
import { AuthPage } from './AuthPage';
import { DashboardPage } from './DashboardPage';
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

  const handleBackToDashboard = () => {
    setActiveProject(null);
  };

  const handleAuthSuccess = (user: any) => {
    setCurrentUser(user);
    setShowAuthScreen(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    setActiveProject(null);
    setShowAuthScreen(false);
    showSuccess('Sessão encerrada com sucesso.');
  };

  // If user is editing a specific document
  if (activeProject) {
    return (
      <EditorPage
        initialProject={activeProject}
        onBackToHome={handleBackToDashboard}
      />
    );
  }

  // If user requested Auth screen explicitly and is not logged in
  if (showAuthScreen && !currentUser) {
    return (
      <AuthPage
        onAuthSuccess={handleAuthSuccess}
        onBackToHome={() => setShowAuthScreen(false)}
      />
    );
  }

  // If user is logged in -> show Dashboard with tabs
  if (currentUser) {
    return (
      <DashboardPage
        currentUser={currentUser}
        onOpenProject={handleOpenProject}
        onLogout={handleLogout}
      />
    );
  }

  // Otherwise -> Landing page
  return (
    <Home
      onGoToAuth={() => setShowAuthScreen(true)}
    />
  );
};

export default Index;