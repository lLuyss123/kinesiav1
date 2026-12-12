import React, { useEffect, useMemo, useState } from 'react';
import { LSC_SIGNS, SIGN_MAP } from '../../data/lscData';
import { LscHandSign } from '../LscHandSign';
import { KinoImage } from '../BrandAssets';
import { playTone } from '../../utils/sound';

interface Question {
  targetId: string;
  options: string[];
}

function buildQuestions(): Question[] {
  const pool = [...LSC_SIGNS].sort(() => Math.random() - 0.5).slice(0, 8);
  return pool.map((target) => {
    const others = LSC_SIGNS.filter((s) => s.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((s) => s.id);
    const options = [target.id, ...others].sort(() => Math.random() - 0.5);
    return { targetId: target.id, options };
  });
}

export const GuessSignGame: React.FC<{
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (xpEarned: number, scorePct: number, durationSec: number) => void;
}> = ({ soundEnabled, onClose, onComplete }) => {
  const [questions] = useState<Question[]>(() => buildQuestions());
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];
  const targetSign = useMemo(() => SIGN_MAP[current?.targetId], [current]);

  useEffect(() => {
    if (finished || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [finished, secondsLeft]);

  const handleChoose = (optId: string) => {
    if (selected || finished) return;
    setSelected(optId);
    if (optId === current.targetId) {
      setCorrect((c) => c + 1);
      setStreak((s) => s + 1);
      playTone('success', soundEnabled);
    } else {
      setStreak(0);
      playTone('error', soundEnabled);
    }
  };

  const handleNext = () => {
    playTone('tap', soundEnabled);
    setSelected(null);
    setShowHint(false);
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
    } else {
      playTone('celebrate', soundEnabled);
      setFinished(true);
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const scorePct = Math.round((correct / questions.length) * 100);
  const xpEarned = Math.max(15, correct * 6);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Adivina la seña"
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5 max-h-[94vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Adivina la seña
            </h2>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Con Kino · Pregunta {Math.min(idx + 1, questions.length)} de {questions.length}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-md tabular-nums px-3 py-1.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
              {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar juego"
              className="w-10 h-10 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {!finished && current && targetSign ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-full flex items-center justify-between text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="font-mono tabular-nums">Aciertos: {correct}</span>
              <span className="font-mono tabular-nums text-light-tertiary dark:text-dark-tertiary">
                Racha: {streak}
              </span>
            </div>

            <div className="w-40 h-40 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center p-3">
              <LscHandSign signId={targetSign.id} size="lg" />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2 font-label text-label-md text-light-primary dark:text-dark-primary"
              >
                <span className="material-symbols-outlined text-base">lightbulb</span>
                <span>{showHint ? 'Ocultar pista' : 'Pista de Kino'}</span>
              </button>
            </div>

            {showHint && (
              <p className="font-body text-body-md text-center text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md px-4 py-2.5 border border-light-outline-variant dark:border-dark-outline-variant">
                {targetSign.shortHint}
              </p>
            )}

            <div className="w-full grid grid-cols-2 gap-3 pt-1">
              {current.options.map((optId) => {
                const sign = SIGN_MAP[optId];
                const isSelected = selected === optId;
                const isCorrect = optId === current.targetId;
                let cls =
                  'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container';
                if (selected) {
                  if (isCorrect) {
                    cls =
                      'bg-light-secondary-container text-light-on-secondary-container border-light-secondary';
                  } else if (isSelected) {
                    cls =
                      'bg-light-error-container text-light-on-error-container border-light-error';
                  }
                }
                return (
                  <button
                    key={optId}
                    type="button"
                    disabled={Boolean(selected)}
                    onClick={() => handleChoose(optId)}
                    className={`rounded-md border-2 px-4 py-3.5 font-title text-title-md transition-colors ${cls}`}
                  >
                    {sign?.label || optId}
                  </button>
                );
              })}
            </div>

            {selected && (
              <button
                type="button"
                onClick={handleNext}
                className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 font-label text-label-lg border-b-4 border-light-inverse-surface"
              >
                {idx + 1 < questions.length ? 'Continuar' : 'Finalizar reto'}
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-32 h-32">
              <KinoImage variant="kinoCelebrating" alt="Kino celebrando tu puntaje" />
            </div>
            <h3 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              ¡Reto completado!
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Respondiste bien <strong className="tabular-nums">{correct}</strong> de{' '}
              <strong className="tabular-nums">{questions.length}</strong> señas ({scorePct}%). Ganaste{' '}
              <strong className="text-light-primary dark:text-dark-primary">+{xpEarned} XP</strong>.
            </p>
            <button
              type="button"
              onClick={() => onComplete(xpEarned, scorePct, 180 - secondsLeft)}
              className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 font-label text-label-lg border-b-4 border-light-inverse-surface"
            >
              Guardar y volver al inicio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
