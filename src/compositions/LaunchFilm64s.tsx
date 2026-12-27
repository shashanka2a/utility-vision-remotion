import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {ColdOpen} from '../scenes/ColdOpen';
import {FieldMobile} from '../scenes/FieldMobile';
import {SyncDashboardPortal} from '../scenes/SyncDashboardPortal';
import {MultiTenantSaaS} from '../scenes/MultiTenantSaaS';
import {SatelliteIntel} from '../scenes/SatelliteIntel';
import {OutroResolve} from '../scenes/OutroResolve';
import {UV_THEME} from '../theme';

export type LaunchFilmProps = {
  useReferenceImages: boolean;
  siteName: string;
  includeAudio: boolean;
};

export const LaunchFilm64s: React.FC<LaunchFilmProps> = ({
  useReferenceImages,
  siteName,
  includeAudio,
}) => {
  const {timing} = UV_THEME;
  return (
    <AbsoluteFill style={{backgroundColor: UV_THEME.colors.outerBg}}>
      {includeAudio && <Audio src={staticFile('audio/soundtrack-64s.wav')} volume={1} />}

      <Sequence from={timing.coldOpen.from} durationInFrames={timing.coldOpen.duration} name="Act 0 · Cold Open">
        <ColdOpen useReferenceImages={useReferenceImages} />
      </Sequence>

      <Sequence from={timing.fieldMobile.from} durationInFrames={timing.fieldMobile.duration} name="Act 1A · Mobile App">
        <FieldMobile useReferenceImages={useReferenceImages} siteName={siteName} />
      </Sequence>

      <Sequence from={timing.syncAndPortal.from} durationInFrames={timing.syncAndPortal.duration} name="Act 1B · Dashboard & Portal">
        <SyncDashboardPortal useReferenceImages={useReferenceImages} siteName={siteName} />
      </Sequence>

      <Sequence from={timing.multiTenant.from} durationInFrames={timing.multiTenant.duration} name="Act 2 · Multi-Tenant SaaS">
        <MultiTenantSaaS />
      </Sequence>

      <Sequence from={timing.satelliteIntel.from} durationInFrames={timing.satelliteIntel.duration} name="Act 3 · Spatial / Aerial / Thermal">
        <SatelliteIntel useReferenceImages={useReferenceImages} siteName={siteName} />
      </Sequence>

      <Sequence from={timing.outro.from} durationInFrames={timing.outro.duration} name="Act 4 · Outro Resolve">
        <OutroResolve useReferenceImages={useReferenceImages} />
      </Sequence>
    </AbsoluteFill>
  );
};
