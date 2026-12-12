import React from 'react';
import { KinoImage } from '../BrandAssets';

interface GamesCatalogViewProps {
  dailyGoalDone: boolean;
  gamesPlayed: number;
  onLaunchGame: (game: 'memoria' | 'adivina' | 'deletreo') => void;
  onLaunchDailyChallenge: () => void;
}

export const GamesCatalogView: React.FC<GamesCatalogViewProps> = ({
  dailyGoalDone,
  gamesPlayed,
  onLaunchGame,
  onLaunchDailyChallenge,
}) => {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Juegos didácticos
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Retos de 2 a 3 minutos para entrenar tu memoria visual en LSC · {gamesPlayed} partidas completadas
        </p>
      </div>

      {/* Daily Kino Challenge Hero Card */}
      <section className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <KinoImage
            variant="kinoPlaying"
            alt="Kino animando tu reto diario"
            className="w-20 h-20 rounded-md object-contain bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-1.5 shrink-0"
          />
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
              Reto diario con Kino
            </span>
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {dailyGoalDone ? '¡Reto de hoy completado!' : '¡Hoy toca la letra K!'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {dailyGoalDone
                ? 'Ya aseguraste tu insignia semanal. Puedes seguir jugando para sumar más XP.'
                : 'Completa 1 partida más para desbloquear tu insignia semanal.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLaunchDailyChallenge}
          className="w-full sm:w-auto shrink-0 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-5 py-2.5 font-label text-label-md border-b-2 border-light-inverse-surface hover:brightness-110 whitespace-nowrap"
        >
          Jugar reto diario
        </button>
      </section>

      {/* 3 Game Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <button
          type="button"
          onClick={() => onLaunchGame('memoria')}
          className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-4 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          <div className="flex items-center justify-between">
            <span
              className="material-symbols-outlined text-3xl text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              extension
            </span>
            <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              +35 XP
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Memoria LSC
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Empareja cartas de señas con sus letras en un tablero de 2 minutos.
            </p>
          </div>
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            Parejas · 2 min
          </span>
        </button>

        <button
          type="button"
          onClick={() => onLaunchGame('adivina')}
          className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-4 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          <div className="flex items-center justify-between">
            <span
              className="material-symbols-outlined text-3xl text-light-secondary dark:text-dark-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              quiz
            </span>
            <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              +48 XP
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Adivina la seña
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Identifica 8 señas colombianas con pistas opcionales de Kino.
            </p>
          </div>
          <span className="font-label text-label-md text-light-secondary dark:text-dark-secondary">
            Con Kino · 3 min
          </span>
        </button>

        <button
          type="button"
          onClick={() => onLaunchGame('deletreo')}
          className="text-left rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-4 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          <div className="flex items-center justify-between">
            <span
              className="material-symbols-outlined text-3xl text-light-tertiary dark:text-dark-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              spellcheck
            </span>
            <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              +45 XP
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Deletreo rápido
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Lee secuencias de dactilología LSC y arma palabras cotidianas.
            </p>
          </div>
          <span className="font-label text-label-md text-light-tertiary dark:text-dark-tertiary">
            Palabras · 2 min
          </span>
        </button>
      </div>
    </div>
  );
};
