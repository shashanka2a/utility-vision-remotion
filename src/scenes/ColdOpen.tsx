import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandMark} from '../components/BrandMark';
import {SmartAsset} from '../components/SmartAsset';
import {UV_THEME} from '../theme';

type Props = {useReferenceImages: boolean};

export const ColdOpen: React.FC<Props> = ({useReferenceImages}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, 140], [1, 1.09], {extrapolateRight: 'clamp'});
  const heroOut = interpolate(frame, [108, 126], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const l1 = interpolate(frame, [14, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const l2 = interpolate(frame, [24, 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

  const bridgeIn = interpolate(frame, [118, 134], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bridgeOut = interpolate(frame, [170, 182], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const logoPop = spring({frame: Math.max(0, frame - 180), fps, config: {damping: 14, stiffness: 130}});
  const logoOp = interpolate(frame, [178, 188], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const haloP = interpolate(frame, [180, 228], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: UV_THEME.colors.outerBg, fontFamily: UV_THEME.font}}>
      {/* Hero solar background (uses real hero-solar-sunset.png when dropped in) */}
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '72% 45%', opacity: heroOut}}>
        <SmartAsset
          asset="heroSolarSunset"
          useReferenceImages={useReferenceImages}
          fallback={
            <AbsoluteFill
              style={{
                background:
                  'radial-gradient(ellipse 52% 42% at 86% 30%, rgba(255,152,70,0.68) 0%, rgba(255,94,34,0.22) 34%, rgba(5,5,6,0) 70%), linear-gradient(180deg, #06070c 0%, #090a10 50%, #050506 100%)',
              }}
            >
              <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
                {Array.from({length: 48}).map((_, i) => {
                  const u = i / 47;
                  const x1 = 540 + u * 2100;
                  const x0 = 1650 + (x1 - 1650) * 0.065;
                  const glow = Math.exp(-Math.pow((u - 0.48) / 0.28, 2));
                  return (
                    <line
                      key={i}
                      x1={x0}
                      y1={350}
                      x2={x1}
                      y2={1080}
                      stroke={`rgba(255, ${Math.round(90 + glow * 85)}, ${Math.round(45 + glow * 45)}, ${0.14 + glow * 0.56})`}
                      strokeWidth={2 + u * 2.5}
                    />
                  );
                })}
              </svg>
            </AbsoluteFill>
          }
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(90deg, rgba(5,5,6,0.95) 0%, rgba(5,5,6,0.74) 44%, rgba(5,5,6,0.08) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Hero text */}
      <div style={{position: 'absolute', left: 112, top: 410, opacity: heroOut}}>
        <div style={{fontSize: 86, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.05, color: '#fff', opacity: l1, transform: `translateY(${(1 - l1) * 32}px)`}}>
          Solar ops run
        </div>
        <div style={{fontSize: 86, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.05, color: '#fff', opacity: l2, transform: `translateY(${(1 - l2) * 32}px)`}}>
          in the field.
        </div>
        <div style={{marginTop: 24, fontSize: 28, color: 'rgba(235,239,246,0.78)', opacity: l2}}>
          Field crews. Safety logs. Live site visibility.
        </div>
      </div>

      {/* Bridge */}
      <AbsoluteFill
        style={{
          backgroundColor: UV_THEME.colors.outerBg,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: bridgeIn * bridgeOut,
        }}
      >
        <div style={{fontSize: 74, fontWeight: 600, letterSpacing: '-0.045em', color: '#f4f6fa'}}>
          Until now, <span style={{color: 'rgba(166,173,185,0.68)'}}>everything lived apart.</span>
        </div>
      </AbsoluteFill>

      {/* Solid obsidian brand lock */}
      <AbsoluteFill
        style={{
          backgroundColor: UV_THEME.colors.outerBg,
          backgroundImage: 'radial-gradient(ellipse 56% 58% at 50% 48%, rgba(255,107,53,0.18) 0%, rgba(5,5,6,0) 70%)',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 28,
          opacity: logoOp,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 340,
            height: 340,
            borderRadius: '50%',
            border: '1px solid rgba(255,107,53,0.42)',
            transform: `scale(${0.55 + haloP * 1.4})`,
            opacity: (1 - haloP) * 0.9,
          }}
        />
        <div style={{transform: `scale(${0.86 + logoPop * 0.14})`}}>
          <BrandMark size={94} wordmarkSize={78} useReferenceImages={useReferenceImages} />
        </div>
        <div style={{fontFamily: UV_THEME.mono, fontSize: 18, letterSpacing: '0.26em', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase'}}>
          The SaaS platform for solar operations
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
