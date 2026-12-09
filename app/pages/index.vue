<script setup lang="ts">
import type { Locale } from '~/data/channel'
import { EMTIHANI_SITE, GIT_EPISODES, HERO, INTERVIEW_EPISODES, INTERVIEW_SITE, MENU_SITE, REELS, REPO, SERIES, SOCIALS } from '~/data/channel'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const loc = computed(() => locale.value as Locale)

const tab = ref<'reels' | 'interview' | 'git'>('reels')
const episodes = computed(() => ({ reels: REELS, interview: INTERVIEW_EPISODES, git: GIT_EPISODES })[tab.value])
const levelClass: Record<string, string> = {
  Junior: 'bg-emerald-400/15 text-emerald-300',
  Mid: 'bg-caramel/15 text-caramel',
  Senior: 'bg-rose-400/15 text-rose-300',
}

const interviewUrl = computed(() => (loc.value === 'ar' ? INTERVIEW_SITE : `${INTERVIEW_SITE}/${loc.value}`))
// The menu calculator's default language is Turkish (/), Arabic and English have their own paths
const menuUrl = computed(() => `${MENU_SITE}${loc.value === 'tr' ? '/' : `/${loc.value}/`}`)

// The avatar is the largest thing on the first screen: start loading it from the <head>
useHead({
  link: [{ rel: 'preload', as: 'image', href: '/avatar-320.webp', imagesrcset: '/avatar-320.webp 320w, /avatar-448.webp 448w, /avatar.webp 560w', imagesizes: '(min-width: 640px) 320px, 256px', fetchpriority: 'high' }],
})

useSeoMeta({
  title: () => t('channel.title'),
  description: () => t('channel.metaDesc'),
  ogTitle: () => t('channel.title'),
  ogDescription: () => t('channel.metaDesc'),
  ogImage: 'https://promptjicode.com/avatar.webp',
  themeColor: '#120c09',
})
</script>

