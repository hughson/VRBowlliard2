/* The Live page: table 2's YouTube stream.
 *
 * Set ONE of these:
 *  - CHANNEL_ID: the YouTube channel's id (starts "UC", from YouTube Studio → Settings →
 *    Channel → Advanced, or youtube.com/account_advanced). The player then shows
 *    whatever that channel is streaming right now, so a new broadcast needs no change here.
 *  - VIDEO_ID: one fixed live video's id (the part after watch?v=). Use it instead if the
 *    channel streams more than one thing at a time.
 *
 * Nothing from YouTube is loaded until the visitor presses play: the page promises no
 * cookies and no tracking, and YouTube's player sets its own once it loads. */
(function () {
  'use strict';

  const CHANNEL_ID = 'UCT8Q4j7VuR7ckyjAaNOS8dA';
  const VIDEO_ID = '';

  const app = document.getElementById('live-app');
  if (!app) return;

  const poster = new URL('../assets/last-rack.webp', document.currentScript.src).href;

  function src() {
    const opts = 'autoplay=1&rel=0&modestbranding=1&playsinline=1';
    if (VIDEO_ID) return `https://www.youtube.com/embed/${encodeURIComponent(VIDEO_ID)}?${opts}`;
    return `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(CHANNEL_ID)}&${opts}`;
  }

  if (!CHANNEL_ID && !VIDEO_ID) {
    app.innerHTML = `
      <div class="live-frame live-off" style="--poster:url('${poster}')">
        <div class="live-cover">
          <span class="live-tag off">Off air</span>
          <p>The stream isn't on yet. Check back soon.</p>
        </div>
      </div>`;
    return;
  }

  app.innerHTML = `
    <div class="live-frame" style="--poster:url('${poster}')">
      <button class="live-cover" type="button" aria-label="Play the table 2 stream">
        <span class="live-tag">Live</span>
        <span class="live-play" aria-hidden="true"></span>
        <p>Watch table 2</p>
        <small>Pressing play loads YouTube's player, which sets YouTube's cookies.</small>
      </button>
    </div>`;

  app.querySelector('.live-cover').addEventListener('click', () => {
    const frame = app.querySelector('.live-frame');
    frame.innerHTML = `<iframe src="${src()}" title="The Last Rack, table 2 live"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }, { once: true });
})();
