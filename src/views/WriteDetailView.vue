<template>
  <div class="write-detail" v-if="post">
    <div class="write-detail__nav">
      <router-link to="/writes" class="write-detail__back">← All writes</router-link>
    </div>

    <article class="write-detail__inner">
      <header class="write-detail__header">
        <div class="write-detail__meta">
          <span class="write-detail__tag">{{ post.tag }}</span>
          <span>{{ formatWriteDate(post.date) }}</span>
          <span class="write-detail__dot">·</span>
          <span>{{ post.readingTime }}</span>
        </div>
        <h1 class="write-detail__title">{{ post.title }}</h1>
        <p class="write-detail__excerpt">{{ post.excerpt }}</p>
      </header>

      <div class="write-detail__body">
        <template v-for="(block, i) in post.content" :key="i">
          <h2 v-if="block.type === 'h2'" class="write-detail__h2">{{ block.text }}</h2>
          <blockquote v-else-if="block.type === 'quote'" class="write-detail__quote">{{ block.text }}</blockquote>
          <ul v-else-if="block.type === 'list'" class="write-detail__list">
            <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
          </ul>
          <p v-else class="write-detail__p">{{ block.text }}</p>
        </template>
      </div>

      <footer class="write-detail__footer">
        <router-link to="/writes" class="write-detail__back">← Back to all writes</router-link>
        <router-link
          v-if="nextPost"
          :to="`/writes/${nextPost.slug}`"
          class="write-detail__next"
        >
          <span class="write-detail__next-label">Next write-up</span>
          <span class="write-detail__next-title">{{ nextPost.title }} →</span>
        </router-link>
      </footer>
    </article>
  </div>

  <div class="write-detail write-detail--missing" v-else>
    <div class="write-detail__nav">
      <router-link to="/writes" class="write-detail__back">← All writes</router-link>
    </div>
    <div class="write-detail__inner">
      <p class="write-detail__404">Write-up not found.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';
import { writes, getWriteBySlug, formatWriteDate } from '@/data/writes.js';

const SITE_URL = 'https://me.eiteone.org';
const SITE_TITLE = '#johnlivingprooff';
const route = useRoute();

const post = computed(() => getWriteBySlug(route.params.slug));
const nextPost = computed(() => {
  if (!post.value) return null;
  const idx = writes.findIndex((w) => w.slug === post.value.slug);
  return writes[(idx + 1) % writes.length] ?? null;
});

useHead({
  title: () => (post.value ? `${post.value.title} — ${SITE_TITLE}` : SITE_TITLE),
  meta: () => {
    if (!post.value) return [];
    const desc = post.value.excerpt;
    return [
      { name: 'description', content: desc },
      { property: 'og:title', content: post.value.title },
      { property: 'og:description', content: desc },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/writes/${post.value.slug}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: post.value.title },
      { name: 'twitter:description', content: desc },
    ];
  },
});
</script>

<style scoped>
.write-detail {
  background: var(--color-background);
  min-height: 100vh;
  font-family: var(--font-sans);
}

.write-detail__nav {
  max-width: var(--container-max, 1200px);
  margin: 0 auto;
  padding: 100px var(--container-pad, clamp(20px, 5vw, 80px)) 0;
}

.write-detail__back {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text-muted, #888);
  text-decoration: none;
  font-family: var(--font-sans);
  letter-spacing: 0.04em;
  transition: color 0.2s;
}
.write-detail__back:hover { color: var(--c-accent, #c8f542); }

.write-detail__inner {
  max-width: 760px;
  margin: 0 auto;
  padding: 48px var(--container-pad, clamp(20px, 5vw, 80px)) 100px;
}

.write-detail__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--color-text-muted, #888);
  margin-bottom: 20px;
}

.write-detail__tag {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #0a0a0a;
  background: var(--c-accent, #c8f542);
  padding: 3px 10px;
  border-radius: 999px;
  margin-right: 2px;
}

.write-detail__dot { opacity: 0.5; }

.write-detail__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--color-heading, #f5f4f0);
  margin: 0 0 20px;
}

.write-detail__excerpt {
  font-size: clamp(1rem, 2vw, 1.2rem);
  line-height: 1.7;
  color: var(--color-text-muted, #888);
  margin: 0 0 44px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border, rgba(255, 255, 255, 0.08));
}

.write-detail__body { display: flex; flex-direction: column; gap: 22px; }

.write-detail__p {
  font-size: 1.02rem;
  line-height: 1.85;
  color: var(--color-text, rgba(245, 244, 240, 0.85));
  margin: 0;
}

.write-detail__h2 {
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 3vw, 1.8rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--color-heading, #f5f4f0);
  margin: 18px 0 0;
}

.write-detail__quote {
  margin: 10px 0;
  padding: 6px 0 6px 22px;
  border-left: 3px solid var(--c-accent, #c8f542);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.4vw, 1.4rem);
  font-weight: 500;
  line-height: 1.55;
  color: var(--c-off-white, #f5f4f0);
}

.write-detail__list {
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.write-detail__list li {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text, rgba(245, 244, 240, 0.85));
}
.write-detail__list li::marker { color: var(--c-accent, #c8f542); }

.write-detail__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 64px;
  padding-top: 32px;
  border-top: 1px solid var(--color-border, rgba(255, 255, 255, 0.08));
}

.write-detail__next {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  text-decoration: none;
}
.write-detail__next-label {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-text-muted, #888);
}
.write-detail__next-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--c-accent, #c8f542);
  transition: letter-spacing 0.2s;
}
.write-detail__next:hover .write-detail__next-title { letter-spacing: 0.03em; }

.write-detail__404 { font-size: 1.1rem; color: var(--color-text-muted, #888); padding-top: 40px; }

@media (max-width: 768px) {
  .write-detail__nav { padding-top: 60px; }
  .write-detail__footer { align-items: flex-start; }
  .write-detail__next { align-items: flex-start; }
}
</style>
