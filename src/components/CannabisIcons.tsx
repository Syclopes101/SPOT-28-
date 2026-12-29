import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Official 5-Blade Split-Vein Botanical Leaf Crest matching The Dankery Dispensary logo
 */
export const DankeryLeafCrest: React.FC<IconProps> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 120 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Center Vertical Blade */}
    <path
      d="M60 4C54.5 22 52 44 57.2 74.5L60 66L62.8 74.5C68 44 65.5 22 60 4Z"
      fill="currentColor"
    />
    <path
      d="M60 15V68"
      stroke="var(--leaf-vein, #070A08)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />

    {/* Upper-Left Diagonal Blade */}
    <path
      d="M17 34C28 48 41 61 56 75L53 69C42 54 31 42 17 34Z"
      fill="currentColor"
    />
    <path
      d="M17 34C32 39 45 50 56.5 72.5"
      fill="currentColor"
    />
    <path
      d="M25 40L54.5 71"
      stroke="var(--leaf-vein, #070A08)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />

    {/* Upper-Right Diagonal Blade */}
    <path
      d="M103 34C92 48 79 61 64 75L67 69C78 54 89 42 103 34Z"
      fill="currentColor"
    />
    <path
      d="M103 34C88 39 75 50 63.5 72.5"
      fill="currentColor"
    />
    <path
      d="M95 40L65.5 71"
      stroke="var(--leaf-vein, #070A08)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />

    {/* Lower-Left Horizontal Blade */}
    <path
      d="M22 79C34 79.5 46 78 56.5 75.5C47 69.5 35 71 22 79Z"
      fill="currentColor"
    />
    <path
      d="M29 76.8L54 74.5"
      stroke="var(--leaf-vein, #070A08)"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Lower-Right Horizontal Blade */}
    <path
      d="M98 79C86 79.5 74 78 63.5 75.5C73 69.5 85 71 98 79Z"
      fill="currentColor"
    />
    <path
      d="M91 76.8L66 74.5"
      stroke="var(--leaf-vein, #070A08)"
      strokeWidth="1.8"
      strokeLinecap="round"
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
 * Full crisp vector lockup of THE DANKERY DISPENSARY logo
 * Works on both Pure Black (#070A08) and Crisp White (#FFFFFF) surfaces
 */
export const DankeryLogoLockup: React.FC<DankeryLockupProps> = ({
  theme = 'dark',
  size = 'md',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const leafColor = isDark ? 'text-[#22C55E]' : 'text-[#1F6E37]';
  const wordmarkColor = isDark ? 'text-white' : 'text-[#070A08]';
  const subColor = isDark ? 'text-[#4ADE80]' : 'text-[#1F6E37]';

  const leafSize =
    size === 'lg' ? 'h-14 w-16' : size === 'sm' ? 'h-6 w-8' : 'h-9 w-11';
  const titleSize =
    size === 'lg'
      ? 'text-4xl sm:text-5xl'
      : size === 'sm'
        ? 'text-xl'
        : 'text-2xl sm:text-3xl';
  const subSize =
    size === 'lg'
      ? 'text-xs tracking-[0.38em]'
      : size === 'sm'
        ? 'text-[9px] tracking-[0.3em]'
        : 'text-[10px] tracking-[0.34em]';

  return (
    <div
      style={
        {
          '--leaf-vein': isDark ? '#070A08' : '#FFFFFF',
        } as React.CSSProperties
      }
      className={`inline-flex flex-col items-center select-none ${className}`}
    >
      <DankeryLeafCrest className={`${leafSize} ${leafColor}`} />
      <span
        className={`mt-0.5 font-display ${titleSize} font-bold uppercase leading-none tracking-[0.06em] ${wordmarkColor}`}
      >
        THE DANKERY
      </span>
      <span
        className={`mt-1 font-serif ${subSize} font-medium uppercase leading-none ${subColor}`}
      >
        DISPENSARY
      </span>
    </div>
  );
};
