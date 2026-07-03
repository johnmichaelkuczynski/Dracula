---
name: Deployment NODE_ENV requirement
description: Custom domain / production deployment showed SSL errors or Internal Server Error; root cause was missing NODE_ENV=production in the deploy run command.
---

If a deployed Express+Vite app (dev serves via `setupVite`, prod via `serveStatic`, gated on `app.get("env") === "development"`) shows blank/SSL/500 errors in production while the dev workflow is fine, check the deployment's `run` command.

**Why:** `node ./dist/index.cjs` alone does not set `NODE_ENV`, so Express defaults to `"development"` and the production process tries to boot Vite's dev middleware against the built bundle — it can't find `/src/main.tsx` and crashes on every request, failing health checks. This can surface to the end user as a browser TLS/connection error rather than an obvious 500, because the proxy drops the connection when the origin never responds successfully.

**How to apply:** Ensure the deploy `run` command explicitly sets `NODE_ENV=production`, e.g. `["bash", "-c", "NODE_ENV=production node ./dist/index.cjs"]`, not just `["node", "./dist/index.cjs"]`. Verify via `fetchDeploymentLogs` for `Pre-transform error` / `healthcheck failed` patterns as the tell-tale signature.
