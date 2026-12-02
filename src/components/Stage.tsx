import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Ligne d'horizon : les pieds des personnages se posent juste dessous. */
export const HORIZON = 1090;

const COOL = [230, 234, 240];
const WARM = [242, 155, 56];

/** Lumière : blanc froid (tone 0) → orange BDA (tone 1). */
export const rgba = (tone: number, alpha: number): string => {
  const c = COOL.map((v, i) => Math.round(v + (WARM[i] - v) * tone));
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
};

export type Beam = {x: number; k?: number; widen?: number};

type StageProps = {
  tone: number;
  beams: Beam[];
  flare?: number;
};

export const Stage: React.FC<StageProps> = ({tone, beams, flare = 0.8}) => {
  return (
    <AbsoluteFill style={{backgroundColor: '#05070A', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 40% at 50% 58%, ${rgba(tone, 0.1 * flare)} 0%, transparent 70%)`,
        }}
      />

      {beams.map((b, i) => {
        const k = b.k ?? 1;
        const w = 860 * (b.widen ?? 1);
        const core = 300 * (b.widen ?? 1);
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: b.x - w / 2,
                width: w,
                top: -40,
                height: HORIZON + 40,
                clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)',
                background: `linear-gradient(to bottom, ${rgba(tone, 0.3 * k)} 0%, ${rgba(tone, 0.11 * k)} 55%, ${rgba(tone, 0.28 * k)} 100%)`,
                filter: 'blur(22px)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: b.x - core / 2,
                width: core,
                top: -40,
                height: HORIZON + 40,
                clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
                background: `linear-gradient(to bottom, ${rgba(tone, 0.2 * k)} 0%, ${rgba(tone, 0.12 * k)} 50%, ${rgba(tone, 0.42 * k)} 100%)`,
                filter: 'blur(12px)',
              }}
            />
          </React.Fragment>
        );
      })}

      {/* Sol lumineux sous l'horizon */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: HORIZON,
          height: 760,
          background: `linear-gradient(to bottom, ${rgba(tone, 0.24 * flare)} 0%, ${rgba(tone, 0.06)} 35%, transparent 80%)`,
        }}
      />

      {/* Halo large de l'horizon */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          marginLeft: -800,
          width: 1600,
          top: HORIZON - 150,
          height: 300,
          background: `radial-gradient(ellipse at center, ${rgba(tone, 0.3 * flare)} 0%, transparent 68%)`,
        }}
      />

      {/* Ligne d'horizon */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: HORIZON - 2,
          height: 4,
          background: `linear-gradient(90deg, transparent 0%, ${rgba(tone, 0.7 * flare)} 20%, #FFFFFF 50%, ${rgba(tone, 0.7 * flare)} 80%, transparent 100%)`,
          boxShadow: `0 0 60px 18px ${rgba(tone, 0.32 * flare)}`,
        }}
      />

      {/* Vignette */}
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(0,0,0,0.7) 100%)'}}
      />
    </AbsoluteFill>
  );
};
