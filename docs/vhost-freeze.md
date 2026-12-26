# VHost maintenance pause

The application is intentionally frozen. Gemini generation and recommendations are disabled in code, including the basic test flow. The deployment workflow is intentionally disabled and should remain disabled until an intentional revival.

## Build evidence

On 2026-12-26, the eight changed application source files passed six offline smoke checks and a clean production Next.js build (exit code 0); standalone server, build ID and static assets were present. The build used public Firebase configuration only, without Gemini credentials. This is build validation, not a live end-to-end deployment test.

## Restoration

1. Check out the saved revision and install pinned dependencies with npm ci.
2. Recover the environment and service account configuration from the owner-controlled encrypted backup. Keep credentials outside Git; do not restore obsolete Gemini keys.
3. Verify current Firebase configuration, account permissions, and DNS / reverse proxy setup; rotate credentials if needed.
4. Provision a dedicated self-hosted runner with the labels required by the deployment workflow. Recreate the application directory and required Docker network configuration without changing shared services.
5. Update the deployment secrets from verified configuration (DOT_ENV_CONTENT and SERVICE_ACCOUNT_KEY_JSON); never commit their values. Recheck the deployment workflow before explicitly enabling it.
6. Build and deploy intentionally, then manually check the public pages, authentication and administrative flows. AI functions remain disabled unless explicitly reimplemented with current credentials.

The repository does not contain the encrypted backup or its passphrase.
