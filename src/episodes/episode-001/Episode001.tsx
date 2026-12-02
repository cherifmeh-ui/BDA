import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Grain} from '../../components/Grain';
import {Stage, HORIZON, rgba} from '../../components/Stage';
import {Silhouette, getHand} from '../../components/Silhouette';
import {Captions} from '../../components/Captions';
import {COLORS} from '../../styles/tokens';
import {SLOGAN, excuses} from './copy';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);

/** Progression 0→1 entre deux images. */
const ramp = (f: number, a: number, b: number, easing: (t: number) => number = ease) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing});

/** Visible entre a et b, avec fondu d'entrée et de sortie. */
const win = (f: number, a: number, b: number, fi = 12, fo = 12) =>
  interpolate(f, [a, a + fi, b - fo, b], [0, 1, 1, 0], clamp);

const FEET_Y = HORIZON + 14;
const SIDE_X = 300;
const OTHER_X = 780;
const growthAt = (f: number) => 0.4 * ramp(f, 1500, 1720, Easing.out(Easing.quad));

const chipStyle: React.CSSProperties = {
  position: 'absolute',
  padding: '12px 28px',
  borderRadius: 999,
  border: '2px solid rgba(230,234,240,0.5)',
  background: 'rgba(5,7,10,0.62)',
  color: COLORS.paper,
  font: '600 40px Inter, system-ui, sans-serif',
  letterSpacing: 3,
  whiteSpace: 'nowrap',
  transform: 'translate(-50%, -50%)',
};

type DotState = 'yes' | 'no' | 'ask' | 'idle';
const DOT_STATES: DotState[] = ['yes', 'yes', 'no', 'yes', 'no', 'ask', 'idle', 'idle', 'idle', 'idle'];

const RECIPIENTS = [
  {x: 200, y: 560},
  {x: 540, y: 380},
  {x: 880, y: 560},
];

const Recipient: React.FC<{x: number; y: number; lit: number; reply: number; f: number}> = ({x, y, lit, reply, f}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 150, opacity: 1}}>
    <svg width={120} height={150} viewBox="0 0 120 150" style={{overflow: 'visible'}}>
      <circle cx={60} cy={60} r={70} fill={rgba(1, 0.28 * lit)} />
      <circle cx={60} cy={34} r={22} fill={lit > 0.2 ? COLORS.orange : 'rgba(230,234,240,0.55)'} />
      <path d="M18 100 C18 70 40 62 60 62 C80 62 102 70 102 100 Z" fill={lit > 0.2 ? COLORS.orange : 'rgba(230,234,240,0.55)'} />
    </svg>
    <div
      style={{
        position: 'absolute',
        left: 14,
        top: -62,
        width: 92,
        height: 46,
        borderRadius: 23,
        border: '2px solid rgba(230,234,240,0.7)',
        background: 'rgba(5,7,10,0.7)',
        opacity: reply,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      {[0, 1, 2].map((d) => (
        <div
          key={d}
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            background: COLORS.paper,
            opacity: 0.4 + 0.6 * Math.max(0, Math.sin(f / 5 - d * 0.9)),
          }}
        />
      ))}
    </div>
  </div>
);

