import React from 'react';
import { assetUrl } from '../utils/assetUrl';

export function BrandLogo({ dark = false, compact = false }) {
  return (
    <div
      className={
        dark
          ? 'inline-flex items-center rounded-[18px] bg-white px-4 py-2.5 shadow-sm select-none'
          : 'inline-flex items-center select-none'
      }
    >
      <img
        src={assetUrl('/images/whitefiber-logo.png')}
        alt="WhiteFiber — Sustainable Living"
        width={1024}
        height={616}
        className={`w-auto object-contain ${compact ? 'h-12 sm:h-14' : 'h-16'}`}
      />
    </div>
  );
}
