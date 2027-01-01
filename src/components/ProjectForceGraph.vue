<template>
  <div ref="wrapRef" class="fg-wrap">
  <div
    ref="viewportRef"
    class="fg"
    :class="{
      'fg--grabbing': interaction?.type === 'pan',
      'fg--full': fullscreen,
      'fg--animating': animating,
    }"
    @pointerdown="onBackgroundDown"
  >
    <!-- Fullscreen top bar -->
    <div v-if="fullscreen" class="fg__topbar">
      <span class="fg__topbar-title">Projects · Node graph</span>
      <div class="fg__topbar-actions">
        <span class="fg__esc-hint">Press <kbd>Esc</kbd> to exit</span>
        <button type="button" class="fg__exit" @click="exitFullscreen" aria-label="Exit full screen">
          Exit full screen
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <!-- World (panned + zoomed) -->
    <div class="fg__world" :style="worldStyle">
      <svg class="fg__links" width="1" height="1" aria-hidden="true">
        <line
          v-for="n in nodes"
          :key="`link-${n.id}`"
          x1="0"
          y1="0"
          :x2="n.x"
          :y2="n.y"
          class="fg__link"
          :class="{ 'fg__link--flagship': n.project.flagship }"
        />
      </svg>

      <!-- Fixed center core (the red dot) -->
      <div class="fg__core" aria-hidden="true">
        <span class="fg__core-ring"></span>
        <img src="/imgs/red-dot-icon.jpg" alt="" />
      </div>

      <!-- Project nodes -->
      <button
        v-for="n in nodes"
        :key="n.id"
        type="button"
        class="fg__node"
        :class="{
          'is-flagship': n.project.flagship,
          'is-building': n.project.status === 'building',
          'is-dragging': dragId === n.id,
        }"
        :style="nodeTransform(n)"
        :aria-label="`${n.project.title} (${n.project.status}). Open project details`"
        @pointerdown="onNodeDown($event, n)"
        @click="onNodeClick($event, n)"
        @mouseenter="onNodeEnter(n)"
        @mouseleave="onNodeLeave"
        @focus="onNodeEnter(n)"
        @blur="onNodeLeave"
      >
        <span class="fg__dot" :style="{ '--tint': tintFor(n.project) }">
          <span v-if="n.project.flagship" class="fg__star" aria-hidden="true">★</span>
        </span>
        <span class="fg__label" :style="{ '--tint': tintFor(n.project) }">{{ n.project.title }}</span>
      </button>
    </div>

    <!-- Hover / focus detail card (screen space, non-interactive) -->
    <Transition name="card">
      <div v-if="hovered && dragId !== hovered.id" class="fg__card" :style="cardStyle" aria-hidden="true">
        <div class="fg__card-top">
          <span class="fg__card-status" :data-state="hovered.project.status">{{ hovered.project.status }}</span>
          <span v-if="hovered.project.flagship" class="fg__card-flag">Flagship</span>
        </div>
        <h4 class="fg__card-title">{{ hovered.project.title }}</h4>
        <p class="fg__card-summary">{{ hovered.project.summary }}</p>
        <div class="fg__card-tags">
          <span v-for="t in (hovered.project.tags || []).slice(0, 4)" :key="t">{{ sentenceCase(t) }}</span>
        </div>
        <span class="fg__card-cta">Click node for details →</span>
      </div>
    </Transition>

    <!-- Graph controls -->
    <div class="fg__controls" role="group" aria-label="Graph controls">
      <button type="button" class="fg__ctrl" @click="zoomCenter(1.25)" aria-label="Magnify" title="Magnify (+)">+</button>
      <button type="button" class="fg__ctrl" @click="zoomCenter(0.8)" aria-label="Minimize" title="Minimize (−)">−</button>
      <button type="button" class="fg__ctrl fg__ctrl--reset" @click="resetView" aria-label="Reset view" title="Reset view (0)">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>
      </button>
      <button type="button" class="fg__ctrl" @click="toggleFullscreen" :aria-label="fullscreen ? 'Exit full screen' : 'Full screen'" :title="fullscreen ? 'Exit full screen (Esc)' : 'Full screen'">
        <svg v-if="!fullscreen" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg>
        <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5"/></svg>
      </button>
    </div>

    <p class="fg__hint">
      {{ fullscreen
        ? 'Esc to exit · + / − magnify / minimize · 0 reset · drag nodes to rearrange'
        : 'Drag nodes to rearrange · scroll to zoom · drag empty space to pan · click for details' }}
    </p>
  </div>
  </div>
