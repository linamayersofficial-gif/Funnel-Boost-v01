import React from 'react';

interface FunnelBoostLogoProps {
  variant?: 'full' | 'icon' | 'monochrome' | 'inverted';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSlogan?: boolean;
  className?: string;
}

export const FunnelBoostLogo: React.FC<FunnelBoostLogoProps> = ({
  variant = 'full',
  size = 'md',
  showSlogan = false,
  className = ''
}) => {
  const iconDimensions = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-14 h-14'
  }[size];

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-3xl'
  }[size];

  // Crisp Vector Funnel + Ascending Arrow Logo Mark
  const renderLogoIcon = () => {
    if (variant === 'monochrome') {
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconDimensions} shrink-0`}
        >
          {/* Top funnel band + Ascending Arrow */}
          <path
            d="M14 26C14 22.6863 16.6863 20 20 20H60C62.4 20 64.6 21.2 65.8 23.2L74 36H20C16.6863 36 14 33.3137 14 30V26Z"
            fill="currentColor"
          />
          <path
            d="M62 14L86 16L82 40L73 31L63 41L54 32L64 22L55 15L62 14Z"
            fill="currentColor"
          />
          {/* Middle band */}
          <rect x="22" y="44" width="46" height="13" rx="6.5" fill="currentColor" />
          {/* Lower band */}
          <rect x="32" y="65" width="26" height="13" rx="6.5" fill="currentColor" />
        </svg>
      );
    }

    if (variant === 'inverted') {
      return (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconDimensions} shrink-0`}
        >
          <defs>
            <linearGradient id="fb-grad-inv" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          {/* Top bar transitioning into ascending arrow */}
          <path
            d="M14 26C14 22.5 16.5 20 20 20H58L68 34H20C16.5 34 14 31.5 14 28V26Z"
            fill="url(#fb-grad-inv)"
          />
          <path
            d="M60 14L88 15L85 43L75 33L62 46L52 36L65 23L55 16L60 14Z"
            fill="url(#fb-grad-inv)"
          />
          {/* Middle segment */}
          <rect x="22" y="43" width="46" height="13" rx="6.5" fill="url(#fb-grad-inv)" />
          {/* Bottom segment */}
          <rect x="32" y="64" width="26" height="13" rx="6.5" fill="url(#fb-grad-inv)" />
        </svg>
      );
    }

    // Default Brand Vector Logo with #2563EB & #3B82F6 Gradients
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0 drop-shadow-xs`}
      >
        <defs>
          <linearGradient id="fb-primary-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="fb-arrow-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="70%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
          <linearGradient id="fb-light-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Top Funnel Bar */}
        <path
          d="M12 28C12 23.5 15.5 20 20 20H56L66 35H20C15.5 35 12 31.5 12 28Z"
          fill="url(#fb-primary-grad)"
        />

        {/* Ascending Arrow - Dynamic Growth */}
        <path
          d="M58 13L89 15L86 46L76 36L64 48L53 37L65 25L54 18L58 13Z"
          fill="url(#fb-arrow-grad)"
        />

        {/* Middle Funnel Level */}
        <rect x="22" y="44" width="46" height="13" rx="6.5" fill="url(#fb-primary-grad)" />

        {/* Bottom Funnel Level */}
        <rect x="32" y="65" width="26" height="13" rx="6.5" fill="url(#fb-light-grad)" />
      </svg>
    );
  };

  if (variant === 'icon') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderLogoIcon()}</div>;
  }

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className="flex items-center gap-2.5">
        {renderLogoIcon()}
        <div className="flex flex-col leading-none">
          <div className="flex items-center font-bold tracking-tight">
            <span
              className={`${textSizes} font-extrabold ${
                variant === 'inverted' ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              Funnel
            </span>
            <span className={`${textSizes} font-extrabold text-[#2563EB] ml-1`}>
              Boost
            </span>
          </div>
          {showSlogan && (
            <span className="text-[10px] sm:text-[11px] font-medium text-[#64748B] tracking-normal mt-0.5">
              Boostez vos ventes. Simplifiez votre succès.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
