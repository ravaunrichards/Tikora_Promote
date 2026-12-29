# Competitor reference research — TIKORA Promote

Research reviewed: 29 December 2026. This is a feature-pattern review, not an endorsement of every competitor mechanic.

## VidSpark — Android listing

Source: https://play.google.com/store/apps/details?id=com.dev.vidspark

The listing describes a username-only model that says it does not require third-party account passwords. Its advertised flow is: complete engagement tasks, earn coins, spend coins on follower/like/view/comment/share orders, and track order progress. It also advertises premium coin packs, priority delivery and hashtag tools.

Implementation lessons for TIKORA:
- Request a public username or public content URL, never an external social password.
- Keep a visible task feed, coin balance, order history and per-order progress.
- Provide a real ledger and idempotent reward posting; never rely on client-side coin updates.
- Offer packages only when the payment capture and webhook path is connected and verified.
- Treat claims about guaranteed real engagement, fast delivery or exact results as competitor marketing, not verified facts or promises TIKORA should repeat.

## TikSpark — current website and current Play listing

Website: https://tikspark.app/
Download page: https://tikspark.app/download/
Google Play listing: https://play.google.com/store/apps/details?id=com.tikspark.likes.followers

The current website presents a creator-to-creator loop: follow and like creators in a task feed, earn coins, then spend coins on profile followers, likes or views. It advertises VIP priority queue processing. Its website also links to privacy, terms, child-safety and account-deletion pages.

The current Play listing is a separate listing from the older MegaBytes Dev Inc. TikSpark listing discussed below. The current Play listing identifies PulseByte Labs, in-app purchases, 10K+ downloads and a 4.2 rating at the time of research. Its reviews include complaints about incomplete orders and missing task rewards. These are useful reliability risks to design against, not proof that every order fails.

## Historical TikSpark listing — do not conflate with the current app

A separate older app named TikSpark - Followers & Likes by MegaBytes Dev Inc. is documented by AppBrain as removed from Google Play on 16 November 2025. It had a different package and listing history. Its reported reviews include complaints about missing rewards, stalled orders and followers dropping. It should not be treated as the current tikspark.app product.

Historical reference: https://www.appbrain.com/app/tik-spark-followers-and-likes/com.mega.sparkboost

## TIKORA implementation decisions

1. Preserve the useful product patterns: task feed, earned/purchased/bonus coin buckets, create order, order tracking, VIP/priority concept, coupon redemption, referral sharing and leaderboard.
2. Keep external social-account access passwordless. Accept only public usernames/URLs unless a platform's official OAuth flow is separately implemented and approved.
3. Do not run incentivized external follows, likes, comments, subscriptions or views unless the relevant platform explicitly permits that exact incentive mechanic. TIKORA's initial reward tasks are limited to TIKORA-native activity and approved community tasks.
4. External campaigns are advertising placements, not engagement-exchange orders. Use official ad products/APIs or authorized providers and truthful campaign delivery metrics.
5. Use a separate Promotion Coin ledger; do not mix Promotion Coins with TIKORA LIVE gift coins.
6. Do not activate coin purchases until payment capture, webhook signature validation, idempotency, refunds and receipts have passed end-to-end tests.
7. Do not mark an order complete based on a timer or provider acknowledgement alone; require verifiable delivery evidence and expose partial delivery and support/refund paths.
8. Referral rankings count qualified registrations, not raw link clicks; deduplicate accounts, reject self-referrals and require a configured qualification rule.

## Research sources

- VidSpark Play listing: https://play.google.com/store/apps/details?id=com.dev.vidspark
- TikSpark current website: https://tikspark.app/
- TikSpark current download page: https://tikspark.app/download/
- TikSpark current Play listing: https://play.google.com/store/apps/details?id=com.tikspark.likes.followers
- Historical TikSpark listing record: https://www.appbrain.com/app/tik-spark-followers-and-likes/com.mega.sparkboost
