import React from 'react';
import {useCurrentFrame} from 'remotion';

type SilhouetteProps = {
  scale?: number;
  x?: number;
  y?: number;
  glow?: boolean;
};

/**
 * BDA's recurring anonymous character.
 * A cinematic, backlit silhouette rather than a geometric stick figure.
 * Keep the face completely featureless so the viewer can identify with it.
 */
export const Silhouette: React.FC<SilhouetteProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  glow = false,
}) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 42) * 0.004;
  const drift = Math.sin(frame / 58) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 440,
        height: 900,
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + drift}px)) scale(${scale * breathe})`,
        transformOrigin: '50% 50%',
        pointerEvents: 'none',
      }}
    >
      {/* Atmospheric backlight and floor bounce */}
      <div
        style={{
          position: 'absolute',
          inset: '-18% -45% -8%',
          background:
            'radial-gradient(ellipse 48% 42% at 50% 39%, rgba(225,230,236,.22), rgba(160,170,182,.09) 38%, transparent 73%), radial-gradient(ellipse 65% 12% at 50% 78%, rgba(238,241,244,.34), rgba(180,188,198,.10) 42%, transparent 76%)',
          filter: 'blur(24px)',
          opacity: glow ? 1 : 0.82,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '-50%',
          right: '-50%',
          top: '77%',
          height: 3,
          background: 'linear-gradient(90deg, transparent, rgba(238,242,247,.65), transparent)',
          boxShadow: '0 0 28px 10px rgba(220,228,238,.12)',
          opacity: glow ? 0.9 : 0.55,
        }}
      />

      <svg
        width="440"
        height="900"
        viewBox="0 0 440 900"
        style={{
          position: 'relative',
          overflow: 'visible',
          filter: glow
            ? 'drop-shadow(0 18px 34px rgba(0,0,0,.72)) drop-shadow(0 0 22px rgba(220,228,238,.12))'
            : 'drop-shadow(0 18px 34px rgba(0,0,0,.8))',
        }}
      >
        <defs>
          <linearGradient id="bda-figure-shade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#050608" />
            <stop offset=".48" stopColor="#090B0E" />
            <stop offset="1" stopColor="#020304" />
          </linearGradient>
          <linearGradient id="bda-edge-light" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#AAB3BF" stopOpacity=".34" />
            <stop offset=".18" stopColor="#11151B" stopOpacity="0" />
            <stop offset=".82" stopColor="#11151B" stopOpacity="0" />
            <stop offset="1" stopColor="#AAB3BF" stopOpacity=".22" />
          </linearGradient>
        </defs>

        {/* Head and neck */}
        <path
          d="M185 104 C185 70 198 48 220 47 C244 47 257 70 257 105
             C257 132 247 153 237 163 L237 190 L203 190 L203 162
             C192 151 185 130 185 104Z"
          fill="url(#bda-figure-shade)"
        />

        {/* Torso, shoulders and arms in one continuous natural silhouette */}
        <path
          d="M190 178
             C174 184 156 192 145 210
             C134 229 128 263 123 295
             L101 414
             C98 431 106 444 118 447
             C129 450 138 441 142 425
             L169 321
             L164 461
             C162 489 159 516 155 552
             L137 752
             C135 773 146 785 163 785
             C179 785 187 774 190 755
             L218 576
             L230 576
             L258 755
             C261 774 269 785 286 785
             C303 785 313 773 310 752
             L292 552
             C288 516 285 489 283 461
             L278 321
             L305 425
             C309 441 318 450 330 447
             C342 444 349 431 346 414
             L324 295
             C318 263 312 229 301 210
             C290 192 272 184 250 178
             C239 174 231 171 220 171
             C209 171 201 174 190 178Z"
          fill="url(#bda-figure-shade)"
        />

        {/* Subtle rim light; no facial or clothing details */}
        <path
          d="M185 103 C185 72 199 49 220 48
             M145 211 C132 235 127 276 121 310
             M301 211 C315 237 320 276 326 310"
          fill="none"
          stroke="url(#bda-edge-light)"
          strokeWidth="5"
          opacity=".7"
        />
      </svg>
    </div>
  );
};
