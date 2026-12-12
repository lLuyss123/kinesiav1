import React, { useState } from 'react';
import { LEARNING_PATH_NODES, LearningNode } from '../../data/lscData';
import { GameSessionRecord, UserProgress } from '../../firebase';
import { KinesiaLogo, KinoImage } from '../BrandAssets';
import { GuessSignGame } from '../games/GuessSignGame';
import { LessonPlayerModal } from '../games/LessonPlayerModal';
import { MemoryGame } from '../games/MemoryGame';
import { QuickSpellGame } from '../games/QuickSpellGame';
import { DictionaryView } from '../views/DictionaryView';
import { GamesCatalogView } from '../views/GamesCatalogView';
import { ProfileView } from '../views/ProfileView';

type AppTab = 'inicio' | 'juegos' | 'diccionario' | 'perfil';
type ActiveGame = 'memoria' | 'adivina' | 'deletreo' | null;

interface HomeAppScreenProps {
  progress: UserProgress;
  email: string | null;
  isCloudSynced: boolean;
  recentSessions: GameSessionRecord[];
  darkMode: boolean;
  soundEnabled: boolean;
  onToggleDarkMode: () => void;
  onToggleSound: () => void;
  onCompleteLesson: (
    lessonId: string,
    xpEarned: number,
    practicedSigns: string[],
    durationSec: number
  ) => void;
  onCompleteGame: (
    gameType: 'memoria' | 'adivina' | 'deletreo',
    title: string,
    xpEarned: number,
    scorePct: number,
    durationSec: number
  ) => void;
  onPracticeSign: (signId: string) => void;
  onUpdateName: (newName: string) => void;
  onConnectGoogle: () => Promise<void>;
  onSignOut: () => void;
}

