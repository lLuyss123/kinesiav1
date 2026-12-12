import React, { useEffect, useMemo, useState } from 'react';
import { SPELLING_WORDS } from '../../data/lscData';
import { LscHandSign } from '../LscHandSign';
import { KinoImage } from '../BrandAssets';
import { playTone } from '../../utils/sound';

const KEYBOARD_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const QuickSpellGame: React.FC<{
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (xpEarned: number, scorePct: number, durationSec: number) => void;
}> = ({ soundEnabled, onClose, onComplete }) => {
  const [words] = useState(() => [...SPELLING_WORDS].sort(() => Math.random() - 0.5).slice(0, 5));
  const [wordIdx, setWordIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [solved, setSolved] = useState(0);
  const [shake, setShake] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [finished, setFinished] = useState(false);

  const currentWord = words[wordIdx] || 'KINO';

  const visibleLetters = useMemo(() => {
    const needed = currentWord.split('');
    const extras = KEYBOARD_LETTERS.filter((l) => !needed.includes(l))
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(4, 10 - needed.length));
    return Array.from(new Set([...needed, ...extras])).sort((a, b) => a.localeCompare(b));
  }, [currentWord]);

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

  const handleLetter = (letter: string) => {
    if (finished) return;
    const expected = currentWord[typed.length];
    if (letter === expected) {
      playTone('tap', soundEnabled);
      const nextTyped = typed + letter;
      setTyped(nextTyped);
      if (nextTyped === currentWord) {
        playTone('success', soundEnabled);
        setSolved((s) => s + 1);
        window.setTimeout(() => {
          setTyped('');
          if (wordIdx + 1 < words.length) {
            setWordIdx((i) => i + 1);
          } else {
            playTone('celebrate', soundEnabled);
            setFinished(true);
          }
        }, 420);
      }
    } else {
      playTone('error', soundEnabled);
      setShake(true);
      window.setTimeout(() => setShake(false), 320);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const ch = e.key.toUpperCase();
      if (/^[A-Z]$/.test(ch) && visibleLetters.includes(ch)) {
        handleLetter(ch);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const scorePct = Math.round((solved / words.length) * 100);
  const xpEarned = Math.max(15, solved * 9);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Deletreo rápido"
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5 max-h-[94vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Deletreo rápido
            </h2>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Descifra la palabra en señas · {Math.min(wordIdx + 1, words.length)} de {words.length}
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

        {!finished ? (
          <div className="flex flex-col items-center gap-5">
            {/* Hand sign sequence */}
            <div className="w-full flex flex-wrap items-center justify-center gap-2.5 p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              {currentWord.split('').map((ch, i) => {
                const isRevealed = i < typed.length;
                const isCurrent = i === typed.length;
                return (
                  <div
                    key={`${ch}-${i}`}
                    className={`flex flex-col items-center p-2 rounded-md border-2 transition-colors ${
                      isRevealed
                        ? 'bg-light-secondary-container/40 border-light-secondary'
                        : isCurrent
                        ? 'bg-light-surface dark:bg-dark-surface border-light-primary'
                        : 'bg-light-surface dark:bg-dark-surface border-light-outline-variant dark:border-dark-outline-variant opacity-80'
                    }`}
                  >
                    <LscHandSign signId={ch} size="sm" />
                    <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface mt-1 h-6">
                      {isRevealed ? ch : '_'}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Typed feedback */}
            <div
              className={`font-mono text-headline-md tracking-widest transition-transform ${
                shake ? 'translate-x-1 text-light-error dark:text-dark-error' : 'text-light-primary dark:text-dark-primary'
              }`}
            >
              {typed || 'Toca las letras en orden'}
            </div>

            {/* Letter tiles */}
            <div className="w-full flex flex-wrap justify-center gap-2.5">
              {visibleLetters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleLetter(letter)}
                  className="min-w-[48px] h-12 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant font-title text-title-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors active:translate-y-0.5"
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-32 h-32">
              <KinoImage variant="kinoCelebrating" alt="Kino celebrando tu deletreo" />
            </div>
            <h3 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              ¡Deletreo completado!
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Descifraste <strong className="tabular-nums">{solved}</strong> de{' '}
              <strong className="tabular-nums">{words.length}</strong> palabras en LSC. Ganaste{' '}
              <strong className="text-light-primary dark:text-dark-primary">+{xpEarned} XP</strong>.
            </p>
            <button
              type="button"
              onClick={() => onComplete(xpEarned, scorePct, 120 - secondsLeft)}
              className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 font-label text-label-lg border-b-4 border-light-inverse-surface"
            >
              Guardar y continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
