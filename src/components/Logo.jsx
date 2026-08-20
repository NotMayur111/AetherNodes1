import React from 'react';
import { Image } from '@/components/ui/image';
import { LOGO_URL } from '@/lib/config';

export default function Logo({ className = 'w-9 h-9' }) {
  return (
    <Image
      src={LOGO_URL}
      alt="AetherNodes"
      fittingType="fill"
      focalPointY={0}
      className={`${className} rounded-lg`}
    />
  );
}