/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, useState, type ErrorInfo, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { AboutDrawer } from './components/AboutDrawer';
import { AdminDrawer } from './components/AdminDrawer';
import { AuthScreen } from './components/AuthScreen';
import { RoleplaySimulator } from './components/RoleplaySimulator';
import { TopBar } from './components/TopBar';
import { TopicAndProfileView } from './components/TopicAndProfileView';
import { TrackLandingView } from './components/TrackLandingView';
import { useAuth } from './hooks/useAuth';
import { usePraxisState } from './hooks/usePraxisState';
import type {
  AcademicTierId,
  TrackTopicOption,
  WorkspaceStage,
} from './types/praxis';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-6">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8">
            <h1 className="text-xl font-semibold text-slate-900">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function AuthenticatedObservatory({
  onSignOut,
}: {
  onSignOut: () => Promise<void>;
}) {
  const {
    state,
    justReset,
    setLanguage,
    setAcademicTier,
    setSelectedTopicId,
    setCreditMode,
    setSelectedPersona,
    setAvatarVisible,
    setAvatarStyle,
    recordUsedPoolId,
    updateProfileField,
    resetSetup,
  } = usePraxisState();

  const [activeStage, setActiveStage] = useState<WorkspaceStage>('track');
  const [topicLaunchKey, setTopicLaunchKey] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const navigateToStage = (stage: WorkspaceStage) => {
    setActiveStage(stage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTrackAndProceed = (tier: AcademicTierId) => {
    setAcademicTier(tier);
    navigateToStage('topic');
  };

  const handleSelectTopicAndLaunch = (topic: TrackTopicOption) => {
    setSelectedTopicId(topic.id);
    setSelectedPersona(topic.suggestedPersona);
    setTopicLaunchKey((prev) => prev + 1);
    navigateToStage('simulator');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar
        language={state.language}
        activeStage={activeStage}
        onNavigateStage={navigateToStage}
        onOpenAbout={() => setAboutOpen(true)}
      />

      <main className="flex-1">
        {activeStage === 'track' && (
          <TrackLandingView
            state={state}
            onLanguageChange={setLanguage}
            onSelectTrackAndProceed={handleSelectTrackAndProceed}
            onContinueLastSession={(targetStage) => navigateToStage(targetStage)}
            onOpenAbout={() => setAboutOpen(true)}
          />
        )}

        {activeStage === 'topic' && (
          <TopicAndProfileView
            state={state}
            justReset={justReset}
            onLanguageChange={setLanguage}
            onTierChange={setAcademicTier}
            onSelectTopicAndLaunch={handleSelectTopicAndLaunch}
            onProfileChange={updateProfileField}
            onResetSetup={resetSetup}
            onBackToTracks={() => navigateToStage('track')}
            onContinueToSimulator={() => navigateToStage('simulator')}
          />
        )}

        {activeStage === 'simulator' && (
          <RoleplaySimulator
            state={state}
            topicLaunchKey={topicLaunchKey}
            onLanguageChange={setLanguage}
            onPersonaChange={setSelectedPersona}
            onAvatarVisibleChange={setAvatarVisible}
            onAvatarStyleChange={setAvatarStyle}
            onRecordPoolId={recordUsedPoolId}
            onSwitchToOfflineMode={() => setCreditMode('offline')}
            onReturnToTopics={() => navigateToStage('topic')}
            onReturnToTracks={() => navigateToStage('track')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Koinonia Praxis: Pastoral Care Observatory ·{' '}
            {state.language === 'af'
              ? 'Suid-Afrikaanse Praktiese Teologie & Gemeente-werkswinkel'
              : 'South African Practical Theology & Congregational Workshop'}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="text-slate-700 underline underline-offset-4 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              {state.language === 'af'
                ? 'Oor die Observatorium & Etiese Waarborge'
                : 'About the Observatory & Ethical Safeguards'}
            </button>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="text-slate-500 underline underline-offset-4 hover:text-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              {state.language === 'af' ? 'Admin-paneel' : 'Admin Panel'}
            </button>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="text-slate-500 underline underline-offset-4 hover:text-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              {state.language === 'af' ? 'Meld af' : 'Sign out'}
            </button>
          </div>
        </div>
      </footer>

      <AboutDrawer
        isOpen={aboutOpen}
        language={state.language}
        onClose={() => setAboutOpen(false)}
      />

      <AdminDrawer
        isOpen={adminOpen}
        language={state.language}
        creditMode={state.creditMode}
        onCreditModeChange={setCreditMode}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}

export default function App() {
  const { user, loading, error, signIn, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-6">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <Loader2 className="h-5 w-5 animate-spin text-sky-800" aria-hidden="true" />
          <span>Koinonia Praxis · Verifying session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AppErrorBoundary>
        <AuthScreen onSignIn={signIn} error={error} />
      </AppErrorBoundary>
    );
  }

  return (
    <AppErrorBoundary>
      <AuthenticatedObservatory onSignOut={signOut} />
    </AppErrorBoundary>
  );
}
