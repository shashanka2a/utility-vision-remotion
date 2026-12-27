import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandMark} from '../components/BrandMark';
import {IPhoneFrame} from '../components/DeviceFrames';
import {SmartAsset} from '../components/SmartAsset';
import {StatusChrome} from '../components/StatusChrome';
import {UV_THEME} from '../theme';
import type {LaunchFilmProps} from './LaunchFilm64s';

/** Native 9:16 vertical 30s LinkedIn / Reels / Shorts cut (1080x1920 @ 30fps = 900 frames). */
export const Reels30s: React.FC<LaunchFilmProps> = ({useReferenceImages, siteName, includeAudio}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const phase =
    frame < 120 ? 'intro' :
    frame < 450 ? 'mobile' :
    frame < 615 ? 'saas' :
    frame < 810 ? 'intel' : 'outro';

  const pop = spring({frame: frame % 150, fps, config: {damping: 15, stiffness: 125}});
  const wipePct = interpolate(frame, [720, 770], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: UV_THEME.colors.outerBg, fontFamily: UV_THEME.font}}>
      {includeAudio && <Audio src={staticFile('audio/soundtrack-30s-reels.wav')} volume={1} />}

      {phase !== 'intro' && phase !== 'outro' && (
        <StatusChrome
          top={148}
          side={60}
          badge={phase === 'mobile' ? 'LIVE TODAY' : phase === 'saas' ? '2027 ROADMAP' : 'SIMULATED PREVIEW'}
          tag={phase === 'mobile' ? '01 / FIELD' : phase === 'saas' ? '02 / SaaS' : '03 / INTEL'}
          dotColor={phase === 'mobile' ? UV_THEME.colors.green : phase === 'saas' ? UV_THEME.colors.spatial : UV_THEME.colors.thermal}
        />
      )}

      {phase === 'intro' && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 28, background: 'radial-gradient(ellipse 68% 42% at 50% 48%, rgba(255,107,53,0.22) 0%, #050506 70%)'}}>
          <BrandMark size={112} wordmarkSize={84} useReferenceImages={useReferenceImages} />
          <div style={{fontSize: 64, fontWeight: 600, letterSpacing: '-0.045em', textAlign: 'center', padding: '0 64px'}}>
            Solar ops run<br />in the field.
          </div>
        </AbsoluteFill>
      )}

      {phase === 'mobile' && (
        <AbsoluteFill style={{alignItems: 'center', background: 'radial-gradient(ellipse 90% 60% at 50% 56%, rgba(255,107,53,0.12) 0%, #050506 70%)'}}>
          <div style={{marginTop: 265, textAlign: 'center', padding: '0 64px'}}>
            <div style={{fontFamily: UV_THEME.mono, fontSize: 18, color: UV_THEME.colors.field, letterSpacing: '0.16em'}}>FIELD OPERATIONS · LIVE</div>
            <div style={{fontSize: 66, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.06, marginTop: 12}}>
              Logged on site.<br /><span style={{color: '#ff9c73'}}>Signed in seconds.</span>
            </div>
          </div>
          <div style={{marginTop: 48, transform: `scale(${0.94 + pop * 0.06})`}}>
            <IPhoneFrame width={500} height={1020}>
              <SmartAsset
                asset={frame < 270 ? 'mobileDailyHub' : 'mobileSignedReport'}
                useReferenceImages={useReferenceImages}
                fallback={
                  <div style={{padding: '74px 32px', display: 'grid', gap: 20, color: '#fff'}}>
                    <div style={{background: 'linear-gradient(135deg,#ff7038,#ea531a)', padding: '14px 18px', borderRadius: 16, fontWeight: 700, fontSize: 16}}>{siteName}</div>
                    <div style={{fontSize: 34, fontWeight: 700}}>{frame < 270 ? 'Daily Logs' : 'Signed Daily Report'}</div>
                    <div style={{fontSize: 18, color: '#9ca3af'}}>Replace with your real mobile PNGs inside public/reference/.</div>
                  </div>
                }
              />
            </IPhoneFrame>
          </div>
        </AbsoluteFill>
      )}

      {phase === 'saas' && (
        <AbsoluteFill style={{padding: '280px 68px 0', gap: 24, display: 'flex', flexDirection: 'column', background: 'radial-gradient(ellipse 85% 65% at 50% 45%, rgba(84,159,255,0.14) 0%, #050506 70%)'}}>
          <div style={{textAlign: 'center', marginBottom: 16}}>
            <div style={{fontFamily: UV_THEME.mono, fontSize: 18, color: UV_THEME.colors.spatial, letterSpacing: '0.16em'}}>MULTI-TENANT SaaS</div>
            <div style={{fontSize: 66, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 12}}>Built for every<br /><span style={{color: '#85bcff'}}>solar company.</span></div>
          </div>
          {[
            ['Wick’d', 'LIVE · FIELD + SPATIAL', UV_THEME.colors.field],
            ['Solar EPC', 'TENANT 02 · FIELD + AERIAL', UV_THEME.colors.spatial],
            ['Asset Owner', 'TENANT 03 · FULL SUITE', UV_THEME.colors.aerial],
          ].map(([name, role, col]) => (
            <div key={name} style={{padding: '34px 36px', borderRadius: 28, background: '#12151c', border: `2px solid ${col}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <div style={{fontSize: 30, fontWeight: 700}}>{name}</div>
                <div style={{fontFamily: UV_THEME.mono, fontSize: 14, color: '#9ca3af', marginTop: 6}}>{role}</div>
              </div>
              <div style={{fontFamily: UV_THEME.mono, fontSize: 15, color: col}}>⚿ DB</div>
            </div>
          ))}
        </AbsoluteFill>
      )}

      {phase === 'intel' && (
        <AbsoluteFill>
          <SmartAsset
            asset="satelliteTupelo"
            useReferenceImages={useReferenceImages}
            fallback={<AbsoluteFill style={{background: '#132215'}} />}
          />
          {frame >= 720 && (
            <>
              <AbsoluteFill style={{background: 'rgba(54,12,86,0.78)', clipPath: `inset(0 0 ${100 - wipePct}% 0)`}} />
              <div style={{position: 'absolute', left: 320, top: 680, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,244,180,0.95) 0%, rgba(255,145,48,0.8) 30%, transparent 72%)'}} />
              <div style={{position: 'absolute', left: 260, top: 600, padding: '10px 20px', borderRadius: 999, background: 'rgba(18,8,22,0.94)', border: '1.5px solid #ffb36b', color: '#fff4de', fontSize: 20, fontWeight: 600}}>
                ΔT +18.4°C · Cell hotspot
              </div>
            </>
          )}
          <div style={{position: 'absolute', left: 72, right: 72, bottom: 260}}>
            <div style={{fontSize: 72, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.05}}>
              {frame < 670 ? 'First, see\nthe site.' : frame < 720 ? 'Then, fly it.' : 'Spot what\neyes miss.'}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {phase === 'outro' && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 64px', gap: 36, background: 'radial-gradient(ellipse 68% 42% at 24% 48%, rgba(255,107,53,0.18) 0%, transparent 66%), radial-gradient(ellipse 68% 42% at 76% 52%, rgba(168,85,247,0.16) 0%, transparent 68%), #050506'}}>
          <BrandMark size={86} wordmarkSize={66} useReferenceImages={useReferenceImages} />
          <div style={{fontSize: 76, fontWeight: 600, letterSpacing: '-0.048em', textAlign: 'center', lineHeight: 1.05}}>
            One platform.<br />Field to thermal.
          </div>
          <div style={{fontFamily: UV_THEME.mono, fontSize: 20, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.72)'}}>
            UTILITY-VISION-DECK.VERCEL.APP
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