</template>

<script>
const REPULSION = 14000;
const SPRING = 0.02;
const DAMPING = 0.84;
const MAX_SPEED = 26;
const MIN_ZOOM = 0.55;
const MAX_ZOOM = 2.2;

export default {
  name: 'ProjectForceGraph',
  props: {
    projects: { type: Array, required: true },
  },
  emits: ['open'],
  data() {
    return {
      nodes: [],
      size: { w: 0, h: 0 },
      pan: { x: 0, y: 0 },
      zoom: 1,
      dragId: null,
      hoverId: null,
      interaction: null,
      suppressClick: false,
      raf: 0,
      resizeObs: null,
      reducedMotion: false,
      fullscreen: false,
      animating: false,
      autoTriggered: false,
      dismissed: false,
      hasScrolled: false,
      prevBodyOverflow: '',
    };
  },
  computed: {
    worldStyle() {
      return {
        transform: `translate(${this.size.w / 2 + this.pan.x}px, ${this.size.h / 2 + this.pan.y}px) scale(${this.zoom})`,
      };
    },
    hovered() {
      return this.nodes.find((n) => n.id === this.hoverId) || null;
    },
    cardStyle() {
      const n = this.hovered;
      if (!n || !this.size.w) return {};
      const sx = this.size.w / 2 + this.pan.x + n.x * this.zoom;
      const sy = this.size.h / 2 + this.pan.y + n.y * this.zoom;
      const W = 268;
      const H = 214;
      let left = sx + 24;
      if (left + W > this.size.w - 12) left = sx - W - 24;
      left = Math.max(12, Math.min(left, this.size.w - W - 12));
      let top = sy - 48;
      top = Math.max(12, Math.min(top, this.size.h - H - 12));
      return { left: `${left}px`, top: `${top}px`, width: `${W}px` };
    },
  },
  mounted() {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.measure();
    this.initNodes();

    if (this.$refs.viewportRef && 'ResizeObserver' in window) {
      this.resizeObs = new ResizeObserver(() => this.measure());
      this.resizeObs.observe(this.$refs.viewportRef);
    }
    this.$refs.viewportRef?.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.handleKey);
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.$refs.viewportRef?.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.handleKey);
    window.removeEventListener('pointermove', this.onWinMove);
    window.removeEventListener('pointerup', this.onWinUp);
    window.removeEventListener('pointercancel', this.onWinUp);
    if (this.fullscreen) this.unlockScroll();
  },
  methods: {
    measure() {
      const el = this.$refs.viewportRef;
      if (!el) return;
      // offsetWidth/Height ignore FLIP transforms, so animation doesn't trigger resize churn
      const next = { w: el.offsetWidth, h: el.offsetHeight };
      const resized = this.nodes.length &&
        (Math.abs(next.w - this.size.w) > 48 || Math.abs(next.h - this.size.h) > 48);
      this.size = next;
      if (resized) {
        this.applyAnchors();
        if (!this.reducedMotion) this.reheat();
      }
    },

    /* ---------- Simulation ---------- */

    ellipseRadii() {
      const w = this.size.w || 1120;
      const h = this.size.h || 680;
      return {
        rx: Math.max(170, w / 2 - 112),
        ry: Math.max(140, h / 2 - 74),
      };
    },

    anchorFor(i, total) {
      const GOLDEN = Math.PI * (3 - Math.sqrt(5));
      const { rx, ry } = this.ellipseRadii();
      const t = total === 1 ? 0.55 : i / (total - 1);
      const spread = 0.34 + 0.66 * Math.sqrt(t);
      const angle = i * GOLDEN;
      return {
        tx: Math.cos(angle) * rx * spread,
        ty: Math.sin(angle) * ry * spread,
      };
    },

    initNodes() {
      const total = this.projects.length;
      this.nodes = this.projects.map((project, i) => {
        const { tx, ty } = this.anchorFor(i, total);
        const labelLen = (project.title || '').length;
        const r = project.flagship ? 52 : Math.min(88, Math.max(30, labelLen * 3.2));
        return { id: project.id, project, x: tx, y: ty, tx, ty, vx: 0, vy: 0, r };
      });

      if (this.reducedMotion) {
        for (let i = 0; i < 420; i++) this.step();
      } else {
        this.reheat();
      }
    },

    applyAnchors() {
      const total = this.nodes.length;
      this.nodes.forEach((n, i) => {
        const { tx, ty } = this.anchorFor(i, total);
        n.tx = tx;
        n.ty = ty;
      });
    },

    bounds() {
      return {
        x: this.size.w ? this.size.w / 2 - 96 : 464,
        y: this.size.h ? this.size.h / 2 - 56 : 284,
      };
    },

    reheat() {
      cancelAnimationFrame(this.raf);
      const loop = () => {
        const moving = this.step();
        if (moving) this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    },

    step() {
      const nodes = this.nodes;
      if (!nodes.length) return false;

      // Pairwise repulsion + collision
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          let dx = a.x - b.x;
          let dy = a.y - b.y;
          let d2 = dx * dx + dy * dy;
          if (d2 < 0.01) {
            dx = (Math.random() - 0.5) * 2;
            dy = (Math.random() - 0.5) * 2;
            d2 = dx * dx + dy * dy + 0.01;
          }
          const d = Math.sqrt(d2);
          const ux = dx / d;
          const uy = dy / d;

          const force = REPULSION / d2;
          a.vx += ux * force;
          a.vy += uy * force;
          b.vx -= ux * force;
          b.vy -= uy * force;

          const minD = a.r + b.r + 18;
          if (d < minD) {
            const overlap = (minD - d) / 2;
            a.x += ux * overlap;
            a.y += uy * overlap;
            b.x -= ux * overlap;
            b.y -= uy * overlap;
          }
        }
      }

      // Springs toward each node's anchor, then integrate + clamp to board
      const { x: bx, y: by } = this.bounds();
      let energy = 0;
      for (const n of nodes) {
        n.vx += (n.tx - n.x) * SPRING;
        n.vy += (n.ty - n.y) * SPRING;

        if (n.id === this.dragId) {
          n.vx = 0;
          n.vy = 0;
          continue;
        }

        n.vx *= DAMPING;
        n.vy *= DAMPING;
        const speed = Math.hypot(n.vx, n.vy);
        if (speed > MAX_SPEED) {
          n.vx = (n.vx / speed) * MAX_SPEED;
          n.vy = (n.vy / speed) * MAX_SPEED;
        }
        n.x += n.vx;
        n.y += n.vy;

        // Keep nodes (and their labels) inside the visible board
        if (n.x > bx) { n.x = bx; n.vx *= -0.3; }
        if (n.x < -bx) { n.x = -bx; n.vx *= -0.3; }
        if (n.y > by) { n.y = by; n.vy *= -0.3; }
        if (n.y < -by) { n.y = -by; n.vy *= -0.3; }

        energy += Math.abs(n.vx) + Math.abs(n.vy);
      }
      return energy > 0.06;
    },

    /* ---------- Rendering helpers ---------- */

    nodeTransform(n) {
      return { transform: `translate(${n.x}px, ${n.y}px)` };
    },

    tintFor(project) {
      const map = new Map([
        ['mobile', '#4db6ff'],
        ['app', '#60a5fa'],
        ['commerce', '#34d399'],
        ['education', '#a78bfa'],
        ['health', '#f472b6'],
        ['agri', '#86efac'],
        ['platform', '#f59e0b'],
        ['pos', '#22d3ee'],
        ['erp', '#fb7185'],
        ['enterprise', '#fb923c'],
        ['manufacturing', '#fcd34d'],
        ['creative', '#f472b6'],
        ['showcase', '#c8f542'],
      ]);
      const tag = (project.tags || []).find((t) => map.has(t));
      return tag ? map.get(tag) : 'rgba(255,215,0,0.8)';
    },

    sentenceCase(t) {
      if (!t) return '';
      const s = String(t);
      return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    },

    /* ---------- Pointer: drag nodes / pan ---------- */

    onNodeDown(e, n) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      this.dragId = n.id;
      this.hoverId = null;
      this.interaction = {
        type: 'node',
        id: n.id,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      window.addEventListener('pointermove', this.onWinMove);
      window.addEventListener('pointerup', this.onWinUp);
      window.addEventListener('pointercancel', this.onWinUp);
    },

    onBackgroundDown(e) {
      if (e.target.closest('.fg__controls, .fg__topbar')) return;
      if (e.button !== undefined && e.button !== 0) return;
      this.interaction = {
        type: 'pan',
        startX: e.clientX,
        startY: e.clientY,
        panX: this.pan.x,
        panY: this.pan.y,
        moved: false,
      };
      window.addEventListener('pointermove', this.onWinMove);
      window.addEventListener('pointerup', this.onWinUp);
      window.addEventListener('pointercancel', this.onWinUp);
    },

    onWinMove(e) {
      const it = this.interaction;
      if (!it) return;
      const dx = e.clientX - it.startX;
      const dy = e.clientY - it.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) it.moved = true;

      if (it.type === 'node') {
        const n = this.nodes.find((x) => x.id === it.id);
        const el = this.$refs.viewportRef;
        if (!n || !el) return;
        const rect = el.getBoundingClientRect();
        n.x = (e.clientX - rect.left - this.size.w / 2 - this.pan.x) / this.zoom;
        n.y = (e.clientY - rect.top - this.size.h / 2 - this.pan.y) / this.zoom;
        // Drop the node's anchor where the user leaves it so it stays put
        n.tx = n.x;
        n.ty = n.y;
        n.vx = 0;
        n.vy = 0;
        if (!this.reducedMotion) this.reheat();
      } else {
        this.pan.x = it.panX + dx;
        this.pan.y = it.panY + dy;
      }
    },

    onWinUp() {
      if (this.interaction?.type === 'node' && this.interaction.moved) {
        this.suppressClick = true;
      }
      this.dragId = null;
      this.interaction = null;
      window.removeEventListener('pointermove', this.onWinMove);
      window.removeEventListener('pointerup', this.onWinUp);
      window.removeEventListener('pointercancel', this.onWinUp);
      if (!this.reducedMotion) this.reheat();
    },

    onNodeClick(e, n) {
      if (this.suppressClick) {
        this.suppressClick = false;
        return;
      }
      this.$emit('open', n.project);
    },

    /* ---------- Hover card ---------- */

    onNodeEnter(n) {
      if (this.dragId) return;
      this.hoverId = n.id;
    },
    onNodeLeave() {
      this.hoverId = null;
    },

    /* ---------- Zoom ---------- */

    onWheel(e) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      this.zoomAt(e.clientX, e.clientY, factor);
    },

    zoomCenter(factor) {
      const el = this.$refs.viewportRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      this.zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
    },

    zoomAt(clientX, clientY, factor) {
      const el = this.$refs.viewportRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const cx = this.size.w / 2;
      const cy = this.size.h / 2;
      const wx = (sx - cx - this.pan.x) / this.zoom;
      const wy = (sy - cy - this.pan.y) / this.zoom;
      const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this.zoom * factor));
      this.pan.x = sx - cx - wx * k;
      this.pan.y = sy - cy - wy * k;
      this.zoom = k;
    },

    resetView() {
      this.zoom = 1;
      this.pan = { x: 0, y: 0 };
    },

    /* ---------- Scroll-to-fullscreen / Escape ---------- */

    onScroll() {
      this.hasScrolled = true;
      this.checkAutoEnter();
    },

    checkAutoEnter() {
      if (this.autoTriggered || this.dismissed || this.fullscreen || this.animating) return;
      const el = this.$refs.wrapRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const visible = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      if (visible / Math.max(1, rect.height) >= 0.45) {
        this.autoTriggered = true;
        window.removeEventListener('scroll', this.onScroll);
        this.enterFullscreen();
      }
    },

    toggleFullscreen() {
      if (this.fullscreen) this.exitFullscreen();
      else this.enterFullscreen();
    },

    async enterFullscreen() {
      if (this.fullscreen || this.animating) return;
      const el = this.$refs.viewportRef;
      if (!el) return;
      const first = el.getBoundingClientRect();
      this.fullscreen = true;
      this.dismissed = true;
      window.removeEventListener('scroll', this.onScroll);
      this.lockScroll();
      await this.$nextTick();
      const last = el.getBoundingClientRect();
      this.flip(el, first, last, true);
    },

    async exitFullscreen() {
      if (!this.fullscreen || this.animating) return;
      const el = this.$refs.viewportRef;
      if (!el) return;
      const first = el.getBoundingClientRect();
      this.fullscreen = false;
      this.unlockScroll();
      await this.$nextTick();
      const last = el.getBoundingClientRect();
      this.flip(el, first, last, false);
    },

    flip(el, first, last, entering) {
      if (!el.animate || !first.width || !last.width) return;
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;
      const fromRadius = entering ? '16px' : '0px';
      const toRadius = entering ? '0px' : '16px';
      this.animating = true;
      const anim = el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: fromRadius },
          { transform: 'translate(0, 0) scale(1, 1)', borderRadius: toRadius },
        ],
        { duration: this.reducedMotion ? 0 : 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      const done = () => { this.animating = false; };
      anim.onfinish = done;
      anim.oncancel = done;
    },

    lockScroll() {
      this.prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    },

    unlockScroll() {
      document.body.style.overflow = this.prevBodyOverflow || '';
    },

    // Returns true when Escape was consumed by the fullscreen graph.
    exitFullscreenIfOpen() {
      if (!this.fullscreen) return false;
      this.dismissed = true;
      window.removeEventListener('scroll', this.onScroll);
      this.exitFullscreen();
      return true;
    },

    handleKey(e) {
      if (!this.fullscreen) return;
      if (e.key === '+' || e.key === '=') { this.zoomCenter(1.25); e.preventDefault(); }
      else if (e.key === '-' || e.key === '_') { this.zoomCenter(0.8); e.preventDefault(); }
      else if (e.key === '0') { this.resetView(); e.preventDefault(); }
    },
  },
};
</script>

