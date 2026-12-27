import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {IPhoneFrame} from '../components/DeviceFrames';
import {SmartAsset} from '../components/SmartAsset';
import {StatusChrome} from '../components/StatusChrome';
import type {ReferenceAssetKey} from '../assetsManifest';
import {UV_THEME} from '../theme';

type Props = {useReferenceImages: boolean; siteName: string};

const SCREENS: Array<{key: ReferenceAssetKey; title: string; label: string; from: number; to: number}> = [
  {key: 'mobileDailyHub', title: 'Daily Logs', label: 'Current Project', from: 0, to: 52},
  {key: 'mobileJsa', title: 'Job Safety Analysis', label: 'Compliance · Step 1', from: 50, to: 102},
  {key: 'mobileChemical', title: 'Chemical Log', label: 'Compliance · Step 2', from: 100, to: 148},
  {key: 'mobileMetrics', title: 'Daily Metrics', label: 'Production · Live', from: 146, to: 192},
  {key: 'mobileSignedReport', title: 'Signed Daily Report', label: 'Export Ready', from: 190, to: 245},
];

export const FieldMobile: React.FC<Props> = ({useReferenceImages, siteName}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 15, stiffness: 120}});
  const line2 = interpolate(frame, [96, 118], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const active = SCREENS.find((s) => frame >= s.from && frame < s.to) ?? SCREENS[SCREENS.length - 1];
  const sigOffset = interpolate(frame, [196, 218], [320, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 75% 75% at 62% 52%, rgba(255,107,53,0.10) 0%, #090a0e 52%, #050506 100%)',
        fontFamily: UV_THEME.font,
      }}
    >
      <StatusChrome badge="LIVE TODAY" tag="01 / FIELD APP" dotColor={UV_THEME.colors.green} />

      <div style={{position: 'absolute', left: 112, top: 390, width: 680}}>
        <div style={{fontFamily: UV_THEME.mono, fontSize: 16, letterSpacing: '0.16em', color: UV_THEME.colors.field, textTransform: 'uppercase', marginBottom: 18}}>
          Field Operations · Mobile App
        </div>
        <div style={{fontSize: 76, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.04, color: '#fff'}}>
          Logged on site.
        </div>
        <div style={{fontSize: 76, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.04, color: '#ff9c73', opacity: line2, transform: `translateY(${(1 - line2) * 26}px)`}}>
          Signed in seconds.
        </div>
        <p style={{marginTop: 22, fontSize: 26, lineHeight: 1.42, color: UV_THEME.colors.sub, maxWidth: 560}}>
          Daily logs, safety reviews, chemical tracking, and signed PDFs — built for real field crews.
        </p>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 250,
          top: 108,
          perspective: 1600,
          transform: `translateX(${(1 - enter) * 140}px) scale(${0.94 + enter * 0.06})`,
        }}
      >
        <IPhoneFrame style={{transform: 'rotateY(-6deg) rotateX(3deg)'}}>
          <SmartAsset
            asset={active.key}
            useReferenceImages={useReferenceImages}
            fit="cover"
            fallback={
              <div style={{padding: '64px 22px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 14, color: '#fff'}}>
                <div style={{fontFamily: UV_THEME.mono, fontSize: 11, letterSpacing: '0.14em', color: UV_THEME.colors.field, textTransform: 'uppercase'}}>{active.label}</div>
                <div style={{background: 'linear-gradient(135deg,#ff7038,#ea531a)', borderRadius: 14, padding: '11px 14px', fontSize: 13, fontWeight: 700}}>{siteName}</div>
                <div style={{fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em'}}>{active.title}</div>
                {active.key === 'mobileDailyHub' && (
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 8}}>
                    {['Notes', 'Chemicals', 'Metrics', 'Survey', 'Equip', 'Photos', 'Incidents', 'Job Safety', 'Observe'].map((t) => (
                      <div key={t} style={{background: t === 'Job Safety' ? 'rgba(255,107,53,0.18)' : '#1a1d26', border: `1px solid ${t === 'Job Safety' ? '#ff6b35' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, padding: '20px 6px', textAlign: 'center', fontSize: 12, fontWeight: 600}}>
                        {t}
                      </div>
                    ))}
                  </div>
                )}
                {active.key === 'mobileSignedReport' && (
                  <div style={{marginTop: 'auto', marginBottom: 32, background: '#171a22', borderRadius: 18, padding: 18, border: '1px solid rgba(255,255,255,0.12)'}}>
                    <div style={{fontFamily: UV_THEME.mono, fontSize: 11, color: '#9ca3af', marginBottom: 8}}>SUPERVISOR SIGNATURE</div>
                    <svg width="240" height="58" viewBox="0 0 240 58" fill="none">
                      <path d="M12 42 C24 14,38 14,42 40 C48 44,58 24,68 34 C76 42,84 18,96 36 C106 44,120 26,134 32 C148 38,170 28,226 30" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={sigOffset} />
                    </svg>
                    <div style={{display: 'inline-block', marginTop: 8, padding: '7px 14px', borderRadius: 999, background: 'rgba(56,217,150,0.18)', border: '1px solid rgba(56,217,150,0.55)', color: '#5ef0b5', fontFamily: UV_THEME.mono, fontSize: 12, fontWeight: 700}}>
                      ✓ SIGNED · 16:42
                    </div>
                  </div>
                )}
                {active.key !== 'mobileDailyHub' && active.key !== 'mobileSignedReport' && (
                  <div style={{background: '#171a22', borderRadius: 18, padding: 18, border: '1px solid rgba(255,255,255,0.09)', display: 'grid', gap: 14, fontSize: 14}}>
                    <div>✓ Sample field entry synced</div>
                    <div>✓ GPS &amp; timestamp attached</div>
                    <div>✓ Ready for daily report PDF</div>
                  </div>
                )}
              </div>
            }
          />
        </IPhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
