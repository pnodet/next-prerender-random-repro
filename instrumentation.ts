export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;

  const { trace } = await import('@opentelemetry/api');

  // Simulates what OTel instrumentation libraries do:
  // InstrumentationAbstract's constructor calls trace.getTracer(), and in
  // @sentry/node (which @sentry/nextjs delegates to on the server) all
  // integrations are constructed by nodeCore.init() BEFORE
  // initOpenTelemetry() registers the NodeTracerProvider delegate. At this
  // point the global ProxyTracerProvider has no delegate, so this returns a
  // ProxyTracer that will later resolve the real tracer through
  // ProxyTracerProvider.getDelegateTracer().
  (globalThis as Record<string, unknown>).__earlyTracer =
    trace.getTracer('early-tracer');

  if (process.env.REPRO_MODE === 'vercel-otel') {
    const { registerOTel } = await import('@vercel/otel');
    registerOTel('next-app');
    return;
  }

  const { NodeTracerProvider } = await import(
    '@opentelemetry/sdk-trace-node'
  );
  new NodeTracerProvider().register();
}
