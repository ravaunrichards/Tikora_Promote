# Implementation map

The 22 supplied VidSpark screenshots remain preserved in this repository as immutable reference inputs. The production-facing implementation is maintained in the main TIKORA application to reuse its authenticated session, profile, Admin Centre, Supabase project and wallet separation.

| Area | Main TIKORA source |
|---|---|
| Promote UI | `src/TikoraPromote.tsx` |
| Promote styles | `src/tikora-promote.css` |
| Existing navigation integration | `src/BusinessTools.tsx`, `src/App.tsx` |
| Signup referral prefill/metadata | `src/App.tsx`, `src/lib/supabase.ts` |
| Database foundation | `supabase/migrations/240_TIKORA_PROMOTE_Foundation.sql` |
| Coin accounting and signup referral | `supabase/migrations/241_TIKORA_PROMOTE_Accounting_And_Referral_Attribution.sql` |
| Admin task/campaign/package controls | `supabase/migrations/242_TIKORA_PROMOTE_Admin_Controls.sql` |
| Referral rewards, coupons, realtime | `supabase/migrations/243_TIKORA_PROMOTE_Referral_Rewards_Coupons_Realtime.sql` |
| Admin queues and coupon authoring | `supabase/migrations/244_TIKORA_PROMOTE_Admin_Queues_And_Coupons.sql` |
| CI contract checks | `scripts/check-tikora-promote.mjs` and main `.github/workflows/ci.yml` |
| Rollout status | `docs/TIKORA_PROMOTE_STATUS.md` |

## Rollout controls

`VITE_TIKORA_PROMOTE_ENABLED` defaults to `false`. Keep it disabled until the five migrations pass the disposable local Supabase replay and are applied through TIKORA's approved production migration reconciliation process. The main repository currently protects against an unsafe direct production migration push.

Dedicated Promotion Coin payment capture/webhooks and official external advertising integrations remain disabled. The app must not treat the existing LIVE gift coin balance as Promotion Coins, and must not claim that external ads have been delivered until a provider confirms delivery.
