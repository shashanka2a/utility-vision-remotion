import React from 'react';

export const IPhoneFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({children, width = 416, height = 864, style}) => (
  <div
    style={{
      width,
      height,
      borderRadius: width * 0.154,
      padding: width * 0.036,
      background: 'linear-gradient(155deg, #3c3e45 0%, #1c1d21 38%, #0d0e11 72%, #2b2d34 100%)',
      boxShadow:
        '0 52px 120px rgba(0,0,0,0.82), 0 0 90px rgba(255,107,53,0.14), inset 0 0 0 1px rgba(255,255,255,0.16)',
      position: 'relative',
      ...style,
    }}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: width * 0.12,
        background: '#0e1015',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          width: width * 0.28,
          height: 30,
          borderRadius: 999,
          background: '#020203',
          zIndex: 20,
        }}
      />
      {children}
    </div>
  </div>
);

export const LaptopFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({children, width = 1040, height = 650, style}) => (
  <div style={{width, ...style}}>
    <div
      style={{
        width: width * 0.945,
        height: height - 18,
        margin: '0 auto',
        borderRadius: '26px 26px 12px 12px',
        padding: 15,
        background: 'linear-gradient(155deg, #323640 0%, #15171d 60%, #242831 100%)',
        boxShadow: '0 46px 120px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.15)',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 14,
          overflow: 'hidden',
          background: '#0c0e13',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {children}
      </div>
    </div>
    <div
      style={{
        width,
        height: 18,
        marginTop: -1,
        borderRadius: '3px 3px 16px 16px',
        background: 'linear-gradient(180deg, #434853 0%, #22252c 55%, #111318 100%)',
      }}
    />
  </div>
);
