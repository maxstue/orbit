import { defineConfig } from 'void/config'

// QUEST-147 step 1: deploy to a separate test Worker before switching production.
// Step 2 restores `name: 'orbit'`, `workers_dev: false` and adds the `me.justmax.xyz` route.
export default defineConfig({
  worker: {
    // `worker` wins over `cloudflare` for these fields, so keep them here only.
    compatibility_date: '2026-08-11',
    compatibility_flags: ['nodejs_compat'],
  },
  cloudflare: {
    name: 'orbit-void',
    main: 'src/server.ts',
    // Declare routes, workers_dev and preview_urls explicitly. If any is missing, Void tries to
    // preserve the live value and refuses to deploy after a `void secret put` version.
    routes: [],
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
