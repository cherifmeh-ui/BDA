import React from 'react';
import {useCurrentFrame} from 'remotion';

/**
 * Personnage BDA, variante B : pictogramme corps entier, sans visage.
 * pose 0 = il hésite (bras le long du corps, tête basse)
 * pose 1 = il agit (pas en avant, bras levé avec le téléphone)
 * Le corps reste sombre : c'est la lumière (Stage) qui passe du blanc à l'orange.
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
      <g transform={`rotate(${sway} 0 0)`} fill={BODY}>
        <rect x={-14} y={-57} width={11} height={57} rx={5.5} transform={`rotate(${v.legL} -8.5 -57)`} />
        <rect x={3} y={-57} width={11} height={57} rx={5.5} transform={`rotate(${v.legR} 8.5 -57)`} />
        <rect x={-27} y={v.torsoY + 4} width={9} height={46} rx={4.5} transform={`rotate(${v.armL} -22.5 ${v.torsoY + 4})`} />
        <rect x={18} y={v.torsoY + 4} width={9} height={46} rx={4.5} transform={`rotate(${v.armR} 22.5 ${v.torsoY + 4})`} />
        <rect x={-17} y={v.torsoY} width={34} height={54} rx={14} />
        <circle cx={0} cy={head} r={14} />
      </g>

      <g transform={`translate(${handX} ${handY}) rotate(${v.armR})`}>
        <circle cx={0} cy={8} r={20} fill="rgba(242,155,56,0.32)" opacity={phoneGlow} />
        <rect
          x={-5}
          y={0}
          width={10}
          height={17}
          rx={2.4}
          fill={mixRgb([2, 3, 4], [242, 155, 56], phoneGlow)}
        />
      </g>
    </svg>
  );
};
