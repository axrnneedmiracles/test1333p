'use client';

import React from 'react';

type ZodiacSignName =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

const iconPaths: Record<ZodiacSignName, React.ReactNode> = {
  Aries: <path d="M12 5V2m0 15v5M5 12H2m20 0h-3M18 12a6 6 0 0 1-6 6 6 6 0 0 1-6-6 6 6 0 0 1 6-6 6 6 0 0 1 6 6z" />,
  Taurus: <path d="M15 3a3 3 0 0 0-3-3 3 3 0 0 0-3 3v6a3 3 0 0 0 3 3 3 3 0 0 0 3-3V3zM8 12c-3 0-5 2-5 5v2h18v-2c0-3-2-5-5-5h-8z" />,
  Gemini: <path d="M5 3v18M19 3v18M5 3h14M5 21h14" />,
  Cancer: <path d="M6 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0zm12 0a4 4 0 1 0 8 0 4 4 0 0 0-8 0zM6 12h-4v4a8 8 0 0 0 16 0v-4h-4" />,
  Leo: <path d="M12 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 10v10a4 4 0 0 0 8 0" />,
  Virgo: <path d="M8 3v18m4-18v18m4-18v18m-8-9l4 4 4-4" />,
  Libra: <path d="M3 14h18M5 10h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2z" />,
  Scorpio: <path d="M8 3v18m4-18v18m4-18v18M4 12l4 4 4-4m0 0l4 4 4-4" />,
  Sagittarius: <path d="M3 21L21 3M12 3h9v9" />,
  Capricorn: <path d="M3 3v12a4 4 0 0 0 4 4h10m0-16v12a4 4 0 0 0 4 4" />,
  Aquarius: <path d="M3 12h18M3 18h18M5 12l2-3 2 3M15 12l2-3 2 3M5 18l2-3 2 3M15 18l2-3 2 3" />,
  Pisces: <path d="M6 3a4 4 0 0 1 4 4v10a4 4 0 1 1-8 0V7a4 4 0 0 1 4-4zm12 0a4 4 0 0 1 4 4v10a4 4 0 1 1-8 0V7a4 4 0 0 1 4-4zM4 12h16" />,
};

// A simpler set of icons
const simpleIcons: Record<ZodiacSignName, React.ReactNode> = {
  Aries: <path d="M12 2v8M9 6h6M12 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />,
  Taurus: <path d="M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 2v6M9 5h6" />,
  Gemini: <path d="M6 3v18M18 3v18M6 8h12M6 16h12" />,
  Cancer: <path d="M6 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM18 15a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 9a12 12 0 0 0 12 6M18 15a12 12 0 0 0-12-6" />,
  Leo: <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zM12 12v10l5-5" />,
  Virgo: <path d="M4 3v18M8 3l4 4 4-4M16 3v18" />,
  Libra: <path d="M4 18h16M4 14h16a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4z" />,
  Scorpio: <path d="M4 3v18M8 3l4 4 4-4M16 3v18M20 21l-4-4" />,
  Sagittarius: <path d="M5 21L19 7M13 7h6v6" />,
  Capricorn: <path d="M5 3v10l4 4 4-4V3M17 12l-4 4-4-4" />,
  Aquarius: <path d="M4 10l3-3 3 3 3-3 3 3 3-3 3 3M4 17l3-3 3 3 3-3 3 3 3-3 3 3" />,
  Pisces: <path d="M7 4a4 4 0 0 1-4 4v8a4 4 0 0 1 4 4M17 4a4 4 0 0 0 4 4v8a4 4 0 0 0-4 4M3 12h18" />,
};

interface ZodiacIconProps extends React.SVGProps<SVGSVGElement> {
  sign: ZodiacSignName;
}

export const ZodiacIcon = ({ sign, className, ...props }: ZodiacIconProps) => {
  const iconPath = simpleIcons[sign];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {iconPath}
    </svg>
  );
};
