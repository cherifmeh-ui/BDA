import React from 'react';
import {useCurrentFrame} from 'remotion';

type SilhouetteProps = {
  scale?: number;
  x?: number;
  y?: number;
  glow?: boolean;
};

/**
 * BDA recurring character — original vector artwork.
 * No downloaded image or external asset is required.
 */
export const Silhouette: React.FC<SilhouetteProps> = ({
  scale = 1,
  x = 0,
  y = 0,
  glow = false,
}) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 44) * 0.003;
  const drift = Math.sin(frame / 62) * 2;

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
      <div
        style={{
          position: 'absolute',
          inset: '-18% -48% -8%',
          background:
            'radial-gradient(ellipse 48% 40% at 50% 37%, rgba(226,232,240,.24), rgba(160,170,184,.10) 42%, transparent 74%), radial-gradient(ellipse 68% 13% at 50% 83%, rgba(238,242,247,.30), rgba(180,190,202,.08) 44%, transparent 78%)',
          filter: 'blur(26px)',
          opacity: glow ? 1 : 0.78,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '-48%',
          right: '-48%',
          top: '82%',
          height: 2,
          background: 'linear-gradient(90deg, transparent, rgba(238,242,247,.62), transparent)',
          boxShadow: '0 0 30px 12px rgba(220,228,238,.13)',
          opacity: glow ? 0.9 : 0.5,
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
            ? 'drop-shadow(0 18px 34px rgba(0,0,0,.72)) drop-shadow(0 0 22px rgba(220,228,238,.14))'
            : 'drop-shadow(0 18px 34px rgba(0,0,0,.82))',
        }}
      >
        <defs>
          <linearGradient id="bda-person-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#020304" />
            <stop offset=".48" stopColor="#090B0F" />
            <stop offset="1" stopColor="#010203" />
          </linearGradient>
          <linearGradient id="bda-person-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#D5DCE6" stopOpacity=".42" />
            <stop offset=".22" stopColor="#D5DCE6" stopOpacity="0" />
            <stop offset=".78" stopColor="#D5DCE6" stopOpacity="0" />
            <stop offset="1" stopColor="#D5DCE6" stopOpacity=".30" />
          </linearGradient>
        </defs>

        {/* Head: featureless, slightly turned profile-free shape */}
        <path
          d="M185 111 C183 75 198 48 220 47 C243 47 258 75 255 111
             C253 143 239 165 220 166 C201 165 187 143 185 111Z"
          fill="url(#bda-person-fill)"
        />

        {/* Neck */}
        <path
          d="M199 151 L198 190 C205 201 235 201 242 190 L241 151Z"
          fill="#05070A"
        />

        {/* Left arm and hand */}
        <path
          d="M185 185 C167 190 151 202 142 222
             C134 240 129 275 124 307
             L105 414 C102 431 108 444 120 447
             C132 450 140 440 144 424
             L171 319 L181 250
             C185 226 194 204 205 194Z"
          fill="url(#bda-person-fill)"
        />

        {/* Right arm and hand */}
        <path
          d="M255 185 C273 190 289 202 298 222
             C306 240 311 275 316 307
             L335 414 C338 431 332 444 320 447
             C308 450 300 440 296 424
             L269 319 L259 250
             C255 226 246 204 235 194Z"
          fill="url(#bda-person-fill)"
        />

        {/* Torso: shoulders, chest, waist and hips */}
        <path
          d="M198 180
             C184 183 169 190 158 201
             C174 218 184 244 184 274
             L177 441
             C175 477 169 515 165 548
             C181 561 199 568 220 568
             C241 568 259 561 275 548
             C271 515 265 477 263 441
             L256 274
             C256 244 266 218 282 201
             C271 190 256 183 242 180
             C234 176 228 174 220 174
             C212 174 206 176 198 180Z"
          fill="url(#bda-person-fill)"
        />

        {/* Legs, separated to give the stance a natural silhouette */}
        <path
          d="M165 535 C181 548 199 554 216 555
             L210 690 L190 831
             C188 850 178 861 162 861
             C145 861 137 849 140 830
             L153 684Z"
          fill="url(#bda-person-fill)"
        />
        <path
          d="M224 555 C241 554 259 548 275 535
             L287 684 L300 830
             C303 849 295 861 278 861
             C262 861 252 850 250 831
             L230 690Z"
          fill="url(#bda-person-fill)"
        />

        {/* Soft rim light around the outer contour */}
        <path
          d="M185 108 C183 76 198 49 220 48
             M142 222 C131 247 128 282 123 311
             M298 222 C309 247 312 282 317 311
             M141 830 C137 849 146 860 162 861
             M299 830 C303 849 294 860 278 861"
          fill="none"
          stroke="url(#bda-person-rim)"
          strokeWidth="4"
          opacity=".72"
        />
      </svg>
    </div>
  );
};
