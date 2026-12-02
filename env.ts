import { defineEnv, url } from 'void/env'

// Server values. Infisical syncs them to the Worker as secrets; `void secret put` checks them
// against this schema, the Infisical sync does not. `void secret put` also requires this file.
// SENTRY_DSN stays optional: without it, server-side Sentry is disabled.
export default defineEnv({
  SENTRY_DSN: url().optional(),
})
