# TIKORA Integration Architecture

## Source repositories
Main application: https://github.com/ravaunrichards/Tikora
Standalone feature: https://github.com/ravaunrichards/Tikora_Promote

The standalone and integrated targets must share one implementation and release contract. Do not maintain divergent duplicate implementations.

## Identity
Reuse TIKORA Supabase Auth, SSO/session, canonical user identity, profile, avatar and username. Resolve identity from the verified session on the server; never trust a client-supplied user ID. Do not create a second Promote login. External social targets use public handles/URLs; never request third-party passwords, cookies, OTPs or recovery codes.

## Wallet and payments
Reuse TIKORA's existing wallet/payment provider boundary and merchant configuration. Do not duplicate or replace the existing wallet, coin packages, checkout forms or Merchant & Payments controls. Promotion Coins require a separately traceable sub-ledger or reserved balance; do not silently convert LIVE gift coins into advertising funds. Purchased credits require verified provider capture/webhook. Refunds and chargebacks create compensating ledger entries. Keep provider secrets server-side.

## Database and migrations
The five Promote migrations are now applied to the shared production Supabase project and recorded as 20261229221122, 20261229221127, 20261229221132, 20261229221137 and 20261229221140. The main TIKORA migration manifest has been reconciled to these hosted versions. Future migrations must continue through the canonical manifest/materialization workflow.

Proposed entities: promote_campaigns, promote_orders, promote_order_events, promote_coin_accounts, promote_coin_ledger, promote_coin_packages, promote_tasks, promote_task_claims, promote_task_verifications, promote_referral_codes, promote_referral_events, promote_referral_rewards, promote_coupons, promote_coupon_redemptions, promote_provider_connections and promote_admin_audit_log.

Use UUID keys, canonical TIKORA user foreign keys, indexes, row-level security, least-privilege grants and narrowly scoped security-definer RPCs. Financial mutations must be atomic, idempotent and server-authorized.

## Realtime
Use Supabase Realtime for order events, task claim/reward status, coin balance refresh, referral metrics/leaderboard and notifications. Persisted rows remain authoritative. Provide polling fallback and last-updated timestamps.

## Navigation
Add one Promote entry in TIKORA feature navigation and deep links for /promote, /promote/create, /promote/orders, /promote/earn, /promote/referrals and /promote/wallet. If an existing Monetization or Business Center entry already owns Promote, route it to the complete feature rather than adding a duplicate.

## Deployment
Keep standalone and integrated environment configuration separate. Integrated mode consumes existing TIKORA public configuration and authenticated session. Standalone mode uses the same Supabase project and public publishable key, with an independent browser-origin session. A separate Render static site was rejected because the connected Hobby tier has reached its 25-service limit. Use placeholders in environment examples; never copy production secrets into this repository.
