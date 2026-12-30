import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Pixel-accurate 5-Blade Split-Vein Botanical Crest matching The Dankery Dispensary logo
 * Uses the exact split-leaf geometry where the inner vein gap reveals the background surface.
 */
export const DankeryLeafCrest: React.FC<IconProps> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 120 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Center Tall Spear Blade with Open Center Vein */}
    <path
      d="M60 4C53.2 25 51.4 49 57.6 74.5L58.7 23L61.3 23L62.4 74.5C68.6 49 66.8 25 60 4Z"
      fill="currentColor"
    />

    {/* Upper-Left Diagonal Blade with Open Diagonal Vein */}
    <path
      d="M15 34C27.5 38.5 42.5 50.5 56.5 74L28.5 46.5L27 48.2L54.8 75.8C38.5 67 24.5 52.5 15 34Z"
      fill="currentColor"
    />

    {/* Upper-Right Diagonal Blade with Open Diagonal Vein */}
    <path
      d="M105 34C95.5 52.5 81.5 67 65.2 75.8L93 48.2L91.5 46.5L63.5 74C77.5 50.5 92.5 38.5 105 34Z"
      fill="currentColor"
    />

    {/* Lower-Left Swept Blade with Open Vein */}
    <path
      d="M21 81C34 73.5 46.2 71.5 56.2 76.2L34 77.8L34.2 79.5L56.5 78.2C45.5 82.8 33 83.5 21 81Z"
      fill="currentColor"
    />

    {/* Lower-Right Swept Blade with Open Vein */}
    <path
      d="M99 81C87 83.5 74.5 82.8 63.5 78.2L85.8 79.5L86 77.8L63.8 76.2C73.8 71.5 86 73.5 99 81Z"
      fill="currentColor"
    />
  </svg>
);

export const CannabisLeafIcon = DankeryLeafCrest;

export const TerpDropIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.2C12 2.2 5.5 9.8 5.5 14.8C5.5 18.5 8.4 21.5 12 21.5C15.6 21.5 18.5 18.5 18.5 14.8C18.5 9.8 12 2.2 12 2.2ZM10 16.5C8.9 16.5 8 15.4 8 14C8 12.9 8.8 11.4 9.5 10.4C9.7 12.3 10.6 14 12.2 15.1C11.6 16 10.8 16.5 10 16.5Z" />
  </svg>
);

interface DankeryLockupProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Official THE DANKERY DISPENSARY lockup matched directly to the uploaded brand crest:
 * - Light theme (Original Official Logo): Pure White surface (#FFFFFF), Deep Botanical Pine Leaf (#24552A),
 *   Jet Black (#0B0B0B) condensed THE DANKERY, Sage Botanical Serif (#3B6E42) DISPENSARY.
 * - Dark theme (Club Night Mode): Jet Black (#0B0B0B), Luminous Botanical Leaf (#469D53),
 *   Pure White THE DANKERY, Crisp Sage Mint (#84C68E) DISPENSARY.
 */
export const DankeryLogoLockup: React.FC<DankeryLockupProps> = ({
  theme = 'light',
  size = 'md',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const leafColor = isDark ? 'text-[#469D53]' : 'text-[#24552A]';
  const wordmarkColor = isDark ? 'text-[#FDFDFD]' : 'text-[#0B0B0B]';
  const subColor = isDark ? 'text-[#84C68E]' : 'text-[#3B6E42]';

  const sizeStyles = {
    sm: {
      leaf: 'h-7 w-9',
      title: 'text-xl tracking-[0.04em] mt-1',
      sub: 'text-[9px] tracking-[0.26em] mt-0.5',
    },
    md: {
      leaf: 'h-11 w-14',
      title: 'text-3xl tracking-[0.04em] mt-1.5',
      sub: 'text-[11px] tracking-[0.28em] mt-1',
    },
    lg: {
      leaf: 'h-16 w-20 sm:h-20 sm:w-24',
      title: 'text-4xl sm:text-5xl tracking-[0.04em] mt-2',
      sub: 'text-xs sm:text-sm tracking-[0.3em] mt-1.5',
    },
  }[size];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <DankeryLeafCrest
        className={`${sizeStyles.leaf} ${leafColor} transition-transform duration-500 group-hover:scale-110`}
      />
      <span
        className={`font-display font-bold uppercase leading-none ${sizeStyles.title} ${wordmarkColor}`}
      >
        THE DANKERY
      </span>
      <span
        className={`font-serif font-semibold uppercase leading-none ${sizeStyles.sub} ${subColor}`}
      >
        DISPENSARY
      </span>
    </div>
  );
};
