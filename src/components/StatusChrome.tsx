import React from 'react';
import {UV_THEME} from '../theme';

export const StatusChrome: React.FC<{
  badge: string;
  tag: string;
  dotColor: string;
  opacity?: number;
  top?: number;
  side?: number;
}> = ({badge, tag, dotColor, opacity = 1, top = 44, side = 64}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: side,
      right: side,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      opacity,
      zIndex: 40,
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        borderRadius: 999,
        background: 'rgba(10,12,16,0.74)',
        border: '1px solid rgba(255,255,255,0.14)',
        fontFamily: UV_THEME.mono,
        fontSize: 15,
        letterSpacing: '0.12em',
        color: '#eef1f6',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: dotColor,
          boxShadow: `0 0 12px ${dotColor}`,
        }}
      />
      {badge}
    </div>
    <div
      style={{
        padding: '10px 18px',
        borderRadius: 999,
        background: 'rgba(10,12,16,0.64)',
        border: '1px solid rgba(255,255,255,0.10)',
        fontFamily: UV_THEME.mono,
        fontSize: 15,
        letterSpacing: '0.14em',
        color: 'rgba(255,255,255,0.68)',
      }}
    >
      {tag}
    </div>
  </div>
);
