<script setup lang="ts" generic="T">
/**
 * Full-width strip that scrolls by itself (mobile).
 * Touching it stops the motion and lets the visitor swipe freely;
 * touching anywhere outside the strip, or scrolling it out of view, starts it again.
 */
const props = withDefaults(defineProps<{ items: T[], speed?: number }>(), { speed: 32 })

const el = ref<HTMLElement>()
let raf = 0
let last = 0
let pos = 0
let held = false
let visible = false
let reduced = false
let placed = false

const half = () => (el.value ? el.value.scrollWidth / 2 : 0)

/** Keep a position inside the scrollable range by jumping one copy (looks identical). */
function wrapped(x: number) {
  const box = el.value
  const h = half()
  if (!box || !h) return x
  const end = box.scrollWidth - box.clientWidth - 1
  if (x >= end) return x - h
  if (x < 1) return x + h
  return x
}

function wrap() {
  const box = el.value
  if (!box) return
  const x = wrapped(box.scrollLeft)
  if (x !== box.scrollLeft) box.scrollLeft = x
}

// The frame loop only runs while the strip is on screen, so it costs nothing elsewhere on the page
function start() {
  if (raf || reduced) return
  last = 0
  raf = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}

function tick(now: number) {
  raf = requestAnimationFrame(tick)
  const box = el.value
  const dt = last ? Math.min(now - last, 64) : 0
  last = now
  if (!box || held || !visible || reduced) return
  pos = wrapped(pos + (props.speed * dt) / 1000)
  box.scrollLeft = pos
}

function hold() {
  held = true
}

function release() {
  if (!held) return
  held = false
  wrap()
  pos = el.value?.scrollLeft ?? 0
}

function onOutside(e: Event) {
  if (el.value && !el.value.contains(e.target as Node)) release()
}

let io: IntersectionObserver | undefined

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.addEventListener('pointerdown', onOutside, { passive: true })
  io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    // First time on screen: start on the second copy so a swipe backwards has room too.
    // Measured here and not in onMounted, so loading the page never forces an early layout.
    if (visible && !placed && el.value) {
      placed = true
      pos = half()
      el.value.scrollLeft = pos
    }
    if (visible) start()
    else {
      release()
      stop()
    }
  })
  if (el.value) io.observe(el.value)
})

onBeforeUnmount(() => {
  stop()
  document.removeEventListener('pointerdown', onOutside)
  io?.disconnect()
})
</script>

<template>
  <div
    ref="el" dir="ltr"
    class="strip bleed flex overflow-x-auto"
    @pointerdown="hold" @touchstart.passive="hold" @wheel.passive="hold" @scroll.passive="held && wrap()"
  >
    <div v-for="(item, k) in [...items, ...items]" :key="k" class="shrink-0 ps-3" :aria-hidden="k >= items.length ? 'true' : undefined">
      <slot :item="item" :clone="k >= items.length" />
    </div>
  </div>
</template>

<style scoped>
.bleed { margin-inline: calc(50% - 50vw); }
.strip { scrollbar-width: none; overscroll-behavior-x: contain; }
.strip::-webkit-scrollbar { display: none; }
</style>
