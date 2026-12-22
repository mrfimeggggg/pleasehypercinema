// HYPERCINEMA — full-page title detail (mockup-style)

let titleData = null;

function parseRoute() {
  // /title/movie/sha-123 or ?type=&id=
  const path = location.pathname.replace(/\.html$/, '');
  const m = path.match(/\/title\/([^/]+)\/(.+)$/);
  if (m) return { type: decodeURIComponent(m[1]), id: decodeURIComponent(m[2]) };
  const q = new URLSearchParams(location.search);
  if (q.get('id')) return { type: q.get('type') || 'movie', id: q.get('id') };
  return null;
}

function renderDetail(data) {
  titleData = data;
  const root = document.getElementById('title-root');
  const poster = data.backdrop || data.poster || CONFIG.PLACEHOLDER;
  const title = escapeHtml(data.title || 'Untitled');
  const overview = escapeHtml(data.overview || '');
  const rating = data.rating ? escapeHtml(String(data.rating)) : '';
  const duration = data.duration ? escapeHtml(String(data.duration)) : '';
  const size = data.size ? escapeHtml(String(data.size)) : '';
  const vj = data.vj ? escapeHtml(String(data.vj)) : '';
  const cat = data.category ? escapeHtml(String(data.category)) : '';
  const isLive = data.type === 'channel';

  document.title = `${data.title || 'Title'} — HYPERCINEMA`;

  root.innerHTML = `
    <div class="title-hero">
      <img class="title-hero-img" src="${escapeHtml(poster)}" alt="" onerror="if(!this.dataset.tmdbFallback){this.dataset.tmdbFallback='1';this.src='/api/poster/'+encodeURIComponent('${data.id}')}else{this.onerror=null;this.src='${CONFIG.PLACEHOLDER}'}">
      <div class="title-hero-fade"></div>
      ${isLive || data.type === 'movie' ? `<div class="title-trending-badge"><span>🔥</span> ${isLive ? 'LIVE NOW' : 'TRENDING NOW'}</div>` : ''}
    </div>

    <div class="title-content">
      <h1 class="title-name">${title}</h1>
      <div class="title-stats">
        ${rating ? `<span class="title-stat"><span class="star">★</span> ${rating}</span>` : ''}
        ${duration ? `<span class="title-stat">⏱ ${duration}</span>` : ''}
        ${rating && !String(data.rating).includes('p') ? '' : rating && String(data.rating).match(/p|HD/i) ? `<span class="title-quality">${rating}</span>` : ''}
        ${data.rating && String(data.rating).match(/p|HD/i) ? '' : (data.quality ? `<span class="title-quality">${escapeHtml(String(data.quality))}</span>` : '<span class="title-quality">1080p HD</span>')}
      </div>
      <div class="title-submeta">
        ${vj ? `<span>${vj}</span>` : ''}
        ${cat ? `<span class="title-cat">📁 ${cat}</span>` : ''}
      </div>
      ${size || cat ? `<p class="title-tags">${[cat && !vj ? cat : '', size].filter(Boolean).map(escapeHtml).join(' · ')}</p>` : ''}
      <p class="title-overview">${overview || (isLive ? 'Live channel stream.' : '')}</p>

      <div id="player-wrap" class="title-player hidden">
        <video id="detail-player" controls playsinline webkit-playsinline crossorigin="anonymous"></video>
        <p class="player-tip">Connecting…</p>
      </div>

      <div class="title-actions">
        ${Array.isArray(data.streams) && data.streams.length > 1 ? `<label class="title-quality-picker">Video quality <select id="stream-quality">${data.streams.map((s, i) => `<option value="${i}" ${i === 0 ? 'selected' : ''}>${escapeHtml(s.quality || 'HD')}</option>`).join('')}</select></label>` : ''}
        ${data.streamUrl ? `<button type="button" class="btn btn-primary btn-lg title-play" id="btn-play">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          PLAY NOW
        </button>` : ''}
        ${data.downloadUrl ? `<button type="button" class="btn btn-gold btn-lg title-dl" id="btn-download">
          ↓ Download MP4${size ? ` (${size})` : ''}
        </button>` : ''}
        <div class="title-secondary-actions">
          <button type="button" class="btn btn-ghost title-secondary" id="btn-list">
            <span aria-hidden="true">＋</span> Add to My List
          </button>
          <button type="button" class="btn btn-ghost title-secondary" id="btn-share-2">
            <span aria-hidden="true">↗</span> Share
          </button>
        </div>
      </div>
    </div>
  `;

  const qualitySelect = document.getElementById('stream-quality');
  qualitySelect?.addEventListener('change', () => {
    const selected = titleData?.streams?.[Number(qualitySelect.value)];
    if (!selected?.streamUrl) return;
    titleData.streamUrl = selected.streamUrl;
    const video = document.getElementById('detail-player');
    if (video && !document.getElementById('player-wrap')?.classList.contains('hidden')) {
      video.pause(); video.src = selected.streamUrl; video.load(); video.play().catch(() => {});
    }
  });
  const playBtn = document.getElementById('btn-play');
  if (playBtn && data.streamUrl) {
    playBtn.addEventListener('click', () => Auth.requireWatch(startPlayback));
  }
  const dlBtn = document.getElementById('btn-download');
  if (dlBtn && data.downloadUrl) {
    dlBtn.addEventListener('click', () => {
      Auth.requireWatch(() => {
        if (typeof window.startDownload === 'function') {
          window.startDownload(data, dlBtn, root);
        } else {
          let notice = root.querySelector('.dl-progress-text');
          if (!notice) {
            const panel = document.createElement('div');
            panel.className = 'dl-progress';
            panel.innerHTML = '<p class="dl-progress-text" role="status" aria-live="polite"></p>';
            root.querySelector('.title-actions')?.before(panel);
            notice = panel.querySelector('.dl-progress-text');
          }
          if (notice) notice.textContent = 'Download could not start. Please refresh the page and try again.';
        }
      });
    });
  }
  document.getElementById('btn-list')?.addEventListener('click', () => {
    Auth.requireWatch(() => {
      const saved = JSON.parse(localStorage.getItem('hypercinema_saved') || '[]');
      const exists = saved.some(item => String(typeof item === 'object' ? item.id : item) === String(data.id));
      if (!exists) {
        saved.unshift({ id: String(data.id), type: data.type || 'movie', title: data.title || 'Untitled', poster: data.poster || data.backdrop || '', backdrop: data.backdrop || data.poster || '' });
        localStorage.setItem('hypercinema_saved', JSON.stringify(saved.slice(0, 100)));
      }
      document.getElementById('btn-list').textContent = '✓ On My List';
    });
  });
  const share = () => {
    const url = location.href;
    if (navigator.share) navigator.share({ title: data.title, url }).catch(() => {});
    else {
      navigator.clipboard?.writeText(url);
      alert('Link copied');
    }
  };
  document.getElementById('btn-share')?.addEventListener('click', share);
  document.getElementById('btn-share-2')?.addEventListener('click', share);
}

