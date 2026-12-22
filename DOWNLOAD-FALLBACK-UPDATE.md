# HYPERCINEMA download fallback update

- The catalogue now exposes a download action when a title has either a direct MP4 source or an HLS playback playlist.
- If a direct MP4 URL fails (including DNS `ENOTFOUND`), the server falls back to the title's existing HLS playlist and uses FFmpeg to stream a fragmented MP4 attachment to the browser.
- HLS-only titles are converted through the same endpoint.
- Render native Node deployments install FFmpeg through `apt-packages`; Docker builds install it with Alpine `apk`.
- Existing direct MP4 downloads, range support, media-host allowlist, catalogue data, playback routes, account/payment code and other site features are retained.

## Deployment note

Redeploy the full project ZIP. On Render, ensure the service uses the native Node runtime and that the build includes the root `apt-packages` file, or use the included Dockerfile. FFmpeg conversion consumes CPU and bandwidth while a download is being generated. Provider HLS playlists and their segments must remain accessible from the hosting service.

This update does not make an offline provider source available; it only provides a second download path using the movie's existing HLS source when the direct MP4 host fails.
