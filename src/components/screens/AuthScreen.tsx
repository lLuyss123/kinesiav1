import React, { useState } from 'react';
import { KinesiaLogo, KinoImage } from '../BrandAssets';

interface AuthScreenProps {
  mode: 'login' | 'register';
  onBack: () => void;
  onSwitchMode: (nextMode: 'login' | 'register') => void;
  onEmailAuth: (data: { name?: string; email: string; password: string }) => void;
  onGoogleAuth: () => Promise<void>;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  mode,
  onBack,
  onSwitchMode,
  onEmailAuth,
  onGoogleAuth,
}) => {
  const isLogin = mode === 'login';
  const [name, setName] = useState('');
  const [email, setEmail] = useState(isLogin ? 'camila.rojas@correo.co' : '');
  const [password, setPassword] = useState(isLogin ? 'kinesia2026' : '');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleModeSwitch = (target: 'login' | 'register') => {
    setErrorMsg(null);
    setInfoMsg(null);
    if (target === 'login') {
      setEmail('camila.rojas@correo.co');
      setPassword('kinesia2026');
    } else {
      setName('');
      setEmail('');
      setPassword('');
    }
    onSwitchMode(target);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!isLogin && name.trim().length < 2) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Ingresa un correo electrónico válido.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    onEmailAuth({
      name: isLogin ? undefined : name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
  };

  const handleGoogleClick = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setGoogleLoading(true);
    try {
      await onGoogleAuth();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setInfoMsg('Se cerró la ventana de Google antes de completar el ingreso.');
      } else {
        setErrorMsg('No se pudo conectar con Google. Intenta de nuevo o entra con tu correo.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface md:bg-light-surface-container-low lg:bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col lg:grid lg:grid-cols-12">
      {/* Desktop Left Brand & Kino Panel */}
      <aside className="hidden lg:flex lg:col-span-5 bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex-col justify-between">
        <KinesiaLogo size="md" onClick={onBack} />

        <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-lg">
          <div className="w-64 h-64 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center justify-center">
            <KinoImage
              variant={isLogin ? 'kinoWaving' : 'kinoCelebrating'}
              alt={isLogin ? 'Oso de anteojos Kino saludando' : 'Oso de anteojos Kino celebrando'}
            />
          </div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
            {isLogin
              ? '¡Hola de nuevo! Kino tiene nuevos retos'
              : '¡Empieza tu aventura en LSC con Kino!'}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-sm">
            {isLogin
              ? 'Retoma tus juegos de abecedario, saludos y vocabulario colombiano desde donde los dejaste.'
              : 'Crea tu perfil gratuito y aprende el abecedario, saludos y frases cotidianas jugando cada día.'}
          </p>
        </div>

        <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Lenguaje de Señas Colombiana · LSC
        </span>
      </aside>

      {/* Main Auth Area (Mobile, Tablet Card, Desktop Right Column) */}
      <div className="flex-1 lg:col-span-7 flex flex-col justify-between w-full max-w-md md:max-w-none mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl">
        {/* Top Bar (Mobile / Tablet / Desktop) */}
        <header className="w-full max-w-2xl lg:max-w-none mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver a bienvenida"
            className="inline-flex items-center justify-center gap-2 w-10 h-10 md:w-auto md:h-auto md:px-4 md:py-2 rounded-md bg-light-surface-container-low md:bg-light-surface lg:bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span className="hidden md:inline font-label text-label-md">Volver</span>
          </button>

          <div className="lg:hidden">
            <KinesiaLogo size="sm" />
          </div>

          <div className="w-10 md:hidden" aria-hidden="true" />

          <p className="hidden lg:block font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes una cuenta?'}
            <button
              type="button"
              onClick={() => handleModeSwitch(isLogin ? 'register' : 'login')}
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline ml-1"
            >
              {isLogin ? 'Crear cuenta gratis' : 'Inicia sesión'}
            </button>
          </p>
        </header>

        {/* Form Container */}
        <main className="flex-1 flex items-center justify-center py-gutter-md md:py-gutter-lg">
          <section className="w-full md:max-w-lg lg:max-w-md md:rounded-lg md:bg-light-surface lg:bg-transparent dark:md:bg-dark-surface-container-low dark:lg:bg-transparent md:border md:border-light-outline-variant lg:border-0 dark:md:border-dark-outline-variant md:p-gutter-xl lg:p-0 flex flex-col gap-gutter-md md:gap-gutter-lg">
            {/* Mobile Greeting Pill + Title */}
            <div className="flex flex-col items-start gap-gutter-xs md:hidden">
              <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-1.5 pr-3.5 py-1">
                <KinoImage
                  variant={isLogin ? 'kinoWaving' : 'kinoCelebrating'}
                  alt="Kino"
                  className="w-6 h-6 rounded-full object-cover bg-light-surface"
                />
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {isLogin ? 'Kino te espera para jugar' : '¡Únete a Kino gratis!'}
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                {isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {isLogin
                  ? 'Continúa tu racha y tus retos de Lenguaje de Señas Colombiana.'
                  : 'Guarda tus avances, insignias y racha diaria en LSC.'}
              </p>
            </div>

            {/* Tablet Header Card */}
            <div className="hidden md:flex lg:hidden items-center gap-gutter-md">
              <KinoImage
                variant={isLogin ? 'kinoWaving' : 'kinoCelebrating'}
                alt="Kino"
                className="w-16 h-16 rounded-md object-contain bg-light-surface-container-low border border-light-outline-variant p-1 shrink-0"
              />
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  {isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {isLogin
                    ? 'Kino guardó tu progreso y tu racha en LSC.'
                    : 'Empieza gratis y guarda tu progreso con Kino.'}
                </p>
              </div>
            </div>

            {/* Desktop Form Title */}
            <div className="hidden lg:flex flex-col gap-1.5">
              <h1 className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface">
                {isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isLogin
                  ? 'Ingresa tus datos para continuar aprendiendo.'
                  : 'Solo toma un minuto empezar a jugar en KINESIA.'}
              </p>
            </div>

            {/* Feedback Messages */}
            {errorMsg && (
              <div
                role="alert"
                className="rounded-md bg-light-error-container text-light-on-error-container px-4 py-3 font-body text-body-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-title-lg shrink-0">error</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {infoMsg && (
              <div
                role="status"
                className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-primary text-light-on-surface dark:text-dark-on-surface px-4 py-3 font-body text-body-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary shrink-0">
                  info
                </span>
                <span>{infoMsg}</span>
              </div>
            )}

            {/* Form */}
            <form className="flex flex-col gap-gutter-sm md:gap-gutter-md" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="auth-name"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Nombre completo
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    >
                      person
                    </span>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Camila Rojas"
                      className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-4 py-2.5 md:py-3 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="auth-email"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Correo electrónico
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-4 py-2.5 md:py-3 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="auth-password"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Contraseña
                  </label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() =>
                        setInfoMsg(
                          'Puedes usar la cuenta demo (camila.rojas@correo.co / kinesia2026) o ingresar directo con tu cuenta de Google.'
                        )
                      }
                      className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                    >
                      ¿Olvidaste tu clave?
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isLogin ? 'Tu contraseña' : 'Mínimo 8 caracteres'}
                    className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-12 py-2.5 md:py-3 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    aria-label="Mostrar u ocultar contraseña"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 p-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-gutter-xs inline-flex items-center justify-center gap-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-6 py-3.5 border-b-4 border-light-inverse-surface transition-transform duration-state-change hover:brightness-110 active:translate-y-0.5"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {isLogin ? 'login' : 'person_add'}
                </span>
                <span className="font-label text-label-lg">
                  {isLogin ? 'Entrar a jugar' : 'Crear mi cuenta'}
                </span>
              </button>
            </form>

            {/* Divider & Social Auth */}
            <div className="flex items-center gap-gutter-sm">
              <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant" />
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isLogin ? 'o entra con' : 'o regístrate con'}
              </span>
              <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant" />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm md:gap-gutter-md">
              <button
                type="button"
                disabled={googleLoading}
                onClick={handleGoogleClick}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 md:py-3 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change disabled:opacity-60"
              >
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {googleLoading ? 'Conectando...' : 'Google'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setInfoMsg(
                    'El inicio rápido con Apple no está habilitado en este navegador. Usa Google o tu correo arriba.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 md:py-3 hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Apple
                </span>
              </button>
            </div>

            {/* Tablet Card Footer Switch Link */}
            <p className="hidden md:block lg:hidden text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes una cuenta?'}
              <button
                type="button"
                onClick={() => handleModeSwitch(isLogin ? 'register' : 'login')}
                className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline ml-1"
              >
                {isLogin ? 'Crear cuenta gratis' : 'Inicia sesión'}
              </button>
            </p>
          </section>
        </main>

        {/* Mobile Bottom Link / Tablet Footer */}
        <footer className="text-center pt-gutter-xs lg:h-6">
          <p className="md:hidden font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes una cuenta?'}
            <button
              type="button"
              onClick={() => handleModeSwitch(isLogin ? 'register' : 'login')}
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline ml-1"
            >
              {isLogin ? 'Crear cuenta gratis' : 'Inicia sesión'}
            </button>
          </p>
          <span className="hidden md:inline lg:hidden font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            KINESIA · Lenguaje de Señas Colombiana
          </span>
        </footer>
      </div>
    </div>
  );
};
