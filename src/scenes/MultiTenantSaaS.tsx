import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandMark} from '../components/BrandMark';
import {StatusChrome} from '../components/StatusChrome';
import {UV_THEME} from '../theme';

const TENANTS = [
  {code: 'W', name: 'Wick’d', role: 'LIVE ANCHOR · O&M', col: UV_THEME.colors.field, chips: ['Field Ops', 'Spatial'], xOffset: -540},
  {code: 'E', name: 'Solar EPC', role: 'TENANT 02 · CONSTRUCTION', col: UV_THEME.colors.spatial, chips: ['Field Ops', 'Aerial'], xOffset: 0},
  {code: 'A', name: 'Asset Owner', role: 'TENANT 03 · PORTFOLIO', col: UV_THEME.colors.aerial, chips: ['Field Ops', 'Spatial', 'Thermal'], xOffset: 540},
];

export const MultiTenantSaaS: React.FC = () => {
  const frame = useCurrentFrame(); // 0..420 (32.0 - 46.0s)
  const {fps} = useVideoConfig();

  const splitP = spring({frame: Math.max(0, frame - 36), fps, config: {damping: 14, stiffness: 120}});
  const adminMode = frame >= 186;
  const adminIn = spring({frame: Math.max(0, frame - 186), fps, config: {damping: 15, stiffness: 120}});
  const cardsDim = interpolate(frame, [172, 194], [1, 0.08], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 35%, rgba(84,159,255,0.10) 0%, #090a0e 55%, #050506 100%)',
        fontFamily: UV_THEME.font,
      }}
    >
      <StatusChrome
        badge="2027 ROADMAP"
        tag={adminMode ? '02 / SUPER ADMIN' : '02 / MULTI-TENANT SaaS'}
        dotColor={UV_THEME.colors.spatial}
      />

      <div style={{position: 'absolute', top: 124, left: 0, right: 0, textAlign: 'center', opacity: cardsDim}}>
        <div style={{fontFamily: UV_THEME.mono, fontSize: 15, letterSpacing: '0.16em', color: '#9dc4ff', textTransform: 'uppercase'}}>
          Multi-Tenant SaaS Architecture
        </div>
        <div style={{fontSize: 72, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 12}}>
          {frame < 42 ? 'Proven at Wick’d.' : 'Built for every solar company.'}
        </div>
      </div>

      {/* Super Admin root pill */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 332,
          marginLeft: -220,
          width: 440,
          height: 98,
          borderRadius: 22,
          background: 'rgba(17,20,27,0.92)',
          border: '1px solid rgba(255,255,255,0.22)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: cardsDim,
        }}
      >
        <BrandMark size={48} showWordmark={false} />
        <div>
          <div style={{fontSize: 24, fontWeight: 700}}>Utility Vision</div>
          <div style={{fontFamily: UV_THEME.mono, fontSize: 12, color: '#ff9c73'}}>SHARED CORE · SUPER ADMIN</div>
        </div>
      </div>

      {/* 3 isolated tenants */}
      {TENANTS.map((t, i) => (
        <div
          key={t.name}
          style={{
            position: 'absolute',
            left: 730,
            top: 526,
            width: 460,
            height: 300,
            borderRadius: 26,
            padding: 30,
            background: '#12151c',
            border: `1.5px solid ${t.col}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateX(${t.xOffset * splitP}px)`,
            opacity: (i === 0 ? 1 : interpolate(frame, [38 + i * 6, 52 + i * 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * cardsDim,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 54, height: 54, borderRadius: 15, background: t.col, color: '#050506', fontWeight: 800, fontSize: 22, display: 'grid', placeItems: 'center'}}>{t.code}</div>
            <div>
              <div style={{fontSize: 26, fontWeight: 600}}>{t.name}</div>
              <div style={{fontFamily: UV_THEME.mono, fontSize: 12, color: '#9ca3af', marginTop: 4}}>{t.role}</div>
            </div>
          </div>
          <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
            {t.chips.map((c) => (
              <span key={c} style={{padding: '6px 14px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)', fontSize: 13, fontWeight: 600}}>{c}</span>
            ))}
          </div>
          <div style={{fontFamily: UV_THEME.mono, fontSize: 13, color: '#9ca3af', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.09)'}}>
            ⚿ Isolated DB &amp; media
          </div>
        </div>
      ))}

      {/* Super Admin toggle console */}
      {adminMode && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              width: 840,
              borderRadius: 30,
              padding: '40px 44px',
              background: 'rgba(15,17,23,0.95)',
              border: '1px solid rgba(255,255,255,0.22)',
              boxShadow: '0 54px 140px rgba(0,0,0,0.92)',
              transform: `scale(${0.9 + adminIn * 0.1}) translateY(${(1 - adminIn) * 32 - 36}px)`,
            }}
          >
            <div style={{fontFamily: UV_THEME.mono, fontSize: 13, color: '#ff9e74', letterSpacing: '0.14em'}}>PROPOSED PLATFORM CONTROLS</div>
            <div style={{fontSize: 38, fontWeight: 700, marginTop: 6, marginBottom: 24}}>Super Admin</div>
            {[
              {lbl: 'Modular Subscriptions', sub: 'Activate Field, Spatial, Aerial, or Thermal per tenant', col: UV_THEME.colors.field, at: 210},
              {lbl: 'Role & Client Permissions', sub: 'Control visibility rules and approval workflows', col: UV_THEME.colors.spatial, at: 255},
              {lbl: 'Isolated Tenant Workspaces', sub: 'Private database & media per company', col: UV_THEME.colors.aerial, at: 300},
            ].map((row) => {
              const on = interpolate(frame, [row.at, row.at + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <div key={row.lbl} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.09)'}}>
                  <div>
                    <div style={{fontSize: 23, fontWeight: 600}}>{row.lbl}</div>
                    <div style={{fontSize: 15, color: '#9ca3af', marginTop: 4}}>{row.sub}</div>
                  </div>
                  <div style={{width: 68, height: 36, borderRadius: 999, background: on > 0.3 ? row.col : '#232732', position: 'relative'}}>
                    <div style={{position: 'absolute', top: 4, left: 4 + on * 32, width: 28, height: 28, borderRadius: '50%', background: '#fff'}} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 18, fontSize: 54, fontWeight: 600, letterSpacing: '-0.04em'}}>
            One codebase. <span style={{color: '#8ec1ff'}}>Every workspace private.</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