export const HomeAppScreen: React.FC<HomeAppScreenProps> = ({
  progress,
  email,
  isCloudSynced,
  recentSessions,
  darkMode,
  soundEnabled,
  onToggleDarkMode,
  onToggleSound,
  onCompleteLesson,
  onCompleteGame,
  onPracticeSign,
  onUpdateName,
  onConnectGoogle,
  onSignOut,
}) => {
  const [activeTab, setActiveTab] = useState<AppTab>('inicio');
  const [activeLesson, setActiveLesson] = useState<LearningNode | null>(null);
  const [activeGame, setActiveGame] = useState<ActiveGame>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3500);
  };

  // Module 1 progress out of 6 challenges (base 2 + completed lessons count, capped at 6)
  const completedStepsCount = Math.min(6, 2 + progress.completedLessonIds.length);
  const progressPct = Math.round((completedStepsCount / 6) * 100);

  const isNodeUnlocked = (node: LearningNode) =>
    !node.requiresLessonId || progress.completedLessonIds.includes(node.requiresLessonId);

  const firstActiveNode =
    LEARNING_PATH_NODES.find(
      (n) => isNodeUnlocked(n) && !progress.completedLessonIds.includes(n.id)
    ) || LEARNING_PATH_NODES[1];

  const handleOpenNode = (node: LearningNode) => {
    if (!isNodeUnlocked(node)) {
      const req = LEARNING_PATH_NODES.find((n) => n.id === node.requiresLessonId);
      showToast(`Completa "${req?.title || 'la lección anterior'}" para desbloquear este reto.`);
      return;
    }
    setActiveLesson(node);
  };

  const handleDailyChallenge = () => {
    const kNode = LEARNING_PATH_NODES.find((n) => n.id === 'letras-ghijk');
    if (kNode && !progress.completedLessonIds.includes(kNode.id)) {
      setActiveLesson(kNode);
    } else {
      setActiveGame('adivina');
    }
  };

  const renderLearningPathNodes = (compact: boolean) => (
    <div className="flex flex-col gap-gutter-sm">
      {LEARNING_PATH_NODES.slice(0, compact ? 3 : 4).map((node) => {
        const completed = progress.completedLessonIds.includes(node.id);
        const unlocked = isNodeUnlocked(node);
        const isCurrent = unlocked && !completed && node.id === firstActiveNode.id;

        if (completed) {
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleOpenNode(node)}
              className="w-full text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 md:p-4 flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
            >
              <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {node.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Completado · 100%
                  </span>
                </div>
              </div>
              <span className="font-label text-label-md text-light-secondary dark:text-dark-secondary shrink-0">
                Repasar
              </span>
            </button>
          );
        }

        if (isCurrent || (unlocked && !completed)) {
          return (
            <div
              key={node.id}
              className="rounded-md bg-light-surface dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary p-3.5 md:p-4 flex items-center justify-between gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {node.title}
                  </span>
                  <span className="font-body text-body-md text-light-primary dark:text-dark-primary">
                    En curso · +{node.xpReward} XP
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleOpenNode(node)}
                className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-4 md:px-5 py-2 md:py-2.5 font-label text-label-md border-b-2 border-light-inverse-surface hover:brightness-110 whitespace-nowrap shrink-0"
              >
                <span className="md:hidden">Jugar</span>
                <span className="hidden md:inline">Jugar ahora</span>
              </button>
            </div>
          );
        }

        return (
          <button
            key={node.id}
            type="button"
            onClick={() => handleOpenNode(node)}
            className="w-full text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 md:p-4 flex items-center justify-between gap-gutter-sm opacity-85 hover:opacity-100 transition-opacity"
          >
            <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  lock
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {node.title}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {node.id === 'tu-nombre' ? 'Desbloquea al terminar K' : node.subtitle}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderHomeCenterContent = () => (
    <div className="flex flex-col gap-gutter-lg">
      {/* Module 1 Banner */}
      <section className="rounded-lg bg-light-primary text-light-on-primary p-gutter-md md:p-gutter-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-sm lg:gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs flex-1">
          <div className="flex items-center justify-between lg:justify-start">
            <span className="font-label text-label-md text-light-on-primary-container">
              Módulo 1 · Fundamentos LSC
            </span>
            <span className="lg:hidden font-mono text-mono-md text-light-on-primary tabular-nums">
              <span className="md:hidden">{completedStepsCount}/6</span>
              <span className="hidden md:inline">{completedStepsCount}/6 retos</span>
            </span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
            Abecedario y Saludos
          </h1>
          <div className="w-full lg:max-w-xs h-2 md:h-2.5 rounded-full bg-light-on-primary/20 overflow-hidden mt-0.5 lg:mt-1">
            <div
              className="h-full rounded-full bg-light-secondary-container transition-all duration-surface-enter"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <span className="hidden lg:inline-flex font-mono text-mono-md text-light-on-primary bg-light-on-primary/15 rounded-full px-3.5 py-1.5 tabular-nums shrink-0">
          {completedStepsCount} / 6
        </span>
      </section>

      {/* Mobile Kino Daily Tip */}
      <button
        type="button"
        onClick={handleDailyChallenge}
        className="md:hidden w-full text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm flex items-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
      >
        <KinoImage
          variant="kinoPlaying"
          alt="Kino animando tu reto diario"
          className="w-14 h-14 rounded-DEFAULT object-contain bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            Consejo de Kino
          </span>
          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
            ¡Hoy toca la letra K! Practícala 2 minutos para mantener tu racha.
          </p>
        </div>
      </button>

      {/* Learning Path Section */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            <span className="lg:hidden">Tu ruta de hoy</span>
            <span className="hidden lg:inline">Ruta de aprendizaje</span>
          </h2>
          {progress.completedLessonIds.length >= 3 && (
            <span className="font-label text-label-md text-light-secondary dark:text-dark-secondary">
              {progress.completedLessonIds.length}/4 completadas
            </span>
          )}
        </div>
        {renderLearningPathNodes(false)}
      </section>

      {/* Mobile & Desktop Didactic Games Grid (on Tablet, games appear in the right column!) */}
      <section className="flex md:hidden lg:flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Juegos didácticos
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 items-stretch gap-gutter-sm lg:gap-gutter-md">
          <button
            type="button"
            onClick={() => setActiveGame('memoria')}
            className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 lg:p-4 flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            <span
              className="material-symbols-outlined text-headline-md text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              extension
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Memoria LSC
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Parejas · 2 min
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveGame('adivina')}
            className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 lg:p-4 flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            <span
              className="material-symbols-outlined text-headline-md text-light-secondary dark:text-dark-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              quiz
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Adivina la seña
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Con Kino · 3 min
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveGame('deletreo')}
            className="col-span-2 lg:col-span-1 text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 lg:p-4 flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            <span
              className="material-symbols-outlined text-headline-md text-light-tertiary dark:text-dark-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              spellcheck
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Deletreo rápido
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Palabras · 2 min
              </span>
            </div>
          </button>
        </div>
      </section>
    </div>
  );

  const renderMainTabContent = () => {
    if (activeTab === 'juegos') {
      return (
        <GamesCatalogView
          dailyGoalDone={progress.dailyGoalDone}
          gamesPlayed={progress.gamesPlayed}
          onLaunchGame={(g) => setActiveGame(g)}
          onLaunchDailyChallenge={handleDailyChallenge}
        />
      );
    }
    if (activeTab === 'diccionario') {
      return (
        <DictionaryView
          practicedSignIds={progress.practicedSignIds}
          onPracticeSign={onPracticeSign}
        />
      );
    }
    if (activeTab === 'perfil') {
      return (
        <ProfileView
          progress={progress}
          email={email}
          isCloudSynced={isCloudSynced}
          recentSessions={recentSessions}
          darkMode={darkMode}
          soundEnabled={soundEnabled}
          onToggleDarkMode={onToggleDarkMode}
          onToggleSound={onToggleSound}
          onUpdateName={onUpdateName}
          onConnectGoogle={onConnectGoogle}
          onSignOut={onSignOut}
        />
      );
    }
    return renderHomeCenterContent();
  };

  const navItems: { id: AppTab; label: string; desktopLabel: string; icon: string }[] = [
    { id: 'inicio', label: 'Inicio', desktopLabel: 'Inicio', icon: 'home' },
    { id: 'juegos', label: 'Juegos', desktopLabel: 'Juegos', icon: 'stadia_controller' },
    { id: 'diccionario', label: 'Diccionario', desktopLabel: 'Diccionario LSC', icon: 'menu_book' },
    { id: 'perfil', label: 'Perfil', desktopLabel: 'Mi perfil', icon: 'person' },
  ];

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col lg:grid lg:grid-cols-12">
      {/* Mobile & Tablet Top Status Header */}
      <header className="lg:hidden sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-page-margin md:px-gutter-xl py-gutter-sm md:py-gutter-md flex items-center justify-between">
        <KinesiaLogo size="sm" onClick={() => setActiveTab('inicio')} />

        <div className="flex items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-1 md:gap-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-2.5 md:px-3 py-1">
            <span
              className="material-symbols-outlined text-body-md text-light-tertiary dark:text-dark-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              local_fire_department
            </span>
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {progress.streakDays}
              <span className="hidden md:inline"> días</span>
            </span>
          </span>

          <span className="inline-flex items-center gap-1 md:gap-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-2.5 md:px-3 py-1">
            <span
              className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              bolt
            </span>
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {progress.xp}
              <span className="hidden md:inline"> XP</span>
            </span>
          </span>
        </div>
      </header>

      {/* Desktop Left Persistent Sidebar Navigation */}
      <aside className="hidden lg:flex lg:col-span-3 min-h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex-col justify-between sticky top-0 h-screen">
        <div className="flex flex-col gap-gutter-xl">
          <div className="px-2">
            <KinesiaLogo size="md" onClick={() => setActiveTab('inicio')} />
          </div>

          <nav aria-label="Navegación principal" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 rounded-md px-4 py-3 text-left transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg whitespace-nowrap">
                    {item.desktopLabel}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Mini Card */}
        <button
          type="button"
          onClick={() => setActiveTab('perfil')}
          className="w-full text-left rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-3 flex items-center gap-3 hover:border-light-primary transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-title text-title-md shrink-0">
            {progress.initials}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {progress.displayName}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Nivel {progress.level} · LSC
            </span>
          </div>
        </button>
      </aside>

      {/* Center Content Area (Responsive: Mobile max-w-md, Tablet 2-col max-w-4xl, Desktop col-span-6) */}
      <main className="flex-1 w-full max-w-md md:max-w-4xl lg:max-w-none mx-auto px-page-margin md:px-gutter-xl py-gutter-md md:py-gutter-lg lg:p-gutter-xl lg:col-span-6">
        {activeTab === 'inicio' ? (
          <div className="md:grid md:grid-cols-12 md:gap-gutter-lg lg:block">
            <div className="md:col-span-7">{renderHomeCenterContent()}</div>

            {/* Tablet Right Column: Kino Coach & Quick Educational Games */}
            <aside className="hidden md:flex lg:hidden md:col-span-5 flex-col gap-gutter-lg">
              <button
                type="button"
                onClick={handleDailyChallenge}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col items-center text-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
              >
                <KinoImage
                  variant="kinoPlaying"
                  alt="Kino animando tu reto diario"
                  className="w-28 h-28 rounded-md object-contain bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-2"
                />
                <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  Reto diario con Kino
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Practica la letra K y 4 saludos en una partida rápida de 2 minutos.
                </p>
              </button>

              <section className="flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Juegos didácticos
                </h2>

                <button
                  type="button"
                  onClick={() => setActiveGame('memoria')}
                  className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex items-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-light-primary dark:text-dark-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    extension
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Memoria LSC
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Empareja letras · 2 min
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveGame('adivina')}
                  className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex items-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-light-secondary dark:text-dark-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    quiz
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Adivina la seña
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Con Kino · 3 min
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveGame('deletreo')}
                  className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex items-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-light-tertiary dark:text-dark-tertiary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    spellcheck
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Deletreo rápido
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Palabras LSC · 2 min
                    </span>
                  </div>
                </button>
              </section>
            </aside>
          </div>
        ) : (
          renderMainTabContent()
        )}
      </main>

      {/* Desktop Right Progress & Kino Coach Column */}
      <aside className="hidden lg:flex lg:col-span-3 border-l border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex-col gap-gutter-lg">
        <div className="grid grid-cols-2 gap-gutter-sm">
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 flex flex-col gap-1">
            <span
              className="material-symbols-outlined text-title-lg text-light-tertiary dark:text-dark-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              local_fire_department
            </span>
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {progress.streakDays} días
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Racha
            </span>
          </div>

          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 flex flex-col gap-1">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              bolt
            </span>
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {progress.xp} XP
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Puntos
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDailyChallenge}
          className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col items-center text-center gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          <KinoImage
            variant="kinoPlaying"
            alt="Kino animando tu reto diario"
            className="w-32 h-32 rounded-md object-contain bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-2"
          />
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            Reto diario con Kino
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {progress.dailyGoalDone
              ? '¡Meta diaria cumplida! Sigue practicando para subir al siguiente nivel.'
              : '¡Hoy toca la letra K! Completa 1 partida más para desbloquear tu insignia semanal.'}
          </p>
        </button>
      </aside>

      {/* Mobile & Tablet Bottom Navigation */}
      <nav
        aria-label="Navegación principal"
        className="lg:hidden sticky bottom-0 z-20 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-md md:px-gutter-xl py-2 md:py-2.5 grid grid-cols-4 md:flex md:items-center md:justify-around gap-1"
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 py-1 md:px-4 md:py-1.5 rounded-md transition-colors ${
                active
                  ? 'text-light-primary dark:text-dark-primary md:bg-light-surface-container-low dark:md:bg-dark-surface-container-low'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-md">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-md bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2.5 font-label text-label-md shadow-lg max-w-sm text-center"
        >
          {toastMessage}
        </div>
      )}

      {/* Active Interactive Modals */}
      {activeLesson && (
        <LessonPlayerModal
          node={activeLesson}
          userName={progress.displayName}
          soundEnabled={soundEnabled}
          onClose={() => setActiveLesson(null)}
          onComplete={(lessonId, xpEarned, practicedSigns, durationSec) => {
            onCompleteLesson(lessonId, xpEarned, practicedSigns, durationSec);
            setActiveLesson(null);
            showToast(`¡+${xpEarned} XP guardados! Progreso actualizado.`);
          }}
        />
      )}

      {activeGame === 'memoria' && (
        <MemoryGame
          soundEnabled={soundEnabled}
          onClose={() => setActiveGame(null)}
          onComplete={(xpEarned, scorePct, durationSec) => {
            onCompleteGame('memoria', 'Memoria LSC', xpEarned, scorePct, durationSec);
            setActiveGame(null);
            showToast(`¡Memoria LSC completada! +${xpEarned} XP.`);
          }}
        />
      )}

      {activeGame === 'adivina' && (
        <GuessSignGame
          soundEnabled={soundEnabled}
          onClose={() => setActiveGame(null)}
          onComplete={(xpEarned, scorePct, durationSec) => {
            onCompleteGame('adivina', 'Adivina la seña', xpEarned, scorePct, durationSec);
            setActiveGame(null);
            showToast(`¡Adivina la seña completado! +${xpEarned} XP.`);
          }}
        />
      )}

      {activeGame === 'deletreo' && (
        <QuickSpellGame
          soundEnabled={soundEnabled}
          onClose={() => setActiveGame(null)}
          onComplete={(xpEarned, scorePct, durationSec) => {
            onCompleteGame('deletreo', 'Deletreo rápido', xpEarned, scorePct, durationSec);
            setActiveGame(null);
            showToast(`¡Deletreo rápido completado! +${xpEarned} XP.`);
          }}
        />
      )}
    </div>
  );
};
