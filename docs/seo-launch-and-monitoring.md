# PEZVO: domain setup and ongoing search visibility

## Implemented in this website
- Canonical origin: https://pezvo.in. www.pezvo.in permanently redirects to the same path on the apex domain. Both domains must be attached to the Vercel project and their DNS configured; code alone cannot activate domains.
- Self-canonical URLs for main pages, local titles/descriptions and social previews.
- Local business structured data using the visible Dombivli East address, both phone numbers and opening hours. Service, breadcrumb and article markup where applicable. No invented reviews, ratings or dates.
- Sitemap with stable URLs; no fabricated daily modification dates. Preview/development deployments are excluded from indexing when VERCEL_ENV is set correctly.
- Shared footer with configurable social and store URLs. Missing links display Coming soon, not guessed URLs.
- Read-only health check: `npm run seo:check`. For local production preview: `npm run seo:check -- --url http://127.0.0.1:3102 --canonical-origin https://pezvo.in`.

## Before launch
1. Connect pezvo.in and www.pezvo.in in Vercel and DNS. Set NEXT_PUBLIC_SITE_URL=https://pezvo.in. Check HTTPS and the permanent www redirect.
2. Verify the pezvo.in Domain property in Google Search Console using its DNS TXT record (covers www and apex). Submit https://pezvo.in/sitemap.xml. GOOGLE_SITE_VERIFICATION is also available for Google's HTML-tag verification method if using a URL-prefix property.
3. Verify and complete the real Google Business Profile: address, Dombivli East service area, category, phone, opening hours, actual store/team photographs. Keep these details consistent across listings.
4. Validate a deployed service page with Google's Rich Results Test and URL Inspection. Structured data does not guarantee a search feature or indexing.
5. Add official social and app-store URLs to the NEXT_PUBLIC_* environment variables in .env.example, then rebuild. Do not substitute search results or unrelated listings.
6. Connect consent-appropriate analytics for pickup clicks, phone/WhatsApp clicks and successful enquiries. Count confirmed bookings in the booking app separately from website button clicks.

## Daily automation to enable after launch
No schedule or Google account connection has been activated by this change.
- Run the health check daily on an available runner. Alert only for new failures: HTTP errors, missing metadata/canonicals, broken sitemap, accidental noindex or malformed JSON-LD.
- With authorised Search Console access, pull available performance data and indexing changes; Google data can be delayed. Compare weekly trends rather than interpreting daily noise as ranking changes.
- Weekly: review search queries, mobile performance, enquiries and booking conversions; fix the pages that need improvement.
- Monthly or when the business changes: update actual rates, hours, availability, photos and useful service information.
- Review genuine customer feedback and publish helpful original local care guides when there is something useful to say. Do not auto-publish thin daily pages, fake reviews or artificial backlinks.

Needed for managed reporting: verified domain and Search Console access, chosen analytics property, a runner/schedule and alert destination. A daily check helps find problems; it cannot guarantee rankings.

Official references: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/appearance/structured-data/local-business ; https://developers.google.com/webmaster-tools/v1/api_reference_index
