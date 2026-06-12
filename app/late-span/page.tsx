import { trace } from '@opentelemetry/api';

// Control case: the tracer is acquired at render time, i.e. AFTER
// instrumentation registered the provider and after Next patched the global
// provider's getTracer (vercel/next.js#82350). Span creation goes through the
// patched tracer, exits the prerender scope, and the page prerenders fine.
export default function LateSpanPage() {
  const tracer = trace.getTracer('late-tracer');
  const span = tracer.startSpan('late-span');
  span.end();

  return <p>late tracer: span created</p>;
}
