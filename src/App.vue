<script>
import { useHead } from '@unhead/vue';
import Footer from '@/components/Footer.vue';
import FloatingPlayer from '@/components/FloatingPlayer.vue';
import { Analytics } from "@vercel/analytics/vue";

const SITE_URL = 'https://me.eiteone.org';
const SITE_TITLE = '#johnlivingprooff';
const SITE_DESC = "I'm Where Fear Becomes Love";

export default {
  components: { Footer, FloatingPlayer, Analytics },
  data() {
    return { menuOpen: false, prevOverflow: '', aboutReached: false, scrollTicking: false };
  },
  computed: {
    showMobileNav() {
      return this.$route.path !== '/' || this.aboutReached;
    },
  },
  watch: {
    '$route.path'(path) {
      this.menuOpen = false;
      if (path === '/') this.$nextTick(this.evaluateAbout);
    },
    showMobileNav(visible) {
      if (!visible) this.menuOpen = false;
    },
    menuOpen(open) {
      if (open) {
        this.prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = this.prevOverflow || '';
      }
    },
  },
  mounted() {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.evaluateAbout();
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onScroll);
    document.body.style.overflow = '';
  },
  methods: {
    onKeyDown(e) {
      if (e.key === 'Escape' && this.menuOpen) this.menuOpen = false;
    },
    onResize() {
      if (window.innerWidth > 768 && this.menuOpen) this.menuOpen = false;
    },
    onScroll() {
      if (this.$route.path !== '/' || this.scrollTicking) return;
      this.scrollTicking = true;
      requestAnimationFrame(() => {
        this.scrollTicking = false;
        this.evaluateAbout();
      });
    },
    evaluateAbout() {
      if (this.$route.path !== '/') return;
      const el = document.getElementById('about');
      if (!el) return;
      this.aboutReached = el.getBoundingClientRect().top <= window.innerHeight * 0.7;
    },
    isActive(path) {
      return path === '/' ? this.$route.path === '/' : this.$route.path.startsWith(path);
    },
  },
  setup() {
    useHead({
      title: SITE_TITLE,
      meta: [
        { name: 'description', content: SITE_DESC },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: SITE_TITLE },
        { property: 'og:description', content: SITE_DESC },
        { property: 'og:image', content: `${SITE_URL}/og-image.jpg` },
        { property: 'og:url', content: SITE_URL },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: SITE_TITLE },
        { name: 'twitter:description', content: SITE_DESC },
        { name: 'twitter:image', content: `${SITE_URL}/og-image.jpg` },
      ],
    });
  },
};
</script>

<template>
  <div class="container">
    <div class="nav">
      <router-link v-if="$route.path !== '/'" to="/">#johnlivingprooff</router-link>
      <div v-else class="nav__links">
        <router-link to="/projects">Projects</router-link>
        <router-link to="/writes">Writes</router-link>
      </div>
    </div>

    <!-- Mobile navigation -->
    <div class="mobile-nav">
      <Transition name="bar">
        <div v-if="showMobileNav" class="mobile-nav__bar">
          <router-link to="/" class="mobile-nav__brand" @click="menuOpen = false">
            <img src="/imgs/red-dot-icon.jpg" alt="" class="mobile-nav__dot" />
            #johnlivingprooff
          </router-link>
          <button
            type="button"
            class="mobile-nav__toggle"
            @click="menuOpen = !menuOpen"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
          >
            <svg v-if="!menuOpen" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
      </Transition>

      <Transition name="menu">
        <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav__overlay" aria-label="Mobile navigation">
          <div class="mobile-nav__list">
            <router-link
              v-for="(item, i) in [
                { label: 'Home', path: '/' },
                { label: 'Projects', path: '/projects' },
                { label: 'Writes', path: '/writes' },
                { label: 'Podcast', path: '/podcast' },
              ]"
              :key="item.path"
              :to="item.path"
              class="mobile-nav__link"
              :class="{ 'is-active': isActive(item.path) }"
              @click="menuOpen = false"
            >
              <span class="mobile-nav__num">0{{ i + 1 }}</span>
              {{ item.label }}
            </router-link>
          </div>
          <span class="mobile-nav__foot">Where fear becomes love.</span>
        </nav>
      </Transition>
    </div>

    <router-view />
    <Footer />
    <FloatingPlayer />
    <Analytics />
  </div>
</template>

<style scoped>
@import './assets/base.css';

.nav {
  transform-origin: bottom left;
  transform: rotate(90deg);
  width: 100vh;
  display: grid;
  place-items: center;
  justify-content: space-between;
  align-items: center;
  align-self: center;
  position: fixed;
  margin-top: 40vh;
  z-index: 10000;
}

.nav__links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav a {
  text-decoration: none;
  color: var(--color-link);
  padding: 5px 20px;
  transition: all 0.3s ease-in-out;
}

.nav a:hover {
  color: var(--color-link-hover);
  background: #444;
}

/* Mobile navigation */
.mobile-nav { display: none; }

.mobile-nav__bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: rgba(10, 10, 10, 0.78);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-off-white, #f5f4f0);
  text-decoration: none;
}

.mobile-nav__dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  object-fit: cover;
}

.mobile-nav__toggle {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.05);
  color: var(--c-off-white, #f5f4f0);
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.mobile-nav__toggle:hover,
.mobile-nav__toggle[aria-expanded="true"] {
  background: var(--c-accent, #c8f542);
  color: #0a0a0a;
  border-color: transparent;
}

.mobile-nav__overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px 28px 40px;
  background: rgba(8, 8, 8, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.mobile-nav__list {
  display: flex;
  flex-direction: column;
}

.mobile-nav__link {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  font-family: var(--font-display);
  font-size: clamp(2rem, 9vw, 3rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--c-off-white, #f5f4f0);
  text-decoration: none;
  transition: color 0.2s;
}
.mobile-nav__link:hover,
.mobile-nav__link.is-active { color: var(--c-accent, #c8f542); }

.mobile-nav__num {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--c-accent, #c8f542);
}

.mobile-nav__foot {
  margin-top: auto;
  font-size: 0.76rem;
  letter-spacing: 0.05em;
  color: rgba(245, 244, 240, 0.4);
}

.menu-enter-active, .menu-leave-active { transition: opacity 0.25s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; }

.bar-enter-active, .bar-leave-active { transition: transform 0.28s ease, opacity 0.28s ease; }
.bar-enter-from, .bar-leave-to { transform: translateY(-100%); opacity: 0; }

@media (max-width: 768px) {
  .nav { display: none; }
  .mobile-nav { display: block; }
}
</style>
