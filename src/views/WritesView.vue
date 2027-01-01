<template>
  <div class="writes-view">
    <header class="writes-view__header">
      <span class="writes-view__label">04 — Writes</span>
      <h1 class="writes-view__headline reveal">
        Things I think<br>out loud.
      </h1>
      <p class="writes-view__sub reveal">
        Essays, notes, and half-finished thoughts on building software, working with people, and everything in between.
      </p>
    </header>

    <section class="writes-view__list" aria-label="Write-ups">
      <router-link
        v-for="(post, i) in writes"
        :key="post.slug"
        :to="`/writes/${post.slug}`"
        class="write-card reveal"
        :style="{ transitionDelay: `${i * 0.08}s` }"
      >
        <div class="write-card__meta">
          <span class="write-card__tag">{{ post.tag }}</span>
          <span class="write-card__date">{{ formatWriteDate(post.date) }}</span>
          <span class="write-card__dot">·</span>
          <span>{{ post.readingTime }}</span>
        </div>
        <h2 class="write-card__title">{{ post.title }}</h2>
        <p class="write-card__excerpt">{{ post.excerpt }}</p>
        <span class="write-card__cta" aria-hidden="true">Read write-up →</span>
      </router-link>
    </section>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue';
import { onMounted } from 'vue';
import { writes, formatWriteDate } from '@/data/writes.js';

const SITE_TITLE = '#johnlivingprooff';

useHead({
  title: `Writes — ${SITE_TITLE}`,
  meta: [
    { name: 'description', content: 'Essays, notes, and thoughts on building software and everything in between.' },
    { property: 'og:title', content: `Writes — ${SITE_TITLE}` },
    { property: 'og:description', content: 'Essays, notes, and thoughts on building software and everything in between.' },
  ],
});

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.writes-view .reveal').forEach((el) => observer.observe(el));
});
</script>

<style scoped>
.writes-view {
  background: var(--color-background);
  min-height: 100vh;
  font-family: var(--font-sans);
}

.writes-view__header {
  max-width: var(--container-max, 1200px);
  margin: 0 auto;
  padding: 100px var(--container-pad, clamp(20px, 5vw, 80px)) 60px;
}

.writes-view__label {
  display: inline-block;
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-text-muted, #888);
  margin-bottom: 40px;
  font-family: var(--font-sans);
  border-bottom: 2px solid var(--c-accent, #c8f542);
  padding-bottom: 2px;
}

.writes-view__headline {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 6vw, 5.5rem);
  font-weight: 700;
  line-height: 1.05;
  color: var(--color-heading, #f5f4f0);
  margin-bottom: 20px;
}

.writes-view__sub {
  font-size: 1rem;
  color: var(--color-text-muted, #888);
  max-width: 520px;
  line-height: 1.7;
}

.reveal { opacity: 0; transform: translateY(30px); }
.reveal.revealed { opacity: 1; transform: translateY(0); }

.writes-view__list {
  max-width: var(--container-max, 1200px);
  margin: 0 auto;
  padding: 0 var(--container-pad, clamp(20px, 5vw, 80px)) 100px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.write-card {
  display: flex;
  flex-direction: column;
  padding: 32px;
  border-radius: 14px;
  border: 1px solid var(--color-border, rgba(255, 255, 255, 0.08));
  background: linear-gradient(145deg, var(--c-dark-2, #1a1a1a), var(--c-dark, #111111));
  text-decoration: none;
  transition: opacity 0.6s ease, transform 0.6s ease,
              border-color 0.2s ease, box-shadow 0.2s ease;
}

.write-card:hover,
.write-card:focus-visible {
  transform: translateY(-4px);
  border-color: var(--c-accent, #c8f542);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.4);
  outline: none;
}

.write-card__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0.76rem;
  color: var(--color-text-muted, #888);
  margin-bottom: 20px;
}

.write-card__tag {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #0a0a0a;
  background: var(--c-accent, #c8f542);
  padding: 3px 10px;
  border-radius: 999px;
  margin-right: 4px;
}

.write-card__dot { opacity: 0.5; }

.write-card__title {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.6vw, 1.9rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-heading, #f5f4f0);
  margin: 0 0 14px;
}

.write-card__excerpt {
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--color-text-muted, #888);
  margin: 0 0 28px;
  flex: 1;
}

.write-card__cta {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--c-accent, #c8f542);
  transition: letter-spacing 0.2s;
}
.write-card:hover .write-card__cta { letter-spacing: 0.09em; }

@media (max-width: 768px) {
  .writes-view__header { padding: 60px 20px 40px; }
  .writes-view__list { padding: 0 20px 60px; grid-template-columns: 1fr; }
  .write-card { padding: 24px; }
}

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; }
}
</style>
