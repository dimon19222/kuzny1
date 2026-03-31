import { useState } from 'react';
import { cn } from '@/lib/utils';

type IconType = 'gate' | 'fence' | 'stairs' | 'canopy' | 'gazebo' | 'interior';

interface ServiceIconProps {
  type: IconType;
  className?: string;
}

const icons: Record<IconType, React.ReactNode> = {
  gate: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 56V16a4 4 0 014-4h40a4 4 0 014 4v40" />
      <path d="M8 16h48" />
      <path d="M16 56V24h8v32" />
      <path d="M40 56V24h8v32" />
      <path d="M28 40h8" />
      <circle cx="20" cy="40" r="2" />
      <circle cx="44" cy="40" r="2" />
      <path d="M4 56h56" />
    </svg>
  ),
  fence: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 56V8h8v48" />
      <path d="M24 56V8h8v48" />
      <path d="M40 56V8h8v48" />
      <path d="M4 20h56" />
      <path d="M4 36h56" />
      <path d="M4 56h56" />
      <path d="M16 8l-4-4" />
      <path d="M32 8l-4-4" />
      <path d="M48 8l-4-4" />
    </svg>
  ),
  stairs: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 56h48" />
      <path d="M8 56V44h12v12" />
      <path d="M20 44V32h12v12" />
      <path d="M32 32V20h12v12" />
      <path d="M44 20V8h12v12" />
      <path d="M8 8h48" />
    </svg>
  ),
  canopy: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 24h48" />
      <path d="M12 24l8-16h24l8 16" />
      <path d="M16 24v32" />
      <path d="M48 24v32" />
      <path d="M12 56h40" />
      <path d="M24 24v20h16V24" />
    </svg>
  ),
  gazebo: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 48h48" />
      <path d="M12 48V24" />
      <path d="M52 48V24" />
      <path d="M32 8L12 24h40L32 8z" />
      <path d="M20 48V32h24v16" />
      <circle cx="32" cy="40" r="4" />
    </svg>
  ),
  interior: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 56V16a4 4 0 014-4h40a4 4 0 014 4v40" />
      <path d="M4 56h56" />
      <path d="M20 48V28h24v20" />
      <path d="M24 48V32h16v16" />
      <path d="M28 20h8" />
      <circle cx="32" cy="12" r="2" />
    </svg>
  ),
};

export function ServiceIcon({ type, className }: ServiceIconProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        'w-16 h-16 text-forge-accent transition-all duration-300',
        isHovered && 'scale-110 text-forge-glow',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'none',
      }}
    >
      {icons[type]}
    </div>
  );
}
