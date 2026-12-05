(() => {
  // icons from https://uxwing.com/tag/music-icons?page=2

  const template = document.createElement('template');
  template.innerHTML = `
    <style>
      * {
        box-sizing: border-box;
        line-height: normal;
      }

      #audio {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      #audio .inline {
        flex: none;
        display: inline-flex;
        align-items: center;
      }
      #audio .button {
        width: var(--music-player-button-size, 40px);
        height: var(--music-player-button-size, 40px);
        cursor: pointer;
      }
      #audio .button svg {
        width: 100%;
        height: 100%;
      }
      /* The play/pause button is the larger one; it may stick out past the player's edges */
      #audio .button.fa-play,
      #audio .button.fa-pause {
        width: var(--music-player-play-size, var(--music-player-button-size, 40px));
        height: var(--music-player-play-size, var(--music-player-button-size, 40px));
        border-radius: 50%;
        background: var(--music-player-play-background, transparent);
        box-shadow: var(--music-player-play-shadow, none);
      }
      /* Colour hooks, set from the page's CSS (defaults keep everything in the text colour) */
      #audio .button.fa-play svg circle,
      #audio .button.fa-pause svg circle {
        stroke: var(--music-player-play-color, currentColor);
        stroke-width: var(--music-player-play-ring, 24);
      }
      #audio .button.fa-play svg path,
      #audio .button.fa-pause svg path {
        fill: var(--music-player-play-color, currentColor);
      }
      #audio .button.fa-play svg path[stroke] {
        stroke: var(--music-player-play-color, currentColor);
      }
      #audio .button.fa-back svg path,
      #audio .button.fa-next svg path {
        fill: var(--music-player-skip-color, currentColor);
      }
      #audio .caption {
        flex: 1;
        min-width: 0;
        margin-left: 6px;
        overflow: hidden;
        white-space: nowrap;
      }
      /* Long track names scroll left in a seamless loop (two copies side by side) */
      #audio .caption.is-scrolling {
        -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 16px), transparent 100%);
        mask-image: linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 16px), transparent 100%);
      }
      .caption-track {
        display: inline-flex;
        will-change: transform;
      }
      .caption.is-scrolling .caption-copy {
        padding-right: 48px;
      }
      #audio .caption a {
        color: inherit;
      }
      .fa-play svg#pause,
      .fa-pause svg#play {
        display: none;
      }
      .button svg path {
        fill: currentColor;
      }
      .button, .caption, .inline {
        color: inherit;
      }
      #audio > .inline:first-child {
        margin-right: 6px;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.14em;
      }
      /* Fade only the icon on hover; the play button's solid background must stay opaque */
      #audio .button:hover svg {
        opacity: 0.75;
      }
    </style>
    <div id="audio">
        <div class="inline">LISTEN</div>
        <div class="inline button fa-back">
          <svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 512"><path fill="currentColor" fill-rule="nonzero" d="M256 34.33c-61.22 0-116.64 24.82-156.74 64.92-40.11 40.11-64.93 95.55-64.93 156.76 0 61.21 24.82 116.63 64.93 156.74 40.1 40.1 95.52 64.92 156.74 64.92 61.21 0 116.64-24.82 156.75-64.92 40.1-40.11 64.92-95.53 64.92-156.74 0-61.23-24.82-116.65-64.92-156.76-40.11-40.1-95.53-64.92-156.75-64.92zM145.53 269.8c-10.29-9.17-10.01-17.33 0-26.62l86.09-76.78c11.21-7.03 22.9-2.9 22.59 11.73l-.12 43.14 61.54-54.87c11.2-7.03 22.89-2.9 22.58 11.73l-.44 154.47c-.96 15.86-10.01 20.21-23.36 12.87l-60.52-53.95-.11 41.08c-.96 15.86-10.02 20.21-23.38 12.87l-84.87-75.67zM74.98 74.98C121.31 28.66 185.32 0 256 0c70.69 0 134.7 28.66 181.02 74.98C483.34 121.31 512 185.32 512 256.01c0 70.68-28.66 134.69-74.98 181.01C390.7 483.34 326.68 512 256 512s-134.69-28.66-181.02-74.98C28.66 390.7 0 326.69 0 256.01c0-70.68 28.66-134.7 74.98-181.03z"/></svg>
        </div>
        <div class="inline button fa-play">
          <svg id="play" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><circle cx="256" cy="256" r="244" fill="none" stroke="currentColor" stroke-width="24"/><path fill="currentColor" stroke="currentColor" stroke-width="24" stroke-linejoin="round" d="M218 180 L340 256 L218 332 Z"/></svg>
          <svg id="pause" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><circle cx="256" cy="256" r="244" fill="none" stroke="currentColor" stroke-width="24"/><path fill="currentColor" d="M190 168h36a10 10 0 0 1 10 10v156a10 10 0 0 1-10 10h-36a10 10 0 0 1-10-10V178a10 10 0 0 1 10-10zm96 0h36a10 10 0 0 1 10 10v156a10 10 0 0 1-10 10h-36a10 10 0 0 1-10-10V178a10 10 0 0 1 10-10z"/></svg>
        </div>
        <div class="inline button fa-next">
          <svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 512"><path fill="currentColor" fill-rule="nonzero" d="M256 0c70.69 0 134.7 28.66 181.02 74.98C483.34 121.31 512 185.32 512 256.01c0 70.68-28.66 134.69-74.98 181.01C390.7 483.34 326.68 512 256 512s-134.69-28.66-181.02-74.98C28.66 390.7 0 326.69 0 256.01c0-70.68 28.66-134.7 74.98-181.03C121.31 28.66 185.32 0 256 0zm110.47 269.8c10.3-9.17 10.02-17.33 0-26.62l-86.09-76.78c-11.21-7.03-22.9-2.9-22.59 11.73l.12 43.14-61.54-54.87c-11.2-7.03-22.89-2.9-22.59 11.73l.45 154.47c.96 15.86 10.01 20.21 23.37 12.87l60.51-53.95.12 41.08c.96 15.86 10.01 20.21 23.36 12.87l84.88-75.67zm46.28-170.55C372.64 59.15 317.22 34.33 256 34.33S139.36 59.15 99.26 99.25c-40.11 40.11-64.93 95.55-64.93 156.76 0 61.21 24.82 116.63 64.93 156.74 40.1 40.1 95.52 64.92 156.74 64.92 61.21 0 116.64-24.82 156.75-64.92 40.1-40.11 64.92-95.53 64.92-156.74 0-61.23-24.82-116.65-64.92-156.76z"/></svg>
        </div>
      <div class="caption"></div>
    </div>
  `;

  function AudioSample(src, name) {
    this.src = src;
    this.name = name;
  }


  class MusicPlayer extends HTMLElement {
    constructor() {
      super();
      this.samples = [];
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    connectedCallback() {
      this.playBtn = this.shadowRoot.querySelector('.button.fa-play');
      this.nextBtn = this.shadowRoot.querySelector('.button.fa-next');
      this.backBtn = this.shadowRoot.querySelector('.button.fa-back');
      this.caption = this.shadowRoot.querySelector('.caption');

      // Re-check whether the track name needs to scroll when the player is resized or fonts load
      this.resizeObserver = new ResizeObserver(() => this.updateMarquee());
      this.resizeObserver.observe(this.caption);

      // Pause the scrolling track name while hovered, so it can be read
      this.caption.addEventListener('mouseenter', () => this.marqueeAnimation?.pause());
      this.caption.addEventListener('mouseleave', () => this.marqueeAnimation?.play());
      document.fonts?.ready.then(() => this.updateMarquee());

      this.curIdx = 0;
      this.playing = false;

      if (this.nextBtn) this.nextBtn.addEventListener('click', this.playNext.bind(this, 1));
      if (this.backBtn) this.backBtn.addEventListener('click', this.playNext.bind(this, -1));
      if (this.playBtn) this.playBtn.addEventListener('click', this.playClick.bind(this));

      this.setColor();
      this.loadAudioFiles();

      if (this.samples.length > 0) {
        this.showTrackName();
      }
    }

    setColor() {
      const color = getComputedStyle(this).color || '#000';
    
      // Explicitly apply fill to path elements (Safari fix)
      this.shadowRoot.querySelectorAll('.button svg path').forEach((path) => {
        path.setAttribute('fill', color);
      });
      this.shadowRoot.querySelectorAll('.button svg circle').forEach((circle) => {
        circle.setAttribute('stroke', color);
      });
      this.shadowRoot.querySelectorAll('.button svg path[stroke]').forEach((path) => {
        path.setAttribute('stroke', color);
      });
    
      // Fallback, keep this too
      this.shadowRoot.querySelector('#audio').style.setProperty('color', color);
    }

    loadAudioFiles() {
      const audioFiles = this.getAttribute('audio-files');
      if (audioFiles) {
        const parsedFiles = JSON.parse(audioFiles);
        this.samples = parsedFiles.map((file) => {
          const audio = new AudioSample(file.src, file.name);
          audio.link = file.link;
          return audio;
        });
        this.samples = this.samples.sort(() => Math.random() - 0.5);
      }
    }

    createSound() {
      const sample = this.samples[this.curIdx];

      if (!sample) {
        return;
      }

      if (this.sound) {
        this.sound.unload();
      }

      this.sound = new Howl({ src: [sample.src] });
      this.sound.on('end', () => this.playNext(1));
    }

    playClick() {
      if (this.samples.length === 0) {
        return;
      }

      if (this.sound && this.sound.playing()) {
        this.playBtn.classList.remove('fa-pause');
        this.playBtn.classList.add('fa-play');
        this.sound.pause();
        this.playing = false;
      } else {
        if (!this.sound) {
          this.createSound();
        }
        this.playBtn.classList.remove('fa-play');
        this.playBtn.classList.add('fa-pause');
        this.sound.play();
        this.playing = true;
        this.showTrackName();
      }
    }

    playNext(direction = 1) {
      if (this.samples.length === 0) {
        return;
      }

      this.curIdx = (this.curIdx + direction + this.samples.length) % this.samples.length;

      if (this.playing) {
        this.createSound();
        this.playBtn.classList.remove('fa-play');
        this.playBtn.classList.add('fa-pause');
        this.sound.play();
      }

      this.showTrackName();
    }

    showTrackName() {
      const sample = this.samples[this.curIdx];

      if (!sample) {
        this.caption.textContent = '';
        return;
      }

      const label = sample.link ? `<a href='${sample.link}'>${sample.name}</a>` : sample.name;
      this.caption.innerHTML = `<span class="caption-track"><span class="caption-copy">${label}</span></span>`;
      this.updateMarquee();
    }

    // Scroll speed for long track names, in pixels per second
    static MARQUEE_SPEED = 35;

    updateMarquee() {
      const track = this.caption.querySelector('.caption-track');
      if (!track) return;

      this.marqueeAnimation?.cancel();
      this.marqueeAnimation = null;

      const copy = track.querySelector('.caption-copy');
      track.querySelectorAll('.caption-copy + .caption-copy').forEach((clone) => clone.remove());
      this.caption.classList.remove('is-scrolling');

      if (copy.offsetWidth <= this.caption.clientWidth) return;

      this.caption.classList.add('is-scrolling');
      const distance = copy.offsetWidth; // includes the gap padding added by .is-scrolling
      const clone = copy.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.append(clone);

      // Scroll with the Web Animations API, using plain pixel values: Safari doesn't reliably
      // run CSS @keyframes that use var(). The first 12% of each loop is a pause at the start,
      // so the moving part runs at MARQUEE_SPEED.
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || !track.animate) return;

      const duration = (distance / MusicPlayer.MARQUEE_SPEED / 0.88) * 1000;
      this.marqueeAnimation = track.animate(
        [
          { transform: 'translateX(0)', offset: 0 },
          { transform: 'translateX(0)', offset: 0.12 },
          { transform: `translateX(-${distance}px)`, offset: 1 },
        ],
        { duration, iterations: Infinity, easing: 'linear' }
      );
    }
  }

  customElements.define('music-player', MusicPlayer);

  return MusicPlayer;
})();
