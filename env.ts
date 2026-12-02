import { defineEnv, url } from 'void/env'

// Server values set with `void secret put`. Void validates them before upload and at Worker startup.
// SENTRY_DSN stays optional: without it, server-side Sentry is disabled (see src/server.ts).
export default defineEnv({
  SENTRY_DSN: url().optional(),
})