<style scoped>
.fg-wrap {
  width: 100%;
  height: clamp(560px, 74vh, 780px);
}

.fg {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  overflow: hidden;
  touch-action: pan-y;
  cursor: grab;
  background:
    radial-gradient(circle at 50% 46%, rgba(200, 245, 66, 0.05), transparent 42%),
    radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1.4px);
  background-size: 100% 100%, 26px 26px;
  border: 1px solid var(--color-border, rgba(255, 255, 255, 0.08));
  user-select: none;
  -webkit-user-select: none;
  transform-origin: 0 0;
}
.fg--grabbing { cursor: grabbing; }
.fg--animating { pointer-events: none; }

.fg--full {
  position: fixed;
  inset: 0;
  z-index: 900;
  width: 100vw;
  height: 100vh;
  border-radius: 0;
  border-color: transparent;
  background:
    radial-gradient(circle at 50% 46%, rgba(200, 245, 66, 0.055), transparent 45%),
    radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1.4px);
  background-size: 100% 100%, 28px 28px;
}

/* Fullscreen top bar */
.fg__topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px;
  background: linear-gradient(rgba(10, 10, 10, 0.78), transparent);
  pointer-events: none;
}
.fg__topbar-title {
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-off-white, #f5f4f0);
}
.fg__topbar-actions { display: flex; align-items: center; gap: 14px; }
.fg__esc-hint {
  font-size: 0.74rem;
  color: rgba(245, 244, 240, 0.55);
}
.fg__esc-hint kbd {
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: var(--c-off-white, #f5f4f0);
}
.fg__exit {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(14, 14, 14, 0.82);
  color: var(--c-off-white, #f5f4f0);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: background 0.18s, color 0.18s, border-color 0.18s;
}
.fg__exit:hover { background: var(--c-accent, #c8f542); color: #0a0a0a; border-color: transparent; }

.fg__world {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  transform-origin: 0 0;
  will-change: transform;
}

/* Links */
.fg__links { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
.fg__link {
  stroke: rgba(255, 215, 0, 0.26);
  stroke-width: 1.1;
}
.fg__link--flagship {
  stroke: rgba(200, 245, 66, 0.5);
  stroke-width: 1.6;
}

/* Center red dot */
.fg__core {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  z-index: 3;
  pointer-events: none;
}
.fg__core img {
  position: absolute;
  width: 76px;
  height: 76px;
  left: 0;
  top: 0;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 5px rgba(214, 32, 24, 0.14), 0 0 34px rgba(220, 38, 38, 0.6), 0 14px 34px rgba(0, 0, 0, 0.5);
  animation: fgCoreGlow 2.8s ease-in-out infinite;
}
.fg__core-ring {
  position: absolute;
  width: 76px;
  height: 76px;
  left: 0;
  top: 0;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1.5px solid rgba(229, 57, 53, 0.55);
  animation: fgCoreRing 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes fgCoreGlow {
  0%, 100% { box-shadow: 0 0 0 5px rgba(214, 32, 24, 0.14), 0 0 24px rgba(220, 38, 38, 0.45), 0 14px 34px rgba(0, 0, 0, 0.5); }
  50% { box-shadow: 0 0 0 8px rgba(214, 32, 24, 0.08), 0 0 48px rgba(229, 57, 53, 0.8), 0 14px 34px rgba(0, 0, 0, 0.5); }
}
@keyframes fgCoreRing {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
  70% { transform: translate(-50%, -50%) scale(1.9); opacity: 0; }
  100% { transform: translate(-50%, -50%) scale(1.9); opacity: 0; }
}

/* Nodes */
.fg__node {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  overflow: visible;
  cursor: pointer;
  z-index: 4;
  touch-action: none;
}
.fg__dot {
  position: absolute;
  left: 0;
  top: 0;
  width: 16px;
  height: 16px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #111111;
  border: 2px solid var(--tint, gold);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
  transition: width 0.18s ease, height 0.18s ease, box-shadow 0.18s ease;
  display: grid;
  place-items: center;
}
.fg__node:hover .fg__dot,
.fg__node:focus-visible .fg__dot,
.fg__node.is-dragging .fg__dot {
  width: 22px;
  height: 22px;
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--tint, gold) 18%, transparent), 0 6px 20px rgba(0, 0, 0, 0.55);
}
.fg__node:focus-visible { outline: none; }
.fg__node:focus-visible .fg__dot { outline: 2px solid var(--c-accent, #c8f542); outline-offset: 3px; }

.fg__star {
  font-size: 9px;
  line-height: 1;
  color: var(--tint, gold);
  opacity: 0;
  transition: opacity 0.18s;
}
.is-flagship .fg__star { opacity: 1; }

.is-flagship .fg__dot {
  width: 26px;
  height: 26px;
  border-width: 3px;
  box-shadow: 0 0 0 5px rgba(200, 245, 66, 0.1), 0 0 26px color-mix(in srgb, var(--tint, #c8f542) 55%, transparent), 0 8px 24px rgba(0, 0, 0, 0.55);
}
.is-flagship:hover .fg__dot,
.is-flagship:focus-visible .fg__dot,
.is-flagship.is-dragging .fg__dot { width: 32px; height: 32px; }

.is-building .fg__dot { border-style: dashed; }
.is-flagship.is-building .fg__dot { border-style: solid; }

.fg__label {
  position: absolute;
  left: 0;
  top: 15px;
  transform: translateX(-50%);
  white-space: nowrap;
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: rgba(245, 244, 240, 0.92);
  background: rgba(12, 12, 12, 0.72);
  border: 1px solid color-mix(in srgb, var(--tint, gold) 32%, rgba(255, 255, 255, 0.08));
  padding: 3px 9px;
  border-radius: 999px;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: color 0.18s, border-color 0.18s, background 0.18s;
}
.fg__node:hover .fg__label,
.fg__node:focus-visible .fg__label {
  color: #0a0a0a;
  background: var(--tint, gold);
  border-color: transparent;
}
.is-flagship .fg__label {
  font-size: 0.78rem;
  font-weight: 700;
  border-color: color-mix(in srgb, var(--tint, #c8f542) 55%, transparent);
}

/* Hover card */
.fg__card {
  position: absolute;
  z-index: 8;
  padding: 14px 16px 12px;
  border-radius: 12px;
  background: rgba(16, 16, 16, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  pointer-events: none;
}
.fg__card-top { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.fg__card-status {
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}
.fg__card-status[data-state="live"] { background: rgba(200, 245, 66, 0.16); color: #c8f542; }
.fg__card-status[data-state="building"] { background: rgba(245, 200, 66, 0.14); color: #f5c842; }
.fg__card-flag {
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 700;
  color: #0a0a0a;
  background: var(--c-accent, #c8f542);
  padding: 2px 8px;
  border-radius: 999px;
}
.fg__card-title {
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 1rem;
  font-weight: 700;
  color: var(--c-off-white, #f5f4f0);
  margin: 0 0 6px;
  line-height: 1.25;
}
.fg__card-summary {
  font-size: 0.76rem;
  line-height: 1.55;
  color: rgba(245, 244, 240, 0.62);
  margin: 0 0 10px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.fg__card-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
.fg__card-tags span {
  font-size: 0.64rem;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(245, 244, 240, 0.6);
}
.fg__card-cta { font-size: 0.68rem; font-weight: 700; color: var(--c-accent, #c8f542); letter-spacing: 0.03em; }

.card-enter-active, .card-leave-active { transition: opacity 0.16s ease, transform 0.16s ease; }
.card-enter-from, .card-leave-to { opacity: 0; transform: translateY(6px); }

/* Controls */
.fg__controls {
  position: absolute;
  right: 16px;
  bottom: 16px;
  z-index: 9;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fg__ctrl {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(14, 14, 14, 0.78);
  color: var(--c-off-white, #f5f4f0);
  font-size: 1.15rem;
  line-height: 1;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: background 0.18s, color 0.18s, border-color 0.18s, transform 0.15s;
}
.fg__ctrl:hover { background: var(--c-accent, #c8f542); color: #0a0a0a; border-color: transparent; transform: translateY(-1px); }
.fg__ctrl--reset { font-size: 0.9rem; }

.fg__hint {
  position: absolute;
  left: 18px;
  bottom: 22px;
  z-index: 9;
  margin: 0;
  font-size: 0.7rem;
  letter-spacing: 0.03em;
  color: rgba(245, 244, 240, 0.4);
  pointer-events: none;
}

@media (max-width: 640px) {
  .fg-wrap { height: 520px; }
  .fg:not(.fg--full) { border-radius: 12px; }
  .fg__hint { display: none; }
  .fg__esc-hint { display: none; }
  .fg__topbar { padding: 76px 16px 14px; }
  .fg__label { font-size: 0.66rem; max-width: 130px; }
  .fg__core img, .fg__core-ring { width: 58px; height: 58px; }
  .fg__card { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .fg__core img, .fg__core-ring { animation: none; }
}
</style>
