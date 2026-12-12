import React, { useState } from 'react';
import { KINESIA_IMAGES } from '../data/lscData';

export const KinesiaLogo: React.FC<{
  size?: 'sm' | 'md';
  onClick?: () => void;
}> = ({ size = 'md', onClick }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const boxClass = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';

  const content = (
    <div className="flex items-center gap-2 shrink-0" aria-label="KINESIA">
      <div
        className={`${boxClass} rounded-DEFAULT bg-light-primary overflow-hidden flex items-center justify-center shrink-0`}
      >
        {!imgFailed ? (
          <img
            src={KINESIA_IMAGES.logoK}
            alt="Letra K en Lenguaje de Señas Colombiana"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-105"
          />
        ) : (
          <svg viewBox="0 0 40 40" className="w-full h-full p-1.5 text-white" fill="none">
            <rect width="40" height="40" rx="10" fill="#005590" />
            <path
              d="M14 29V11M14 21L26 11M17 18.5L26.5 29"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tracking-tight whitespace-nowrap">
        INESIA
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
      >
        {content}
      </button>
    );
  }
  return content;
};

type KinoVariant = 'mascotK' | 'kinoWaving' | 'kinoCelebrating' | 'kinoPlaying';

export const KinoImage: React.FC<{
  variant: KinoVariant;
  alt: string;
  className?: string;
}> = ({ variant, alt, className = 'w-full h-full object-contain' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-lg p-3 text-light-primary dark:text-dark-primary ${className}`}
      >
        <svg viewBox="0 0 120 120" className="w-4/5 h-4/5" fill="none">
          <circle cx="34" cy="30" r="14" fill="#2D3136" />
          <circle cx="86" cy="30" r="14" fill="#2D3136" />
          <circle cx="60" cy="60" r="36" fill="#3B424C" />
          <ellipse cx="60" cy="68" rx="22" ry="18" fill="#E6E8EF" />
          <circle cx="46" cy="52" r="10" stroke="#00B49B" strokeWidth="4" fill="#FFFFFF" />
          <circle cx="74" cy="52" r="10" stroke="#00B49B" strokeWidth="4" fill="#FFFFFF" />
          <circle cx="46" cy="52" r="4" fill="#181C21" />
          <circle cx="74" cy="52" r="4" fill="#181C21" />
          <ellipse cx="60" cy="65" rx="6" ry="4" fill="#181C21" />
          <path d="M53 74C56 78 64 78 67 74" stroke="#181C21" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={KINESIA_IMAGES[variant]}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
