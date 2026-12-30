import { reactive } from 'vue';

let audioEl = null;

export const playerStore = reactive({
  episode: null,   // full episode object
  playing: false,
  current: 0,
  duration: 0,

  bindAudio(el) {
    audioEl = el;
  },

  play(episode) {
    if (this.episode?.slug !== episode.slug) {
      this.episode = episode;
      this.current = 0;
      this.duration = 0;
    }
    this.playing = true;
  },

  toggle(episode) {
    if (episode && this.episode?.slug !== episode.slug) {
      this.play(episode);
    } else {
      this.playing = !this.playing;
    }
  },

  seek(fraction) {
    if (!audioEl || !this.duration || !Number.isFinite(this.duration)) return;
    const pct = Math.max(0, Math.min(1, fraction));
    audioEl.currentTime = pct * this.duration;
    this.current = pct * this.duration;
  },

  close() {
    this.episode = null;
    this.playing = false;
    this.current = 0;
    this.duration = 0;
  },
});
