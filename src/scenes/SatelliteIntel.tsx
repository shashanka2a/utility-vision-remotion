import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {SmartAsset} from '../components/SmartAsset';
import {StatusChrome} from '../components/StatusChrome';
import {UV_THEME} from '../theme';

type Props = {useReferenceImages: boolean; siteName: string};

const BLOCKS = [
  {id: 'Q · 31 ac', x: 196, y: 114, w: 482, h: 126},
  {id: 'P · 18 ac', x: 196, y: 266, w: 482, h: 90},
  {id: 'J · 32 ac', x: 196, y: 384, w: 532, h: 176},
  {id: 'I · 31 ac', x: 196, y: 588, w: 446, h: 160},
  {id: 'K · 9 ac',  x: 846, y: 294, w: 192, h: 170},
  {id: 'M · 21 ac', x: 868, y: 496, w: 478, h: 196},
  {id: 'N · 16 ac', x: 1388, y: 286, w: 348, h: 186},
];

export const SatelliteIntel: React.FC<Props> = ({useReferenceImages, siteName}) => {
  const frame = useCurrentFrame(); // 0..360 (46.0 - 58.0s @ 30fps)
  const phase = frame < 120 ? 'spatial' : frame < 240 ? 'aerial' : 'thermal';
  const wipePct = interpolate(frame, [240, 286], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const droneP = interpolate(frame, [120, 232], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lockA = interpolate(frame, [298, 310], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const meta =
    phase === 'spatial'
      ? {tag: '03 / SPATIAL', col: UV_THEME.colors.spatial, title: 'First, see the site.', sub: 'Boundaries, inverters, and block progress on one map.'}
      : phase === 'aerial'
        ? {tag: '03 / AERIAL', col: UV_THEME.colors.aerial, title: 'Then, fly it.', sub: 'Autonomous drone imagery to flag overgrowth early.'}
        : {tag: '03 / THERMAL', col: UV_THEME.colors.thermal, title: 'Spot what eyes miss.', sub: 'Pinpoint panel hotspots by exact block location.'};

  return (
    <AbsoluteFill style={{background: '#0a0f0c', fontFamily: UV_THEME.font}}>
      <StatusChrome badge="SIMULATED PREVIEW" tag={meta.tag} dotColor={meta.col} />

      {/* Natural orthomosaic base (drops in real satellite-tupelo.png if present!) */}
      <SmartAsset
        asset="satelliteTupelo"
        useReferenceImages={useReferenceImages}
        fallback={<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 75% at 50% 50%, #1c311f 0%, #0d1710 100%)'}} />}
      />

      {/* Block vectors + Drone path */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {BLOCKS.map((b, i) => {
          const strokeCol = phase === 'spatial' ? UV_THEME.colors.spatial : phase === 'aerial' ? UV_THEME.colors.aerial : UV_THEME.colors.thermal;
          const op = phase === 'spatial' ? interpolate(frame, [i * 6, i * 6 + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0.72;
          return (
            <g key={b.id} opacity={op}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={phase === 'thermal' ? '#2c1147' : '#101d2f'} fillOpacity={0.86} stroke={strokeCol} strokeWidth={phase === 'spatial' ? 3 : 1.8} />
              {phase === 'spatial' && (
                <>
                  <rect x={b.x + 16} y={b.y + 16} width={12} height={12} fill="#facc15" />
                  <text x={b.x + b.w / 2} y={b.y + b.h / 2} fill="#dcecff" fontSize={18} fontWeight={600} textAnchor="middle" dominantBaseline="middle">{b.id}</text>
                </>
              )}
            </g>
          );
        })}

        {phase === 'aerial' && (
          <>
            <polyline
              points="232,148 652,148 652,208 232,208 232,312 652,312 652,428 232,428 232,514 748,514 960,380 1280,580 1640,380"
              fill="none"
              stroke={UV_THEME.colors.aerial}
              strokeWidth={3.5}
              strokeDasharray="10 10"
              strokeOpacity={0.65}
            />
            <circle cx={232 + droneP * 1380} cy={180 + Math.sin(droneP * Math.PI * 5) * 140 + droneP * 200} r={44} fill="rgba(72,232,203,0.18)" stroke={UV_THEME.colors.aerial} strokeWidth={2.5} />
          </>
        )}
      </svg>

      {/* Ironbow thermal wipe overlay */}
      {phase === 'thermal' && (
        <>
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(28,8,56,0.78) 0%, rgba(74,18,112,0.68) 100%)',
              clipPath: `inset(0 0 ${100 - wipePct}% 0)`,
            }}
          />
          {wipePct > 1 && wipePct < 99 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: `${wipePct}%`, height: 4, background: '#fff', boxShadow: '0 0 36px 12px rgba(255,140,70,0.65)'}} />
          )}
          <div style={{position: 'absolute', left: 486 - 110, top: 468 - 110, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,244,180,0.95) 0%, rgba(255,145,48,0.82) 26%, rgba(218,56,88,0.45) 54%, transparent 78%)', opacity: lockA}} />
          <div style={{position: 'absolute', left: 486 + 70, top: 468 - 88, padding: '8px 16px', borderRadius: 999, background: 'rgba(18,8,22,0.94)', border: '1.5px solid #ffb36b', color: '#fff4de', fontSize: 16, fontWeight: 600, opacity: lockA}}>
            ● ΔT +18.4°C · Cell hotspot
          </div>
        </>
      )}

      {/* Bottom caption */}
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,5,6,0.88) 0%, transparent 40%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 88, bottom: 112}}>
        <div style={{fontFamily: UV_THEME.mono, fontSize: 15, letterSpacing: '0.16em', color: meta.col, textTransform: 'uppercase'}}>{meta.tag.slice(5)} · PREVIEW</div>
        <div style={{fontSize: 72, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 8}}>{meta.title}</div>
        <div style={{fontSize: 24, color: 'rgba(235,239,246,0.82)', marginTop: 10}}>{meta.sub}</div>
      </div>
      <div style={{position: 'absolute', left: 88, bottom: 52, fontFamily: UV_THEME.mono, fontSize: 13.5, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.68)'}}>
        {siteName.toUpperCase()} · SIMULATED PREVIEW
      </div>
    </AbsoluteFill>
  );
};
