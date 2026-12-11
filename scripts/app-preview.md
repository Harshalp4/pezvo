# Actual PEZVO simulator assets
Captured 10 December 2026 from the open iPhone 17 Pro simulator (iOS 26.5), via Device Hub's Screenshot and Record Screen controls.
The user confirmed this is a demo account. The running customer app differs from the older local presso_app/pezvo_app previews; its current source was located read-only at /Users/harshalpatil/PEZVO/pezvo/customer_app.

- simulator-home.png: home with pickup slots.
- simulator-review.png: actual pickup review and required care-terms consent.
- simulator-orders.png / simulator-detail.png: order list and detail.
- simulator-rewards-dec10.png: actual rewards screen.
- booking-preview.mp4: real 4.53-second simulator capture at normal speed with a short final-frame hold to make 5 seconds; opens pickup review. No completed booking or five-second booking claim.

Original recording retained as scripts/app-booking-source.mp4. Web encode: ffmpeg -i scripts/app-booking-source.mp4 -t 5 -vf 'scale=602:-2,fps=30,tpad=stop_mode=clone:stop_duration=5' -an -c:v libx264 -preset slow -crf 22 -movflags +faststart public/app-preview/booking-preview.mp4

All account details, offers and prices in these captures are demo data, labelled next to the website demo. Current service area is Dombivli East. Store links remain Coming soon until supplied.
Earlier home-light/home-dark assets are retained for history but no longer used in the main app showcase.

## Full app journey — 10 December 2026

`pezvo-complete-journey.mp4` is a 31-second edited walkthrough of actual simulator recordings and stills. Rebuild with `python3 scripts/build-app-journey.py`. Chapter timing is in `src/lib/app-demo.ts`; captions in `public/app-preview/journey.vtt`.

Sequence: home → pickup review → order updates → an existing delivered order (PZV-20261206-0077) → scratch-card screen → coupons → Spin & Win → real “Better Luck Next Time” result. This is a montage of demo-account states, not a single order being fulfilled in 31 seconds. New booking confirmation was not included because its separate terms-consent approval is pending. No fulfillment statuses were altered for this recording.

New original recordings: `app-rewards-source.mp4` (37.9 s), `app-delivered-source.mp4` (2.17 s). Source recordings remain unmodified. Delivered footage uses a final-frame hold; scratch-card screen is an actual captured still. No scratch-reveal animation or winning outcome has been fabricated.

The website autoplays muted when the phone enters view and pauses offscreen or when the document is hidden. It includes pause, restart, previous/next chapters, static reduced-motion behavior and rotating real screenshots if video playback fails. Store downloads remain Coming soon until official links are supplied.

## Promotional reward edit — 10 December 2026

At the user's request, the active showcase now uses `pezvo-complete-journey-25.mp4`. The scratch-card segment reveals an edited 25% OFF screen; the Spin & Win segment cuts to an edited 25% OFF result at 26.5 seconds. Original recordings and the previous video remain unchanged. These are illustrative marketing outcomes, not real account rewards or redeemable coupons. Both edited images visibly say DEMO REWARD; the website disclosure and captions distinguish them from actual captures.

Edited assets: `public/app-preview/journey/scratch-25-demo.png` and `spin-25-demo.png`. Generated using the built-in image editing tool, preserving the app's teal/gold UI. No backend odds, coupon values or customer rewards were changed.

Prompt set: Edit the supplied scratch-card screen to reveal “Congratulations!”, “25% OFF”, “On your next order”, “DEMO REWARD”, “View my coupon” and “Illustrative offer · Terms apply”; preserve status bar, home header, pickup options and navigation. Edit the supplied spin result to replace the losing text and moon with a gold gift, “Congratulations!”, “25% OFF”, “On your next order”, “View my coupon”, “DEMO REWARD” and “Illustrative offer · Eligibility & terms apply”; preserve teal/gold styling and bottom navigation.

## Reward screen refinement

User requested removal of in-image demo wording. Active assets are `journey/scratch-25.png` and `journey/spin-25.png`; active film is `pezvo-complete-journey-25-v2.mp4`. Both reward screens now say Congratulations! and 25% discount. The website disclosure below the phone and video captions still identify these as edited promotional examples. No real app outcomes were changed.

Built-in image editing prompts: Preserve the exact screenshot layout, status bar, navigation and PEZVO teal/gold styling. Remove DEMO REWARD badge, in-image illustrative-offer text and On your next order. Keep Congratulations!, use large 25% with discount underneath, and keep View my coupon. For scratch screen, change the bottom banner to Your 25% discount is ready.

## Guided tap walkthrough

Active film: `pezvo-guided-app-tour.mp4`. Three gold/white expanding tap rings are burned into the video: Book pickup before the review screen, Tap to reveal before the scratch-card reward, and Spin now before the wheel animation. Timing and normalized button coordinates are in `src/lib/app-taps.json`; these are editorial guidance overlays on the recorded/edited walkthrough. Contextual action descriptions beneath the website phone explain the current step. The rings pause with the video and remain in downloaded copies. Reward screens now have no in-image demo badges; disclosure remains beneath the website preview.
