import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  active: boolean;
}

/**
 * Lightweight, GPU-composited jasmine, marigold, and gold leaf petals drifting gently.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ active }) => {
  const petals = useMemo(
    () => [
      { id: 1, left: '6%', delay: '0s', dur: '19s', sway: '36px', size: 12, color: '#E8B84B' },
      { id: 2, left: '18%', delay: '4.5s', dur: '23s', sway: '-28px', size: 10, color: '#F5E6C4' },
      { id: 3, left: '32%', delay: '9s', dur: '21s', sway: '40px', size: 11, color: '#D47B2C' },
      { id: 4, left: '49%', delay: '2.2s', dur: '25s', sway: '-32px', size: 9, color: '#E5C77B' },
      { id: 5, left: '64%', delay: '7.4s', dur: '20s', sway: '30px', size: 12, color: '#F5E6C4' },
      { id: 6, left: '78%', delay: '12s', dur: '24s', sway: '-38px', size: 10, color: '#C96D24' },
      { id: 7, left: '91%', delay: '5.8s', dur: '22s', sway: '-24px', size: 11, color: '#E5C77B' },
    ],
    []
  );

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal absolute top-0"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              '--petal-dur': p.dur,
              '--sway': p.sway,
            } as React.CSSProperties
          }
        >
          <svg
            width={p.size}
            height={p.size * 1.4}
            viewBox="0 0 12 17"
            fill="none"
          >
            <path
              d="M6 0.5 C9.5 4.2, 11.2 9.4, 6 16.5 C0.8 9.4, 2.5 4.2, 6 0.5 Z"
              fill={p.color}
              fillOpacity="0.55"
            />
          </svg>
        </span>
      ))}
    </div>
  );
};
