import { createHead } from "@unhead/vue/server";
import { defineComponent, ref, onMounted, createSSRApp, useSSRContext, mergeProps, reactive, resolveComponent, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, computed, watch, unref } from "vue";
import { createRouter, createMemoryHistory, useRoute } from "vue-router";
import { useHead } from "@unhead/vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { Analytics } from "@vercel/analytics/vue";
import axios from "axios";
const ClientOnly = defineComponent({
  setup(props, { slots }) {
    const mounted = ref(false);
    onMounted(() => mounted.value = true);
    return () => {
      if (!mounted.value)
        return slots.placeholder && slots.placeholder({});
      return slots.default && slots.default({});
    };
  }
});
function ViteSSG(App2, routerOptions, fn, options) {
  const {
    transformState,
    registerComponents = true,
    useHead: useHead2 = true,
    rootContainer = "#app"
  } = {};
  async function createApp$1(routePath) {
    const app = createSSRApp(App2);
    let head;
    if (useHead2) {
      app.use(head = createHead());
    }
    const router = createRouter({
      history: createMemoryHistory(routerOptions.base),
      ...routerOptions
    });
    const { routes: routes2 } = routerOptions;
    if (registerComponents)
      app.component("ClientOnly", ClientOnly);
    const appRenderCallbacks = [];
    const onSSRAppRendered = (cb) => appRenderCallbacks.push(cb);
    const triggerOnSSRAppRendered = () => {
      return Promise.all(appRenderCallbacks.map((cb) => cb()));
    };
    const context = {
      app,
      head,
      isClient: false,
      router,
      routes: routes2,
      onSSRAppRendered,
      triggerOnSSRAppRendered,
      initialState: {},
      transformState,
      routePath
    };
    await (fn == null ? void 0 : fn(context));
    app.use(router);
    let entryRoutePath;
    let isFirstRoute = true;
    router.beforeEach((to, from, next) => {
      if (isFirstRoute || entryRoutePath && entryRoutePath === to.path) {
        isFirstRoute = false;
        entryRoutePath = to.path;
        to.meta.state = context.initialState;
      }
      next();
    });
    {
      const route = context.routePath ?? "/";
      router.push(route);
      await router.isReady();
      context.initialState = router.currentRoute.value.meta.state || {};
    }
    const initialState = context.initialState;
    return {
      ...context,
      initialState
    };
  }
  return createApp$1;
}
const _imports_0$4 = "/imgs/whatsapp.png";
const _imports_1$1 = "/imgs/twitter.webp";
const _imports_2 = "/imgs/github.png";
const _imports_3 = "/imgs/email.webp";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$h = {
  name: "Footer",
  data() {
    return { year: (/* @__PURE__ */ new Date()).getFullYear() };
  }
};
function _sfc_ssrRender$e(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<footer${ssrRenderAttrs(mergeProps({
    class: "footer",
    role: "contentinfo"
  }, _attrs))} data-v-3b621fff><div class="footer__cta" data-v-3b621fff><div class="footer__cta-inner" data-v-3b621fff><span class="footer__cta-label" data-v-3b621fff>04 — Contact</span><h2 class="footer__cta-headline" data-v-3b621fff>Let&#39;s build something<br data-v-3b621fff>that works.</h2><p class="footer__cta-sub" data-v-3b621fff>Open to freelance projects, collaborations, and interesting conversations.</p><a href="mailto:johnlivingprooff@gmail.com" class="footer__cta-btn" data-v-3b621fff> Get in touch <svg width="16" height="16" viewBox="0 0 16 16" fill="none" data-v-3b621fff><path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-3b621fff></path></svg></a></div></div><div class="footer__bottom" data-v-3b621fff><div class="footer__bottom-inner" data-v-3b621fff><div class="footer__brand" data-v-3b621fff><span class="footer__name" data-v-3b621fff>#johnlivingprooff</span><span class="footer__tagline" data-v-3b621fff>Writer · Designer · Developer</span></div><nav class="footer__links" aria-label="Social links" data-v-3b621fff><a href="https://wa.me/265996554837" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-v-3b621fff><img${ssrRenderAttr("src", _imports_0$4)} alt="" class="footer__icon" data-v-3b621fff></a><a href="https://twitter.com/ola0luwajj" target="_blank" rel="noopener noreferrer" aria-label="Twitter" data-v-3b621fff><img${ssrRenderAttr("src", _imports_1$1)} alt="" class="footer__icon" data-v-3b621fff></a><a href="https://github.com/johnlivingprooff" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-v-3b621fff><img${ssrRenderAttr("src", _imports_2)} alt="" class="footer__icon" data-v-3b621fff></a><a href="mailto:johnlivingprooff@gmail.com" aria-label="Email" data-v-3b621fff><img${ssrRenderAttr("src", _imports_3)} alt="" class="footer__icon" data-v-3b621fff></a></nav><div class="footer__copy" data-v-3b621fff> © ${ssrInterpolate($data.year)} · Built with 🫶🏾 by <a href="https://eiteone.org" target="_blank" rel="noopener noreferrer" data-v-3b621fff>eiteone</a></div></div></div></footer>`);
}
const _sfc_setup$h = _sfc_main$h.setup;
_sfc_main$h.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Footer.vue");
  return _sfc_setup$h ? _sfc_setup$h(props, ctx) : void 0;
};
const Footer = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["ssrRender", _sfc_ssrRender$e], ["__scopeId", "data-v-3b621fff"]]);
let audioEl = null;
const playerStore = reactive({
  episode: null,
  // full episode object
  playing: false,
  current: 0,
  duration: 0,
  bindAudio(el) {
    audioEl = el;
  },
  play(episode) {
    var _a;
    if (((_a = this.episode) == null ? void 0 : _a.slug) !== episode.slug) {
      this.episode = episode;
      this.current = 0;
      this.duration = 0;
    }
    this.playing = true;
  },
  toggle(episode) {
    var _a;
    if (episode && ((_a = this.episode) == null ? void 0 : _a.slug) !== episode.slug) {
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
  }
});
const _sfc_main$g = {
  name: "FloatingPlayer",
  data() {
    return { store: playerStore };
  },
  computed: {
    pct() {
      return this.store.duration ? this.store.current / this.store.duration * 100 : 0;
    },
    currentFmt() {
      return this.fmt(this.store.current);
    },
    durationFmt() {
      return this.fmt(this.store.duration);
    }
  },
  mounted() {
    this.store.bindAudio(this.$refs.audio);
    if (this.store.playing) {
      this.$nextTick(() => {
        var _a;
        return (_a = this.$refs.audio) == null ? void 0 : _a.play();
      });
    }
  },
  beforeUnmount() {
    this.store.bindAudio(null);
  },
  watch: {
    "store.playing"(val) {
      this.$nextTick(() => {
        var _a, _b;
        val ? (_a = this.$refs.audio) == null ? void 0 : _a.play() : (_b = this.$refs.audio) == null ? void 0 : _b.pause();
      });
    },
    "store.episode"() {
      if (this.store.playing) {
        this.$nextTick(() => {
          var _a;
          return (_a = this.$refs.audio) == null ? void 0 : _a.play();
        });
      }
    }
  },
  methods: {
    toggle() {
      this.store.playing = !this.store.playing;
    },
    onTimeUpdate() {
      this.store.current = this.$refs.audio.currentTime;
    },
    onMeta() {
      this.store.duration = this.$refs.audio.duration;
    },
    seek(e) {
      const rect = this.$refs.scrubber.getBoundingClientRect();
      this.store.seek((e.clientX - rect.left) / rect.width);
    },
    fmt(s) {
      if (!s || !Number.isFinite(s)) return "0:00";
      return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
    }
  }
};
function _sfc_ssrRender$d(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  if ($data.store.episode) {
    _push(`<div${ssrRenderAttrs(mergeProps({
      class: "float-player",
      role: "region",
      "aria-label": "Now playing"
    }, _attrs))} data-v-5802255e><img${ssrRenderAttr("src", $data.store.episode.image || "/imgs/the podcast.png")}${ssrRenderAttr("alt", $data.store.episode.title)} class="fp__cover" data-v-5802255e><div class="fp__info" data-v-5802255e><span class="fp__ep" data-v-5802255e>Ep. ${ssrInterpolate($data.store.episode.number)}</span><span class="fp__title" data-v-5802255e>${ssrInterpolate($data.store.episode.title)}</span></div><audio${ssrRenderAttr("src", $data.store.episode.audioUrl)} preload="metadata" data-v-5802255e></audio><button class="fp__btn fp__play"${ssrRenderAttr("aria-label", $data.store.playing ? "Pause" : "Play")} data-v-5802255e>`);
    if (!$data.store.playing) {
      _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" data-v-5802255e><path d="M8 5.14v14l11-7-11-7z" data-v-5802255e></path></svg>`);
    } else {
      _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" data-v-5802255e><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" data-v-5802255e></path></svg>`);
    }
    _push(`</button><div class="fp__scrubber" aria-label="Seek" data-v-5802255e><div class="fp__track" data-v-5802255e><div class="fp__progress" style="${ssrRenderStyle({ width: $options.pct + "%" })}" data-v-5802255e></div><div class="fp__thumb" style="${ssrRenderStyle({ left: $options.pct + "%" })}" data-v-5802255e></div></div></div><span class="fp__time" data-v-5802255e>${ssrInterpolate($options.currentFmt)} / ${ssrInterpolate($options.durationFmt)}</span><button class="fp__btn fp__close" aria-label="Close player" data-v-5802255e><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" data-v-5802255e><path d="M18 6L6 18M6 6l12 12" data-v-5802255e></path></svg></button></div>`);
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$g = _sfc_main$g.setup;
_sfc_main$g.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/FloatingPlayer.vue");
  return _sfc_setup$g ? _sfc_setup$g(props, ctx) : void 0;
};
const FloatingPlayer = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["ssrRender", _sfc_ssrRender$d], ["__scopeId", "data-v-5802255e"]]);
const _imports_0$3 = "/imgs/red-dot-icon.jpg";
const SITE_URL$2 = "https://me.eiteone.org";
const SITE_TITLE$3 = "#johnlivingprooff";
const SITE_DESC = "I'm Where Fear Becomes Love";
const _sfc_main$f = {
  components: { Footer, FloatingPlayer, Analytics },
  data() {
    return { menuOpen: false, prevOverflow: "", aboutReached: false, scrollTicking: false };
  },
  computed: {
    showMobileNav() {
      return this.$route.path !== "/" || this.aboutReached;
    }
  },
  watch: {
    "$route.path"(path) {
      this.menuOpen = false;
      if (path === "/") this.$nextTick(this.evaluateAbout);
    },
    showMobileNav(visible) {
      if (!visible) this.menuOpen = false;
    },
    menuOpen(open) {
      if (open) {
        this.prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = this.prevOverflow || "";
      }
    }
  },
  mounted() {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("resize", this.onResize);
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.evaluateAbout();
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("scroll", this.onScroll);
    document.body.style.overflow = "";
  },
  methods: {
    onKeyDown(e) {
      if (e.key === "Escape" && this.menuOpen) this.menuOpen = false;
    },
    onResize() {
      if (window.innerWidth > 768 && this.menuOpen) this.menuOpen = false;
    },
    onScroll() {
      if (this.$route.path !== "/" || this.scrollTicking) return;
      this.scrollTicking = true;
      requestAnimationFrame(() => {
        this.scrollTicking = false;
        this.evaluateAbout();
      });
    },
    evaluateAbout() {
      if (this.$route.path !== "/") return;
      const el = document.getElementById("about");
      if (!el) return;
      this.aboutReached = el.getBoundingClientRect().top <= window.innerHeight * 0.7;
    },
    isActive(path) {
      return path === "/" ? this.$route.path === "/" : this.$route.path.startsWith(path);
    }
  },
  setup() {
    useHead({
      title: SITE_TITLE$3,
      meta: [
        { name: "description", content: SITE_DESC },
        { property: "og:type", content: "website" },
        { property: "og:title", content: SITE_TITLE$3 },
        { property: "og:description", content: SITE_DESC },
        { property: "og:image", content: `${SITE_URL$2}/og-image.jpg` },
        { property: "og:url", content: SITE_URL$2 },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_TITLE$3 },
        { name: "twitter:description", content: SITE_DESC },
        { name: "twitter:image", content: `${SITE_URL$2}/og-image.jpg` }
      ]
    });
  }
};
function _sfc_ssrRender$c(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  const _component_router_view = resolveComponent("router-view");
  const _component_Footer = resolveComponent("Footer");
  const _component_FloatingPlayer = resolveComponent("FloatingPlayer");
  const _component_Analytics = resolveComponent("Analytics");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "container" }, _attrs))} data-v-da30e8f4><div class="nav" data-v-da30e8f4>`);
  if (_ctx.$route.path !== "/") {
    _push(ssrRenderComponent(_component_router_link, { to: "/" }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`#johnlivingprooff`);
        } else {
          return [
            createTextVNode("#johnlivingprooff")
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<div class="nav__links" data-v-da30e8f4>`);
    _push(ssrRenderComponent(_component_router_link, { to: "/projects" }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`Projects`);
        } else {
          return [
            createTextVNode("Projects")
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(ssrRenderComponent(_component_router_link, { to: "/writes" }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`Writes`);
        } else {
          return [
            createTextVNode("Writes")
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(`</div>`);
  }
  _push(`</div><div class="mobile-nav" data-v-da30e8f4>`);
  if ($options.showMobileNav) {
    _push(`<div class="mobile-nav__bar" data-v-da30e8f4>`);
    _push(ssrRenderComponent(_component_router_link, {
      to: "/",
      class: "mobile-nav__brand",
      onClick: ($event) => $data.menuOpen = false
    }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<img${ssrRenderAttr("src", _imports_0$3)} alt="" class="mobile-nav__dot" data-v-da30e8f4${_scopeId}> #johnlivingprooff `);
        } else {
          return [
            createVNode("img", {
              src: _imports_0$3,
              alt: "",
              class: "mobile-nav__dot"
            }),
            createTextVNode(" #johnlivingprooff ")
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(`<button type="button" class="mobile-nav__toggle"${ssrRenderAttr("aria-expanded", $data.menuOpen)} aria-controls="mobile-menu"${ssrRenderAttr("aria-label", $data.menuOpen ? "Close navigation" : "Open navigation")} data-v-da30e8f4>`);
    if (!$data.menuOpen) {
      _push(`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-da30e8f4><path d="M4 7h16M4 12h16M4 17h16" data-v-da30e8f4></path></svg>`);
    } else {
      _push(`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-da30e8f4><path d="M6 6l12 12M18 6L6 18" data-v-da30e8f4></path></svg>`);
    }
    _push(`</button></div>`);
  } else {
    _push(`<!---->`);
  }
  if ($data.menuOpen) {
    _push(`<nav id="mobile-menu" class="mobile-nav__overlay" aria-label="Mobile navigation" data-v-da30e8f4><div class="mobile-nav__list" data-v-da30e8f4><!--[-->`);
    ssrRenderList([
      { label: "Home", path: "/" },
      { label: "Projects", path: "/projects" },
      { label: "Writes", path: "/writes" },
      { label: "Podcast", path: "/podcast" }
    ], (item, i) => {
      _push(ssrRenderComponent(_component_router_link, {
        key: item.path,
        to: item.path,
        class: ["mobile-nav__link", { "is-active": $options.isActive(item.path) }],
        onClick: ($event) => $data.menuOpen = false
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="mobile-nav__num" data-v-da30e8f4${_scopeId}>0${ssrInterpolate(i + 1)}</span> ${ssrInterpolate(item.label)}`);
          } else {
            return [
              createVNode("span", { class: "mobile-nav__num" }, "0" + toDisplayString(i + 1), 1),
              createTextVNode(" " + toDisplayString(item.label), 1)
            ];
          }
        }),
        _: 2
      }, _parent));
    });
    _push(`<!--]--></div><span class="mobile-nav__foot" data-v-da30e8f4>Where fear becomes love.</span></nav>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div>`);
  _push(ssrRenderComponent(_component_router_view, null, null, _parent));
  _push(ssrRenderComponent(_component_Footer, null, null, _parent));
  _push(ssrRenderComponent(_component_FloatingPlayer, null, null, _parent));
  _push(ssrRenderComponent(_component_Analytics, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup$f = _sfc_main$f.setup;
_sfc_main$f.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/App.vue");
  return _sfc_setup$f ? _sfc_setup$f(props, ctx) : void 0;
};
const App = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["ssrRender", _sfc_ssrRender$c], ["__scopeId", "data-v-da30e8f4"]]);
const LANGUAGES = [
  "Welcome",
  "Kaabo",
  "Karibu",
  "Akwaaba",
  "Talofa",
  "Molweni",
  "Fáilte",
  "Mauya",
  "Bienvenue",
  "Amari",
  "Yîb griñ",
  "Tukulor",
  "مرحبا",
  "أهلاً وسهلاً",
  "Dumela",
  "Sawubona",
  "Hoezit",
  "Fàilte",
  "Ia orana",
  "Kushe",
  "Welkom",
  "Sawubona",
  "Talofa",
  "مرحبا",
  "Welcome"
];
const _sfc_main$e = {
  data() {
    return {
      originalFontSize: 10,
      // Original font size
      maxFontSize: 56,
      // Maximum font size, capped for long words
      fontSize: 10,
      // Initial font size
      welcomeText: "Welcome",
      // Initial welcome text
      scrollingDirection: null,
      // Track scrolling direction: 'up', 'down', or null
      scrollEnabled: false,
      // Track whether default scroll behavior is enabled
      animationFinished: false,
      // Track whether initial animation has finished
      textFadeClass: "fade-in",
      // Class to manage text fade-in and fade-out
      sizeInterval: null,
      textInterval: null
    };
  },
  mounted() {
    const element = this.$el.querySelector(".fade-l");
    element.style.transform = "translateX(0)";
    element.style.opacity = "1";
    this.computeMaxFontSize();
    window.addEventListener("resize", this.onResize);
    this.animateFontSize();
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.onResize);
    clearInterval(this.sizeInterval);
    clearInterval(this.textInterval);
  },
  methods: {
    computeMaxFontSize() {
      const longest = Math.max(...LANGUAGES.map((word) => word.length));
      const width = window.innerWidth || 1200;
      const fit = Math.floor(width * 0.82 / (longest * 0.62));
      this.maxFontSize = Math.min(56, Math.max(26, fit));
    },
    onResize() {
      this.computeMaxFontSize();
      if (this.fontSize > this.maxFontSize) this.fontSize = this.maxFontSize;
    },
    animateFontSize() {
      this.sizeInterval = setInterval(() => {
        if (this.fontSize < this.maxFontSize) {
          this.fontSize = Math.min(this.maxFontSize, this.fontSize + 5);
        } else {
          clearInterval(this.sizeInterval);
          this.changeWelcomeText();
        }
      }, 50);
    },
    changeWelcomeText() {
      let currentIndex = 0;
      const changeText = () => {
        this.textFadeClass = "fade-out";
        setTimeout(() => {
          currentIndex = (currentIndex + 1) % LANGUAGES.length;
          this.welcomeText = LANGUAGES[currentIndex];
          this.textFadeClass = "fade-in";
        }, 500);
      };
      this.textInterval = setInterval(changeText, 1200);
    },
    scrollToAbout() {
      const target = document.getElementById("about");
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (target) {
        window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
      }
    }
  }
};
function _sfc_ssrRender$b(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-e0944b06><span class="wel fade-l" data-v-e0944b06><h2 style="${ssrRenderStyle({ fontSize: $data.fontSize + "px" })}" class="${ssrRenderClass($data.textFadeClass)}" data-v-e0944b06>${ssrInterpolate($data.welcomeText)}</h2><p data-v-e0944b06>- #iWFBL -<br data-v-e0944b06><br data-v-e0944b06><a href="#about" aria-label="Scroll to About" data-v-e0944b06>↓</a></p></span></div>`);
}
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Welcome.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const Welcome = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["ssrRender", _sfc_ssrRender$b], ["__scopeId", "data-v-e0944b06"]]);
const _imports_0$2 = "/imgs/me5.jpg";
const _imports_1 = "/imgs/skills.jpg";
const _sfc_main$d = {
  mounted() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("revealed");
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".about .reveal").forEach((el) => observer.observe(el));
  }
};
function _sfc_ssrRender$a(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  _push(`<section${ssrRenderAttrs(mergeProps({
    class: "about",
    id: "about"
  }, _attrs))} data-v-5d8b92f7><div class="about__label" data-v-5d8b92f7><span data-v-5d8b92f7>01 — About</span></div><div class="about__intro reveal" data-v-5d8b92f7><div class="about__intro-text" data-v-5d8b92f7><h2 class="about__headline" data-v-5d8b92f7> Woven—a blend<br data-v-5d8b92f7>of fear and love. </h2><p class="about__sub" data-v-5d8b92f7> Writer, designer, digital creative. A fusion of innovation and technology. </p></div><div class="about__intro-img" data-v-5d8b92f7><img${ssrRenderAttr("src", _imports_0$2)} alt="John" data-v-5d8b92f7></div></div><div class="about__bio reveal" data-v-5d8b92f7><div class="about__bio-col" data-v-5d8b92f7><h3 data-v-5d8b92f7>Background</h3><p data-v-5d8b92f7><strong data-v-5d8b92f7>I build software that helps businesses work smarter.</strong> I&#39;ve always been fascinated by how thoughtful technology can simplify complex work. Since 2020, I&#39;ve been turning that curiosity into <strong data-v-5d8b92f7>digital products</strong>, combining self-directed learning, formal training, and hands-on experience to build solutions that people genuinely enjoy using. Today, through <a href="https://81px.vercel.app/" target="_blank" data-v-5d8b92f7>81PIXELS</a>, I partner with businesses to create web applications, business systems, and digital experiences that are clean, reliable, and built to solve real problems. </p></div><div class="about__bio-col" data-v-5d8b92f7><h3 data-v-5d8b92f7>Skills</h3><ul class="about__skills" data-v-5d8b92f7><li data-v-5d8b92f7>Graphic Design</li><li data-v-5d8b92f7>Web Development</li><li data-v-5d8b92f7>UI/UX Design</li><li data-v-5d8b92f7>Product Design</li><li data-v-5d8b92f7>Backend Development</li><li data-v-5d8b92f7>Software Engineering</li><li data-v-5d8b92f7>Digital Marketing</li><li data-v-5d8b92f7>Photography</li><li data-v-5d8b92f7>Data Visualization</li><li data-v-5d8b92f7>Branding &amp; Identity</li><li data-v-5d8b92f7>Content Creation</li><li data-v-5d8b92f7>Creative Strategy</li></ul></div></div><div class="about__work reveal" data-v-5d8b92f7><div class="about__work-img" data-v-5d8b92f7><img${ssrRenderAttr("src", _imports_1)} alt="Work" data-v-5d8b92f7></div><div class="about__work-text" data-v-5d8b92f7><h3 data-v-5d8b92f7>My Work</h3><p data-v-5d8b92f7> Each project in this portfolio reflects a challenge, a solution, and the lessons learned along the way. From business systems and web applications to digital experiences, I focus on building software that&#39;s practical, scalable, and designed with real users in mind. As I continue to grow, I&#39;m exploring AI-powered development and contributing to open-source technologies that push the web forward. </p><div class="about__cta-row" data-v-5d8b92f7><a class="about__cta" href="https://github.com/johnlivingprooff?tab=repositories" target="_blank" data-v-5d8b92f7><span data-v-5d8b92f7>GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-v-5d8b92f7><path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-5d8b92f7></path></svg></a>`);
  _push(ssrRenderComponent(_component_router_link, {
    class: "about__cta about__cta--outline",
    to: "/projects"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span data-v-5d8b92f7${_scopeId}>Live Projects</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-v-5d8b92f7${_scopeId}><path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-5d8b92f7${_scopeId}></path></svg>`);
      } else {
        return [
          createVNode("span", null, "Live Projects"),
          (openBlock(), createBlock("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 14 14",
            fill: "none"
          }, [
            createVNode("path", {
              d: "M2 12L12 2M12 2H5M12 2V9",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ]))
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div></div></section>`);
}
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/About.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const About = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["ssrRender", _sfc_ssrRender$a], ["__scopeId", "data-v-5d8b92f7"]]);
const _sfc_main$c = {
  data() {
    return {
      clients: [
        { src: "/imgs/clients/07.png", alt: "Omo Alendo" },
        { src: "/imgs/clients/eiteone.png", alt: "81px" },
        { src: "/imgs/clients/06.png", alt: "Ajagun" },
        { src: "/imgs/clients/cc-logo.png", alt: "Canaan Speed Constructions" },
        { src: "/imgs/clients/04.png", alt: "Eden Estates" },
        { src: "/imgs/clients/05.png", alt: "Oasis Cafe" },
        { src: "/imgs/clients/08.png", alt: "Ota Connect" },
        { src: "/imgs/clients/09.png", alt: "Joma Adventure Lodge" },
        { src: "/imgs/clients/12.png", alt: "Kingdom Development" },
        { src: "/imgs/clients/10.png", alt: "RKC" },
        { src: "/imgs/clients/11.png", alt: "OAK" },
        { src: "/imgs/clients/14.png", alt: "Hazon Farms" },
        { src: "/imgs/clients/16.png", alt: "Luc K Ngoie" },
        { src: "/imgs/clients/15.png", alt: "Light Farms" },
        { src: "/imgs/clients/17.png", alt: "Deli Bites" }
      ]
    };
  },
  mounted() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("revealed");
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".clients .reveal").forEach((el) => observer.observe(el));
  }
};
function _sfc_ssrRender$9(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<section${ssrRenderAttrs(mergeProps({ class: "clients" }, _attrs))} data-v-8f963427><div class="clients__header reveal" data-v-8f963427><span class="clients__label" data-v-8f963427>02 — Clients</span><h2 class="clients__title" data-v-8f963427>Trusted by brands<br data-v-8f963427>across industries</h2></div><div class="clients__marquee-wrap" data-v-8f963427><div class="clients__marquee" data-v-8f963427><div class="clients__track" data-v-8f963427><!--[-->`);
  ssrRenderList($data.clients, (client, i) => {
    _push(`<img${ssrRenderAttr("src", client.src)}${ssrRenderAttr("alt", client.alt)} class="clients__logo" data-v-8f963427>`);
  });
  _push(`<!--]--><!--[-->`);
  ssrRenderList($data.clients, (client, i) => {
    _push(`<img${ssrRenderAttr("src", client.src)}${ssrRenderAttr("alt", client.alt)} class="clients__logo" aria-hidden="true" data-v-8f963427>`);
  });
  _push(`<!--]--></div></div></div><div class="clients__count reveal" data-v-8f963427><div class="clients__stat" data-v-8f963427><span class="clients__stat-num" data-v-8f963427>15+</span><span class="clients__stat-label" data-v-8f963427>Clients served</span></div><div class="clients__stat" data-v-8f963427><span class="clients__stat-num" data-v-8f963427>2020</span><span class="clients__stat-label" data-v-8f963427>Year started</span></div><div class="clients__stat" data-v-8f963427><span class="clients__stat-num" data-v-8f963427>∞</span><span class="clients__stat-label" data-v-8f963427>Ideas built</span></div></div></section>`);
}
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Clients.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const Clients = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["ssrRender", _sfc_ssrRender$9], ["__scopeId", "data-v-8f963427"]]);
const episodes = [
  {
    slug: "ep-1-where-fear-becomes-love",
    number: 1,
    title: "Where Fear Becomes Love",
    date: "2024-01-15",
    duration: "42:18",
    description: "The opening conversation. Why fear is the beginning of every meaningful story, and how love is always waiting on the other side of it. We start here.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    // Fill in from Spotify: open.spotify.com/episode/XXXXX
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-2-on-becoming",
    number: 2,
    title: "On Becoming",
    date: "2024-01-29",
    duration: "38:55",
    description: "Identity isn't something you find. It's something you build, break, and rebuild. A raw conversation about who we are vs. who we're becoming.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-3-creative-solitude",
    number: 3,
    title: "Creative Solitude",
    date: "2024-02-12",
    duration: "51:03",
    description: "What happens when you stop performing for people and start creating for yourself? A deep dive into the sacred loneliness of making things.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-4-the-cost-of-caring",
    number: 4,
    title: "The Cost of Caring",
    date: "2024-02-26",
    duration: "44:30",
    description: "Empathy is expensive. Boundaries are necessary. And sometimes loving people well means accepting they won't understand your limits.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-5-grief-and-growth",
    number: 5,
    title: "Grief and Growth",
    date: "2024-03-11",
    duration: "56:17",
    description: "You can't grow without losing something. This episode sits with that tension — grief as a portal, not a prison.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-6-money-and-meaning",
    number: 6,
    title: "Money and Meaning",
    date: "2024-03-25",
    duration: "49:42",
    description: "The uncomfortable truth about money, hustle culture, and why chasing success without meaning leaves you emptier than you started.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-7-the-body-knows",
    number: 7,
    title: "The Body Knows",
    date: "2024-04-08",
    duration: "47:11",
    description: "Before the mind processes, the body already knows. A conversation about intuition, nervous systems, and what our bodies are trying to tell us.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  },
  {
    slug: "ep-8-building-in-public",
    number: 8,
    title: "Building in Public",
    date: "2024-04-22",
    duration: "53:08",
    description: "Sharing the work before it's ready. The vulnerability of building something real in front of people who don't yet believe in it.",
    image: "/imgs/the podcast.png",
    spotifyEpisodeId: "",
    spotifyUrl: "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  }
];
const ENTITY_MAP = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  mdash: "—",
  ndash: "–",
  hellip: "…"
};
function decodeEntities(html) {
  if (typeof document !== "undefined") {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }
  return html.replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const isHex = entity[1] === "x" || entity[1] === "X";
      const code = isHex ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    return ENTITY_MAP[entity.toLowerCase()] ?? match;
  });
}
function decodeHtml(html) {
  return decodeEntities(html);
}
function stripHtml(html) {
  let text = String(html || "").replace(/<p[^>]*>/gi, "").replace(/<\/p>/gi, "\n\n").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  return decodeEntities(text);
}
function slugify(title) {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").slice(0, 60).replace(/-+$/, "");
}
function formatDuration(raw) {
  let duration = raw || "";
  if (duration && !duration.includes(":")) {
    const secs = parseInt(duration);
    if (Number.isFinite(secs)) {
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      duration = `${m}:${s.toString().padStart(2, "0")}`;
    }
  }
  return duration;
}
function episodeFromFields(fields, index, total) {
  const { title = "", pubDate = "", description = "", link = "", channelImage = "" } = fields;
  const slug = slugify(title);
  const spotifyMatch = link.match(/episode\/([A-Za-z0-9]+)/);
  const spotifyEpisodeId = spotifyMatch ? spotifyMatch[1] : "";
  return {
    slug: `ep-${total - index}-${slug}`,
    number: total - index,
    title,
    date: pubDate ? new Date(pubDate).toISOString().split("T")[0] : "",
    duration: formatDuration(fields.durationRaw),
    description: decodeHtml(description),
    image: fields.itunesImage || fields.mediaThumbnailUrl || channelImage || "/imgs/the podcast.png",
    audioUrl: fields.enclosureUrl || "",
    spotifyEpisodeId,
    spotifyUrl: spotifyEpisodeId ? `https://open.spotify.com/episode/${spotifyEpisodeId}` : link || "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ"
  };
}
const _sfc_main$b = {
  name: "EpisodeCard",
  emits: ["click"],
  props: {
    episode: { type: Object, required: true },
    variant: { type: String, default: "grid" }
    // 'grid' | 'detail'
  },
  computed: {
    truncated() {
      const html = this.episode.description || "";
      const d = stripHtml(html);
      return d.length > 120 ? d.slice(0, 120).trimEnd() + "…" : d;
    }
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "";
      try {
        return new Date(dateStr).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric"
        });
      } catch {
        return dateStr;
      }
    }
  }
};
function _sfc_ssrRender$8(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<article${ssrRenderAttrs(mergeProps({
    class: ["ep-card", { "ep-card--detail": $props.variant === "detail" }],
    role: $props.variant === "grid" ? "button" : void 0,
    tabindex: $props.variant === "grid" ? 0 : void 0,
    "aria-label": $props.variant === "grid" ? `View episode: ${$props.episode.title}` : void 0
  }, _attrs))} data-v-fa002797><div class="ep-card__img" data-v-fa002797><img${ssrRenderAttr("src", $props.episode.image || "/imgs/the podcast.png")}${ssrRenderAttr("alt", $props.episode.title)} loading="lazy" data-v-fa002797></div><div class="ep-card__body" data-v-fa002797><span class="ep-card__num" data-v-fa002797>Ep. ${ssrInterpolate($props.episode.number)}</span><h3 class="ep-card__title" data-v-fa002797>${ssrInterpolate($props.episode.title)}</h3><div class="ep-card__meta" data-v-fa002797><span data-v-fa002797>${ssrInterpolate($options.formatDate($props.episode.date))}</span>`);
  if ($props.episode.duration) {
    _push(`<span class="ep-card__sep" data-v-fa002797>·</span>`);
  } else {
    _push(`<!---->`);
  }
  if ($props.episode.duration) {
    _push(`<span data-v-fa002797>${ssrInterpolate($props.episode.duration)}</span>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><p class="ep-card__desc" data-v-fa002797>${ssrInterpolate($options.truncated)}</p>`);
  if ($props.variant === "grid") {
    _push(`<span class="ep-card__cta" aria-hidden="true" data-v-fa002797> Listen → </span>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div></article>`);
}
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/EpisodeCard.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const EpisodeCard = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["ssrRender", _sfc_ssrRender$8], ["__scopeId", "data-v-fa002797"]]);
const _sfc_main$a = {
  name: "LatestEpisodePlayer",
  props: {
    episode: { type: Object, required: true }
  },
  data() {
    return { store: playerStore };
  },
  computed: {
    isActive() {
      var _a;
      return ((_a = this.store.episode) == null ? void 0 : _a.slug) === this.episode.slug;
    },
    playing() {
      return this.isActive && this.store.playing;
    },
    fallbackDuration() {
      const parts = String(this.episode.duration || "").split(":").map(Number);
      return parts.length === 2 && parts.every(Number.isFinite) ? parts[0] * 60 + parts[1] : 0;
    },
    effectiveDuration() {
      return this.isActive && this.store.duration ? this.store.duration : this.fallbackDuration;
    },
    progressPct() {
      const current = this.isActive ? this.store.current : 0;
      return this.effectiveDuration ? Math.min(100, current / this.effectiveDuration * 100) : 0;
    },
    currentFmt() {
      return this.fmt(this.isActive ? this.store.current : 0);
    },
    durationFmt() {
      return this.fmt(this.effectiveDuration) || "0:00";
    },
    truncated() {
      const text = stripHtml(this.episode.description || "");
      return text.length > 150 ? text.slice(0, 150).trimEnd() + "…" : text;
    }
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
      if (!s || !Number.isFinite(s)) return "0:00";
      return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
    },
    formatDate(d) {
      if (!d) return "";
      try {
        return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      } catch {
        return d;
      }
    }
  }
};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: ["latest-player", { "latest-player--playing": $options.playing }],
    role: "region",
    "aria-label": `Latest episode: ${$props.episode.title}`
  }, _attrs))} data-v-e62d1917><div class="latest-player__art" data-v-e62d1917><img${ssrRenderAttr("src", $props.episode.image || "/imgs/the podcast.png")}${ssrRenderAttr("alt", $props.episode.title)} data-v-e62d1917></div><div class="latest-player__body" data-v-e62d1917><div class="latest-player__eyebrow" data-v-e62d1917><span class="latest-player__pulse" aria-hidden="true" data-v-e62d1917></span> Latest episode <span class="latest-player__sep" data-v-e62d1917>·</span> Ep. ${ssrInterpolate($props.episode.number)}</div>`);
  _push(ssrRenderComponent(_component_router_link, {
    to: `/podcast/${$props.episode.slug}`,
    class: "latest-player__title"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`${ssrInterpolate($props.episode.title)}`);
      } else {
        return [
          createTextVNode(toDisplayString($props.episode.title), 1)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="latest-player__meta" data-v-e62d1917><span data-v-e62d1917>${ssrInterpolate($options.formatDate($props.episode.date))}</span>`);
  if ($props.episode.duration) {
    _push(`<span class="latest-player__dot" data-v-e62d1917>·</span>`);
  } else {
    _push(`<!---->`);
  }
  if ($props.episode.duration) {
    _push(`<span data-v-e62d1917>${ssrInterpolate($props.episode.duration)}</span>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><p class="latest-player__desc" data-v-e62d1917>${ssrInterpolate($options.truncated)}</p><div class="latest-player__controls" data-v-e62d1917><button class="latest-player__play"${ssrRenderAttr("aria-label", $options.playing ? "Pause episode" : "Play episode")} data-v-e62d1917>`);
  if (!$options.playing) {
    _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" data-v-e62d1917><path d="M8 5.14v14l11-7-11-7z" data-v-e62d1917></path></svg>`);
  } else {
    _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" data-v-e62d1917><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" data-v-e62d1917></path></svg>`);
  }
  _push(`<span data-v-e62d1917>${ssrInterpolate($options.playing ? "Pause" : "Play episode")}</span></button><div class="latest-player__scrubber" aria-label="Seek"${ssrRenderAttr("title", $options.playing ? "Seek" : "Play to seek")} data-v-e62d1917><div class="latest-player__track" data-v-e62d1917><div class="latest-player__progress" style="${ssrRenderStyle({ width: $options.progressPct + "%" })}" data-v-e62d1917></div><div class="latest-player__thumb" style="${ssrRenderStyle({ left: $options.progressPct + "%" })}" data-v-e62d1917></div></div></div><span class="latest-player__time" data-v-e62d1917>${ssrInterpolate($options.currentFmt)} / ${ssrInterpolate($options.durationFmt)}</span></div><div class="latest-player__links" data-v-e62d1917>`);
  _push(ssrRenderComponent(_component_router_link, {
    to: `/podcast/${$props.episode.slug}`,
    class: "latest-player__link"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Episode notes →`);
      } else {
        return [
          createTextVNode("Episode notes →")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<span class="latest-player__links-sep" data-v-e62d1917>·</span><a${ssrRenderAttr("href", $props.episode.spotifyUrl || "https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ")} target="_blank" rel="noopener noreferrer" class="latest-player__link" data-v-e62d1917>Listen on Spotify ↗</a></div></div></div>`);
}
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/LatestEpisodePlayer.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const LatestEpisodePlayer = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["ssrRender", _sfc_ssrRender$7], ["__scopeId", "data-v-e62d1917"]]);
const RSS_URL = "https://anchor.fm/s/185e0d68/podcast/rss";
const ITEM_RE = /<item>[\s\S]*?<\/item>/gi;
function tag(name) {
  return new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i");
}
function cdataTag(name) {
  return new RegExp(`<${name}(?:\\s[^>]*)?><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${name}>`, "i");
}
function attr(name, attribute) {
  return new RegExp(`<${name}[^>]*\\s${attribute}\\s*=\\s*["']([^"']*)["']`, "i");
}
let cache = null;
function parseRss(xml) {
  var _a;
  const channelImage = ((_a = attr("itunes\\:image", "href").exec(xml)) == null ? void 0 : _a[1]) || "";
  const itemStrs = Array.from(xml.matchAll(ITEM_RE), (m) => m[0]);
  return itemStrs.map((str, i) => {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    return episodeFromFields({
      title: ((_a2 = cdataTag("title").exec(str)) == null ? void 0 : _a2[1]) || ((_c = (_b = tag("title").exec(str)) == null ? void 0 : _b[1]) == null ? void 0 : _c.trim()) || "",
      pubDate: ((_e = (_d = tag("pubDate").exec(str)) == null ? void 0 : _d[1]) == null ? void 0 : _e.trim()) || "",
      description: ((_f = cdataTag("description").exec(str)) == null ? void 0 : _f[1]) ?? ((_g = tag("description").exec(str)) == null ? void 0 : _g[1]) ?? "",
      link: ((_i = (_h = tag("link").exec(str)) == null ? void 0 : _h[1]) == null ? void 0 : _i.trim()) || "",
      enclosureUrl: ((_j = attr("enclosure", "url").exec(str)) == null ? void 0 : _j[1]) || "",
      itunesImage: ((_k = attr("itunes\\:image", "href").exec(str)) == null ? void 0 : _k[1]) || "",
      mediaThumbnailUrl: ((_l = attr("media\\:thumbnail", "url").exec(str)) == null ? void 0 : _l[1]) || "",
      channelImage,
      durationRaw: ((_n = (_m = tag("itunes\\:duration").exec(str)) == null ? void 0 : _m[1]) == null ? void 0 : _n.trim()) || ""
    }, i, itemStrs.length);
  });
}
async function fetchEpisodes(force = false) {
  if (cache && !force) return cache;
  try {
    const res = await axios.get(RSS_URL, { timeout: 15e3 });
    cache = parseRss(res.data);
  } catch (err) {
    console.error("[rss] failed to fetch feed, using static fallback", err);
    cache = episodes;
  }
  return cache;
}
const _imports_0$1 = "/imgs/spotify-icon.png";
const PER_PAGE = 6;
const _sfc_main$9 = {
  components: { EpisodeCard, LatestEpisodePlayer },
  props: {
    latestOnly: { type: Boolean, default: false }
  },
  data() {
    return {
      PER_PAGE,
      episodes: [],
      page: 1,
      loading: true
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.episodes.length / PER_PAGE);
    },
    pageEpisodes() {
      const start = (this.page - 1) * PER_PAGE;
      return this.episodes.slice(start, start + PER_PAGE);
    },
    latestEpisode() {
      return this.episodes.reduce((latest, ep) => {
        if (!latest) return ep;
        const latestDate = new Date(latest.date).getTime() || 0;
        const epDate = new Date(ep.date).getTime() || 0;
        if (epDate !== latestDate) return epDate > latestDate ? ep : latest;
        return (ep.number || 0) > (latest.number || 0) ? ep : latest;
      }, null);
    }
  },
  async mounted() {
    await this.fetchEpisodes();
    this.observeReveal();
  },
  methods: {
    async fetchEpisodes() {
      try {
        this.episodes = await fetchEpisodes();
      } catch {
        this.episodes = [];
      } finally {
        this.loading = false;
        this.$nextTick(() => this.observeReveal());
      }
    },
    changePage(p) {
      if (p < 1 || p > this.totalPages) return;
      this.page = p;
      this.$nextTick(() => {
        var _a;
        (_a = this.$refs.gridEl) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
        this.observeReveal();
      });
    },
    observeReveal() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("revealed");
        });
      }, { threshold: 0.1 });
      this.$el.querySelectorAll(".reveal:not(.revealed)").forEach((el) => observer.observe(el));
    },
    goToEpisode(ep) {
      this.$router.push(`/podcast/${ep.slug}`);
    }
  }
};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_LatestEpisodePlayer = resolveComponent("LatestEpisodePlayer");
  const _component_EpisodeCard = resolveComponent("EpisodeCard");
  _push(`<section${ssrRenderAttrs(mergeProps({
    class: ["podcast", { "podcast--featured": $props.latestOnly }],
    "aria-label": $props.latestOnly ? "Latest episode" : "Episode list"
  }, _attrs))} data-v-a1dc74f2>`);
  if ($data.loading) {
    _push(`<!--[-->`);
    if ($props.latestOnly) {
      _push(`<div class="podcast__featured" aria-busy="true" aria-label="Loading latest episode" data-v-a1dc74f2><div class="podcast__skeleton" aria-hidden="true" data-v-a1dc74f2></div></div>`);
    } else {
      _push(`<div class="podcast__grid" aria-busy="true" aria-label="Loading episodes" data-v-a1dc74f2><!--[-->`);
      ssrRenderList($data.PER_PAGE, (i) => {
        _push(`<div class="podcast__skeleton" aria-hidden="true" data-v-a1dc74f2></div>`);
      });
      _push(`<!--]--></div>`);
    }
    _push(`<!--]-->`);
  } else if ($props.latestOnly) {
    _push(`<!--[-->`);
    if ($options.latestEpisode) {
      _push(`<h6 class="podcast__intro reveal" data-v-a1dc74f2> I also talk about some of the things I think about, check out the latest episode </h6>`);
    } else {
      _push(`<!---->`);
    }
    if ($options.latestEpisode) {
      _push(`<div class="podcast__featured reveal" data-v-a1dc74f2>`);
      _push(ssrRenderComponent(_component_LatestEpisodePlayer, { episode: $options.latestEpisode }, null, _parent));
      _push(`</div>`);
    } else {
      _push(`<!---->`);
    }
    _push(`<!--]-->`);
  } else {
    _push(`<div class="podcast__grid" data-v-a1dc74f2><!--[-->`);
    ssrRenderList($options.pageEpisodes, (ep, i) => {
      _push(ssrRenderComponent(_component_EpisodeCard, {
        key: ep.slug,
        episode: ep,
        variant: "grid",
        class: "reveal",
        style: { transitionDelay: `${i * 0.06}s` },
        onClick: ($event) => $options.goToEpisode(ep)
      }, null, _parent));
    });
    _push(`<!--]--></div>`);
  }
  if (!$props.latestOnly && $options.totalPages > 1) {
    _push(`<nav class="podcast__pagination" aria-label="Episode pages" data-v-a1dc74f2><button class="podcast__page-btn"${ssrIncludeBooleanAttr($data.page === 1) ? " disabled" : ""} aria-label="Previous page" data-v-a1dc74f2>← Prev</button><!--[-->`);
    ssrRenderList($options.totalPages, (p) => {
      _push(`<button class="${ssrRenderClass([{ active: p === $data.page }, "podcast__page-btn"])}"${ssrRenderAttr("aria-label", `Page ${p}`)}${ssrRenderAttr("aria-current", p === $data.page ? "page" : void 0)} data-v-a1dc74f2>${ssrInterpolate(p)}</button>`);
    });
    _push(`<!--]--><button class="podcast__page-btn"${ssrIncludeBooleanAttr($data.page === $options.totalPages) ? " disabled" : ""} aria-label="Next page" data-v-a1dc74f2>Next →</button></nav>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="podcast__footer reveal" data-v-a1dc74f2><a class="podcast__btn" href="https://open.spotify.com/show/2VgMTD1eFU6R66XkZtRqEJ" target="_blank" rel="noopener noreferrer" data-v-a1dc74f2><img${ssrRenderAttr("src", _imports_0$1)} width="14" alt="" data-v-a1dc74f2> All Episodes on Spotify </a><a class="podcast__btn podcast__btn--ghost" href="https://pod.eiteone.org/" target="_blank" rel="noopener noreferrer" data-v-a1dc74f2> Visit thought </a></div></section>`);
}
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Podcast.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const Podcast$1 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["ssrRender", _sfc_ssrRender$6], ["__scopeId", "data-v-a1dc74f2"]]);
const _imports_0 = "/icon.png";
const _sfc_main$8 = {
  components: { Welcome, About, Clients, Podcast: Podcast$1 }
};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Welcome = resolveComponent("Welcome");
  const _component_About = resolveComponent("About");
  const _component_Clients = resolveComponent("Clients");
  const _component_Podcast = resolveComponent("Podcast");
  _push(`<main${ssrRenderAttrs(_attrs)} data-v-5c6eeee8><section class="hero" data-v-5c6eeee8><img${ssrRenderAttr("src", _imports_0)} alt="logo" class="hero__logo" data-v-5c6eeee8>`);
  _push(ssrRenderComponent(_component_Welcome, null, null, _parent));
  _push(`</section><div class="content" data-v-5c6eeee8>`);
  _push(ssrRenderComponent(_component_About, null, null, _parent));
  _push(ssrRenderComponent(_component_Clients, null, null, _parent));
  _push(ssrRenderComponent(_component_Podcast, { "latest-only": "" }, null, _parent));
  _push(`</div></main>`);
}
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/HomeView.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const HomeView = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["ssrRender", _sfc_ssrRender$5], ["__scopeId", "data-v-5c6eeee8"]]);
const _sfc_main$7 = {
  name: "ProjectModal",
  props: {
    project: { type: Object, default: null },
    open: { type: Boolean, default: false }
  },
  emits: ["close"],
  methods: {
    close() {
      this.$emit("close");
    },
    toSentenceCase(t) {
      if (!t) return "";
      return String(t).charAt(0).toUpperCase() + String(t).slice(1).toLowerCase();
    },
    onImgError(e) {
      e.target.src = "/logo.png";
      e.target.style.objectFit = "contain";
      e.target.style.padding = "20px";
    }
  }
};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const _component_router_link = resolveComponent("router-link");
  if ($props.open) {
    _push(`<div${ssrRenderAttrs(mergeProps({ class: "overlay" }, _attrs))} data-v-9f0d2503><div class="modal" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", ((_a = $props.project) == null ? void 0 : _a.title) || "Project")} data-v-9f0d2503><button class="modal__close" aria-label="Close" data-v-9f0d2503><svg width="16" height="16" viewBox="0 0 16 16" fill="none" data-v-9f0d2503><path d="M2 2L14 14M14 2L2 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" data-v-9f0d2503></path></svg></button><div class="modal__thumb" data-v-9f0d2503><img${ssrRenderAttr("src", (_b = $props.project) == null ? void 0 : _b.image)}${ssrRenderAttr("alt", (_c = $props.project) == null ? void 0 : _c.title)} data-v-9f0d2503></div><div class="modal__body" data-v-9f0d2503><div class="modal__meta" data-v-9f0d2503><span class="modal__status"${ssrRenderAttr("data-state", (_d = $props.project) == null ? void 0 : _d.status)} data-v-9f0d2503>${ssrInterpolate((_e = $props.project) == null ? void 0 : _e.status)}</span><div class="modal__tags" data-v-9f0d2503><!--[-->`);
    ssrRenderList(((_f = $props.project) == null ? void 0 : _f.tags) || [], (t) => {
      _push(`<span data-v-9f0d2503>${ssrInterpolate($options.toSentenceCase(t))}</span>`);
    });
    _push(`<!--]--></div></div><h2 class="modal__title" data-v-9f0d2503>${ssrInterpolate((_g = $props.project) == null ? void 0 : _g.title)}</h2><p class="modal__summary" data-v-9f0d2503>${ssrInterpolate((_h = $props.project) == null ? void 0 : _h.summary)}</p><div class="modal__actions" data-v-9f0d2503>`);
    if ((_i = $props.project) == null ? void 0 : _i.href) {
      _push(`<a${ssrRenderAttr("href", $props.project.href)} target="_blank" rel="noopener noreferrer" class="modal__btn modal__btn--primary" data-v-9f0d2503> Visit Live Project <svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-v-9f0d2503><path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-v-9f0d2503></path></svg></a>`);
    } else {
      _push(`<!---->`);
    }
    _push(ssrRenderComponent(_component_router_link, {
      to: { name: "projects", params: { id: (_j = $props.project) == null ? void 0 : _j.id } },
      class: "modal__btn modal__btn--outline"
    }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`Permalink`);
        } else {
          return [
            createTextVNode("Permalink")
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(`</div></div></div></div>`);
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProjectModal.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const ProjectModal = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["ssrRender", _sfc_ssrRender$4], ["__scopeId", "data-v-9f0d2503"]]);
const REPULSION = 14e3;
const SPRING = 0.02;
const DAMPING = 0.84;
const MAX_SPEED = 26;
const MIN_ZOOM = 0.55;
const MAX_ZOOM = 2.2;
const _sfc_main$6 = {
  name: "ProjectForceGraph",
  props: {
    projects: { type: Array, required: true }
  },
  emits: ["open"],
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
      prevBodyOverflow: ""
    };
  },
  computed: {
    worldStyle() {
      return {
        transform: `translate(${this.size.w / 2 + this.pan.x}px, ${this.size.h / 2 + this.pan.y}px) scale(${this.zoom})`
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
    }
  },
  mounted() {
    var _a;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.measure();
    this.initNodes();
    if (this.$refs.viewportRef && "ResizeObserver" in window) {
      this.resizeObs = new ResizeObserver(() => this.measure());
      this.resizeObs.observe(this.$refs.viewportRef);
    }
    (_a = this.$refs.viewportRef) == null ? void 0 : _a.addEventListener("wheel", this.onWheel, { passive: false });
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("keydown", this.handleKey);
  },
  beforeUnmount() {
    var _a, _b;
    cancelAnimationFrame(this.raf);
    (_a = this.resizeObs) == null ? void 0 : _a.disconnect();
    (_b = this.$refs.viewportRef) == null ? void 0 : _b.removeEventListener("wheel", this.onWheel);
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("keydown", this.handleKey);
    window.removeEventListener("pointermove", this.onWinMove);
    window.removeEventListener("pointerup", this.onWinUp);
    window.removeEventListener("pointercancel", this.onWinUp);
    if (this.fullscreen) this.unlockScroll();
  },
  methods: {
    measure() {
      const el = this.$refs.viewportRef;
      if (!el) return;
      const next = { w: el.offsetWidth, h: el.offsetHeight };
      const resized = this.nodes.length && (Math.abs(next.w - this.size.w) > 48 || Math.abs(next.h - this.size.h) > 48);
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
        ry: Math.max(140, h / 2 - 74)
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
        ty: Math.sin(angle) * ry * spread
      };
    },
    initNodes() {
      const total = this.projects.length;
      this.nodes = this.projects.map((project, i) => {
        const { tx, ty } = this.anchorFor(i, total);
        const labelLen = (project.title || "").length;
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
        y: this.size.h ? this.size.h / 2 - 56 : 284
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
          n.vx = n.vx / speed * MAX_SPEED;
          n.vy = n.vy / speed * MAX_SPEED;
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x > bx) {
          n.x = bx;
          n.vx *= -0.3;
        }
        if (n.x < -bx) {
          n.x = -bx;
          n.vx *= -0.3;
        }
        if (n.y > by) {
          n.y = by;
          n.vy *= -0.3;
        }
        if (n.y < -by) {
          n.y = -by;
          n.vy *= -0.3;
        }
        energy += Math.abs(n.vx) + Math.abs(n.vy);
      }
      return energy > 0.06;
    },
    /* ---------- Rendering helpers ---------- */
    nodeTransform(n) {
      return { transform: `translate(${n.x}px, ${n.y}px)` };
    },
    tintFor(project) {
      const map = /* @__PURE__ */ new Map([
        ["mobile", "#4db6ff"],
        ["app", "#60a5fa"],
        ["commerce", "#34d399"],
        ["education", "#a78bfa"],
        ["health", "#f472b6"],
        ["agri", "#86efac"],
        ["platform", "#f59e0b"],
        ["pos", "#22d3ee"],
        ["erp", "#fb7185"],
        ["enterprise", "#fb923c"],
        ["manufacturing", "#fcd34d"],
        ["creative", "#f472b6"],
        ["showcase", "#c8f542"]
      ]);
      const tag2 = (project.tags || []).find((t) => map.has(t));
      return tag2 ? map.get(tag2) : "rgba(255,215,0,0.8)";
    },
    sentenceCase(t) {
      if (!t) return "";
      const s = String(t);
      return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    },
    /* ---------- Pointer: drag nodes / pan ---------- */
    onNodeDown(e, n) {
      if (e.button !== void 0 && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      this.dragId = n.id;
      this.hoverId = null;
      this.interaction = {
        type: "node",
        id: n.id,
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      };
      window.addEventListener("pointermove", this.onWinMove);
      window.addEventListener("pointerup", this.onWinUp);
      window.addEventListener("pointercancel", this.onWinUp);
    },
    onBackgroundDown(e) {
      if (e.target.closest(".fg__controls, .fg__topbar")) return;
      if (e.button !== void 0 && e.button !== 0) return;
      this.interaction = {
        type: "pan",
        startX: e.clientX,
        startY: e.clientY,
        panX: this.pan.x,
        panY: this.pan.y,
        moved: false
      };
      window.addEventListener("pointermove", this.onWinMove);
      window.addEventListener("pointerup", this.onWinUp);
      window.addEventListener("pointercancel", this.onWinUp);
    },
    onWinMove(e) {
      const it = this.interaction;
      if (!it) return;
      const dx = e.clientX - it.startX;
      const dy = e.clientY - it.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) it.moved = true;
      if (it.type === "node") {
        const n = this.nodes.find((x) => x.id === it.id);
        const el = this.$refs.viewportRef;
        if (!n || !el) return;
        const rect = el.getBoundingClientRect();
        n.x = (e.clientX - rect.left - this.size.w / 2 - this.pan.x) / this.zoom;
        n.y = (e.clientY - rect.top - this.size.h / 2 - this.pan.y) / this.zoom;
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
      var _a;
      if (((_a = this.interaction) == null ? void 0 : _a.type) === "node" && this.interaction.moved) {
        this.suppressClick = true;
      }
      this.dragId = null;
      this.interaction = null;
      window.removeEventListener("pointermove", this.onWinMove);
      window.removeEventListener("pointerup", this.onWinUp);
      window.removeEventListener("pointercancel", this.onWinUp);
      if (!this.reducedMotion) this.reheat();
    },
    onNodeClick(e, n) {
      if (this.suppressClick) {
        this.suppressClick = false;
        return;
      }
      this.$emit("open", n.project);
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
        window.removeEventListener("scroll", this.onScroll);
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
      window.removeEventListener("scroll", this.onScroll);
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
      const fromRadius = entering ? "16px" : "0px";
      const toRadius = entering ? "0px" : "16px";
      this.animating = true;
      const anim = el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: fromRadius },
          { transform: "translate(0, 0) scale(1, 1)", borderRadius: toRadius }
        ],
        { duration: this.reducedMotion ? 0 : 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
      const done = () => {
        this.animating = false;
      };
      anim.onfinish = done;
      anim.oncancel = done;
    },
    lockScroll() {
      this.prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    },
    unlockScroll() {
      document.body.style.overflow = this.prevBodyOverflow || "";
    },
    // Returns true when Escape was consumed by the fullscreen graph.
    exitFullscreenIfOpen() {
      if (!this.fullscreen) return false;
      this.dismissed = true;
      window.removeEventListener("scroll", this.onScroll);
      this.exitFullscreen();
      return true;
    },
    handleKey(e) {
      if (!this.fullscreen) return;
      if (e.key === "+" || e.key === "=") {
        this.zoomCenter(1.25);
        e.preventDefault();
      } else if (e.key === "-" || e.key === "_") {
        this.zoomCenter(0.8);
        e.preventDefault();
      } else if (e.key === "0") {
        this.resetView();
        e.preventDefault();
      }
    }
  }
};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  var _a;
  _push(`<div${ssrRenderAttrs(mergeProps({
    ref: "wrapRef",
    class: "fg-wrap"
  }, _attrs))} data-v-10fee4a7><div class="${ssrRenderClass([{
    "fg--grabbing": ((_a = $data.interaction) == null ? void 0 : _a.type) === "pan",
    "fg--full": $data.fullscreen,
    "fg--animating": $data.animating
  }, "fg"])}" data-v-10fee4a7>`);
  if ($data.fullscreen) {
    _push(`<div class="fg__topbar" data-v-10fee4a7><span class="fg__topbar-title" data-v-10fee4a7>Projects · Node graph</span><div class="fg__topbar-actions" data-v-10fee4a7><span class="fg__esc-hint" data-v-10fee4a7>Press <kbd data-v-10fee4a7>Esc</kbd> to exit</span><button type="button" class="fg__exit" aria-label="Exit full screen" data-v-10fee4a7> Exit full screen <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-10fee4a7><path d="M18 6L6 18M6 6l12 12" data-v-10fee4a7></path></svg></button></div></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="fg__world" style="${ssrRenderStyle($options.worldStyle)}" data-v-10fee4a7><svg class="fg__links" width="1" height="1" aria-hidden="true" data-v-10fee4a7><!--[-->`);
  ssrRenderList($data.nodes, (n) => {
    _push(`<line x1="0" y1="0"${ssrRenderAttr("x2", n.x)}${ssrRenderAttr("y2", n.y)} class="${ssrRenderClass([{ "fg__link--flagship": n.project.flagship }, "fg__link"])}" data-v-10fee4a7></line>`);
  });
  _push(`<!--]--></svg><div class="fg__core" aria-hidden="true" data-v-10fee4a7><span class="fg__core-ring" data-v-10fee4a7></span><img${ssrRenderAttr("src", _imports_0$3)} alt="" data-v-10fee4a7></div><!--[-->`);
  ssrRenderList($data.nodes, (n) => {
    _push(`<button type="button" class="${ssrRenderClass([{
      "is-flagship": n.project.flagship,
      "is-building": n.project.status === "building",
      "is-dragging": $data.dragId === n.id
    }, "fg__node"])}" style="${ssrRenderStyle($options.nodeTransform(n))}"${ssrRenderAttr("aria-label", `${n.project.title} (${n.project.status}). Open project details`)} data-v-10fee4a7><span class="fg__dot" style="${ssrRenderStyle({ "--tint": $options.tintFor(n.project) })}" data-v-10fee4a7>`);
    if (n.project.flagship) {
      _push(`<span class="fg__star" aria-hidden="true" data-v-10fee4a7>★</span>`);
    } else {
      _push(`<!---->`);
    }
    _push(`</span><span class="fg__label" style="${ssrRenderStyle({ "--tint": $options.tintFor(n.project) })}" data-v-10fee4a7>${ssrInterpolate(n.project.title)}</span></button>`);
  });
  _push(`<!--]--></div>`);
  if ($options.hovered && $data.dragId !== $options.hovered.id) {
    _push(`<div class="fg__card" style="${ssrRenderStyle($options.cardStyle)}" aria-hidden="true" data-v-10fee4a7><div class="fg__card-top" data-v-10fee4a7><span class="fg__card-status"${ssrRenderAttr("data-state", $options.hovered.project.status)} data-v-10fee4a7>${ssrInterpolate($options.hovered.project.status)}</span>`);
    if ($options.hovered.project.flagship) {
      _push(`<span class="fg__card-flag" data-v-10fee4a7>Flagship</span>`);
    } else {
      _push(`<!---->`);
    }
    _push(`</div><h4 class="fg__card-title" data-v-10fee4a7>${ssrInterpolate($options.hovered.project.title)}</h4><p class="fg__card-summary" data-v-10fee4a7>${ssrInterpolate($options.hovered.project.summary)}</p><div class="fg__card-tags" data-v-10fee4a7><!--[-->`);
    ssrRenderList(($options.hovered.project.tags || []).slice(0, 4), (t) => {
      _push(`<span data-v-10fee4a7>${ssrInterpolate($options.sentenceCase(t))}</span>`);
    });
    _push(`<!--]--></div><span class="fg__card-cta" data-v-10fee4a7>Click node for details →</span></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="fg__controls" role="group" aria-label="Graph controls" data-v-10fee4a7><button type="button" class="fg__ctrl" aria-label="Magnify" title="Magnify (+)" data-v-10fee4a7>+</button><button type="button" class="fg__ctrl" aria-label="Minimize" title="Minimize (−)" data-v-10fee4a7>−</button><button type="button" class="fg__ctrl fg__ctrl--reset" aria-label="Reset view" title="Reset view (0)" data-v-10fee4a7><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-10fee4a7><path d="M3 12a9 9 0 1 0 3-6.7" data-v-10fee4a7></path><path d="M3 4v5h5" data-v-10fee4a7></path></svg></button><button type="button" class="fg__ctrl"${ssrRenderAttr("aria-label", $data.fullscreen ? "Exit full screen" : "Full screen")}${ssrRenderAttr("title", $data.fullscreen ? "Exit full screen (Esc)" : "Full screen")} data-v-10fee4a7>`);
  if (!$data.fullscreen) {
    _push(`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-10fee4a7><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" data-v-10fee4a7></path></svg>`);
  } else {
    _push(`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-10fee4a7><path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5" data-v-10fee4a7></path></svg>`);
  }
  _push(`</button></div><p class="fg__hint" data-v-10fee4a7>${ssrInterpolate($data.fullscreen ? "Esc to exit · + / − magnify / minimize · 0 reset · drag nodes to rearrange" : "Drag nodes to rearrange · scroll to zoom · drag empty space to pan · click for details")}</p></div></div>`);
}
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProjectForceGraph.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const ProjectForceGraph = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["ssrRender", _sfc_ssrRender$3], ["__scopeId", "data-v-10fee4a7"]]);
const projects = [
  {
    id: "core81",
    title: "Core81",
    href: "",
    image: "/imgs/projs/web-apps.png",
    summary: "A web-based ERP I am building, starting with the Sales & Procurement module and an integrated POS — bringing orders, purchasing, inventory and checkout into one system.",
    tags: ["erp", "pos", "commerce", "enterprise", "platform"],
    status: "building",
    flagship: true
  },
  {
    id: "81px",
    title: "81PIXELS",
    href: "https://eiteone.org",
    image: "/imgs/projs/web-apps.png",
    summary: "A showcase of creative web applications and interactions.",
    tags: ["showcase", "apps", "creative"],
    status: "live"
  },
  {
    id: "pocketflow",
    title: "PocketFlow",
    href: "https://pf.eiteone.org/",
    image: "/imgs/projs/pocketFlow.jpg",
    summary: "A mobile app for quick capture of Income and expense; cashflow—fast, focused, and always at hand.",
    tags: ["mobile", "app", "productivity"],
    status: "live"
  },
  {
    id: "wasa",
    title: "Work & Study Abroad",
    href: "https://wasa-mw.vercel.app/",
    image: "/imgs/projs/wasa.jpg",
    summary: "Informational website for opportunities to work and study abroad.",
    tags: ["info", "education"],
    status: "live"
  },
  {
    id: "eden",
    title: "Eden Estate Hotel & Resort",
    href: "https://edenestatesmw.com/",
    image: "/imgs/clients/04.png",
    summary: "Hospitality website for a hotel & resort.",
    tags: ["hospitality", "booking"],
    status: "live"
  },
  {
    id: "campus-unlimited",
    title: "Campus Unlimited",
    href: "https://sam-book-store.vercel.app/",
    image: "/imgs/projs/campus_u.jpg",
    summary: "Campus bookstore and content hub.",
    tags: ["education", "commerce"],
    status: "live"
  },
  {
    id: "oak",
    title: "O. A. K",
    href: "https://oak-ul-us.vercel.app/",
    image: "/imgs/projs/desktop.png",
    summary: "Agri-science platform to monitor crop plantation.",
    tags: ["agri", "platform"],
    status: "building"
  },
  {
    id: "alo-sales",
    title: "Alo-Sales",
    href: "https://alo-sales.eiteone.org/",
    image: "/imgs/projs/web-apps.png",
    summary: "Sales dashboard for tracking performance, analytics, and customer insights.",
    tags: ["commerce", "platform", "enterprise"],
    status: "live"
  },
  {
    id: "we-care-malawi",
    title: "We Care Malawi",
    href: "https://wecaremalawi.com",
    image: "/imgs/projs/web-apps.png",
    summary: "Website for We Care Malawi.",
    tags: ["nonprofit", "community"],
    status: "live"
  },
  {
    id: "265-business-angels",
    title: "265 Business Angels",
    href: "https://265businessangels.org",
    image: "/imgs/projs/web-apps.png",
    summary: "Website for 265 Business Angels.",
    tags: ["business", "community"],
    status: "live"
  }
];
Array.from(
  new Set(projects.flatMap((p) => p.tags))
).sort();
const _sfc_main$5 = {
  name: "ProjectGalaxy",
  components: { ProjectModal, ProjectForceGraph },
  props: {
    selectedId: { type: String, default: null }
  },
  data() {
    return {
      view: "galaxy",
      modalOpen: false,
      active: null,
      items: projects
    };
  },
  computed: {
    filtered() {
      return this.items;
    }
  },
  mounted() {
    if (this.selectedId) {
      const found = this.items.find((p) => p.id === this.selectedId);
      if (found) {
        this.open(found);
      }
    }
    window.addEventListener("keydown", this.onKeyDown);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.onKeyDown);
  },
  methods: {
    onKeyDown(e) {
      var _a;
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === "Digit8" || e.key === "8")) {
        e.preventDefault();
        this.view = this.view === "galaxy" ? "grid" : "galaxy";
        return;
      }
      if (this.modalOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          this.close();
        }
        return;
      }
      if (e.key === "Escape" && ((_a = this.$refs.graph) == null ? void 0 : _a.exitFullscreenIfOpen())) {
        e.preventDefault();
      }
    },
    toSentenceCase(t) {
      if (!t) return "";
      const s = String(t);
      return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    },
    open(proj) {
      var _a;
      this.active = proj;
      this.modalOpen = true;
      if (((_a = this.$route) == null ? void 0 : _a.name) === "projects") {
        this.$router.replace({ name: "projects", params: { id: proj.id } });
      }
    },
    close() {
      var _a, _b;
      this.modalOpen = false;
      this.active = null;
      if ((_b = (_a = this.$route) == null ? void 0 : _a.params) == null ? void 0 : _b.id) {
        this.$router.replace({ name: "projects" });
      }
    },
    onImgError(e) {
      e.target.src = "/icon.png";
      e.target.style.objectFit = "contain";
      e.target.style.padding = "10px";
    }
  }
};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_ProjectForceGraph = resolveComponent("ProjectForceGraph");
  const _component_ProjectModal = resolveComponent("ProjectModal");
  _push(`<section${ssrRenderAttrs(mergeProps({
    class: "galaxy",
    "aria-label": "Interactive project graph"
  }, _attrs))} data-v-a7bbd677>`);
  if ($data.view === "galaxy") {
    _push(ssrRenderComponent(_component_ProjectForceGraph, {
      ref: "graph",
      projects: $options.filtered,
      onOpen: $options.open
    }, null, _parent));
  } else {
    _push(`<div class="grid" data-v-a7bbd677><!--[-->`);
    ssrRenderList($options.filtered, (proj) => {
      _push(`<div class="card" role="button" tabindex="0" data-v-a7bbd677><div class="card__image" data-v-a7bbd677><img${ssrRenderAttr("src", proj.image)}${ssrRenderAttr("alt", proj.title)} data-v-a7bbd677></div><div class="card__content" data-v-a7bbd677><div class="card__meta" data-v-a7bbd677><span class="card__status"${ssrRenderAttr("data-state", proj.status)} data-v-a7bbd677>${ssrInterpolate(proj.status)}</span>`);
      if (proj.flagship) {
        _push(`<span class="card__flag" data-v-a7bbd677>Flagship</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><h3 class="card__title" data-v-a7bbd677>${ssrInterpolate(proj.title)}</h3><p class="card__summary" data-v-a7bbd677>${ssrInterpolate(proj.summary)}</p><div class="card__tags" data-v-a7bbd677><!--[-->`);
      ssrRenderList(proj.tags, (t) => {
        _push(`<span data-v-a7bbd677>${ssrInterpolate($options.toSentenceCase(t))}</span>`);
      });
      _push(`<!--]--></div></div></div>`);
    });
    _push(`<!--]--></div>`);
  }
  _push(ssrRenderComponent(_component_ProjectModal, {
    open: $data.modalOpen,
    project: $data.active,
    onClose: $options.close
  }, null, _parent));
  _push(`</section>`);
}
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ProjectGalaxy.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const ProjectGalaxy = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["ssrRender", _sfc_ssrRender$2], ["__scopeId", "data-v-a7bbd677"]]);
const _sfc_main$4 = {
  components: { ProjectGalaxy },
  mounted() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("revealed");
      });
    }, { threshold: 0.1 });
    this.$el.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_ProjectGalaxy = resolveComponent("ProjectGalaxy");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "project-view" }, _attrs))} data-v-6b55c306><div class="project-view__header" data-v-6b55c306><div class="project-view__label" data-v-6b55c306><span data-v-6b55c306>02 — Projects</span></div><h1 class="project-view__headline reveal" data-v-6b55c306> Live work,<br data-v-6b55c306>in the wild. </h1><p class="project-view__sub reveal" data-v-6b55c306> Drag the nodes, scroll to zoom, and click any project for details. Press <kbd data-v-6b55c306>Alt+8</kbd> to switch between node and grid. </p></div><section class="project-view__galaxy" data-v-6b55c306>`);
  _push(ssrRenderComponent(_component_ProjectGalaxy, {
    selectedId: _ctx.$route.params.id || null
  }, null, _parent));
  _push(`</section></div>`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/ProjectView.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const Projects = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-6b55c306"]]);
const _sfc_main$3 = {
  components: { Podcast: Podcast$1 },
  mounted() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("revealed");
      });
    }, { threshold: 0.1 });
    this.$el.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Podcast = resolveComponent("Podcast");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "podcast-view" }, _attrs))} data-v-165988d8><header class="podcast-view__header" data-v-165988d8><span class="podcast-view__label" data-v-165988d8>03 — Podcast</span><h1 class="podcast-view__headline reveal" data-v-165988d8> Conversations<br data-v-165988d8>from my mind. </h1><p class="podcast-view__sub reveal" data-v-165988d8> Life, creativity, and our shared reality. New episodes as time permits :). </p></header>`);
  _push(ssrRenderComponent(_component_Podcast, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/PodcastView.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const Podcast = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-165988d8"]]);
const SITE_URL$1 = "https://me.eiteone.org";
const SITE_TITLE$2 = "#johnlivingprooff";
const _sfc_main$2 = {
  __name: "EpisodeDetailView",
  __ssrInlineRender: true,
  setup(__props) {
    const toAbsolute = (src) => {
      if (!src) return `${SITE_URL$1}/og-image.jpg`;
      if (src.startsWith("http")) return src;
      return `${SITE_URL$1}${src.startsWith("/") ? src : `/${src}`}`;
    };
    const route = useRoute();
    const episodes2 = ref([]);
    const initialState = route.meta.state;
    if (initialState == null ? void 0 : initialState.episode) {
      episodes2.value = [initialState.episode];
    }
    const episode = computed(() => episodes2.value.find((e) => e.slug === route.params.slug) || null);
    const isPlaying = computed(() => {
      var _a, _b;
      return ((_a = playerStore.episode) == null ? void 0 : _a.slug) === ((_b = episode.value) == null ? void 0 : _b.slug) && playerStore.playing;
    });
    useHead({
      title: () => episode.value ? `${episode.value.title} — ${SITE_TITLE$2}` : SITE_TITLE$2,
      meta: () => {
        if (!episode.value) {
          return [
            { property: "og:title", content: SITE_TITLE$2 },
            { property: "og:image", content: toAbsolute(null) }
          ];
        }
        const desc = stripHtml(episode.value.description).slice(0, 200);
        const image = toAbsolute(episode.value.image);
        return [
          { name: "description", content: desc },
          { property: "og:title", content: episode.value.title },
          { property: "og:description", content: desc },
          { property: "og:image", content: image },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: episode.value.title },
          { name: "twitter:description", content: desc },
          { name: "twitter:image", content: image }
        ];
      }
    });
    async function loadEpisodes() {
      episodes2.value = await fetchEpisodes();
    }
    onMounted(loadEpisodes);
    watch(() => route.params.slug, () => {
      if (!episodes2.value.some((e) => e.slug === route.params.slug)) {
        loadEpisodes();
      }
    });
    function formatDate(d) {
      if (!d) return "";
      try {
        return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      } catch {
        return d;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      if (episode.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "ep-detail" }, _attrs))} data-v-9b2943c4><div class="ep-detail__nav" data-v-9b2943c4>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/podcast",
          class: "ep-detail__back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← All episodes`);
            } else {
              return [
                createTextVNode("← All episodes")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><article class="ep-detail__inner" data-v-9b2943c4><header class="ep-detail__header" data-v-9b2943c4><img${ssrRenderAttr("src", episode.value.image || "/imgs/the podcast.png")}${ssrRenderAttr("alt", episode.value.title)} class="ep-detail__cover" data-v-9b2943c4><div class="ep-detail__hero-text" data-v-9b2943c4><span class="ep-detail__num" data-v-9b2943c4>Episode ${ssrInterpolate(episode.value.number)}</span><h1 class="ep-detail__title" data-v-9b2943c4>${ssrInterpolate(episode.value.title)}</h1><div class="ep-detail__meta" data-v-9b2943c4><span data-v-9b2943c4>${ssrInterpolate(formatDate(episode.value.date))}</span>`);
        if (episode.value.duration) {
          _push(`<span class="ep-detail__dot" data-v-9b2943c4>·</span>`);
        } else {
          _push(`<!---->`);
        }
        if (episode.value.duration) {
          _push(`<span data-v-9b2943c4>${ssrInterpolate(episode.value.duration)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></header>`);
        if (episode.value.audioUrl) {
          _push(`<div class="ep-detail__player" data-v-9b2943c4><button class="ep-detail__play-btn"${ssrRenderAttr("aria-label", isPlaying.value ? "Pause episode" : "Play episode")} data-v-9b2943c4><span class="ep-detail__play-icon" data-v-9b2943c4>`);
          if (!isPlaying.value) {
            _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" data-v-9b2943c4><path d="M8 5.14v14l11-7-11-7z" data-v-9b2943c4></path></svg>`);
          } else {
            _push(`<svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" data-v-9b2943c4><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" data-v-9b2943c4></path></svg>`);
          }
          _push(`</span><span data-v-9b2943c4>${ssrInterpolate(isPlaying.value ? "Now playing" : "Play episode")}</span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="ep-detail__desc" data-v-9b2943c4><div data-v-9b2943c4>${episode.value.description ?? ""}</div><a${ssrRenderAttr("href", episode.value.spotifyUrl)} target="_blank" rel="noopener noreferrer" class="ep-detail__spotify-btn" data-v-9b2943c4><img${ssrRenderAttr("src", _imports_0$1)} width="16" alt="" data-v-9b2943c4> Listen on Spotify </a></div><div class="ep-detail__comments" data-v-9b2943c4><h2 class="ep-detail__comments-title" data-v-9b2943c4>Join the conversation</h2><a${ssrRenderAttr("href", episode.value.spotifyUrl)} target="_blank" rel="noopener noreferrer" class="ep-detail__spotify-comment-link" data-v-9b2943c4> Leave a Comment on Spotify </a></div></article></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "ep-detail ep-detail--missing" }, _attrs))} data-v-9b2943c4><div class="ep-detail__nav" data-v-9b2943c4>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/podcast",
          class: "ep-detail__back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← All episodes`);
            } else {
              return [
                createTextVNode("← All episodes")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="ep-detail__inner" data-v-9b2943c4><p class="ep-detail__404" data-v-9b2943c4>Episode not found.</p></div></div>`);
      }
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/EpisodeDetailView.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const EpisodeDetail = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-9b2943c4"]]);
const writes = [
  {
    slug: "this-is-where-you-said-you-were-going",
    title: "This Is Where You Said You Were Going",
    date: "2027-01-01",
    readingTime: "2 min read",
    tag: "Notes",
    excerpt: "On why I keep reminders I don’t always follow — and how they work less like rules and more like a compass I set for myself.",
    content: [
      { type: "p", text: `I think I've figured it out! Why I leave my reminders on, even when I'm not always following them.` },
      { type: "p", text: `Maybe they're less about keeping me on schedule and more about keeping my sense of direction. A subconscious guide, a compass I installed with the foreknowledge that I might not follow through every time, but that the little marks on my calendar would remind me of my intentions.` },
      { type: "p", text: `I set my bedtime for 21:45. I rarely go to bed at 21:45, but the reminder is there to nudge me towards prioritising rest, intentionally. The same goes for my routines and all the tiny things I've scheduled.` },
      { type: "p", text: `The reminders are saying: "This is how you intended to navigate the nuances of success." A gentle redirection, in case you've lost your way.` },
      { type: "quote", text: "This is where you said you were going." }
    ]
  },
  {
    slug: "the-quiet-work-of-building",
    title: "The Quiet Work of Building",
    date: "2026-12-22",
    readingTime: "3 min read",
    tag: "Essay",
    excerpt: "Most of the work that shapes a life happens where nobody is watching. A short note on showing up before the applause.",
    content: [
      { type: "p", text: 'There is a version of making things that is loud: launches, screenshots, announcements, the little dopamine hit of someone saying "this is great." I enjoy that part too. But it is not where the work actually lives.' },
      { type: "p", text: "The real work is quiet. It is the second rewrite of a sentence no one will notice. It is fixing the edge case at 11pm because you know the person on the other side of the screen will feel it if you do not." },
      { type: "h2", text: "Show up before the applause" },
      { type: "p", text: "When I started building software, I thought momentum came from external validation. These days I trust something simpler: the habit of returning to the thing, especially on the days when it feels ordinary." },
      { type: "quote", text: "Consistency is not glamorous. It is just love with a calendar." },
      { type: "p", text: "So I am learning to make peace with the unseen hours. To let the work be its own reward before it becomes anyone else’s. The applause, if it comes, is a bonus; the quiet return to the desk is the practice. And that practice is mine to keep." }
    ]
  },
  {
    slug: "notes-on-making-things-that-last",
    title: "Notes on Making Things That Last",
    date: "2026-12-12",
    readingTime: "4 min read",
    tag: "Notes",
    excerpt: "A few working principles for software, writing, and everything in between: clarity over cleverness, care over speed.",
    content: [
      { type: "p", text: "Every system I have built eventually meets the same test: does it still make sense to someone who arrives a year later and has none of my context?" },
      { type: "p", text: "That question has quietly changed how I work. I optimise less for the impressive demo and more for the thing that survives contact with real people." },
      { type: "h2", text: "Three notes to self" },
      { type: "list", items: [
        "Prefer the clear solution to the clever one; cleverness ages badly.",
        "Build for the person who will maintain it, not just the person who will launch it.",
        "Finish small things. A finished small thing teaches more than a perfect unfinished one."
      ] },
      { type: "p", text: "None of this is new, and I forget it regularly. That is why it is written down." },
      { type: "quote", text: "Make it simple enough that future-you does not have to apologise for it." },
      { type: "p", text: "I do not always live up to these notes. I still reach for the clever shortcut, still leave a half-finished idea open on the desk. But writing them down gives me something to return to — a small compass for the next thing I build. Maybe that is all a note needs to be: useful the next time we lose our way." }
    ]
  },
  {
    slug: "i-could-be-a-billionaire",
    title: "I Could Be a Billionaire, but I Don't Like the Deck of Cards.",
    date: "2026-12-04",
    readingTime: "3 min read",
    tag: "Essay",
    excerpt: "A conversation about capitalism turns into a question about what wealth really is — and why I’d rather keep the nuance than play the deck.",
    content: [
      { type: "p", text: `It's a rather simple proposition, and I remember so clearly how she stated it. "You don’t have to believe in every Ideology," she said. "They have ruined humanity's nuance with their rigid structure, capitalism amongst them".` },
      { type: "p", text: `Now, you're probably thinking: what is this about? Well, let me tell you.` },
      { type: "p", text: `I met someone online, as is the custom these days, perhaps because we fear talking to people in real life? Who knows? Or maybe we just don't see the need to anymore. Whatever the case, we spoke about the ideology of capitalism, and how it's built on this construct of civilisation that is shaped around the few who are afforded certain privileges, because they recognised the practical mechanics of wealth and power earlier than others and understand that idealism alone doesn't make a nation prosperous. Yet these same people preach the ideal of a capitalist state, so the poor stay poor, and the rich get richer?` },
      { type: "p", text: `Interestingly, the real stories of building wealth are often hypocritical to the ideal of capitalism, because if there's truly enough to go around and compete for, greed makes you want to gather more than you need. And once you figure out the access code to the reservoir, you could change it, or even destroy how others can access it, so that only you and yours can benefit from what is meant for all.` },
      { type: "p", text: `I believe there's nothing wrong with the choices wealthy people made to acquire worldly riches and maintain them. With this conviction, I may make similar decisions when the opportunity presents itself.` },
      { type: "p", text: `I know what it looks like; I know what their answers were; I could follow the playbook. Yet I choose not to sometimes. Not because the playbook is inherently evil or amoral; I simply value having enough, and the moral good of all, over whatever more I could gain. I'm beginning to notice that this might be the barrier between me and the possibility of becoming a billionaire.` },
      { type: "p", text: `But let's pause here and actually define wealth, because my present and narrowed perception of wealth is "a lot of money", which, whether you agree or not, is probably a perception we share.` },
      { type: "p", text: `Bear with me for a bit longer.` },
      { type: "p", text: `As I see it, if we need power to gain wealth, and this power extends beyond the physical, how does economic activity, which contributes to the 'GDP growth' of a capitalist state, equate with practices that build our capacity to wield power beyond material possession?` },
      { type: "p", text: `It doesn't.` },
      { type: "p", text: `So, I'd urge you to return to the place where power is freely bestowed, a presence that overflows with all the nuance life has to offer, where free will is subject to guardrails, with the desire above all else being that your soul prospers and is in good health.` },
      { type: "p", text: `The ideology of capitalism hasn't saved a single soul; it has only kept greed fed in the lives of many who are quick to make amoral decisions and remain unbothered by the greyscale of reality.` },
      { type: "p", text: `The divisions we perpetuate are often reinforced by that same Ideology, and perhaps when we step out of a rigid structure that doesn't allow us to hold the tension that humanity thrives in, maybe we could have a balanced perception and live a more fulfilled life.` },
      { type: "p", text: `After all, we exist solely as a reflection of the One we return to.` }
    ]
  }
];
function getWriteBySlug(slug) {
  return writes.find((w) => w.slug === slug) || null;
}
function formatWriteDate(date) {
  if (!date) return "";
  try {
    return (/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } catch {
    return date;
  }
}
const SITE_TITLE$1 = "#johnlivingprooff";
const _sfc_main$1 = {
  __name: "WritesView",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: `Writes — ${SITE_TITLE$1}`,
      meta: [
        { name: "description", content: "Essays, notes, and thoughts on building software and everything in between." },
        { property: "og:title", content: `Writes — ${SITE_TITLE$1}` },
        { property: "og:description", content: "Essays, notes, and thoughts on building software and everything in between." }
      ]
    });
    onMounted(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("revealed");
        });
      }, { threshold: 0.1 });
      document.querySelectorAll(".writes-view .reveal").forEach((el) => observer.observe(el));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "writes-view" }, _attrs))} data-v-04820c98><header class="writes-view__header" data-v-04820c98><span class="writes-view__label" data-v-04820c98>04 — Writes</span><h1 class="writes-view__headline reveal" data-v-04820c98> Things I think<br data-v-04820c98>out loud. </h1><p class="writes-view__sub reveal" data-v-04820c98> Essays, notes, and half-finished thoughts on building software, working with people, and everything in between. </p></header><section class="writes-view__list" aria-label="Write-ups" data-v-04820c98><!--[-->`);
      ssrRenderList(unref(writes), (post, i) => {
        _push(ssrRenderComponent(_component_router_link, {
          key: post.slug,
          to: `/writes/${post.slug}`,
          class: "write-card reveal",
          style: { transitionDelay: `${i * 0.08}s` }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="write-card__meta" data-v-04820c98${_scopeId}><span class="write-card__tag" data-v-04820c98${_scopeId}>${ssrInterpolate(post.tag)}</span><span class="write-card__date" data-v-04820c98${_scopeId}>${ssrInterpolate(unref(formatWriteDate)(post.date))}</span><span class="write-card__dot" data-v-04820c98${_scopeId}>·</span><span data-v-04820c98${_scopeId}>${ssrInterpolate(post.readingTime)}</span></div><h2 class="write-card__title" data-v-04820c98${_scopeId}>${ssrInterpolate(post.title)}</h2><p class="write-card__excerpt" data-v-04820c98${_scopeId}>${ssrInterpolate(post.excerpt)}</p><span class="write-card__cta" aria-hidden="true" data-v-04820c98${_scopeId}>Read write-up →</span>`);
            } else {
              return [
                createVNode("div", { class: "write-card__meta" }, [
                  createVNode("span", { class: "write-card__tag" }, toDisplayString(post.tag), 1),
                  createVNode("span", { class: "write-card__date" }, toDisplayString(unref(formatWriteDate)(post.date)), 1),
                  createVNode("span", { class: "write-card__dot" }, "·"),
                  createVNode("span", null, toDisplayString(post.readingTime), 1)
                ]),
                createVNode("h2", { class: "write-card__title" }, toDisplayString(post.title), 1),
                createVNode("p", { class: "write-card__excerpt" }, toDisplayString(post.excerpt), 1),
                createVNode("span", {
                  class: "write-card__cta",
                  "aria-hidden": "true"
                }, "Read write-up →")
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></section></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/WritesView.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const Writes = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-04820c98"]]);
const SITE_URL = "https://me.eiteone.org";
const SITE_TITLE = "#johnlivingprooff";
const _sfc_main = {
  __name: "WriteDetailView",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const post = computed(() => getWriteBySlug(route.params.slug));
    const nextPost = computed(() => {
      if (!post.value) return null;
      const idx = writes.findIndex((w) => w.slug === post.value.slug);
      return writes[(idx + 1) % writes.length] ?? null;
    });
    useHead({
      title: () => post.value ? `${post.value.title} — ${SITE_TITLE}` : SITE_TITLE,
      meta: () => {
        if (!post.value) return [];
        const desc = post.value.excerpt;
        return [
          { name: "description", content: desc },
          { property: "og:title", content: post.value.title },
          { property: "og:description", content: desc },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `${SITE_URL}/writes/${post.value.slug}` },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: post.value.title },
          { name: "twitter:description", content: desc }
        ];
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      if (post.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "write-detail" }, _attrs))} data-v-8faeedd5><div class="write-detail__nav" data-v-8faeedd5>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/writes",
          class: "write-detail__back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← All writes`);
            } else {
              return [
                createTextVNode("← All writes")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><article class="write-detail__inner" data-v-8faeedd5><header class="write-detail__header" data-v-8faeedd5><div class="write-detail__meta" data-v-8faeedd5><span class="write-detail__tag" data-v-8faeedd5>${ssrInterpolate(post.value.tag)}</span><span data-v-8faeedd5>${ssrInterpolate(unref(formatWriteDate)(post.value.date))}</span><span class="write-detail__dot" data-v-8faeedd5>·</span><span data-v-8faeedd5>${ssrInterpolate(post.value.readingTime)}</span></div><h1 class="write-detail__title" data-v-8faeedd5>${ssrInterpolate(post.value.title)}</h1><p class="write-detail__excerpt" data-v-8faeedd5>${ssrInterpolate(post.value.excerpt)}</p></header><div class="write-detail__body" data-v-8faeedd5><!--[-->`);
        ssrRenderList(post.value.content, (block, i) => {
          _push(`<!--[-->`);
          if (block.type === "h2") {
            _push(`<h2 class="write-detail__h2" data-v-8faeedd5>${ssrInterpolate(block.text)}</h2>`);
          } else if (block.type === "quote") {
            _push(`<blockquote class="write-detail__quote" data-v-8faeedd5>${ssrInterpolate(block.text)}</blockquote>`);
          } else if (block.type === "list") {
            _push(`<ul class="write-detail__list" data-v-8faeedd5><!--[-->`);
            ssrRenderList(block.items, (item, j) => {
              _push(`<li data-v-8faeedd5>${ssrInterpolate(item)}</li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<p class="write-detail__p" data-v-8faeedd5>${ssrInterpolate(block.text)}</p>`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div><footer class="write-detail__footer" data-v-8faeedd5>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/writes",
          class: "write-detail__back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← Back to all writes`);
            } else {
              return [
                createTextVNode("← Back to all writes")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (nextPost.value) {
          _push(ssrRenderComponent(_component_router_link, {
            to: `/writes/${nextPost.value.slug}`,
            class: "write-detail__next"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="write-detail__next-label" data-v-8faeedd5${_scopeId}>Next write-up</span><span class="write-detail__next-title" data-v-8faeedd5${_scopeId}>${ssrInterpolate(nextPost.value.title)} →</span>`);
              } else {
                return [
                  createVNode("span", { class: "write-detail__next-label" }, "Next write-up"),
                  createVNode("span", { class: "write-detail__next-title" }, toDisplayString(nextPost.value.title) + " →", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</footer></article></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "write-detail write-detail--missing" }, _attrs))} data-v-8faeedd5><div class="write-detail__nav" data-v-8faeedd5>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/writes",
          class: "write-detail__back"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← All writes`);
            } else {
              return [
                createTextVNode("← All writes")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="write-detail__inner" data-v-8faeedd5><p class="write-detail__404" data-v-8faeedd5>Write-up not found.</p></div></div>`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/WriteDetailView.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const WriteDetail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8faeedd5"]]);
const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/projects/:id?", name: "projects", component: Projects },
  { path: "/podcast", name: "podcast", component: Podcast },
  { path: "/podcast/:slug", name: "episode", component: EpisodeDetail },
  { path: "/writes", name: "writes", component: Writes },
  { path: "/writes/:slug", name: "write", component: WriteDetail }
];
function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) return savedPosition;
  if (to.hash) return { el: to.hash, top: 0, behavior: "smooth" };
  return { top: 0 };
}
const createApp = ViteSSG(
  App,
  { routes, scrollBehavior, base: "/" },
  ({ router }) => {
    {
      router.beforeResolve(async (to) => {
        if (to.name === "episode" || to.name === "podcast") {
          const episodes2 = await fetchEpisodes();
          if (to.name === "episode") {
            to.meta.state = { episode: episodes2.find((ep) => ep.slug === to.params.slug) ?? null };
          }
        }
      });
    }
  }
);
async function includedRoutes(paths, routes2) {
  const episodes2 = await fetchEpisodes();
  const episodePaths = episodes2.map((ep) => `/podcast/${ep.slug}`);
  return routes2.flatMap((route) => {
    if (route.name === "episode") return episodePaths;
    if (route.name === "projects") return ["/projects"];
    if (route.name === "writes") return ["/writes"];
    if (route.name === "write") return writes.map((w) => `/writes/${w.slug}`);
    return [route.path];
  });
}
export {
  createApp,
  includedRoutes
};
