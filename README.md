# TIKORA PROMOTE

TIKORA PROMOTE is the dedicated promotion, creator-rewards and referral feature for TIKORA.

## Source-of-truth implementation

The integrated production application code is maintained in the main TIKORA repository so it can reuse the canonical TIKORA session, profiles, Supabase project, Admin Centre and existing navigation:

- Frontend: https://github.com/ravaunrichards/Tikora/blob/main/src/TikoraPromote.tsx
- Styles: https://github.com/ravaunrichards/Tikora/blob/main/src/tikora-promote.css
- App integration: https://github.com/ravaunrichards/Tikora/blob/main/src/BusinessTools.tsx and src/App.tsx
- Database migrations: https://github.com/ravaunrichards/Tikora/tree/main/supabase/migrations
- Implementation status: https://github.com/ravaunrichards/Tikora/blob/main/docs/TIKORA_PROMOTE_STATUS.md

This repository preserves the original supplied VidSpark screenshots and the research/product specifications. It is not a separate authentication or payment system. Do not create a second user database, wallet or password login.

## Product scope

- Paid campaign requests for TIKORA, TikTok, YouTube, Instagram, Facebook and other eligible destinations.
- Username-only external account targeting; no external passwords.
- Promotion Coin balances split into purchased, earned and bonus buckets.
- Campaign orders and review status.
- TIKORA-native task marketplace with claim, proof submission and admin review.
- Optional referral code at registration, referral links, signup attribution, qualified rewards, analytics and top-100 leaderboard.
- Coupon redemption.
- Admin controls for campaign review, tasks, coin packages, coupons and referral rewards.

## Important activation boundaries

- Promotion Coins are isolated from LIVE gift coins.
- Package management exists, but dedicated payment capture/webhook checkout is not connected. Checkout remains disabled and package configuration does not credit coins.
- External paid-ad delivery is not connected to TikTok/Google/Meta ad accounts. Orders are review requests, not claims of live advertising.
- External incentivized follow/like/view/subscription exchanges are disabled unless the target platform's current policy expressly allows them.
- Task and referral rewards require server-side administrator review.
- Production migrations have not been applied. Follow the migration-history reconciliation and release process in the main TIKORA repository.

## Reference material

This repository contains the original 22 VidSpark screenshot references. Keep them unchanged. They inform the user experience; do not copy third-party branding, proprietary source code or artwork into TIKORA.

- VidSpark: https://play.google.com/store/apps/details?id=com.dev.vidspark
- TikSpark: https://tikspark.app/
- TikSpark Android: https://play.google.com/store/apps/details?id=com.tikspark.likes.followers
- TikTok Promote: https://ads.tiktok.com/business/en/promote-101
- YouTube Promote: https://support.google.com/youtube/answer/12199105?hl=en

## Safety principles

TIKORA sells legitimate ad exposure and creator discovery, not fake popularity. Never request third-party passwords, cookies, session tokens or OTPs. Never guarantee organic followers, monetization eligibility or platform outcomes. All financial events must be server-authoritative, idempotent and auditable.
