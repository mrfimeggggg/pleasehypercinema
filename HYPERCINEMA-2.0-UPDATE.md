# HYPERCINEMA 2.0 — Premium Cinema Experience

This is an additive front-end update based on the latest HYPERCINEMA HLS download-fallback project.

## Included experience upgrades
- Premium responsive dark-cinematic design layer (midnight navy, champagne gold, cinematic red).
- Continue Watching shelf on the homepage, using locally stored playback progress from title-page playback.
- My List improvements: saved title metadata is stored locally, quick-save controls appear on movie cards, and saved items render in the profile dashboard.
- Live TV favourites remain compatible with the previous ID-only saved-list format and the new metadata format.
- Compact five-item mobile quick-navigation bar.
- Profile dashboard viewing stats for local watch progress and saved items.
- Existing hero rotation, search, genre filters, movie/series/live routes, native player, subscriptions, payments, admin and download routes are retained.

## Data and privacy
Continue Watching and My List use browser localStorage, so they are device/browser-specific and do not change the server database or sync between devices. Existing saved IDs remain readable.

## Deployment
Deploy the ZIP as the complete project. Keep existing production environment variables and database configuration unchanged. Do not delete the database. The service worker cache version is bumped so the new assets can be fetched after deployment. Hard refresh once after deployment if an old stylesheet remains cached.

## Validation
The existing `npm run check` script passed, and the new `hc2-experience.js` passed `node --check`. ZIP integrity was checked after packaging. Live provider, payment, and streaming behavior still depends on the configured external services and should be smoke-tested in the deployed environment.
