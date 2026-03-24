import React from "react";

export const EverestLogo = ({ className }: { className?: string }) => (
  <span className={`font-display tracking-wider ${className}`}>EVEREST_</span>
);

export const ChiliSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12.4 2.8C10.7 2.1 8.8 2 7.2 2.7c-0.4.2-0.5.8-0.2 1.1 0.3.3 0.8.3 1.1 0.1 1.2-0.5 2.6-0.4 3.9 0.1-2.9 1.9-5.1 5.3-5.6 9.3-0.5 3.6 0.7 7.2 3.1 9.8 0.3 0.3 0.8 0.3 1.1-0.1 0.3-0.4 0.2-0.9-0.1-1.2-2-2.2-3-5.2-2.5-8.2 0.4-3.3 2.2-6.2 4.7-7.9 1.4 3.2 1 6.8-1 9.7-0.2 0.3-0.2 0.8 0.1 1.1 0.3 0.3 0.8 0.2 1.1-0.1 2.3-3.4 2.9-7.5 1.2-11.2-0.2-0.5-0.9-0.8-1.4-0.5l-0.3 0.2z"/>
  </svg>
);

export const MountainSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M50 15L10 85h80L50 15z" opacity="0.8"/>
    <path d="M70 40L40 85h60L70 40z" opacity="0.6"/>
    <path d="M30 50L5 85h50L30 50z" opacity="0.9"/>
    <path d="M50 15l-12 21h24L50 15z" fill="var(--color-brand-cream)" opacity="0.9"/>
    <path d="M70 40l-8 12h16L70 40z" fill="var(--color-brand-cream)" opacity="0.9"/>
    <path d="M30 50l-6 8h12L30 50z" fill="var(--color-brand-cream)" opacity="0.9"/>
  </svg>
);

export const ButterChickenSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M15 50 C15 75, 30 85, 50 85 C70 85, 85 75, 85 50" fill="var(--color-brand-saffron)" fillOpacity="0.2"/>
    <path d="M10 50 L90 50" />
    <path d="M25 50 C25 65, 35 75, 50 75 C65 75, 75 65, 75 50" />
    {/* Steam */}
    <path d="M40 40 C40 30, 30 25, 40 15" stroke="var(--color-brand-saffron)"/>
    <path d="M50 45 C50 30, 60 25, 50 10" stroke="var(--color-brand-saffron)"/>
    <path d="M60 35 C60 25, 50 20, 60 15" stroke="var(--color-brand-saffron)"/>
  </svg>
);

export const NaanSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M50 10 C80 10, 90 40, 80 70 C70 90, 30 90, 20 70 C10 40, 20 10, 50 10 Z" fill="var(--color-brand-cream)" fillOpacity="0.5"/>
    <circle cx="40" cy="30" r="2" fill="var(--color-brand-charcoal)"/>
    <circle cx="60" cy="40" r="2" fill="var(--color-brand-charcoal)"/>
    <circle cx="45" cy="55" r="2" fill="var(--color-brand-charcoal)"/>
    <circle cx="70" cy="60" r="2" fill="var(--color-brand-charcoal)"/>
    <circle cx="35" cy="70" r="2" fill="var(--color-brand-charcoal)"/>
    <path d="M30 40 Q40 35 45 45" stroke="var(--color-brand-saffron)"/>
    <path d="M65 25 Q70 35 60 40" stroke="var(--color-brand-saffron)"/>
    <path d="M50 75 Q60 80 70 70" stroke="var(--color-brand-saffron)"/>
  </svg>
);

export const BiryaniSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 45 L80 45 L75 80 C75 85, 65 90, 50 90 C35 90, 25 85, 25 80 Z" fill="var(--color-brand-charcoal)" stroke="none"/>
    <path d="M20 45 L80 45 L75 80 C75 85, 65 90, 50 90 C35 90, 25 85, 25 80 Z" stroke="currentColor"/>
    <path d="M15 45 L85 45" />
    <path d="M30 45 C30 30, 40 25, 50 25 C60 25, 70 30, 70 45" fill="var(--color-brand-saffron)" stroke="none" opacity="0.8"/>
    <path d="M30 45 C30 30, 40 25, 50 25 C60 25, 70 30, 70 45" />
    {/* Rice texture */}
    <line x1="45" y1="30" x2="48" y2="33" stroke="white" strokeWidth="2"/>
    <line x1="55" y1="35" x2="52" y2="32" stroke="white" strokeWidth="2"/>
    <line x1="40" y1="38" x2="43" y2="40" stroke="white" strokeWidth="2"/>
    <line x1="60" y1="38" x2="63" y2="40" stroke="white" strokeWidth="2"/>
  </svg>
);

export const MapPinSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M50 90 C50 90, 20 60, 20 40 C20 20, 35 10, 50 10 C65 10, 80 20, 80 40 C80 60, 50 90, 50 90 Z" fill="var(--color-brand-chili)" stroke="var(--color-brand-midnight)"/>
    <circle cx="50" cy="40" r="12" fill="var(--color-brand-bg)" stroke="var(--color-brand-midnight)"/>
  </svg>
);

export const WavyDivider = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M0,5 Q25,0 50,5 T100,5" stroke="currentColor" fill="none" strokeWidth="2"/>
  </svg>
);
