import React from 'react';
import {useCurrentFrame} from 'remotion';

/**
 * Personnage officiel BDA — direction C : silhouette humaine organique + langage graphique.
 *
 * Le corps est dessiné en courbes SVG (et non en assemblage de formes géométriques).
 * Il reste anonyme et presque noir : la lumière de scène révèle sa présence,
 * tandis que les accents orange signalent le passage à l'action.
 *
 * pose 0 = hésitation, bras relâchés et tête légèrement inclinée.
 * pose 1 = action, posture redressée et téléphone levé.
 */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export const BODY = '#020304';
const VIEW = {x: -110, y: -165, w: 220, h: 172};

const poseValues = (pose: number) => {
  const p = clamp01(pose);
  return {
    head: lerp(-119, -124, p),
    torsoY: lerp(-108, -110, p),
    legL: lerp(0, 10, p),
    legR: lerp(0, -12, p),
    armL: lerp(0, 25, p),
    armR: lerp(0, -55, p),
    lean: lerp(2.5, 0, p),
  };
};

/** Position écran de la main qui tient le téléphone (pieds en x, y). */
export const getHand = (pose: number, x: number, y: number, scale: number) => {
  const v = poseValues(pose);
  const a = (v.armR * Math.PI) / 180;
  const hx = 22.5 - 46 * Math.sin(a);
  const hy = v.torsoY + 4 + 46 * Math.cos(a);
  return {x: x + hx * scale, y: y + hy * scale};
};

const mixRgb = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

type SilhouetteProps = {
  /** Position des pieds, en pixels écran. */
  x: number;
  y: number;
  scale?: number;
  pose?: number;
  opacity?: number;
  /** Reflet au sol (aplati et flou). */
  reflect?: boolean;
  /** 0 = écran éteint, 1 = écran orange. */
  phoneGlow?: number;
  /** Couleur du liseré lumineux autour du corps. */
  rim?: string;
};

