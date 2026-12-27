import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {LaptopFrame} from '../components/DeviceFrames';
import {SmartAsset} from '../components/SmartAsset';
import {StatusChrome} from '../components/StatusChrome';
import {UV_THEME} from '../theme';

type Props = {useReferenceImages: boolean; siteName: string};

export const SyncDashboardPortal: React.FC<Props> = ({useReferenceImages, siteName}) => {
  const frame = useCurrentFrame(); // 0..480 (16.0 - 32.0s)
  const {fps} = useVideoConfig();

  const isPortal = frame >= 240;
  const dashIn = spring({frame, fps, config: {damping: 16, stiffness: 110}});
  const dashOut = interpolate(frame, [224, 244], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const portIn = spring({frame: Math.max(0, frame - 236), fps, config: {damping: 16, stiffness: 110}});

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 75% 75% at 50% 54%, rgba(84,159,255,0.09) 0%, #090a0e 55%, #050506 100%)',
        fontFamily: UV_THEME.font,
      }}
    >
      <StatusChrome
        badge="LIVE TODAY"
        tag={isPortal ? '01 / CLIENT PORTAL' : '01 / DASHBOARD'}
        dotColor={UV_THEME.colors.green}
      />

      {/* DASHBOARD HALF */}
      <AbsoluteFill style={{opacity: dashOut, alignItems: 'center'}}>
        <div style={{marginTop: 128, textAlign: 'center'}}>
          <div style={{fontFamily: UV_THEME.mono, fontSize: 15, letterSpacing: '0.16em', color: UV_THEME.colors.spatial, textTransform: 'uppercase'}}>
            Operations Dashboard · Live Sync
          </div>
          <div style={{fontSize: 60, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 10}}>
            Every crew. Every acre. <span style={{color: '#85bcff'}}>Synced in real time.</span>
          </div>
        </div>
        <div style={{marginTop: 34, transform: `translateY(${(1 - dashIn) * 44}px) scale(${0.94 + dashIn * 0.06})`}}>
          <LaptopFrame width={1080} height={660}>
            <SmartAsset
              asset="dashboardActivity"
              useReferenceImages={useReferenceImages}
              fallback={
                <div style={{padding: 32, height: '100%', background: '#0e1016', display: 'flex', flexDirection: 'column', gap: 18}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div>
                      <div style={{fontSize: 24, fontWeight: 600}}>Operations Activity</div>
                      <div style={{fontSize: 13, color: '#8791a3'}}>{siteName} · Sample workflow view</div>
                    </div>
                    <div style={{fontFamily: UV_THEME.mono, fontSize: 11, padding: '6px 12px', borderRadius: 999, background: 'rgba(84,159,255,0.16)', color: '#8ec1ff'}}>● LIVE SYNC</div>
                  </div>
                  {[
                    {dot: UV_THEME.colors.field, msg: 'Crew A logged daily production · Block J', meta: '16:40 · MOBILE'},
                    {dot: UV_THEME.colors.spatial, msg: 'Chemical compliance log verified', meta: '16:41 · FIELD'},
                    {dot: UV_THEME.colors.green, msg: 'Signed Daily Report PDF published', meta: '16:42 · SIGNED'},
                  ].map((r, i) => (
                    <div key={r.msg} style={{display: 'flex', justifyContent: 'space-between', padding: '18px 20px', borderRadius: 14, background: '#171b25', border: '1px solid rgba(255,255,255,0.07)', opacity: interpolate(frame, [28 + i * 16, 44 + i * 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 16}}>
                        <span style={{width: 10, height: 10, borderRadius: '50%', background: r.dot}} />
                        {r.msg}
                      </div>
                      <div style={{fontFamily: UV_THEME.mono, fontSize: 12, color: '#8791a3'}}>{r.meta}</div>
                    </div>
                  ))}
                </div>
              }
            />
          </LaptopFrame>
        </div>
      </AbsoluteFill>

      {/* CLIENT PORTAL HALF */}
      {isPortal && (
        <AbsoluteFill style={{alignItems: 'center'}}>
          <div style={{marginTop: 128, textAlign: 'center'}}>
            <div style={{fontFamily: UV_THEME.mono, fontSize: 15, letterSpacing: '0.16em', color: UV_THEME.colors.aerial, textTransform: 'uppercase'}}>
              Client Portal · Shared Visibility
            </div>
            <div style={{fontSize: 60, fontWeight: 600, letterSpacing: '-0.045em', marginTop: 10}}>
              Clients see progress. <span style={{color: '#7ff0db'}}>Without the chasing.</span>
            </div>
          </div>
          <div style={{marginTop: 34, transform: `translateY(${(1 - portIn) * 44}px) scale(${0.95 + portIn * 0.05})`}}>
            <LaptopFrame width={1080} height={660}>
              <SmartAsset
                asset="portalOverview"
                useReferenceImages={useReferenceImages}
                fallback={
                  <div style={{padding: 32, height: '100%', background: '#0e1116', display: 'flex', flexDirection: 'column', gap: 18}}>
                    <div style={{height: 210, borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(135deg,#1e3b5c 0%,#14261c 58%,#0d1218 100%)', border: '1px solid rgba(255,255,255,0.12)'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: UV_THEME.mono, fontSize: 12}}>
                        <span>WICK’D ENVIRONMENTAL</span>
                        <span style={{color: '#5ef0b5'}}>● ON SCHEDULE</span>
                      </div>
                      <div style={{fontSize: 28, fontWeight: 700}}>{siteName}</div>
                    </div>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, flex: 1}}>
                      <div style={{background: '#151921', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.08)', display: 'grid', gap: 10}}>
                        <div style={{fontFamily: UV_THEME.mono, fontSize: 11, color: UV_THEME.colors.aerial}}>MAINTENANCE &amp; SCHEDULE</div>
                        <div>Last Mowing · COMPLETED</div>
                        <div>Last Spraying · VERIFIED</div>
                        <div>Next Wicking · SCHEDULED</div>
                      </div>
                      <div style={{background: '#151921', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.08)', display: 'grid', gap: 10}}>
                        <div style={{fontFamily: UV_THEME.mono, fontSize: 11, color: '#9ca3af'}}>PUBLISHED DOCS</div>
                        <div>Daily Field Report · PDF</div>
                        <div>GPS Photo Gallery · VIEW</div>
                        <div>Chemical Compliance · SIGNED</div>
                      </div>
                    </div>
                  </div>
                }
              />
            </LaptopFrame>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
