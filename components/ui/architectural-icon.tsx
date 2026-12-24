import type { ServiceIconName } from '@/lib/site-data';

interface ArchitecturalIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ArchitecturalIcon({ name, className = 'h-6 w-6' }: ArchitecturalIconProps) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'architectural':
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-6h6v6" />
          <path d="M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
        </svg>
      );
    case 'construction':
      return (
        <svg {...common}>
          <path d="M2 20h20" />
          <path d="M6 20V8l6-4 6 4v12" />
          <path d="M6 12h12" />
          <path d="M6 16h12" />
          <path d="M12 4v16" />
        </svg>
      );
    case 'interior':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="1" />
          <path d="M3 10h8v10" />
          <path d="M11 14h10" />
          <path d="M15 4v6" />
        </svg>
      );
    case 'planning':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <path d="M8 7h8" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
          <path d="m15 15 1.5 1.5L19 14" />
        </svg>
      );
    case 'structural':
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M6 20V6h12v14" />
          <path d="M6 13h12" />
          <path d="M6 6l6 7 6-7" />
          <path d="M6 13l6 7 6-7" />
        </svg>
      );
    case 'renovation':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 8v5l3 2" />
        </svg>
      );
    case 'development':
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M4 21V9l5-3v15" />
          <path d="M9 21V4l6-2v19" />
          <path d="M15 21V11l5 2v8" />
        </svg>
      );
  }
}

