# HYPERCINEMA download reliability update

- Movie records with HLS and MP4 sources now prefer the HLS source for downloads.
  This avoids relying first on legacy `*.mlegacytv.com` MP4 hosts whose DNS may be
  missing or broken.
- HLS is converted to an MP4 attachment with `ffmpeg-static`, installed as an npm
  dependency so the binary is available on Render's native Node runtime as well
  as the Docker deployment.
- Records that have only a legacy MP4 URL still depend on that provider hostname
  resolving and accepting connections. Application code cannot repair a missing
  DNS record or an offline provider. Those titles need a working alternate URL
  from the media provider.
- Keep the existing `UGMOV_API_KEY`, `DATABASE_URL`, and other environment
  variables. Redeploy after `npm install` runs so `ffmpeg-static` is installed.