export const Silhouette: React.FC<SilhouetteProps> = ({
  x,
  y,
  scale = 3.6,
  pose = 0,
  opacity = 1,
  reflect = false,
  phoneGlow = 0,
  rim = 'rgba(230,234,240,0.16)',
}) => {
  const frame = useCurrentFrame();
  const p = clamp01(pose);
  const v = poseValues(p);
  const breathe = Math.sin(frame / 38) * 0.5;
  const sway = Math.sin(frame / 46) * 0.8 * (1 - p);
  const head = v.head + breathe * 0.5;

  const pivotX = 22.5;
  const pivotY = v.torsoY + 4;
  const a = (v.armR * Math.PI) / 180;
  const handX = pivotX - 46 * Math.sin(a);
  const handY = pivotY + 46 * Math.cos(a);

  return (
    <svg
      width={VIEW.w * scale}
      height={VIEW.h * scale}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      style={{
        position: 'absolute',
        left: x - 110 * scale,
        top: y - 165 * scale,
        overflow: 'visible',
        opacity: reflect ? opacity * 0.45 : opacity,
        transform: reflect ? 'scaleY(-0.5)' : undefined,
        transformOrigin: `50% ${(165 / 172) * 100}%`,
        filter: reflect ? 'blur(3px)' : `drop-shadow(0 0 16px ${rim})`,
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id="bda-body-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000000" />
          <stop offset="0.48" stopColor="#080B0F" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient id="bda-body-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#DDE3EC" stopOpacity="0.23" />
          <stop offset="0.22" stopColor="#DDE3EC" stopOpacity="0" />
          <stop offset="0.78" stopColor="#DDE3EC" stopOpacity="0" />
          <stop offset="1" stopColor="#DDE3EC" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <g transform={`rotate(${sway + v.lean} 0 -82)`}>
        {/* Jambes : volumes continus, genoux et chevilles suggérés par la courbe. */}
        <g fill="url(#bda-body-shade)">
          <path
            d="M-15 -58 C-17 -45 -17 -31 -16 -19 L-15 -5 C-15 -1 -12 1 -7 1 L-2 1 C2 0 3 -3 2 -7 L1 -23 C2 -35 4 -47 5 -59 Z"
            transform={`rotate(${v.legL} -8 -58)`}
          />
          <path
            d="M-1 -59 C-2 -45 0 -34 2 -22 L5 -5 C6 0 9 2 14 1 L18 0 C22 -1 22 -4 20 -9 L16 -25 C15 -37 16 -48 17 -59 Z"
            transform={`rotate(${v.legR} 8 -58)`}
          />
          {/* Chaussures discrètes pour ancrer le personnage au sol. */}
          <path d="M-15 -5 C-17 -1 -23 0 -25 3 C-27 6 -24 8 -18 8 L-3 8 C1 8 2 5 -1 2 L-6 -2 Z" />
          <path d="M7 -4 C5 0 1 2 0 5 C0 8 4 9 10 8 L23 6 C27 5 27 2 22 0 L15 -4 Z" />
        </g>

        {/* Bras arrière gauche : épaule ronde, coude souple, avant-bras affiné. */}
        <path
          d="M-23 -103 C-31 -102 -36 -95 -36 -86 C-36 -76 -31 -65 -29 -56 C-28 -51 -25 -49 -21 -50 C-17 -51 -16 -55 -18 -60 C-20 -69 -22 -78 -20 -84 C-17 -89 -13 -91 -11 -96 Z"
          fill="url(#bda-body-shade)"
          transform={`rotate(${v.armL} -22.5 ${v.torsoY + 4})`}
        />

        {/* Torse : épaules, cage thoracique et taille dessinées en une seule masse. */}
        <path
          d="M-12 -111 C-20 -110 -27 -106 -31 -100 C-34 -95 -31 -88 -28 -82 L-25 -69 C-24 -62 -21 -56 -16 -54 C-7 -51 8 -51 17 -54 C22 -56 25 -62 26 -69 L29 -83 C32 -91 34 -97 29 -102 C24 -108 17 -111 10 -112 C4 -114 -5 -114 -12 -111 Z"
          fill="url(#bda-body-shade)"
        />
        <path
          d="M-27 -99 C-22 -106 -15 -109 -9 -110"
          fill="none"
          stroke="url(#bda-body-rim)"
          strokeWidth="2"
          opacity="0.75"
        />

        {/* Bras droit articulé : le pivot reste aligné avec getHand(). */}
        <g transform={`rotate(${v.armR} 22.5 ${v.torsoY + 4})`}>
          <path
            d="M20 -104 C27 -107 34 -102 36 -95 C39 -86 36 -76 34 -67 C32 -60 31 -55 28 -51 C25 -48 20 -49 18 -52 C16 -55 18 -60 20 -67 C22 -76 24 -85 20 -91 C17 -96 15 -100 20 -104 Z"
            fill="url(#bda-body-shade)"
          />
          <path d="M23 -101 C29 -96 29 -88 28 -82" fill="none" stroke="url(#bda-body-rim)" strokeWidth="1.8" opacity="0.65" />
        </g>

        {/* Cou : transition douce entre épaules et tête. */}
        <path d="M-6 -119 L-7 -108 C-5 -103 5 -103 7 -108 L6 -120 Z" fill="#030507" />

        {/* Tête sans traits ni visage : forme légèrement inclinée et non circulaire. */}
        <path
          d={`M-13 ${head - 1} C-13 ${head - 10} -8 ${head - 16} 0 ${head - 16} C9 ${head - 16} 14 ${head - 9} 14 ${head} C14 ${head + 9} 8 ${head + 16} 0 ${head + 16} C-8 ${head + 15} -14 ${head + 8} -13 ${head - 1} Z`}
          fill="url(#bda-body-shade)"
        />
      </g>

      {/* Main et téléphone : conservés sur le même repère que l'animation d'envoi. */}
      <g transform={`translate(${handX} ${handY}) rotate(${v.armR})`}>
        <circle cx={0} cy={8} r={20} fill="rgba(242,155,56,0.32)" opacity={phoneGlow} />
        <path d="M-4 -1 C-2 -4 3 -4 5 -1 L6 14 C6 17 3 19 0 18 L-4 16 Z" fill={mixRgb([2, 3, 4], [242, 155, 56], phoneGlow)} />
        <rect x={-5} y={0} width={10} height={17} rx={2.4} fill={mixRgb([2, 3, 4], [242, 155, 56], phoneGlow)} />
        <rect x={-2.5} y={2.5} width={5} height={10} rx={1} fill={`rgba(255,255,255,${0.08 + phoneGlow * 0.7})`} />
      </g>
    </svg>
  );
};
