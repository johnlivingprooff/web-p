<template>
  <div
    class="latest-player"
    :class="{ 'latest-player--playing': playing }"
    role="region"
    :aria-label="`Latest episode: ${episode.title}`"
  >
    <div class="latest-player__art">
      <img :src="episode.image || '/imgs/the podcast.png'" :alt="episode.title" />
    </div>

    <div class="latest-player__body">
      <div class="latest-player__eyebrow">
        <span class="latest-player__pulse" aria-hidden="true"></span>
        Latest episode <span class="latest-player__sep">·</span> Ep. {{ episode.number }}
      </div>

      <router-link :to="`/podcast/${episode.slug}`" class="latest-player__title">
        {{ episode.title }}
      </router-link>

      <div class="latest-player__meta">
        <span>{{ formatDate(episode.date) }}</span>
        <span v-if="episode.duration" class="latest-player__dot">·</span>
        <span v-if="episode.duration">{{ episode.duration }}</span>
      </div>

      <p class="latest-player__desc">{{ truncated }}</p>

      <div class="latest-player__controls">
        <button
          class="latest-player__play"
          @click="toggle"
          :aria-label="playing ? 'Pause episode' : 'Play episode'"
        >
          <svg v-if="!playing" viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          <span>{{ playing ? 'Pause' : 'Play episode' }}</span>
        </button>

        <div class="latest-player__scrubber" @click="seek" aria-label="Seek" :title="playing ? 'Seek' : 'Play to seek'">
          <div class="latest-player__track">
            <div class="latest-player__progress" :style="{ width: progressPct + '%' }"></div>
            <div class="latest-player__thumb" :style="{ left: progressPct + '%' }"></div>
          </div>
        </div>

        <span class="latest-player__time">{{ currentFmt }} / {{ durationFmt }}</span>
      </div>

      <div class="latest-player__links">
        <router-link :to="`/podcast/${episode.slug}`" class="latest-player__link">Episode notes →</router-link>
        <span class="latest-player__links-sep">·</span>
        <a
          :href="episode.spotifyUrl || 'https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ'"
          target="_blank"
          rel="noopener noreferrer"
          class="latest-player__link"
        >Listen on Spotify ↗</a>
      </div>
    </div>
  </div>
</template>

<script>
import { playerStore } from '@/playerStore.js';
import { stripHtml } from '@/data/episodes.js';

export default {
  name: 'LatestEpisodePlayer',
  props: {
    episode: { type: Object, required: true },
  },
  data() {
    return { store: playerStore };
  },
  computed: {
    isActive() { return this.store.episode?.slug === this.episode.slug; },
    playing() { return this.isActive && this.store.playing; },
    fallbackDuration() {
      const parts = String(this.episode.duration || '').split(':').map(Number);
      return parts.length === 2 && parts.every(Number.isFinite) ? parts[0] * 60 + parts[1] : 0;
    },
    effectiveDuration() {
      return this.isActive && this.store.duration ? this.store.duration : this.fallbackDuration;
    },
    progressPct() {
      const current = this.isActive ? this.store.current : 0;
      return this.effectiveDuration ? Math.min(100, (current / this.effectiveDuration) * 100) : 0;
    },
    currentFmt() { return this.fmt(this.isActive ? this.store.current : 0); },
    durationFmt() { return this.fmt(this.effectiveDuration) || '0:00'; },
    truncated() {
      const text = stripHtml(this.episode.description || '');
      return text.length > 150 ? text.slice(0, 150).trimEnd() + '…' : text;
    },
  },
  methods: {
    toggle() {
      this.store.toggle(this.episode);
    },
    seek(e) {
      if (!this.isActive || !this.store.duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      this.store.seek((e.clientX - rect.left) / rect.width);
    },
    fmt(s) {
      if (!s || !Number.isFinite(s)) return '0:00';
      return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
    },
    formatDate(d) {
      if (!d) return '';
      try {
        return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      } catch { return d; }
    },
  },
};
</script>

<style scoped>
.latest-player {
  position: relative;
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  padding: 28px;
  border-radius: 16px;
  background: radial-gradient(circle at 12% 20%, rgba(200, 245, 66, 0.08), transparent 45%),
              linear-gradient(135deg, var(--c-dark-2, #1a1a1a), var(--c-black, #0a0a0a));
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  font-family: var(--font-sans);
  transition: border-color 0.3s, box-shadow 0.3s;
}

.latest-player--playing {
  border-color: rgba(200, 245, 66, 0.3);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(200, 245, 66, 0.06);
}

.latest-player__art {
  position: relative;
  width: 180px;
  height: 180px;
  flex-shrink: 0;
}

.latest-player__art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 12px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.latest-player--playing .latest-player__art img {
  animation: artPulse 2.4s ease-in-out infinite;
}

@keyframes artPulse {
  0%, 100% { box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 0 rgba(200, 245, 66, 0.25); }
  50% { box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 8px rgba(200, 245, 66, 0); }
}

.latest-player__body { min-width: 0; }

.latest-player__eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-accent, #c8f542);
  margin-bottom: 10px;
}

.latest-player__pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--c-accent, #c8f542);
  flex-shrink: 0;
}
.latest-player--playing .latest-player__pulse { animation: livePulse 1.4s ease-in-out infinite; }

@keyframes livePulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.75); }
}

.latest-player__sep { opacity: 0.45; }

.latest-player__title {
  display: block;
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: clamp(1.3rem, 2.8vw, 2rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-heading, #f5f4f0);
  text-decoration: none;
  margin-bottom: 8px;
  transition: color 0.2s;
}
.latest-player__title:hover { color: var(--c-accent, #c8f542); }

.latest-player__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: var(--color-text-muted, #888);
  margin-bottom: 12px;
}
.latest-player__dot { opacity: 0.5; }

.latest-player__desc {
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--color-text-muted, #888);
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.latest-player__controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.latest-player__play {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 12px 22px;
  border: none;
  border-radius: 999px;
  background: var(--c-accent, #c8f542);
  color: #0a0a0a;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.latest-player__play:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(200, 245, 66, 0.3);
}

.latest-player__scrubber {
  flex: 1;
  min-width: 0;
  padding: 10px 0;
  cursor: pointer;
}

.latest-player__track {
  position: relative;
  height: 4px;
  border-radius: 99px;
  background: rgba(245, 244, 240, 0.15);
}

.latest-player__progress {
  position: absolute;
  inset: 0;
  right: auto;
  border-radius: 99px;
  background: var(--c-accent, #c8f542);
  transition: width 0.1s linear;
}

.latest-player__thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--c-accent, #c8f542);
  transition: transform 0.15s;
}
.latest-player__scrubber:hover .latest-player__thumb { transform: translate(-50%, -50%) scale(1); }

.latest-player__time {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: rgba(245, 244, 240, 0.5);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.latest-player__links {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  font-size: 0.78rem;
}
.latest-player__link {
  color: var(--color-text-muted, #888);
  text-decoration: none;
  transition: color 0.2s;
}
.latest-player__link:hover { color: var(--c-accent, #c8f542); }
.latest-player__links-sep { color: rgba(245, 244, 240, 0.25); }

@media (max-width: 640px) {
  .latest-player {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
  }
  .latest-player__art { width: 120px; height: 120px; }
  .latest-player__controls { flex-wrap: wrap; gap: 12px; }
  .latest-player__scrubber { flex-basis: 100%; order: 3; }
  .latest-player__time { margin-left: auto; }
}
</style>
