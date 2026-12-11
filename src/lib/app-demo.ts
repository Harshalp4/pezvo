/** Chapter timings match scripts/build-app-journey.py; reward outcomes are labelled promotional edits of simulator captures. */
export const APP_DEMO_CHAPTERS = [
  { title: "Choose your pickup", start: 0, end: 2, image: "simulator-home.png", feature: 0 },
  { title: "Review your care", start: 2, end: 6, image: "simulator-review.png", feature: 1 },
  { title: "Follow your order", start: 6, end: 9, image: "simulator-detail.png", feature: 2 },
  { title: "Freshness, delivered", start: 9, end: 13, image: "journey/delivered.png", feature: 2 },
  { title: "Scratch & save 25%", start: 13, end: 16, image: "journey/scratch-25.png", feature: 3 },
  { title: "Explore your coupons", start: 16, end: 20, image: "journey/coupons.png", feature: 3 },
  { title: "Take a spin", start: 20, end: 26.5, image: "journey/spin.png", feature: 3 },
  { title: "Spin & win 25%", start: 26.5, end: 31, image: "journey/spin-25.png", feature: 3 },
];
export const APP_DEMO_SECONDS = APP_DEMO_CHAPTERS.at(-1)!.end;
