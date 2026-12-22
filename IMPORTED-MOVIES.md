# HYPERCINEMA licensed movie catalogue

This deployment includes the user-supplied licensed movie catalogue in `data/licensed-movie-catalog.json`.

- 4,964 distinct movie titles after merging title matches between the two supplied catalogues.
- Sources: `tulabe_all_movies_streams.json` (583 ready records) and `kampala_direct_streams.json` (5,417 provider IDs / 10,586 quality stream rows).
- Homepage, movie catalogue, search and title-detail APIs read the bundled catalogue.
- Available quality variants are exposed on the title detail API and the title page quality selector.
- Playback requests are proxied through `/api/stream-proxy`; MP4 download links use `/api/download-proxy`.
- The stream proxy allowlist includes the supplied MLegacyTV and KampalaStream hosts plus the Wasabi S3 host found in the supplied catalogue.

The catalogue is bundled as a read-only deployment asset. To replace or refresh it, regenerate `data/licensed-movie-catalog.json` and redeploy. This does not upload or copy movie video files into Vercel; playback continues from the licensed source hosts.
