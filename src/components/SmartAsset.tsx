import React from 'react';
import {Img, staticFile} from 'remotion';
import {REFERENCE_ASSETS, type ReferenceAssetKey} from '../assetsManifest';

type Props = {
  asset: ReferenceAssetKey;
  useReferenceImages: boolean;
  fit?: 'cover' | 'contain';
  style?: React.CSSProperties;
  fallback: React.ReactNode;
};

/**
 * Renders the authentic dropped-in screenshot from `public/reference/` when enabled & present,
 * otherwise cleanly renders the matching dark-mode React fallback UI.
 */
export const SmartAsset: React.FC<Props> = ({
  asset,
  useReferenceImages,
  fit = 'cover',
  style,
  fallback,
}) => {
  const entry = REFERENCE_ASSETS[asset];
  if (useReferenceImages && entry.present) {
    return (
      <Img
        src={staticFile(entry.file)}
        style={{width: '100%', height: '100%', objectFit: fit, display: 'block', ...style}}
      />
    );
  }
  return <>{fallback}</>;
};