export const Episode001: React.FC = () => {
  const f = useCurrentFrame();

  // Lumière et pose : l'orange n'apparaît qu'au déclic (plan 5).
  const tone = ramp(f, 1170, 1215);
  const pose = ramp(f, 1200, 1290);
  const phoneGlow = ramp(f, 1200, 1250);
  const flare = 0.8 + 0.45 * ramp(f, 1170, 1260);
  const widen = 1 + 0.35 * ramp(f, 1170, 1300);
  const flash = interpolate(f, [1170, 1177, 1205], [0, 0.26, 0], clamp);

  // Le personnage principal glisse à gauche pendant le plan 3.
  const aside = ramp(f, 380, 425) - ramp(f, 790, 830);
  const mx = 540 - (540 - SIDE_X) * aside;
  const ms = 3.6 - 1.1 * aside + growthAt(f);
  const second = win(f, 395, 815, 40, 35);

  const beams = [{x: mx, k: 1, widen}];
  if (second > 0.01) {
    beams.push({x: OTHER_X, k: 0.8 * second, widen: 1});
  }

  const rim = rgba(tone, 0.2);

  // Plan 1 — le point d'interrogation
  const qOpacity = win(f, 14, 125, 20, 14);
  const qScale = 1 + 0.05 * Math.sin(f / 7);

  // Plan 2 — orbite des idées et excuses qui se resserrent
  const orbit = win(f, 125, 395, 14, 18);
  const orbitRx = 340 - 100 * ramp(f, 130, 390);

  // Plan 3 — logo parfait contre dix messages
  const p3 = win(f, 392, 815, 24, 28);
  const gauge = ramp(f, 450, 560);

  // Plan 4 — le cercle de la préparation, puis la flèche qui en sort
  const ring = win(f, 815, 1172, 16, 22);
  const ringLen = 2 * Math.PI * 350;
  const arrow = ramp(f, 1085, 1125);

  // Plan 6 — trois messages envoyés
  const recipients = win(f, 1545, 1750, 18, 20);
  const sendAt = [1555, 1583, 1611];
  const sloganIn = ramp(f, 1745, 1775, Easing.out(Easing.cubic));

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.ink}}>
      <Stage tone={tone} beams={beams} flare={flare} />

      {/* Reflets au sol */}
      <Silhouette x={mx} y={FEET_Y} scale={ms} pose={f < 1200 ? 0 : pose} reflect opacity={1} />
      {second > 0.01 && <Silhouette x={OTHER_X} y={FEET_Y} scale={2.5} pose={0.65} reflect opacity={second} />}

      {/* Personnages */}
      <Silhouette x={mx} y={FEET_Y} scale={ms} pose={pose} phoneGlow={phoneGlow} rim={rim} />
      {second > 0.01 && (
        <Silhouette x={OTHER_X} y={FEET_Y} scale={2.5} pose={0.65} opacity={second} rim={rim} />
      )}

      {/* Plan 1 */}
      {qOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 300,
            textAlign: 'center',
            font: '800 220px Inter, system-ui, sans-serif',
            color: 'rgba(230,234,240,0.9)',
            opacity: qOpacity,
            transform: `scale(${qScale})`,
            textShadow: '0 0 60px rgba(230,234,240,0.35)',
          }}
        >
          ?
        </div>
      )}

      {/* Plan 2 */}
      {orbit > 0.01 &&
        ['NOM', 'PRIX', 'LOGO'].map((label, i) => {
          const a = f * 0.028 + i * 2.094;
          const front = Math.sin(a) > 0;
          return (
            <div
              key={label}
              style={{
                ...chipStyle,
                left: 540 + Math.cos(a) * orbitRx,
                top: 600 + Math.sin(a) * 70,
                opacity: orbit * (front ? 1 : 0.4),
              }}
            >
              {label}
            </div>
          );
        })}
      {excuses.map((text, i) => {
        const start = 290 + i * 30;
        const side = i % 2 === 0 ? -1 : 1;
        const op = interpolate(f, [start, start + 14, 383, 395], [0, 1, 1, 0], clamp);
        if (op < 0.01) {
          return null;
        }
        const offset = 290 + (1 - ramp(f, start, start + 30)) * 120 - ramp(f, start + 30, 395) * 25;
        return (
          <div
            key={text}
            style={{
              ...chipStyle,
              font: '500 38px Inter, system-ui, sans-serif',
              letterSpacing: 0,
              border: '2px solid rgba(139,146,157,0.7)',
              color: COLORS.grey,
              left: 540 + side * offset,
              top: [740, 860, 980][i],
              opacity: op,
            }}
          >
            {text}
          </div>
        );
      })}

      {/* Plan 3 */}
      {p3 > 0.01 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 540,
              top: 300,
              width: 2,
              height: 740 * ramp(f, 392, 432),
              background: 'rgba(230,234,240,0.22)',
              opacity: p3,
            }}
          />
          {/* Gauche : le logo « parfait » */}
          <div
            style={{
              position: 'absolute',
              left: SIDE_X - 170,
              top: 262,
              width: 340,
              opacity: p3,
              color: COLORS.paper,
              font: '600 36px Inter, system-ui, sans-serif',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span style={{color: COLORS.grey}}>parfait</span>
            <span>{Math.round(gauge * 100)} %</span>
          </div>
          <div
            style={{
              position: 'absolute',
              left: SIDE_X - 170,
              top: 322,
              width: 340,
              height: 18,
              borderRadius: 9,
              background: 'rgba(255,255,255,0.12)',
              opacity: p3,
            }}
          >
            <div style={{width: `${gauge * 100}%`, height: '100%', borderRadius: 9, background: 'rgba(230,234,240,0.92)'}} />
          </div>
          <svg
            width={220}
            height={220}
            viewBox="0 0 220 220"
            style={{position: 'absolute', left: SIDE_X - 110, top: 410, opacity: p3}}
          >
            <rect x={10} y={10} width={200} height={200} rx={44} fill="none" stroke="rgba(230,234,240,0.85)" strokeWidth={4} />
            <circle cx={110} cy={110} r={50} fill="none" stroke="rgba(230,234,240,0.85)" strokeWidth={4} />
            <path d="M70 140 L110 70 L150 140 Z" fill="none" stroke="rgba(230,234,240,0.85)" strokeWidth={4} strokeLinejoin="round" />
          </svg>

          {/* Droite : dix messages envoyés */}
          {DOT_STATES.map((state, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const appear = ramp(f, 540 + i * 6, 552 + i * 6);
            const shown: DotState = f >= 640 + i * 8 ? state : 'idle';
            const base: React.CSSProperties = {
              position: 'absolute',
              left: OTHER_X - 140 + col * 70 - 24,
              top: 450 + row * 80,
              width: 48,
              height: 48,
              borderRadius: 24,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              font: '700 30px Inter, system-ui, sans-serif',
              opacity: p3 * appear,
              transform: `scale(${0.6 + 0.4 * appear})`,
            };
            if (shown === 'yes') {
              return <div key={i} style={{...base, background: 'rgba(244,246,250,0.96)', boxShadow: '0 0 28px rgba(230,234,240,0.7)'}} />;
            }
            if (shown === 'no') {
              return (
                <div key={i} style={{...base, border: '3px solid rgba(139,146,157,0.9)', color: COLORS.grey}}>
                  ×
                </div>
              );
            }
            if (shown === 'ask') {
              return (
                <div key={i} style={{...base, border: '3px solid rgba(230,234,240,0.9)', color: COLORS.paper}}>
                  ?
                </div>
              );
            }
            return <div key={i} style={{...base, border: '3px solid rgba(230,234,240,0.35)'}} />;
          })}
        </>
      )}

      {/* Plan 4 */}
      {ring > 0.01 && (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: ring}}>
          <circle cx={540} cy={820} r={350} fill="none" stroke="rgba(230,234,240,0.18)" strokeWidth={3} strokeDasharray="4 14" />
          <circle
            cx={540}
            cy={820}
            r={350}
            fill="none"
            stroke="rgba(230,234,240,0.85)"
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={`${ringLen * 0.18} ${ringLen}`}
            transform={`rotate(${f * 3.2} 540 820)`}
            opacity={1 - ramp(f, 1080, 1100)}
          />
          <path
            d="M787 573 L935 425"
            stroke="rgba(244,246,250,0.95)"
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={209}
            strokeDashoffset={209 * (1 - arrow)}
          />
          <path
            d="M905 425 L935 425 L935 455"
            stroke="rgba(244,246,250,0.95)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity={ramp(f, 1118, 1130)}
          />
        </svg>
      )}

      {/* Plan 6 */}
      {recipients > 0.01 && (
        <div style={{position: 'absolute', inset: 0, opacity: recipients}}>
          {RECIPIENTS.map((r, i) => {
            const arrive = sendAt[i] + 36;
            const lit = interpolate(f, [arrive, arrive + 8, arrive + 50], [0, 1, 0.55], clamp);
            const reply = ramp(f, arrive + 14, arrive + 24);
            return <Recipient key={i} x={r.x} y={r.y} lit={lit} reply={reply} f={f} />;
          })}
        </div>
      )}
      {sendAt.map((start, i) => {
        const prog = (f - start) / 36;
        if (prog <= 0 || prog >= 1) {
          return null;
        }
        const from = getHand(1, 540, FEET_Y, 3.6 + growthAt(start));
        const to = RECIPIENTS[i];
        const ctrl = {x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 220};
        const at = (t: number) => {
          const e = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, t)));
          return {
            x: (1 - e) * (1 - e) * from.x + 2 * (1 - e) * e * ctrl.x + e * e * to.x,
            y: (1 - e) * (1 - e) * from.y + 2 * (1 - e) * e * ctrl.y + e * e * (to.y + 40),
          };
        };
        return (
          <React.Fragment key={start}>
            {[0, 1, 2, 3, 4].map((k) => {
              const pt = at(prog - k * 0.025);
              return (
                <div
                  key={k}
                  style={{
                    position: 'absolute',
                    left: pt.x - 20 + k * 0,
                    top: pt.y - 13,
                    width: 40,
                    height: 26,
                    borderRadius: 7,
                    background: COLORS.orange,
                    opacity: (1 - k * 0.2) * (k === 0 ? 1 : 0.5),
                    boxShadow: k === 0 ? '0 0 34px 8px rgba(242,155,56,0.55)' : undefined,
                  }}
                />
              );
            })}
          </React.Fragment>
        );
      })}

      {sloganIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 230,
            textAlign: 'center',
            direction: 'rtl',
            font: '800 124px Cairo, "Noto Sans Arabic", Inter, sans-serif',
            color: COLORS.orange,
            opacity: sloganIn,
            transform: `translateY(${(1 - sloganIn) * 30}px)`,
            textShadow: '0 0 70px rgba(242,155,56,0.55)',
          }}
        >
          {SLOGAN}
        </div>
      )}

      <Captions />

      <AbsoluteFill style={{background: '#FFFFFF', opacity: flash, pointerEvents: 'none'}} />
      <Grain />
    </AbsoluteFill>
  );
};