<template>
  <div class="min-h-dvh bg-ink text-cream" style="background-image: radial-gradient(ellipse 1000px 650px at 50% -5%, rgba(226,161,92,.16), transparent 70%)">
    <!-- Header -->
    <header class="sticky top-0 z-20 border-b border-white/5 bg-ink/80 backdrop-blur">
      <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-5">
        <NuxtLink :to="localePath('/')" class="flex shrink-0 items-center gap-2.5" dir="ltr" aria-label="PromptjiCode">
          <img src="/logo-68.webp" alt="" width="34" height="34" class="size-8.5 rounded-full">
          <span class="text-lg font-extrabold max-[430px]:hidden">Promptji<span class="text-caramel">Code</span></span>
        </NuxtLink>
        <nav class="hidden gap-6 text-sm text-sand md:flex">
          <a href="#series" class="hover:text-cream">{{ t('channel.nav.series') }}</a>
          <a href="#episodes" class="hover:text-cream">{{ t('channel.nav.episodes') }}</a>
          <a href="#tools" class="hover:text-cream">{{ t('channel.nav.tools') }}</a>
          <a href="#about" class="hover:text-cream">{{ t('channel.nav.about') }}</a>
          <NuxtLink :to="localePath('/services')" class="font-semibold text-caramel hover:text-cream">{{ t('channel.nav.services') }}</NuxtLink>
        </nav>
        <div class="flex items-center gap-2">
          <NuxtLink :to="localePath('/services')" class="rounded-lg bg-caramel/15 px-3 py-1.5 text-sm font-bold text-caramel md:hidden">{{ t('channel.nav.services') }}</NuxtLink>
          <LangSwitch dark />
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-5">
      <!-- Hero -->
      <section class="grid items-center gap-10 py-14 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <p class="mb-4 font-mono text-sm text-sand/70" dir="ltr">// weak prompt vs careful prompt</p>
          <h1 class="text-4xl leading-tight font-extrabold sm:text-6xl" dir="ltr">Promptji<span class="text-caramel">Code</span></h1>
          <p class="mt-4 text-2xl font-extrabold text-caramel sm:text-3xl">{{ HERO.slogan[loc] }}</p>
          <p class="mt-5 max-w-xl text-lg leading-relaxed text-cream/85"><BidiText :text="HERO.desc[loc]" /></p>

          <p class="mt-8 mb-3 text-sm font-semibold text-sand">{{ t('channel.follow') }}</p>
          <div class="flex flex-wrap gap-2">
            <a
              v-for="s in SOCIALS"
              :key="s.id"
              :href="s.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-semibold transition hover:border-caramel/60 hover:bg-white/[0.07]"
              :aria-label="`${s.label} ${s.handle}`"
            >
              <SocialIcon :id="s.id" />
              <span dir="ltr">{{ s.label }}</span>
            </a>
          </div>
        </div>
        <img src="/avatar-320.webp" srcset="/avatar-320.webp 320w, /avatar-448.webp 448w, /avatar.webp 560w" sizes="(min-width: 640px) 320px, 256px" fetchpriority="high" alt="PromptjiCode" width="320" height="320" class="mx-auto w-64 rounded-full shadow-[0_0_80px_-10px_rgba(226,161,92,.45)] sm:w-80">
      </section>

      <!-- Series -->
      <section id="series" class="py-12">
        <p class="text-sm font-semibold text-caramel">{{ t('channel.seriesKicker') }}</p>
        <h2 class="mt-1 mb-8 text-3xl font-extrabold">{{ t('channel.seriesTitle') }}</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <a
            v-for="s in SERIES"
            :key="s.id"
            :href="s.url"
            target="_blank"
            rel="noopener"
            class="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-caramel/50"
          >
            <div class="mb-3 flex items-center justify-between gap-3">
              <span class="text-3xl" aria-hidden="true">{{ s.emoji }}</span>
              <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sand">{{ s.format[loc] }}</span>
            </div>
            <h3 class="text-xl font-bold">{{ s.title[loc] }}</h3>
            <p class="mt-2 flex-1 leading-relaxed text-cream/80"><BidiText :text="s.desc[loc]" /></p>
          </a>
        </div>
      </section>

      <!-- Episodes -->
      <section id="episodes" class="py-12">
        <p class="text-sm font-semibold text-caramel">{{ t('channel.episodesKicker') }}</p>
        <h2 class="mt-1 mb-6 text-3xl font-extrabold">{{ t('channel.episodesTitle') }}</h2>

        <div class="mb-5 flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl bg-white/5 p-1" role="tablist">
          <button
            v-for="k in (['reels', 'interview', 'git'] as const)"
            :key="k"
            type="button"
            role="tab"
            :aria-selected="tab === k"
            class="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition"
            :class="tab === k ? 'bg-caramel text-ink' : 'text-sand hover:text-cream'"
            @click="tab = k"
          >{{ t(`channel.${k}Tab`) }}</button>
        </div>

        <ol class="grid gap-2">
          <li v-for="e in episodes" :key="tab + e.n">
            <a :href="e.url" target="_blank" rel="noopener" class="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-caramel/50">
              <span class="font-mono text-sm text-sand">{{ e.n }}</span>
              <span class="min-w-0 flex-1 font-semibold"><BidiText :text="e.title[loc]" /></span>
              <span v-if="e.level" class="hidden shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs sm:inline" :class="levelClass[e.level]">{{ e.level }} · {{ e.topic }}</span>
              <span v-else-if="e.topic" class="hidden shrink-0 rounded-full bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs text-sky-300 sm:inline" dir="ltr">git {{ e.topic }}</span>
              <span class="shrink-0 rounded-lg bg-caramel/15 px-3 py-1 text-sm font-bold text-caramel group-hover:bg-caramel group-hover:text-ink">▶ {{ t('channel.try') }}</span>
            </a>
          </li>
        </ol>
        <a :href="REPO" target="_blank" rel="noopener" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sand hover:text-cream">
          <SocialIcon id="github" /> {{ t('channel.allOnGithub') }}
        </a>
      </section>

      <!-- Tools -->
      <section id="tools" class="py-12">
        <p class="text-sm font-semibold text-caramel">{{ t('channel.toolsKicker') }}</p>
        <div class="mt-3 grid gap-8 rounded-3xl border border-caramel/30 bg-gradient-to-br from-caramel/[0.12] to-transparent p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 class="text-3xl font-extrabold" dir="ltr" :class="loc === 'ar' ? 'text-end' : ''">{{ t('channel.toolsTitle') }}</h2>
            <p class="mt-3 max-w-xl text-lg leading-relaxed text-cream/85"><BidiText :text="t('channel.toolsDesc')" /></p>
            <a :href="interviewUrl" target="_blank" rel="noopener" class="mt-6 inline-block rounded-xl bg-caramel px-6 py-3 font-bold text-ink transition hover:brightness-110">
              {{ t('channel.toolsCta') }} {{ loc === 'ar' ? '←' : '→' }}
            </a>
          </div>
          <dl class="grid grid-cols-3 gap-3 text-center md:grid-cols-1">
            <div v-for="st in [{ v: '3', l: t('channel.toolsStatTracks') }, { v: '19', l: t('channel.toolsStat1') }, { v: '3', l: t('channel.toolsStat3') }]" :key="st.l" class="rounded-2xl bg-ink/60 px-5 py-3">
              <dt class="sr-only">{{ st.l }}</dt>
              <dd><span class="block font-mono text-3xl font-bold text-caramel">{{ st.v }}</span><span class="text-sm text-sand">{{ st.l }}</span></dd>
            </div>
          </dl>
        </div>

        <!-- Second tool: menu calorie & allergen calculator for restaurants -->
        <a :href="menuUrl" target="_blank" rel="noopener" class="group mt-4 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-caramel/50 sm:flex-row sm:items-center md:px-10">
          <span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#14532d] font-mono text-sm font-bold text-white" aria-hidden="true">kcal</span>
          <span class="flex-1">
            <span class="flex flex-wrap items-center gap-2">
              <span class="text-xl font-extrabold">{{ t('channel.menuTitle') }}</span>
              <span class="rounded-full bg-caramel/15 px-2.5 py-0.5 text-xs font-bold text-caramel">{{ t('channel.menuBadge') }}</span>
            </span>
            <span class="mt-1.5 block max-w-2xl leading-relaxed text-cream/80">{{ t('channel.menuDesc') }}</span>
          </span>
          <span class="shrink-0 font-bold text-caramel group-hover:underline">{{ t('channel.menuCta') }} {{ loc === 'ar' ? '←' : '→' }}</span>
        </a>
        <!-- Third tool: Emtihani, practice questions on the Syrian school books (Arabic only) -->
        <a :href="EMTIHANI_SITE" target="_blank" rel="noopener" class="group mt-4 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-caramel/50 sm:flex-row sm:items-center md:px-10">
          <img src="/img/emtihani-mark.webp" alt="" width="56" height="56" loading="lazy" class="size-14 shrink-0 rounded-2xl">
          <span class="flex-1">
            <span class="flex flex-wrap items-center gap-2">
              <span class="text-xl font-extrabold">{{ t('channel.emtihaniTitle') }}</span>
              <span class="rounded-full bg-caramel/15 px-2.5 py-0.5 text-xs font-bold text-caramel">{{ t('channel.emtihaniBadge') }}</span>
            </span>
            <span class="mt-1.5 block max-w-2xl leading-relaxed text-cream/80">{{ t('channel.emtihaniDesc') }}</span>
          </span>
          <span class="shrink-0 font-bold text-caramel group-hover:underline">{{ t('channel.emtihaniCta') }} {{ loc === 'ar' ? '←' : '→' }}</span>
        </a>
      </section>

      <!-- Web services (PromptjiWeb) -->
      <HomeWebPromo />

      <!-- About -->
      <section id="about" class="py-12">
        <div class="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:flex-row sm:items-center md:p-10">
          <img src="/avatar-128.webp" alt="" width="96" height="96" loading="lazy" class="size-24 shrink-0 rounded-full">
          <div class="flex-1">
            <h2 class="text-2xl font-extrabold">{{ t('channel.aboutTitle') }}</h2>
            <p class="mt-2 max-w-2xl leading-relaxed text-cream/85"><BidiText :text="t('channel.aboutText')" /></p>
          </div>
          <div class="flex shrink-0 flex-wrap gap-2">
            <NuxtLink :to="localePath('/yaman')" class="rounded-xl bg-cream px-5 py-2.5 font-bold text-ink hover:bg-white">{{ t('channel.aboutCta') }}</NuxtLink>
            <a href="https://www.linkedin.com/in/yaman-mando" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 font-semibold hover:border-caramel" aria-label="LinkedIn"><SocialIcon id="linkedin" /><span dir="ltr">LinkedIn</span></a>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-white/5 py-8">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-sand">
        <span class="font-bold text-caramel">{{ t('channel.footer') }}</span>
        <div class="flex gap-3">
          <a v-for="s in SOCIALS" :key="s.id" :href="s.url" target="_blank" rel="noopener" class="hover:text-cream" :aria-label="s.label"><SocialIcon :id="s.id" /></a>
        </div>
        <NuxtLink :to="localePath('/services')" class="hover:text-cream">{{ t('channel.nav.services') }}</NuxtLink>
        <span dir="ltr">© 2026 PromptjiCode</span>
      </div>
    </footer>
  </div>
</template>
