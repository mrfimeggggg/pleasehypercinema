# Download DNS fallback wiring

The browser download handler now sends an available HLS playback URL as the `fallback` query parameter to `/api/download-proxy`. It reads both supported stream record shapes: `streams[].streamUrl` and `streams[].url`, plus the top-level `streamUrl`.

This matters for the Alpha catalogue entry: its working 720p and 480p playback playlists are stored in `streams[].url`, while the unavailable direct MP4 is stored in `downloadUrl`. The server can attempt to convert the HLS playlist to MP4 with FFmpeg when the direct download host fails DNS resolution.

This is not a guarantee of a successful download: it requires the HLS playlist and its segments to be reachable from the hosting server and FFmpeg to be available. If all sources fail, the provider must restore or replace the media host.
