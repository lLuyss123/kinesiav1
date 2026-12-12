import React, { useEffect, useState } from 'react';
import { SIGN_MAP } from '../../data/lscData';
import { LscHandSign } from '../LscHandSign';
import { KinoImage } from '../BrandAssets';
import { playTone } from '../../utils/sound';

interface MemoryCard {
  uid: string;
  signId: string;
  kind: 'sign' | 'label';
  label: string;
  matched: boolean;
}

const MEMORY_SETS = [
  ['A', 'E', 'I', 'O', 'U', 'K'],
  ['G', 'H', 'J', 'K', 'L', 'V'],
  ['HOLA', 'GRACIAS', 'A', 'K', 'O', 'U'],
];

function buildDeck(roundSeed: number): MemoryCard[] {
  const chosen = MEMORY_SETS[roundSeed % MEMORY_SETS.length];
  const raw: MemoryCard[] = [];
  chosen.forEach((id) => {
    const sign = SIGN_MAP[id];
    const label = sign?.label || id;
    raw.push({ uid: `${id}-sign`, signId: id, kind: 'sign', label, matched: false });
    raw.push({ uid: `${id}-label`, signId: id, kind: 'label', label, matched: false });
  });
  return raw.sort(() => Math.random() - 0.5);
}

export const MemoryGame: React.FC<{
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (xpEarned: number, scorePct: number, durationSec: number) => void;
}> = ({ soundEnabled, onClose, onComplete }) => {
  const [roundSeed, setRoundSeed] = useState(0);
  const [cards, setCards] = useState<MemoryCard[]>(() => buildDeck(0));
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const matchedCount = cards.filter((c) => c.matched).length / 2;

  useEffect(() => {
    if (finished || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, secondsLeft]);

  const handleFlip = (card: MemoryCard) => {
    if (locked || finished || card.matched || flippedIds.includes(card.uid)) return;
    playTone('tap', soundEnabled);

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [firstUid, secondUid] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstUid);
      const secondCard = cards.find((c) => c.uid === secondUid);

      if (firstCard && secondCard && firstCard.signId === secondCard.signId) {
        playTone('success', soundEnabled);
        window.setTimeout(() => {
          setCards((prev) => {
            const updated = prev.map((c) =>
              c.signId === firstCard.signId ? { ...c, matched: true } : c
            );
            const allDone = updated.every((c) => c.matched);
            if (allDone) {
              playTone('celebrate', soundEnabled);
              setFinished(true);
            }
            return updated;
          });
          setFlippedIds([]);
          setLocked(false);
        }, 380);
      } else {
        playTone('error', soundEnabled);
        window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const handleRestart = () => {
    const nextSeed = roundSeed + 1;
    setRoundSeed(nextSeed);
    setCards(buildDeck(nextSeed));
    setFlippedIds([]);
    setMoves(0);
    setSecondsLeft(120);
    setLocked(false);
    setFinished(false);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const won = matchedCount === 6;
  const scorePct = won ? Math.max(60, Math.min(100, 110 - moves * 4)) : Math.round((matchedCount / 6) * 80);
  const xpEarned = won ? 35 : Math.max(10, matchedCount * 4);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Memoria LSC"
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5 max-h-[94vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Memoria LSC
            </h2>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Empareja cada seña con su letra o expresión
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

        {/* Status Bar */}
        <div className="flex items-center justify-between text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
          <span className="font-mono tabular-nums">Parejas: {matchedCount} / 6</span>
          <span className="font-mono tabular-nums">Intentos: {moves}</span>
        </div>

        {!finished ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {cards.map((card) => {
              const isOpen = card.matched || flippedIds.includes(card.uid);
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlip(card)}
                  className={`h-28 sm:h-32 rounded-md border-2 p-2 flex flex-col items-center justify-center transition-transform duration-state-change active:scale-95 ${
                    card.matched
                      ? 'bg-light-secondary-container/40 border-light-secondary text-light-on-surface dark:text-dark-on-surface'
                      : isOpen
                      ? 'bg-light-surface dark:bg-dark-surface-container border-light-primary text-light-on-surface dark:text-dark-on-surface'
                      : 'bg-light-primary text-light-on-primary border-light-inverse-surface hover:brightness-110'
                  }`}
                >
                  {isOpen ? (
                    card.kind === 'sign' ? (
                      <LscHandSign signId={card.signId} size="sm" />
                    ) : (
                      <span className="font-display text-headline-md text-center px-1">
                        {card.label}
                      </span>
                    )
                  ) : (
                    <span className="material-symbols-outlined text-3xl opacity-85" aria-hidden="true">
                      back_hand
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-32 h-32">
              <KinoImage
                variant={won ? 'kinoCelebrating' : 'kinoPlaying'}
                alt="Kino celebrando tu partida de Memoria LSC"
              />
            </div>
            <h3 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {won ? '¡Memoria brillante!' : '¡Buen intento!'}
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Encontraste <strong className="tabular-nums">{matchedCount}/6</strong> parejas en{' '}
              <strong className="tabular-nums">{moves}</strong> intentos. Ganaste{' '}
              <strong className="text-light-primary dark:text-dark-primary">+{xpEarned} XP</strong>.
            </p>
            <div className="w-full grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
              >
                Jugar otra vez
              </button>
              <button
                type="button"
                onClick={() => onComplete(xpEarned, scorePct, 120 - secondsLeft)}
                className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-4 py-3 font-label text-label-lg border-b-4 border-light-inverse-surface"
              >
                Reclamar XP
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
