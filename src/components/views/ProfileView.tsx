import React, { useState } from 'react';
import { BADGES } from '../../data/lscData';
import { GameSessionRecord, UserProgress } from '../../firebase';

interface ProfileViewProps {
  progress: UserProgress;
  email: string | null;
  isCloudSynced: boolean;
  recentSessions: GameSessionRecord[];
  darkMode: boolean;
  soundEnabled: boolean;
  onToggleDarkMode: () => void;
  onToggleSound: () => void;
  onUpdateName: (newName: string) => void;
  onConnectGoogle: () => Promise<void>;
  onSignOut: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  progress,
  email,
  isCloudSynced,
  recentSessions,
  darkMode,
  soundEnabled,
  onToggleDarkMode,
  onToggleSound,
  onUpdateName,
  onConnectGoogle,
  onSignOut,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.displayName);
  const [syncError, setSyncError] = useState<string | null>(null);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim().length >= 2) {
      onUpdateName(nameInput.trim());
    }
    setEditingName(false);
  };

  const handleGoogleSync = async () => {
    setSyncError(null);
    try {
      await onConnectGoogle();
    } catch {
      setSyncError('No se pudo conectar la cuenta de Google en este momento.');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Header & User Identity */}
      <section className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-title text-headline-md shrink-0">
            {progress.initials}
          </div>
          <div className="flex flex-col gap-1">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={60}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-3 py-1 font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
                />
                <button
                  type="submit"
                  className="rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-3 py-1 font-label text-label-md"
                >
                  Guardar
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {progress.displayName}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.displayName);
                    setEditingName(true);
                  }}
                  aria-label="Editar nombre"
                  className="p-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
                >
                  <span className="material-symbols-outlined text-base">edit</span>
                </button>
              </div>
            )}
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Nivel {progress.level} · LSC {email ? `· ${email}` : ''}
            </span>
            <span className="font-label text-label-md text-light-secondary dark:text-dark-secondary">
              {isCloudSynced ? 'Progreso guardado en la nube' : 'Sesión local en este dispositivo'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isCloudSynced && (
            <button
              type="button"
              onClick={handleGoogleSync}
              className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-4 py-2 font-label text-label-md hover:brightness-110"
            >
              Sincronizar con Google
            </button>
          )}
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            Cerrar sesión
          </button>
        </div>
      </section>

      {syncError && (
        <p className="font-body text-body-md text-light-error dark:text-dark-error">{syncError}</p>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {progress.streakDays} días
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Racha actual
          </span>
        </div>
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {progress.xp} XP
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Puntos totales
          </span>
        </div>
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {progress.completedLessonIds.length} / 4
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Lecciones
          </span>
        </div>
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {progress.practicedSignIds.length}
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Señas vistas
          </span>
        </div>
      </div>

      {/* Badges */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Insignias ({progress.badges.length} / {BADGES.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
          {BADGES.map((badge) => {
            const unlocked = progress.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-md border p-3.5 flex items-center gap-3 ${
                  unlocked
                    ? 'bg-light-surface dark:bg-dark-surface-container-low border-light-primary/50 dark:border-dark-primary/50'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant opacity-60'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    unlocked
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: unlocked ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {badge.icon}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {badge.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {badge.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Actividad reciente
        </h2>
        {recentSessions.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4">
            Completa una lección o un juego didáctico para registrar tu primera partida aquí.
          </p>
        ) : (
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {recentSessions.slice(0, 5).map((sess, i) => (
              <div key={sess.id || `${sess.title}-${i}`} className="p-3.5 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {sess.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Precisión: {sess.score}% · {sess.durationSec}s
                  </span>
                </div>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                  +{sess.xpEarned} XP
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Preferences */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Preferencias
        </h2>
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
          <div className="p-4 flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Modo oscuro
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Alterna entre superficie clara y oscura
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              onClick={onToggleDarkMode}
              className={`px-4 py-2 rounded-md font-label text-label-md border transition-colors ${
                darkMode
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent'
                  : 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              {darkMode ? 'Activado' : 'Desactivado'}
            </button>
          </div>

          <div className="p-4 flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Sonidos de juego
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Efectos suaves al acertar o completar retos
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              onClick={onToggleSound}
              className={`px-4 py-2 rounded-md font-label text-label-md border transition-colors ${
                soundEnabled
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent'
                  : 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              {soundEnabled ? 'Activados' : 'Silenciados'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
