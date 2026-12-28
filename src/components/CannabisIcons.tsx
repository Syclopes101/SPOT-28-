import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Clean, geometric 7-blade cannabis leaf icon for modern dispensary culture.
 */
export const CannabisLeafIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1.75c.55 2.4 1.35 5.1 1.15 8.15 1.85-2.35 4.25-4.3 6.95-5.15-.85 2.75-2.45 5.2-4.65 6.95 2.4-.55 4.9-.3 7.05.65-2.25 1.3-4.8 1.9-7.35 1.65 1.65 1.05 3.15 2.55 3.95 4.25-2.05-.35-4.05-1.15-5.65-2.35l-.7 5.85h-1.5l-.7-5.85c-1.6 1.2-3.6 2-5.65 2.35.8-1.7 2.3-3.2 3.95-4.25-2.55.25-5.1-.35-7.35-1.65 2.15-.95 4.65-1.2 7.05-.65-2.2-1.75-3.8-4.2-4.65-6.95 2.7.85 5.1 2.8 6.95 5.15-.2-3.05.6-5.75 1.15-8.15Z" />
  </svg>
);

/**
 * Glossy Trichome / Terpene Resin Drop Icon
 */
export const TerpDropIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.5C12 2.5 5.5 9.8 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.8 12 2.5 12 2.5Z" />
    <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
  </svg>
);
