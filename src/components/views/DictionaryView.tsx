import React, { useMemo, useState } from 'react';
import { LSC_SIGNS, LscSign, SignCategory } from '../../data/lscData';
import { LscHandSign } from '../LscHandSign';

interface DictionaryViewProps {
  practicedSignIds: string[];
  onPracticeSign: (signId: string) => void;
}

const CATEGORIES: { id: 'all' | SignCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'vocales', label: 'Vocales' },
  { id: 'abecedario', label: 'Abecedario' },
  { id: 'saludos', label: 'Saludos' },
];

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  practicedSignIds,
  onPracticeSign,
}) => {
  const [filter, setFilter] = useState<'all' | SignCategory>('all');
  const [queryText, setQueryText] = useState('');
  const [selectedSign, setSelectedSign] = useState<LscSign | null>(null);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return LSC_SIGNS.filter((sign) => {
      const matchesCat = filter === 'all' || sign.category === filter;
      const matchesQ =
        !q ||
        sign.label.toLowerCase().includes(q) ||
        sign.shortHint.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [filter, queryText]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Diccionario LSC
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Explora {LSC_SIGNS.length} señas de Lenguaje de Señas Colombiana · {practicedSignIds.length} practicadas
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative flex items-center">
          <span
            className="material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Buscar letra o saludo (ej. K, Hola, Gracias)..."
            aria-label="Buscar seña en el diccionario"
            className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-4 py-2.5 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
          />
        </div>

        {/* Segmented Category Filter */}
        <div
          role="tablist"
          aria-label="Filtrar por categoría"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`flex-1 min-w-[80px] px-3 py-2 rounded-sm font-label text-label-md transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Signs Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-3xl text-light-on-surface-variant dark:text-dark-on-surface-variant">
            menu_book
          </span>
          <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            No encontramos señas para "{queryText}"
          </p>
          <button
            type="button"
            onClick={() => {
              setQueryText('');
              setFilter('all');
            }}
            className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
          >
            Ver todas las señas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm md:gap-gutter-md">
          {filtered.map((sign) => {
            const isPracticed = practicedSignIds.includes(sign.id);
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => setSelectedSign(sign)}
                className={`rounded-md border p-3.5 flex flex-col items-center text-center gap-2 transition-colors hover:bg-light-surface-container dark:hover:bg-dark-surface-container ${
                  isPracticed
                    ? 'bg-light-surface dark:bg-dark-surface-container-low border-light-secondary/60 dark:border-dark-secondary/60'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="capitalize">{sign.category}</span>
                  {isPracticed && (
                    <span
                      className="material-symbols-outlined text-base text-light-secondary dark:text-dark-secondary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      title="Practicada"
                    >
                      check_circle
                    </span>
                  )}
                </div>
                <LscHandSign signId={sign.id} size="sm" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {sign.label}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                    {sign.shortHint}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedSign && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de seña ${selectedSign.label}`}
        >
          <div className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary capitalize">
                {selectedSign.category} · LSC
              </span>
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                aria-label="Cerrar detalle"
                className="w-9 h-9 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-36 h-36 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center p-3">
                <LscHandSign signId={selectedSign.id} size="lg" />
              </div>
              <h2 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {selectedSign.label}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {selectedSign.howTo}
              </p>
            </div>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary shrink-0">
                lightbulb
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {selectedSign.tip}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onPracticeSign(selectedSign.id);
                setSelectedSign(null);
              }}
              className="w-full rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-5 py-3 font-label text-label-lg border-b-4 border-light-inverse-surface"
            >
              {practicedSignIds.includes(selectedSign.id)
                ? 'Seguir explorando'
                : 'Marcar como practicada (+5 XP)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
