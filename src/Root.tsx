import React from 'react';
import {Composition} from 'remotion';
import {z} from 'zod';
import {LaunchFilm64s} from './compositions/LaunchFilm64s';
import {Reels30s} from './compositions/Reels30s';

export const launchFilmSchema = z.object({
  useReferenceImages: z.boolean().describe('Render real PNG/SVG files from public/reference/ once flagged present in assetsManifest.ts'),
  siteName: z.string().describe('Unified flagship solar site name shown across scenes'),
  includeAudio: z.boolean().describe('Include synced 120 BPM soundtrack'),
});

const defaultProps = {
  useReferenceImages: true,
  siteName: 'Sunridge Solar — Phase II',
  includeAudio: true,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LaunchFilm64s"
        component={LaunchFilm64s}
        durationInFrames={1920}
        fps={30}
        width={1920}
        height={1080}
        schema={launchFilmSchema}
        defaultProps={defaultProps}
      />
      <Composition
        id="Reels30s"
        component={Reels30s}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        schema={launchFilmSchema}
        defaultProps={defaultProps}
      />
    </>
  );
};
