/**
 * v-reveal: fades a block in when it scrolls into view.
 * Blocks already on screen at load are left alone, so nothing flashes, and nothing hides without JavaScript.
 * The position comes from the observer's first report (entry.boundingClientRect), not from reading the
 * layout in mounted(), so the page never has to stop and recalculate its layout early (a "forced reflow").
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding) {
      if (typeof IntersectionObserver === 'undefined') return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      let first = true
      const io = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (first) {
          first = false
          // On screen (or above it) at load: leave it as it is
          if (entry.boundingClientRect.top < window.innerHeight) return io.disconnect()
          el.classList.add('reveal')
          if (binding.value) el.style.transitionDelay = `${binding.value}ms`
          return
        }
        if (entry.isIntersecting) {
          el.classList.add('reveal-in')
          io.disconnect()
        }
      }, { rootMargin: '0px 0px -8% 0px' })
      io.observe(el)
    },
  })
})
