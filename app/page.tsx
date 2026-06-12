import Link from 'next/link';

export default function Home() {
  return (
    <ul>
      <li>
        <Link href="/early-span">
          /early-span — span from a tracer acquired before provider
          registration (BUG: next-prerender-random)
        </Link>
      </li>
      <li>
        <Link href="/late-span">
          /late-span — span from a tracer acquired at render time (control:
          works)
        </Link>
      </li>
      <li>
        <Link href="/capture-metadata">
          /capture-metadata — Sentry captureException in generateMetadata
          (BUG: next-prerender-crypto at build)
        </Link>
      </li>
    </ul>
  );
}
