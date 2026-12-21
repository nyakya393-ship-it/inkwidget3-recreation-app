# Nintendo Account and game data setup

The app now includes the Nintendo Account → Coral → SplatNet 3 authentication flow and the SplatNet history fetcher. It uses reverse-engineered Nintendo endpoints and is not an official Nintendo integration. The app does not collect Nintendo passwords. The user must explicitly accept the data-sharing disclosure before any account credential is sent.

## Required before real sign-in

1. Create a Cloudflare account and a D1 database named `inkwidget3-auth`. No Cloudflare account or database is assumed to exist.
2. Set the D1 database ID in `wrangler.jsonc`; never add secrets to that file.
3. Apply the numbered migrations with Wrangler:

   ```sh
   npx wrangler d1 migrations apply inkwidget3-auth --remote
   ```

4. Generate a random 32-byte key and add it as the Worker secret `AUTH_ENCRYPTION_KEY`:

   ```sh
   openssl rand -base64 32
   npx wrangler secret put AUTH_ENCRYPTION_KEY
   ```

5. Add the nxapi-auth public OAuth client ID you registered and received permission to use:

   ```sh
   npx wrangler secret put NXAPI_AUTH_CLIENT_ID
   ```

   The Worker only needs the public client ID; do not create or store a client secret. The client must be registered for the scopes used by the integration (`ca:gf ca:er ca:dr`).
6. Confirm the application and its User-Agent/project contact details with the nxapi-znca-api maintainer before enabling account traffic. Public API documentation asks projects to contact the maintainer and to disclose transmission of Nintendo `id_token` values. Record the permission and current terms outside the source tree.
7. Deploy only after reviewing Cloudflare's current free-tier quotas and verifying no paid upgrade or auto-billing is enabled:

   ```sh
   npx wrangler deploy
   ```

No deploy was run as part of this change. A local preview can be started with `npx wrangler dev`; local D1 migrations should be applied before testing the flow.

## User-facing login flow

1. The user opens **連携する**, reads the destination, purpose, saved-token, and risk disclosures, then checks the explicit consent box.
2. The app starts a short-lived PKCE login flow and opens Nintendo's official account page. Nintendo passwords are entered only there.
3. The user copies the Nintendo custom callback URL and pastes it into the app. Before submitting it, the app explains that the one-time authorization code goes through this app's Worker to Nintendo's official session exchange endpoint.
4. After Nintendo authorization, Coral authentication and SplatNet 3 authentication each have a separate confirmation before sending data to the nxapi helper or Nintendo endpoints.
5. The header refresh button performs a user-triggered sync. The app does not run periodic background sync.

The browser never receives long-lived Nintendo, Coral, or Bullet tokens. The Worker encrypts those credentials with AES-GCM using `AUTH_ENCRYPTION_KEY` and stores only ciphertext in D1. The game history response is returned to the browser and merged into local IndexedDB; game history is not written to D1. Logging out removes the current server-side auth session but does not delete the local game history. Consent can be withdrawn from the login dialog.

## Known gaps and operational cautions

- Nintendo/SplatNet endpoints are undocumented and may change or reject requests. Retrieval is limited to the latest 40 battles and 40 Salmon Run results.
- The friend list is not included in the SplatNet API response currently used.
- Do not automate repeated retries; rate-limit responses require the user to wait before manually retrying.
- Authentication currently represents one browser session and is not the multi-account/device pairing system in the full v1.4 design.
- Cloudflare D1 stores authentication metadata and encrypted authentication tokens only. Do not add game-history tables.
- nxapi is AGPL-3.0-or-later; its source/library is not vendored as a dependency in this project. Review current nxapi and nxapi-auth terms before modifying or redistributing any related implementation.
- Use only the original Nintendo login page. Never ask a user to enter a Nintendo password into this app or the nxapi helper.
