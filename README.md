# TIKORA PROMOTE

TIKORA PROMOTE is the dedicated promotion, creator-rewards and referral feature for TIKORA.

## Application architecture

This repository now contains a standalone React/Vite application shell that reuses the canonical Promote component and styles from the main TIKORA repository. The integrated production application remains in the main repository and continues to reuse the canonical TIKORA session, profiles, Supabase project, Admin Centre and navigation.

- Standalone application: `src/App.tsx`, `src/main.tsx`
- Shared feature component: `src/TikoraPromote.tsx`
- Styles: `src/tikora-promote.css` and `src/standalone.css`
- Shared Supabase Auth client: `src/lib/supabase.ts`
- Canonical integrated frontend: https://github.com/ravaunrichards/Tikora/blob/main/src/TikoraPromote.tsx
- Canonical integrated styles: https://github.com/ravaunrichards/Tikora/blob/main/src/tikora-promote.css
- Canonical database migration manifest: https://github.com/ravaunrichards/Tikora/blob/main/supabase/migration-manifest.json

The standalone app uses the same TIKORA Supabase project and Auth credentials. It does not create a second user database or independent Promotion Coin ledger.

## Product scope

- Paid campaign requests for TIKORA, TikTok, YouTube, Instagram, Facebook and other eligible destinations.
- Username-only external account targeting; no external passwords.
- Promotion Coin balances split into purchased, earned and bonus buckets.
- Campaign orders and review status.
- TIKORA-native task marketplace with claim, proof submission and admin review.
- Optional referral code at registration, referral links, signup attribution, qualified rewards, analytics and top-100 leaderboard.
- Coupon redemption.
- Admin controls for campaign review, tasks, coin packages, coupons and referral rewards.

## Shared production database status

The five Promote migrations have been applied to the shared production Supabase project. The hosted migration history records:
- `20261229221122` — `tikora_promote_foundation`
- `20261229221127` — `tikora_promote_accounting_and_referral_attribution`
- `20261229221132` — `tikora_promote_admin_controls`
- `20261229221137` — `tikora_promote_referral_rewards_coupons_realtime`
- `20261229221140` — `tikora_promote_admin_queues_and_coupons`

The matching canonical manifest versions are maintained in the main TIKORA repository. The SQL copies in this repository are provenance/reference copies; do not apply them again to the shared production project.

## Important activation boundaries

- Promotion Coins are isolated from LIVE gift coins.
- The integrated TIKORA feature gate has been enabled after successful production migration application.
- Package management exists, but dedicated payment capture/webhook checkout is not connected. Checkout remains disabled and package configuration does not credit coins.
- External paid-ad delivery is not connected to TikTok/Google/Meta ad accounts. Orders are review requests, not claims of live advertising.
- External incentivized follow/like/view/subscription exchanges are disabled unless the target platform's current policy expressly allows them.
- Task and referral rewards require server-side administrator review.
- The standalone Render service could not be provisioned because the connected Render Hobby tier is at its 25-service limit. The repository is independently buildable and CI passed, but it does not yet have its own production URL. No existing service was deleted or modified to free capacity. The standalone app uses the same Supabase project and credentials; because it is a separate browser origin, users may need to sign in again until a shared custom-domain session strategy is configured.

## Local development

Requirements: Node.js 24+.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the existing TIKORA public project values. Never put a service-role key in a Vite variable. Set `VITE_TIKORA_PROMOTE_ENABLED=true` only for a deployment pointed at a project where the five migrations are applied.

## Build and deploy

```sh
npm install
npm run build
```

For a Render Static Site, use root directory `.`, build command `npm install && npm run build`, publish directory `dist`. Configure the public Vite variables in the Render service environment. Use the existing TIKORA Supabase project; do not create a second auth/database project.

## Reference material

The repository preserves the original VidSpark screenshot references and research/product specifications. Keep them unchanged. They inform the user experience; do not copy third-party branding, proprietary source code or artwork into TIKORA.

- VidSpark: https://play.google.com/store/apps/details?id=com.dev.vidspark
- TikSpark: https://tikspark.app/
- TikSpark Android: https://play.google.com/store/apps/details?id=com.tikspark.likes.followers
- TikTok Promote: https://ads.tiktok.com/business/en/promote-101
- YouTube Promote: https://support.google.com/youtube/answer/12199105?hl=en

## Safety principles

TIKORA sells legitimate ad exposure and creator discovery, not fake popularity. Never request third-party passwords, cookies, session tokens or OTPs. Never guarantee organic followers, monetization eligibility or platform outcomes. All financial events must be server-authoritative, idempotent and auditable.
