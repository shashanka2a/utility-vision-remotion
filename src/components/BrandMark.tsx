import React from 'react';
import {Img, staticFile} from 'remotion';
import {REFERENCE_ASSETS} from '../assetsManifest';
import {UV_THEME} from '../theme';

type Props = {
  size?: number;
  showWordmark?: boolean;
  wordmarkSize?: number;
  useReferenceImages?: boolean;
};

export const BrandMark: React.FC<Props> = ({
  size = 84,
  showWordmark = true,
  wordmarkSize = 68,
  useReferenceImages = true,
}) => {
  const logoEntry = REFERENCE_ASSETS.uvLogo;

  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.28}}>
      {useReferenceImages && logoEntry.present ? (
        <Img
          src={staticFile(logoEntry.file)}
          style={{width: size, height: size, objectFit: 'contain'}}
        />
      ) : (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: size * 0.26,
            background: 'linear-gradient(145deg, #ff7a45 0%, #f0561f 100%)',
            boxShadow: '0 14px 48px rgba(255,107,53,0.38), inset 0 1px 0 rgba(255,255,255,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 64 64" fill="none">
            <path d="M12 20L32 34L52 20C50.5 34 43 44 32 48C21 44 13.5 34 12 20Z" fill="#fff" />
          </svg>
        </div>
      )}
      {showWordmark && (
        <div
          style={{
            fontFamily: UV_THEME.font,
            fontSize: wordmarkSize,
            fontWeight: 700,
            letterSpacing: '-0.045em',
            color: '#fff',
          }}
        >
          Utility<span style={{color: UV_THEME.colors.field}}>Vision</span>
        </div>
      )}
    </div>
  );
};
