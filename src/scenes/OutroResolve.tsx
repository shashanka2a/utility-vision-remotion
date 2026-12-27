import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandMark} from '../components/BrandMark';
import {UV_THEME} from '../theme';

type Props = {useReferenceImages: boolean};

const PILLS = [
  {label: 'Field Operations', col: UV_THEME.colors.field, tag: 'LIVE'},
  {label: 'Spatial Intelligence', col: UV_THEME.colors.spatial},
  {label: 'Aerial Intelligence', col: UV_THEME.colors.aerial},
  {label: 'Thermal Inspections', col: UV_THEME.colors.thermal},
];

export const OutroResolve: React.FC<Props> = ({useReferenceImages}) => {
  const frame = useCurrentFrame(); // 0..180 (58.0 - 64.0s)
  const {fps} = useVideoConfig();
  const markPop = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const fadeOut = 1 - interpolate(frame, [154, 180], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 46% 52% at 28% 52%, rgba(255,107,53,0.16) 0%, transparent 65%), radial-gradient(ellipse 48% 52% at 72% 48%, rgba(168,85,247,0.14) 0%, transparent 68%), #050506',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        fontFamily: UV_THEME.font,
        opacity: fadeOut,
      }}
    >
      <div style={{transform: `scale(${0.9 + markPop * 0.1})`, marginBottom: 30}}>
        <BrandMark size={78} wordmarkSize={62} useReferenceImages={useReferenceImages} />
      </div>
      <div style={{fontSize: 84, fontWeight: 600, letterSpacing: '-0.048em', lineHeight: 1.05, textAlign: 'center'}}>
        One platform.<br />From field to thermal.
      </div>
      <div style={{marginTop: 44, display: 'flex', gap: 16}}>
        {PILLS.map((p, i) => {
          const lit = interpolate(frame, [12 + i * 12, 24 + i * 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div
              key={p.label}
              style={{
                padding: '14px 26px',
                borderRadius: 999,
                background: 'rgba(16,18,24,0.88)',
                border: `1.5px solid ${lit > 0.1 ? p.col : 'rgba(255,255,255,0.14)'}`,
                boxShadow: lit > 0.1 ? `0 0 34px ${p.col}44` : 'none',
                color: lit > 0.1 ? '#fff' : 'rgba(255,255,255,0.5)',
                fontSize: 18,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{width: 10, height: 10, borderRadius: '50%', background: p.col}} />
              {p.label}
              {p.tag && (
                <span style={{fontFamily: UV_THEME.mono, fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'rgba(255,107,53,0.22)', color: '#ff9f76'}}>
                  {p.tag}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 46, fontFamily: UV_THEME.mono, fontSize: 18, letterSpacing: '0.14em', color: 'rgba(220,226,236,0.72)', textTransform: 'uppercase'}}>
        utility-vision-deck.vercel.app · 2027 Platform Vision
      </div>
    </AbsoluteFill>
  );
};