function startPlayback() {
  const wrap = document.getElementById('player-wrap');
  const video = document.getElementById('detail-player');
  const tip = wrap?.querySelector('.player-tip');
  const playBtn = document.getElementById('btn-play');
  if (!titleData?.streamUrl || !video) return;
  wrap.classList.remove('hidden');
  if (tip) tip.textContent = titleData.type === 'channel' ? 'Connecting to live stream…' : 'Loading…';
  if (typeof playStream === 'function') {
    playStream(video, titleData.streamUrl, { type: titleData.type, id: titleData.id });
    window.HC2Experience?.bindVideo(video, titleData);
  } else {
    video.src = titleData.streamUrl;
    video.play().catch(() => {});
  }
  if (playBtn) {
    playBtn.disabled = true;
    playBtn.innerHTML = 'Playing';
  }
  video.addEventListener('playing', () => { if (tip) tip.textContent = ''; }, { once: true });
  wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function loadTitle() {
  const route = parseRoute();
  const root = document.getElementById('title-root');
  if (!route) {
    root.innerHTML = '<p class="status error" style="padding:2rem">Title not found.</p>';
    return;
  }
  try {
    const data = await api(`/title/${route.type}/${encodeURIComponent(route.id)}`);
    renderDetail(data);
  } catch (err) {
    root.innerHTML = `<p class="status error" style="padding:2rem">${escapeHtml(err.message)}</p>
      <p style="text-align:center"><a class="btn btn-ghost" href="/">Back home</a></p>`;
  }
}

document.getElementById('btn-back')?.addEventListener('click', () => {
  if (history.length > 1) history.back();
  else location.href = '/';
});

document.addEventListener('DOMContentLoaded', () => {
  loadTitle();
});

window.addEventListener('beforeunload', () => {
  if (typeof destroyPlayer === 'function') destroyPlayer();
  const video = document.getElementById('detail-player');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
});
