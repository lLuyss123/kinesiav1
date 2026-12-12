import React, { useMemo, useState } from 'react';
import { LearningNode, LSC_SIGNS, SIGN_MAP } from '../../data/lscData';
import { KinoImage } from '../BrandAssets';
import { LscHandSign } from '../LscHandSign';
import { playTone } from '../../utils/sound';

interface LessonPlayerModalProps {
  node: LearningNode;
  userName: string;
  soundEnabled: boolean;
  onClose: () => void;
  onComplete: (lessonId: string, xpEarned: number, practicedSigns: string[], durationSec: number) => void;
}

export const LessonPlayerModal: React.FC<LessonPlayerModalProps> = ({
  node,
  userName,
  soundEnabled,
  onClose,
  onComplete,
}) => {
  const [startTime] = useState(() => Date.now());
  const [customName, setCustomName] = useState(() => {
    const first = userName.trim().split(' ')[0] || 'CAMILA';
    return first.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'CAMILA';
  });

  // For "tu-nombre", derive signIds dynamically from customName letters supported in SIGN_MAP
  const activeSignIds = useMemo(() => {
    if (node.id !== 'tu-nombre') return node.signIds;
    const chars = customName
      .toUpperCase()
      .split('')
      .filter((ch) => Boolean(SIGN_MAP[ch]));
    const unique = Array.from(new Set(chars));
    return unique.length >= 2 ? unique : ['C', 'A', 'M', 'I', 'L'];
  }, [node.id, node.signIds, customName]);

  // Build steps: learn each sign + 3 quiz checks at the end
  const quizItems = useMemo(() => {
    return activeSignIds.slice(0, 4).map((targetId) => {
      const distractors = LSC_SIGNS.filter(
        (s) => s.id !== targetId && (s.category === SIGN_MAP[targetId]?.category || s.id.length === 1)
      )
        .slice(0, 3)
        .map((s) => s.id);
      const options = [targetId, ...distractors].sort((a, b) => a.localeCompare(b));
      return { targetId, options };
    });
  }, [activeSignIds]);

  const totalSteps = activeSignIds.length + quizItems.length + 1; // +1 for name preview or finish
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'done'>('learn');
  const [learnIndex, setLearnIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const currentLearnSign = SIGN_MAP[activeSignIds[learnIndex]] || SIGN_MAP['K'];
  const currentQuiz = quizItems[quizIndex];

  const progressPct =
    phase === 'done'
      ? 100
      : phase === 'learn'
      ? Math.round(((learnIndex + 1) / totalSteps) * 100)
      : Math.round(((activeSignIds.length + quizIndex + 1) / totalSteps) * 100);

  const handleNextLearn = () => {
    playTone('tap', soundEnabled);
    if (learnIndex + 1 < activeSignIds.length) {
      setLearnIndex((i) => i + 1);
    } else {
      setPhase('quiz');
    }
  };

  const handleSelectAnswer = (opt: string) => {
    if (selectedOption) return;
    setSelectedOption(opt);
    const isCorrect = opt === currentQuiz.targetId;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playTone('success', soundEnabled);
    } else {
      playTone('error', soundEnabled);
    }
  };

  const handleNextQuiz = () => {
    playTone('tap', soundEnabled);
    setSelectedOption(null);
    if (quizIndex + 1 < quizItems.length) {
      setQuizIndex((i) => i + 1);
    } else {
      playTone('celebrate', soundEnabled);
      setPhase('done');
    }
  };

  const handleFinishSave = () => {
    const durationSec = Math.max(10, Math.round((Date.now() - startTime) / 1000));
    onComplete(node.id, node.xpReward, activeSignIds, durationSec);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={node.title}
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
              {node.title}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {phase === 'learn'
                ? `Paso ${learnIndex + 1} de ${activeSignIds.length} · Practica la seña`
                : phase === 'quiz'
                ? `Reto ${quizIndex + 1} de ${quizItems.length} · Demuestra lo aprendido`
                : '¡Lección completada!'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar lección"
            className="w-10 h-10 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
          <div
            className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-surface-enter"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Custom Name Input if Tu Nombre en Señas */}
        {node.id === 'tu-nombre' && phase === 'learn' && (
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
            <label
              htmlFor="custom-name-lsc"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Escribe tu nombre para deletrearlo en LSC:
            </label>
            <input
              id="custom-name-lsc"
              type="text"
              maxLength={10}
              value={customName}
              onChange={(e) => {
                setCustomName(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''));
                setLearnIndex(0);
              }}
              placeholder="Ej. CAMILA"
              className="w-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 font-mono text-title-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
            <div className="flex flex-wrap gap-2">
              {(customName || 'CAMILA').split('').map((ch, idx) => (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  onClick={() => {
                    const pos = activeSignIds.indexOf(ch);
                    if (pos >= 0) setLearnIndex(pos);
                  }}
                  className="flex flex-col items-center p-2 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary"
                >
                  <LscHandSign signId={ch} size="sm" />
                  <span className="font-title text-label-md text-light-on-surface dark:text-dark-on-surface mt-1">
                    {ch}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Learn Phase */}
        {phase === 'learn' && currentLearnSign && (
          <div className="flex flex-col items-center text-center gap-4 py-2">
            <div className="w-40 h-40 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center p-4">
              <LscHandSign signId={currentLearnSign.id} size="lg" />
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {currentLearnSign.label}
              </h2>
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                {currentLearnSign.shortHint}
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
              {currentLearnSign.howTo}
            </p>

            <div className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 text-left flex items-start gap-3">
              <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5">
                lightbulb
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                <strong className="font-semibold">Consejo de Kino:</strong> {currentLearnSign.tip}
              </p>
            </div>

            <div className="w-full flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={learnIndex === 0}
                onClick={() => setLearnIndex((i) => Math.max(0, i - 1))}
                className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-5 py-3 font-label text-label-md text-light-on-surface dark:text-dark-on-surface disabled:opacity-40"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={handleNextLearn}
                className="flex-1 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3 font-label text-label-lg border-b-4 border-light-inverse-surface hover:brightness-110"
              >
                {learnIndex + 1 < activeSignIds.length ? 'Siguiente seña' : 'Ir al reto rápido'}
              </button>
            </div>
          </div>
        )}

        {/* Quiz Phase */}
        {phase === 'quiz' && currentQuiz && (
          <div className="flex flex-col items-center gap-5 py-2">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-center">
              ¿Qué letra o expresión representa esta seña?
            </h2>

            <div className="w-36 h-36 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center p-3">
              <LscHandSign signId={currentQuiz.targetId} size="lg" />
            </div>

            <div className="w-full grid grid-cols-2 gap-3">
              {currentQuiz.options.map((opt) => {
                const sign = SIGN_MAP[opt];
                const isSelected = selectedOption === opt;
                const isTarget = opt === currentQuiz.targetId;
                let btnStyle =
                  'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container';
                if (selectedOption) {
                  if (isTarget) {
                    btnStyle =
                      'bg-light-secondary-container text-light-on-secondary-container border-light-secondary';
                  } else if (isSelected) {
                    btnStyle =
                      'bg-light-error-container text-light-on-error-container border-light-error';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(selectedOption)}
                    onClick={() => handleSelectAnswer(opt)}
                    className={`rounded-md border-2 px-4 py-3.5 font-title text-title-md transition-colors flex items-center justify-center gap-2 ${btnStyle}`}
                  >
                    <span>{sign?.label || opt}</span>
                    {selectedOption && isTarget && (
                      <span className="material-symbols-outlined text-lg">check_circle</span>
                    )}
                    {selectedOption && isSelected && !isTarget && (
                      <span className="material-symbols-outlined text-lg">cancel</span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className="w-full flex flex-col gap-3">
                <p className="font-body text-body-md text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {selectedOption === currentQuiz.targetId
                    ? `¡Excelente! ${SIGN_MAP[currentQuiz.targetId]?.shortHint}.`
                    : `La respuesta correcta es "${SIGN_MAP[currentQuiz.targetId]?.label}": ${SIGN_MAP[currentQuiz.targetId]?.shortHint}.`}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3 font-label text-label-lg border-b-4 border-light-inverse-surface hover:brightness-110"
                >
                  {quizIndex + 1 < quizItems.length ? 'Siguiente pregunta' : 'Ver resultado'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Done Phase */}
        {phase === 'done' && (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-36 h-36">
              <KinoImage variant="kinoCelebrating" alt="Kino celebrando tu logro" />
            </div>
            <h2 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              ¡Felicitaciones!
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm">
              Completaste <strong className="text-light-on-surface dark:text-dark-on-surface">{node.title}</strong> con{' '}
              <span className="font-mono font-semibold tabular-nums">
                {correctCount}/{quizItems.length}
              </span>{' '}
              aciertos y ganaste <strong className="text-light-primary dark:text-dark-primary">+{node.xpReward} XP</strong>.
            </p>
            <button
              type="button"
              onClick={handleFinishSave}
              className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 font-label text-label-lg border-b-4 border-light-inverse-surface hover:brightness-110"
            >
              Guardar progreso y continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
