import React from 'react';
import { KinesiaLogo, KinoImage } from '../BrandAssets';

interface WelcomeScreenProps {
  onStartRegister: () => void;
  onGoLogin: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartRegister,
  onGoLogin,
}) => {
  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between">
      {/* Top Header: responsive across Mobile, Tablet, Desktop */}
      <header className="w-full max-w-md md:max-w-2xl lg:max-w-6xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg md:pt-gutter-xl lg:py-gutter-lg flex items-center justify-between gap-4">
        <KinesiaLogo size="md" />

        <div className="flex items-center gap-gutter-md">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-1 md:px-3.5 md:py-1.5">
            <span
              className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              public
            </span>
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
              LSC · Colombia
            </span>
          </span>

          <button
            type="button"
            onClick={onGoLogin}
            className="hidden lg:inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary px-5 py-2.5 border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
          >
            <span className="font-label text-label-lg">Ya tengo cuenta</span>
          </button>
        </div>
      </header>

      {/* Main Content: 1-col centered on Mobile/Tablet, 12-col Split Hero on Desktop */}
      <main className="flex-1 w-full max-w-md md:max-w-2xl lg:max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col justify-center gap-gutter-lg md:gap-gutter-xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-gutter-xl">
        {/* Right on Desktop (order-2), Top on Mobile/Tablet (order-1) */}
        <section
          aria-label="Mascota oficial de KINESIA"
          className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center justify-center gap-gutter-md py-gutter-sm lg:py-0"
        >
          <div className="w-56 h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 flex items-center justify-center">
            <KinoImage
              variant="mascotK"
              alt="Oso de anteojos Kino, mascota oficial de KINESIA formando la letra K en Lenguaje de Señas Colombiana"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-1.5 pr-3.5 md:pr-4 py-1.5">
            <span className="rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center px-2.5 md:px-3 py-0.5 font-label text-label-md">
              Kino
            </span>
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Tu guía en Lenguaje de Señas
            </span>
          </div>
        </section>

        {/* Left on Desktop (order-1), Middle on Mobile/Tablet (order-2) */}
        <section className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm md:gap-gutter-md items-center lg:items-start">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance max-w-lg lg:max-w-none">
              Conecta con Colombia en señas
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
              Aprende Lenguaje de Señas Colombiana con juegos interactivos y retos de 2 minutos diseñados para todas las edades.
            </p>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onStartRegister}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-7 py-3.5 border-b-4 border-light-inverse-surface transition-transform duration-state-change hover:brightness-110 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                play_arrow
              </span>
              <span className="font-label text-label-lg">Empezar a jugar</span>
            </button>

            <button
              type="button"
              onClick={onGoLogin}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary px-6 py-3.5 border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="font-label text-label-lg">Ya tengo cuenta</span>
            </button>
          </div>

          {/* 3-Column Feature Strip */}
          <div
            aria-label="Cómo aprendes en KINESIA"
            className="w-full grid grid-cols-3 items-stretch gap-gutter-sm md:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm"
          >
            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 md:p-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-1.5 md:gap-2">
              <span
                className="material-symbols-outlined text-title-lg md:text-headline-md text-light-primary dark:text-dark-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                stadia_controller
              </span>
              <span className="font-label text-label-md md:text-label-lg lg:text-label-md text-light-on-surface dark:text-dark-on-surface">
                <span className="md:hidden">Juegos</span>
                <span className="hidden md:inline">Juegos didácticos</span>
              </span>
            </div>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 md:p-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-1.5 md:gap-2">
              <span
                className="material-symbols-outlined text-title-lg md:text-headline-md text-light-secondary dark:text-dark-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                bolt
              </span>
              <span className="font-label text-label-md md:text-label-lg lg:text-label-md text-light-on-surface dark:text-dark-on-surface">
                <span className="md:hidden">Retos 2 min</span>
                <span className="hidden md:inline">Retos de 2 min</span>
              </span>
            </div>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 md:p-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-1.5 md:gap-2">
              <span
                className="material-symbols-outlined text-title-lg md:text-headline-md text-light-tertiary dark:text-dark-tertiary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                diversity_3
              </span>
              <span className="font-label text-label-md md:text-label-lg lg:text-label-md text-light-on-surface dark:text-dark-on-surface">
                Todas las edades
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile & Tablet Action Footer; Desktop Minimal Footer */}
      <footer className="w-full max-w-md md:max-w-2xl lg:max-w-6xl mx-auto px-page-margin md:px-gutter-xl pb-gutter-lg md:pb-gutter-xl lg:py-gutter-md lg:border-t lg:border-light-outline-variant dark:lg:border-dark-outline-variant">
        {/* Mobile Action Stack */}
        <div className="flex flex-col gap-gutter-sm md:hidden">
          <button
            type="button"
            onClick={onStartRegister}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 border-b-4 border-light-inverse-surface transition-transform duration-state-change hover:brightness-110 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span className="font-label text-label-lg">Empezar a jugar</span>
          </button>

          <button
            type="button"
            onClick={onGoLogin}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary px-6 py-3 border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">Ya tengo cuenta</span>
          </button>
        </div>

        {/* Tablet Side-by-Side Action Bar */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-gutter-md pt-gutter-sm">
          <button
            type="button"
            onClick={onGoLogin}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary px-6 py-3.5 border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">Ya tengo cuenta</span>
          </button>

          <button
            type="button"
            onClick={onStartRegister}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 border-b-4 border-light-inverse-surface transition-transform duration-state-change hover:brightness-110 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span className="font-label text-label-lg">Empezar a jugar</span>
          </button>
        </div>

        {/* Desktop Minimal Footer */}
        <div className="hidden lg:flex items-center justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            KINESIA · Lenguaje de Señas Colombiana
          </span>
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Aprende jugando en cualquier dispositivo
          </span>
        </div>
      </footer>
    </div>
  );
};
