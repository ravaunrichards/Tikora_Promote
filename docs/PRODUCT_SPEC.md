# TIKORA PROMOTE — Product Specification

## Product concept
A standalone cross-platform creator-promotion and rewards service, integrated as a first-class feature inside TIKORA. It combines paid campaign placement, community task rewards and referral acquisition without promising artificial third-party engagement.

## Main navigation
Home; Create Order; My Orders; Promotion Coins; Earn Coins; Task Progress; Referral Centre; My Account / Profile; Redeem Coupon; Enter Referral Code; Community; Support; Language; Theme; Notifications; Security; About; Privacy Policy; Terms & Conditions; FAQ; Report a Problem; Logout.

## Promotion campaigns
Destinations: TIKORA accounts, posts/videos and LIVE events; external public profiles/content URLs on TikTok, YouTube and additional platforms after policy and integration review.

Objectives: reach/impressions, advertising video views, profile visits, website visits/clicks, leads where supported, TIKORA follows and genuine TIKORA community engagement.

Campaign setup: platform, public username and/or URL, objective, audience location/language/interests/eligible age, budget, duration, start/end date, creative preview, sponsorship disclosure, review status and receipt.

Provide curated promotion packs and custom budgets. Exact coin quantities, prices and pack labels must be extracted from the supplied repository screenshots and configured by Admin Centre. Do not invent or approximate screenshot values.

## Promotion Coins
Track purchased, earned and bonus coins separately. Include recharge packages, custom recharge if enabled, coupon credits, immutable transaction history, receipts, refunds and reversals. All balances and debits are server-authoritative and atomic. Coins are internal credits, not cash.

## Earn Coins tasks
Task types include following TIKORA creators, viewing TIKORA content, allowed TIKORA community interactions, joining TIKORA communities/events, creator feedback, surveys and successful referrals. External-platform tasks are disabled unless the relevant platform explicitly permits the incentive mechanic.

Task lifecycle: Available → Started → Awaiting verification → Approved or Rejected → Reward credited. Display progress, deadline, capacity, reward, validation status and rejection reason. Prevent duplicate claims and use idempotent server-side reward posting.

## Orders
Statuses: Pending Review, Scheduled, Active, Paused, Completed, Rejected, Cancelled, Refunded. Show order ID, target, objective, coin spend, schedule, progress, verified delivery metrics, last update and support link. Never invent progress or mark complete because a timer expired.

## Referral Centre
Referral code is optional at registration. Each user receives a unique code and share link. Show clicks, registrations, verified accounts and qualified active referrals separately. Provide live/near-live graphs and a top-100 leaderboard with daily, weekly, monthly and all-time filters. Rank by qualified referrals, not raw clicks. Exclude self-referrals, duplicate accounts and fraud.

## Account/settings
Use shared TIKORA profile identity and SSO. External accounts require only public username/profile URL unless official OAuth is enabled. Never request external passwords. Include profile, language, theme, notifications, security, community, support and logout.

## Admin Centre
Campaign approval/refunds/provider health; platform/objective enablement; coin packages/prices/bonuses; wallet ledger; task rewards/caps/eligibility/verification; referral reward rules/attribution/fraud review; coupons; notifications; reports; analytics; feature flags and kill switches. Enforce admin authorization server-side and audit all changes.

## Quality bar
Mobile-first responsive web and Android support, premium TIKORA design, dark/light themes, localization, accessible controls, real loading/error/empty states, realtime updates with polling fallback, and automated financial/referral integrity tests.
