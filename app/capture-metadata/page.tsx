import { captureException } from '@sentry/nextjs';
import type { Metadata } from 'next';

// Real-world pattern: report a recoverable data problem from generateMetadata
// (e.g. "product not found, return empty metadata"). During `next build`, the
// prerender workers never load instrumentation, so Sentry's safe-random
// runner (__SENTRY_SAFE_RANDOM_ID_WRAPPER__, registered by init()) does not
// exist. captureException → uuid4() → raw crypto.randomUUID() inside the
// prerender scope → next-prerender-crypto, and the build fails.
//
// Related: getsentry/sentry-javascript#21333 (fixed Date.now in v10.57.0, but
// not this build-time path).
export const generateMetadata = (): Metadata => {
  captureException(new Error('diagnostic: data missing for this page'));

  return { title: 'capture-metadata' };
};

export default function CaptureMetadataPage() {
  return <p>captureException in generateMetadata</p>;
}
