<template>
  <section class="galaxy" aria-label="Interactive project graph">
    <ProjectForceGraph
      v-if="view==='galaxy'"
      ref="graph"
      :projects="filtered"
      @open="open"
    />

    <div v-else class="grid">
      <div v-for="proj in filtered" :key="proj.id" class="card" @click="open(proj)" role="button" tabindex="0" @keydown.enter="open(proj)">
        <div class="card__image"><img :src="proj.image" :alt="proj.title" @error="onImgError" /></div>
        <div class="card__content">
          <div class="card__meta">
            <span class="card__status" :data-state="proj.status">{{ proj.status }}</span>
            <span v-if="proj.flagship" class="card__flag">Flagship</span>
          </div>
          <h3 class="card__title">{{ proj.title }}</h3>
          <p class="card__summary">{{ proj.summary }}</p>
          <div class="card__tags"><span v-for="t in proj.tags" :key="t">{{ toSentenceCase(t) }}</span></div>
        </div>
      </div>
    </div>

    <ProjectModal :open="modalOpen" :project="active" @close="close" />
  </section>
</template>

<script>
import ProjectModal from './ProjectModal.vue';
import ProjectForceGraph from './ProjectForceGraph.vue';
import { projects } from '@/data/projects.js';

export default {
  name: 'ProjectGalaxy',
  components: { ProjectModal, ProjectForceGraph },
  props: {
    selectedId: { type: String, default: null }
  },
  data() {
    return {
      view: 'galaxy',
      modalOpen: false,
      active: null,
      items: projects,
    }
  },
  computed: {
    filtered() {
      // Search/tag filtering can be reintroduced with the toolbar;
      // the graph currently showcases every project.
      return this.items;
    },
  },
  mounted() {
    if (this.selectedId) {
      const found = this.items.find(p => p.id === this.selectedId);
      if (found) { this.open(found); }
    }
    window.addEventListener('keydown', this.onKeyDown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKeyDown);
  },
  methods: {
    onKeyDown(e) {
      // Alt+8 toggles between the node graph and grid views
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'Digit8' || e.key === '8')) {
        e.preventDefault();
        this.view = this.view === 'galaxy' ? 'grid' : 'galaxy';
        return;
      }
      if (this.modalOpen) {
        if (e.key === 'Escape') { e.preventDefault(); this.close(); }
        return;
      }
      if (e.key === 'Escape' && this.$refs.graph?.exitFullscreenIfOpen()) {
        e.preventDefault();
      }
    },
    toSentenceCase(t) {
      if (!t) return '';
      const s = String(t);
      return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    },
    open(proj) {
      this.active = proj;
      this.modalOpen = true;
      // push deep link without leaving the page
      if (this.$route?.name === 'projects') {
        this.$router.replace({ name: 'projects', params: { id: proj.id } });
      }
    },
    close() {
      this.modalOpen = false;
      this.active = null;
      if (this.$route?.params?.id) {
        this.$router.replace({ name: 'projects' });
      }
    },
    onImgError(e) {
      e.target.src = '/icon.png';
      e.target.style.objectFit = 'contain';
      e.target.style.padding = '10px';
    }
  }
}
</script>

<style scoped>
.galaxy { width: 100%; display: grid; }

.grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 24px; }
@media (max-width: 1024px) { .grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }

.card { border: 1px solid var(--color-border, rgba(255,255,255,0.08)); border-radius: 10px; overflow: hidden; background: var(--color-surface, #1a1a1a); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px var(--color-shadow, rgba(0,0,0,0.4)); border-color: var(--c-accent, #c8f542); }
.card__image { height: 220px; overflow: hidden; background: var(--color-surface-2, #222); }
.card__image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.card:hover .card__image img { transform: scale(1.04); }
.card__content { padding: 20px; }
.card__meta { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.card__status { font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 3px 10px; border-radius: 999px; font-family: var(--font-sans); }
.card__status[data-state="live"] { background: rgba(200,245,66,0.15); color: #c8f542; border: 1px solid rgba(200,245,66,0.4); }
.card__status[data-state="building"] { background: rgba(245,200,66,0.12); color: #f5c842; border: 1px solid rgba(245,200,66,0.35); }
.card__flag { font-size: 0.66rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: var(--c-accent, #c8f542); color: #0a0a0a; }
.card__title { font-family: var(--font-display, 'Space Grotesk', sans-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-heading, #f5f4f0); margin: 0 0 8px; }
.card__summary { font-size: 0.875rem; color: var(--color-text-muted, #888); line-height: 1.6; margin-bottom: 14px; }
.card__tags { display: flex; gap: 6px; flex-wrap: wrap; }
.card__tags span { font-size: 0.72rem; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--color-border, rgba(255,255,255,0.12)); color: var(--color-text-muted, #888); font-family: var(--font-sans); transition: background 0.2s, border-color 0.2s, color 0.2s; }
.card:hover .card__tags span { background: var(--c-accent, #c8f542); border-color: var(--c-accent, #c8f542); color: #0a0a0a; }

@media (max-width: 640px) {
  .card { border-radius: 12px; }
  .card__image { height: 190px; }
}
</style>
