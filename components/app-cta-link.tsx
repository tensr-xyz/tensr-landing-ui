'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { captureLandingCtaSafe } from '@/lib/posthog-client';

type AppCtaLinkProps = ComponentProps<typeof Link> & {
  location: string;
  label: string;
};

export function captureLandingCta(location: string, label: string): void {
  captureLandingCtaSafe(location, label);
}

export function AppCtaLink({ location, label, onClick, ...props }: AppCtaLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        captureLandingCta(location, label);
        onClick?.(event);
      }}
    />
  );
}
