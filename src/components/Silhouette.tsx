import React from 'react';
import {useCurrentFrame} from 'remotion';

export const Silhouette: React.FC<{scale?: number; x?: number; y?: number; glow?: boolean}> = ({
  scale = 1, x = 0, y = 0, glow = false,
}) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 17) * 0.008;
  const bob = Math.sin(frame / 28) * 5;
  return (
    <div style={{
      position: 'absolute', left: '50%', top: '50%', width: 310, height: 610,
      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + bob}px)) scale(${scale * breathe})`,
      filter: glow ? 'drop-shadow(0 0 45px rgba(242,155,56,.2))' : 'none',
    }}>
      <svg width="310" height="610" viewBox="0 0 310 610">
        <defs><linearGradient id="bodyShade" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#333943" /><stop offset="1" stopColor="#11151B" /></linearGradient></defs>
        <ellipse cx="155" cy="82" rx="57" ry="69" fill="#080A0D" stroke="#353B45" strokeWidth="2" />
        <path d="M103 157 Q155 135 207 157 L239 302 L218 430 L246 592 L177 592 L155 414 L133 592 L64 592 L92 430 L71 302 Z" fill="url(#bodyShade)" stroke="#343B45" strokeWidth="2" />
        <path d="M93 178 L38 315 L61 335 L120 245 M217 178 L272 315 L249 335 L190 245" fill="none" stroke="#202630" strokeWidth="34" strokeLinecap="round" />
        {glow && <path d="M103 160 Q155 146 207 160" fill="none" stroke="#F29B38" strokeWidth="2" opacity="0.8" />}
      </svg>
    </div>
  );
};
