import type { Tracer } from '@opentelemetry/api';

// This page is fully static. Creating a span while it prerenders is
// explicitly allowed since vercel/next.js#82350 ("Allow span creation while
// prerendering") — Next patches the global provider's getTracer so span
// creation exits the prerender scope.
//
// But this tracer was acquired in instrumentation.ts BEFORE the provider
// delegate was registered (the standard pattern of OTel instrumentation
// constructors, e.g. every @sentry/node integration). It is a ProxyTracer:
// its _getTracer() resolves the real tracer via
// ProxyTracerProvider.getDelegateTracer(), which the #82350 patch does not
// wrap. Span-id generation then runs RandomIdGenerator's raw Math.random()
// inside the prerender scope → next-prerender-random, and the route fails
// to produce a static shell.
export default function EarlySpanPage() {
  const tracer = (globalThis as Record<string, unknown>).__earlyTracer as
    | Tracer
    | undefined;

  if (tracer) {
    const span = tracer.startSpan('early-span');
    span.end();
  }

  return <p>early tracer: {tracer ? 'span created' : 'not registered'}</p>;
}
