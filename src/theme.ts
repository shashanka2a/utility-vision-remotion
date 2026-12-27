import {loadFont} from '@remotion/google-fonts/Inter';

const {fontFamily: interFont} = loadFont('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const UV_THEME = {
  font: interFont,
  mono: '"Cascadia Mono", "SFMono-Regular", Consolas, Menlo, monospace',
  colors: {
    // Exact obsidian palette pulled from utility-vision-deck.vercel.app
    outerBg: '#050506',
    stageBg: '#0a0a0c',
    surface: '#111114',
    card: '#141416',
    cardElevated: '#161619',
    line: 'rgba(255, 255, 255, 0.18)',
    lineSoft: 'rgba(255, 255, 255, 0.09)',
    text: '#ffffff',
    sub: '#b8b9bf',
    muted: '#9ca3af',
    green: '#38d996',

    // Canonical module color map (fixes Slide 4 orange collision from the pitch deck)
    field: '#ff6b35',
    fieldAlt: '#ff6633',
    spatial: '#549fff',
    aerial: '#48e8cb',
    thermal: '#a855f7',
  },
  // Master 64.0s @ 30fps (120 BPM => 15 frames/beat, 60 frames/bar)
  fps: 30,
  timing: {
    coldOpen: {from: 0, duration: 240},          // 0.0 - 8.0s
    fieldMobile: {from: 240, duration: 240},     // 8.0 - 16.0s
    syncAndPortal: {from: 480, duration: 480},   // 16.0 - 32.0s
    multiTenant: {from: 960, duration: 420},     // 32.0 - 46.0s
    satelliteIntel: {from: 1380, duration: 360}, // 46.0 - 58.0s
    outro: {from: 1740, duration: 180},          // 58.0 - 64.0s
  },
} as const;
