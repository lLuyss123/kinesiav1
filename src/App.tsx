/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  computeInitials,
  computeLevelFromXp,
  defaultUserProgress,
  ensureFirestoreUserProfile,
  GameSessionRecord,
  loadRecentGameSessions,
  recordFirestoreGameSession,
  sanitizeDisplayName,
  signInWithGooglePopup,
  signOutFirebase,
  updateFirestoreUserProgress,
  UserProgress,
} from './firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import { HomeAppScreen } from './components/screens/HomeAppScreen';

type RouteView = 'welcome' | 'login' | 'register' | 'app';

const LOCAL_SESSION_KEY = 'kinesia_local_session_v1';
const LOCAL_SESSIONS_LOG_KEY = 'kinesia_local_games_v1';
const PREFS_KEY = 'kinesia_prefs_v1';

interface LocalSessionData {
  email: string;
  progress: UserProgress;
}

export default function App() {
  const [route, setRoute] = useState<RouteView>('welcome');
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [localSession, setLocalSession] = useState<LocalSessionData | null>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SESSION_KEY);
      return raw ? (JSON.parse(raw) as LocalSessionData) : null;
    } catch {
      return null;
    }
  });
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [recentSessions, setRecentSessions] = useState<GameSessionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SESSIONS_LOG_KEY);
      return raw ? (JSON.parse(raw) as GameSessionRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? Boolean(JSON.parse(raw).darkMode) : false;
    } catch {
      return false;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw).soundEnabled !== false : true;
    } catch {
      return true;
    }
  });

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ darkMode, soundEnabled }));
    } catch {
      // ignore storage errors
    }
  }, [darkMode, soundEnabled]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const loaded = await ensureFirestoreUserProfile(user);
          setProgress(loaded);
          const sessions = await loadRecentGameSessions(user.uid);
          setRecentSessions(sessions);
          setRoute('app');
        } catch (err) {
          console.error('Error loading Firestore profile:', err);
          setProgress(
            defaultUserProgress(
              user.uid,
              user.displayName || user.email?.split('@')[0] || 'Estudiante'
            )
          );
          setRoute('app');
        }
      } else if (localSession) {
        setProgress(localSession.progress);
      }
      setAuthReady(true);
    });
    return unsub;
  }, [localSession]);

  const persistProgress = async (next: UserProgress) => {
    setProgress(next);
    if (firebaseUser) {
      await updateFirestoreUserProgress(next);
    } else if (localSession) {
      const updatedLocal: LocalSessionData = {
        email: localSession.email,
        progress: next,
      };
      setLocalSession(updatedLocal);
      try {
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(updatedLocal));
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleGoogleAuth = async () => {
    const user = await signInWithGooglePopup();
    setFirebaseUser(user);
    const loaded = await ensureFirestoreUserProfile(user);
    setProgress(loaded);
    const sessions = await loadRecentGameSessions(user.uid);
    setRecentSessions(sessions);
    setLocalSession(null);
    localStorage.removeItem(LOCAL_SESSION_KEY);
    setRoute('app');
  };

  const handleEmailAuth = (data: { name?: string; email: string; password: string }) => {
    const displayName =
      data.name ||
      (data.email === 'camila.rojas@correo.co'
        ? 'Camila Rojas'
        : data.email.split('@')[0].replace(/[._-]/g, ' '));

    const existingForEmail =
      localSession && localSession.email === data.email ? localSession.progress : null;

    const nextProgress =
      existingForEmail || defaultUserProgress(`local-${data.email.replace(/[^a-z0-9]/gi, '')}`, displayName);

    const sessionPayload: LocalSessionData = {
      email: data.email,
      progress: nextProgress,
    };
    setLocalSession(sessionPayload);
    setProgress(nextProgress);
    try {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionPayload));
    } catch {
      // ignore storage errors
    }
    setRoute('app');
  };

  const handleCompleteLesson = async (
    lessonId: string,
    xpEarned: number,
    practicedSigns: string[],
    durationSec: number
  ) => {
    if (!progress) return;
    const isFirstTime = !progress.completedLessonIds.includes(lessonId);
    const actualXp = isFirstTime ? xpEarned : Math.round(xpEarned / 2);
    const nextXp = progress.xp + actualXp;
    const nextCompleted = isFirstTime
      ? [...progress.completedLessonIds, lessonId].slice(0, 20)
      : progress.completedLessonIds;
    const nextPracticed = Array.from(
      new Set([...progress.practicedSignIds, ...practicedSigns])
    ).slice(0, 50);
    const nextBadges = [...progress.badges];
    if (lessonId === 'letras-ghijk' && !nextBadges.includes('k-explorer')) {
      nextBadges.push('k-explorer');
    }
    if (lessonId === 'tu-nombre' && !nextBadges.includes('name-signer')) {
      nextBadges.push('name-signer');
    }
    if (!progress.dailyGoalDone && !nextBadges.includes('kino-daily')) {
      nextBadges.push('kino-daily');
    }

    const nextProgress: UserProgress = {
      ...progress,
      xp: nextXp,
      level: computeLevelFromXp(nextXp),
      completedLessonIds: nextCompleted,
      practicedSignIds: nextPracticed,
      badges: nextBadges.slice(0, 20),
      dailyGoalDone: true,
    };

    const sessionRecord: GameSessionRecord = {
      uid: progress.uid,
      gameType: 'leccion',
      title:
        lessonId === 'vocales'
          ? 'Vocales en LSC'
          : lessonId === 'letras-ghijk'
          ? 'Letras G, H, I, J, K'
          : lessonId === 'tu-nombre'
          ? 'Tu nombre en señas'
          : 'Saludos cotidianos',
      score: 100,
      xpEarned: actualXp,
      durationSec,
    };

    await persistProgress(nextProgress);
    const nextSessions = [sessionRecord, ...recentSessions].slice(0, 10);
    setRecentSessions(nextSessions);
    if (firebaseUser) {
      await recordFirestoreGameSession(sessionRecord);
    } else {
      try {
        localStorage.setItem(LOCAL_SESSIONS_LOG_KEY, JSON.stringify(nextSessions));
      } catch {
        // ignore
      }
    }
  };

  const handleCompleteGame = async (
    gameType: 'memoria' | 'adivina' | 'deletreo',
    title: string,
    xpEarned: number,
    scorePct: number,
    durationSec: number
  ) => {
    if (!progress) return;
    const nextXp = progress.xp + xpEarned;
    const nextBadges = [...progress.badges];
    if (gameType === 'memoria' && !nextBadges.includes('memory-champ')) {
      nextBadges.push('memory-champ');
    }
    if (gameType === 'deletreo' && !nextBadges.includes('spelling-pro')) {
      nextBadges.push('spelling-pro');
    }
    if (!nextBadges.includes('kino-daily')) {
      nextBadges.push('kino-daily');
    }

    const nextProgress: UserProgress = {
      ...progress,
      xp: nextXp,
      level: computeLevelFromXp(nextXp),
      gamesPlayed: progress.gamesPlayed + 1,
      badges: nextBadges.slice(0, 20),
      dailyGoalDone: true,
    };

    const sessionRecord: GameSessionRecord = {
      uid: progress.uid,
      gameType,
      title,
      score: scorePct,
      xpEarned,
      durationSec,
    };

    await persistProgress(nextProgress);
    const nextSessions = [sessionRecord, ...recentSessions].slice(0, 10);
    setRecentSessions(nextSessions);
    if (firebaseUser) {
      await recordFirestoreGameSession(sessionRecord);
    } else {
      try {
        localStorage.setItem(LOCAL_SESSIONS_LOG_KEY, JSON.stringify(nextSessions));
      } catch {
        // ignore
      }
    }
  };

  const handlePracticeSign = async (signId: string) => {
    if (!progress) return;
    if (progress.practicedSignIds.includes(signId)) return;
    const nextXp = progress.xp + 5;
    await persistProgress({
      ...progress,
      xp: nextXp,
      level: computeLevelFromXp(nextXp),
      practicedSignIds: [...progress.practicedSignIds, signId].slice(0, 50),
    });
  };

  const handleUpdateName = async (newName: string) => {
    if (!progress) return;
    const clean = sanitizeDisplayName(newName);
    await persistProgress({
      ...progress,
      displayName: clean,
      initials: computeInitials(clean),
    });
  };

  const handleSignOut = async () => {
    if (firebaseUser) {
      await signOutFirebase();
      setFirebaseUser(null);
    }
    setLocalSession(null);
    setProgress(null);
    localStorage.removeItem(LOCAL_SESSION_KEY);
    setRoute('welcome');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-light-primary border-t-transparent animate-spin" />
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Cargando KINESIA...
          </span>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {route === 'welcome' && (
        <WelcomeScreen
          onStartRegister={() => setRoute('register')}
          onGoLogin={() => {
            if (progress) {
              setRoute('app');
            } else {
              setRoute('login');
            }
          }}
        />
      )}

      {(route === 'login' || route === 'register') && (
        <AuthScreen
          mode={route}
          onBack={() => setRoute('welcome')}
          onSwitchMode={(next) => setRoute(next)}
          onEmailAuth={handleEmailAuth}
          onGoogleAuth={handleGoogleAuth}
        />
      )}

      {route === 'app' && progress && (
        <HomeAppScreen
          progress={progress}
          email={firebaseUser?.email || localSession?.email || null}
          isCloudSynced={Boolean(firebaseUser)}
          recentSessions={recentSessions}
          darkMode={darkMode}
          soundEnabled={soundEnabled}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onCompleteLesson={handleCompleteLesson}
          onCompleteGame={handleCompleteGame}
          onPracticeSign={handlePracticeSign}
          onUpdateName={handleUpdateName}
          onConnectGoogle={handleGoogleAuth}
          onSignOut={handleSignOut}
        />
      )}
    </ErrorBoundary>
  );
}
