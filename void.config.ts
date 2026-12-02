import { defineConfig } from 'void/config'

export default defineConfig({
  worker: {
    // `worker` wins over `cloudflare` for these fields, so keep them here only.
    compatibility_date: '2026-08-11',
    compatibility_flags: ['nodejs_compat'],
  },
  cloudflare: {
    name: 'orbit',
    main: 'src/server.ts',
    // Declare routes, workers_dev and preview_urls explicitly. If any is missing, Void tries to
    // preserve the live value and refuses to deploy after a `void secret put` version.
    // Every deploy re-applies these triggers, so the CI token needs Workers Routes Edit on the zone.
    routes: [{ pattern: 'me.justmax.xyz', custom_domain: true }],
    // Void verifies a new version on workers.dev before it gets traffic. The zone's bot protection
    // challenges CI probes on the custom domain, and workers.dev bypasses it. Canonical tags point to me.justmax.xyz.
    workers_dev: true,
    preview_urls: false,
    observability: {
      enabled: true,
      head_sampling_rate: 1,
      logs: {
        enabled: true,
        head_sampling_rate: 1,
        persist: true,
        invocation_logs: true,
      },
      traces: {
        enabled: true,
        persist: true,
        head_sampling_rate: 1,
      },
    },
  },
})
