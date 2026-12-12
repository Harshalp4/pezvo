# PEZVO production website

The only source for pezvo.in, www.pezvo.in and pezvo.vercel.app is
https://github.com/Harshalp4/pezvo on branch `main`, at the repository root.
The `website/` directory in Harshalp4/pezvo-app is retired. Never deploy it
to the PEZVO website Vercel project.

Production project: `prj_W7BjMlKN2dAeDHGsT0PJMQs2eR0e` (`pezvo`).

Push reviewed changes to main. If deploying with the authenticated CLI,
use `npm run deploy:production`. It requires a clean main branch whose HEAD
matches GitHub main. Do not use `vercel --prebuilt` or override the build
command: those can bypass server-side source checks.

The Vercel build command is `node scripts/verify-deployment-source.cjs && npm run build`.
The guard rejects other repositories, absent Git metadata, and production
builds from branches other than main. These are accident-prevention guards;
an account owner can still explicitly override settings or promote old builds.

After any deployment, verify the production alias, the Packaging step,
Android download link, and `app-preview/pezvo-guided-app-tour.mp4`.
