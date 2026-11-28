import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { Toast } from './components/Layout/Toast';
import { AIChatDrawer } from './components/AI/AIChatDrawer';
import { AIAvatar } from './components/AI/AIAvatar';

// Pages
import { Welcome } from './pages/Welcome';
import { Home } from './pages/Home';
import { Lessons } from './pages/Lessons';
import { Practice } from './pages/Practice';
import { Debate } from './pages/Debate';
import { Media } from './pages/Media';
import { Collection } from './pages/Collection';
import { Listening } from './pages/Listening';
import { Profile } from './pages/Profile';
import { Support } from './pages/Support';

function AppContent() {
  const { user, openMentor } = useApp();

  // Read path from window.location
  const getInitialPath = () => {
    const path = window.location.pathname;
    if (!user) return '/welcome';
    if (path === '/' || !path) return '/home';
    return path;
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [practiceInitialSituationId, setPracticeInitialSituationId] = useState<string | undefined>();

  // Sync with browser URL popstate
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path === '/' ? '/home' : path);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // If user signs up, redirect to /home
  useEffect(() => {
    if (!user && currentPath !== '/welcome') {
      navigateTo('/welcome');
    }
  }, [user]);

  const navigateTo = (pathWithQuery: string) => {
    const [path, queryString] = pathWithQuery.split('?');
    if (queryString && path === '/practice') {
      const params = new URLSearchParams(queryString);
      const sitId = params.get('id');
      if (sitId) setPracticeInitialSituationId(sitId);
    }

    try {
      window.history.pushState({}, '', pathWithQuery);
    } catch {
      // Ignore if iframe environment blocks history state
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render current page
  const renderPage = () => {
    if (!user || currentPath === '/welcome') {
      return <Welcome onStart={() => navigateTo('/home')} />;
    }

    switch (currentPath) {
      case '/home':
      case '/':
        return <Home onNavigate={navigateTo} />;
      case '/lessons':
        return <Lessons onNavigateToPractice={(sitId) => navigateTo(sitId ? `/practice?id=${sitId}` : '/practice')} />;
      case '/practice':
        return (
          <Practice
            onNavigateToCollection={() => navigateTo('/collection')}
            initialSituationId={practiceInitialSituationId}
          />
        );
      case '/debate':
        return <Debate />;
      case '/media':
        return <Media />;
      case '/collection':
        return <Collection onNavigateToPractice={() => navigateTo('/practice')} />;
      case '/listening':
        return <Listening />;
      case '/profile':
        return <Profile />;
      case '/support':
        return <Support />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDFD] text-[#292527] antialiased selection:bg-[#E8AAB7] selection:text-[#292527] font-sans">
      {/* Toast Notification Provider */}
      <Toast />

      {/* Unified Top Navigation (Desktop + Mobile) */}
      {user && <Navbar currentPath={currentPath} onNavigate={navigateTo} />}

      {/* Main Content Area */}
      <div className="flex flex-col min-h-[calc(100vh-72px)]">
        <main className="flex-1 pb-16">
          {renderPage()}
        </main>

        {/* Footer */}
        {user && <Footer onNavigate={navigateTo} />}
      </div>

      {/* Floating AI Mentor Button (Clean white with subtle border and pink accent) */}
      {user && (
        <div className="fixed bottom-6 right-5 z-40">
          <button
            onClick={() => openMentor()}
            className="flex items-center gap-2.5 px-4 py-2.5 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] rounded-full shadow-[0_4px_16px_rgba(41,37,39,0.06)] border border-[#F0E6E8] transition-all cursor-pointer group hover:scale-105 active:scale-95"
            aria-label="Mở Mây AI Mentor"
          >
            <AIAvatar size="sm" />
            <span className="font-medium text-xs tracking-tight text-[#292527]">
              Hỏi Mây
            </span>
          </button>
        </div>
      )}

      {/* AI Chat Drawer */}
      <AIChatDrawer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
