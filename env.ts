import { defineEnv, url } from 'void/env'

// Server values set with `void secret put`, which validates them against this schema before upload.
// src/server.ts reads the raw binding, so only values set through Void are checked.
// SENTRY_DSN stays optional: without it, server-side Sentry is disabled.
export default defineEnv({
  SENTRY_DSN: url().optional(),
})
