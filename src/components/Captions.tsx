import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../styles/tokens';
import {captions} from '../episodes/episode-001/copy';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Sous-titres synchronisés : mot par mot, grands, dans la zone basse (hors interface TikTok/Instagram). */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const c = captions.find((line) => frame >= line.start && frame < line.end);
  if (!c) {
    return null;
  }
  const local = frame - c.start;
  const out = interpolate(frame, [c.end - 8, c.end], [1, 0], clamp);
  let wordIndex = 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        top: 1370,
        minHeight: 300,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          font: '800 70px/1.2 Inter, system-ui, sans-serif',
          color: COLORS.paper,
          opacity: out,
          textShadow: '0 6px 36px rgba(0,0,0,0.9)',
        }}
      >
        {c.text.split('*').map((segment, si) =>
          segment.split(/(\s+)/).map((token, ti) => {
            if (token === '') {
              return null;
            }
            if (/^\s+$/.test(token)) {
              return <span key={`${si}-${ti}`}> </span>;
            }
            const i = wordIndex++;
            const opacity = interpolate(local, [i * 2, i * 2 + 8], [0, 1], clamp);
            const y = interpolate(local, [i * 2, i * 2 + 10], [26, 0], {
              ...clamp,
              easing: Easing.out(Easing.cubic),
            });
            return (
              <span
                key={`${si}-${ti}`}
                style={{
                  display: 'inline-block',
                  opacity,
                  transform: `translateY(${y}px)`,
                  color: si % 2 === 1 ? COLORS.orange : undefined,
                }}
              >
                {token}
              </span>
            );
          })
        )}
      </div>
    </div>
  );
};
