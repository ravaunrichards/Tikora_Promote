# TIKORA Referral Programme

## Registration
Referral code is optional. Registration continues normally when no code is supplied. If supplied, validate the code and persist attribution once. A referral URL may prefill the code. Later entry is allowed only if no prior attribution exists and programme rules permit it.

## Referral identity
Each account receives a unique public referral code and share URL. The code is not an authentication secret. Support native share targets and copy-link.

## Attribution lifecycle
1. Record link click with timestamp and privacy-minimized source metadata.
2. New TIKORA account registers with optional code.
3. Verify account and eligibility.
4. Apply configured meaningful-activity threshold.
5. Approve and post reward once to the referral ledger.
6. Include the referral in qualified counts and leaderboard.

Show raw clicks, registrations, verified accounts and qualified referrals as distinct metrics.

## Top-100 leaderboard
Display rank, profile image, username, qualified referral count, period, rank movement and last-updated timestamp. Periods: today, week, month and all-time. Calculate from server-side qualified events. Never expose invitee email, phone, device identifiers or private profile information.

## Analytics
Persist graph data for clicks, attributed registrations, verified accounts, qualified referrals, reward coins issued and conversion rate. Clearly label time window and timezone. Do not fabricate live data.

## Fraud controls
One initial attribution per account; no self-referrals. Detect repeated devices, suspicious account clusters, referral rings and abuse using privacy-limited signals. Exclude duplicate/disposable registrations. Apply reward caps, pending review, clawback only for proven fraud and an appeal process. Admin overrides require reason, actor and audit record.

## Admin controls
Configure reward amount, qualifying event, attribution window, max rewards per referrer, campaign dates, excluded regions, leaderboard visibility, fraud thresholds and pause/resume.
