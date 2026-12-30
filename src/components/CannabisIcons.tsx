import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Crisp 5-Blade Split-Vein Botanical Crest for THE DANKERY DISPENSARY
 */
export const DankeryLeafCrest: React.FC<IconProps> = ({ className = 'h-7 w-8' }) => (
  <svg
    viewBox="0 0 120 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M60 4C53.2 25 51.4 49 57.6 74.5L58.7 23L61.3 23L62.4 74.5C68.6 49 66.8 25 60 4Z"
      fill="currentColor"
    />
    <path
      d="M15 34C27.5 38.5 42.5 50.5 56.5 74L28.5 46.5L27 48.2L54.8 75.8C38.5 67 24.5 52.5 15 34Z"
      fill="currentColor"
    />
    <path
      d="M105 34C95.5 52.5 81.5 67 65.2 75.8L93 48.2L91.5 46.5L63.5 74C77.5 50.5 92.5 38.5 105 34Z"
      fill="currentColor"
    />
    <path
      d="M21 81C34 73.5 46.2 71.5 56.2 76.2L34 77.8L34.2 79.5L56.5 78.2C45.5 82.8 33 83.5 21 81Z"
      fill="currentColor"
    />
    <path
      d="M99 81C87 83.5 74.5 82.8 63.5 78.2L85.8 79.5L86 77.8L63.8 76.2C73.8 71.5 86 73.5 99 81Z"
      fill="currentColor"
    />
  </svg>
);

export const CannabisLeafIcon = DankeryLeafCrest;

export const TerpDropIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.5C12 2.5 6 9.8 6 14.6C6 18.1 8.7 21 12 21C15.3 21 18 18.1 18 14.6C18 9.8 12 2.5 12 2.5Z" />
  </svg>
);

interface DankeryLockupProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Vibrant High-Contrast THE DANKERY DISPENSARY Lockup
 * - Dark theme: Vivid Emerald Leaf (#22C55E), Pure White THE DANKERY, Bright Mint (#4ADE80) DISPENSARY
 * - Light theme: Rich Botanical Emerald Leaf (#15803D), Jet Black THE DANKERY, Botanical Emerald DISPENSARY
 */
export const DankeryLogoLockup: React.FC<DankeryLockupProps> = ({
  theme = 'dark',
  size = 'md',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const crestColor = isDark ? 'text-[#22C55E]' : 'text-[#15803D]';
  const titleColor = isDark ? 'text-white' : 'text-[#060907]';
  const subColor = isDark ? 'text-[#4ADE80]' : 'text-[#15803D]';

  const sizeStyles = {
    sm: {
      leaf: 'h-7 w-8',
      title: 'text-2xl tracking-[0.06em] mt-1.5',
      sub: 'text-[10px] tracking-[0.34em] mt-1',
    },
    md: {
      leaf: 'h-10 w-12',
      title: 'text-3xl tracking-[0.06em] mt-2',
      sub: 'text-[11px] tracking-[0.36em] mt-1',
    },
    lg: {
      leaf: 'h-14 w-16',
      title: 'text-4xl sm:text-5xl tracking-[0.06em] mt-2.5',
      sub: 'text-xs tracking-[0.38em] mt-1.5',
    },
  }[size];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <DankeryLeafCrest className={`${sizeStyles.leaf} ${crestColor}`} />
      <span
        className={`font-brand font-bold uppercase leading-none ${sizeStyles.title} ${titleColor}`}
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
