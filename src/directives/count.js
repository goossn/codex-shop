/**
 * v-count：元素进入视口后从 0 滚动到目标数字。
 * 用法：<span v-count="{ target: 4.9, decimals: 1 }">0</span>
 */
const animateCount = (el, target, decimals) => {
  const duration = 1400
  const start = performance.now()
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    const value = target * eased
    el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toString()
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export const countDirective = {
  mounted(el, binding) {
    const options = typeof binding.value === 'object' ? binding.value : {}
    const target = parseFloat(options.target ?? binding.value)
    const decimals = parseInt(options.decimals || '0', 10)

    el.textContent = '0'

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(el, target, decimals)
              observer.unobserve(el)
            }
          })
        },
        { threshold: 0.6 }
      )
      el._countObserver = observer
      observer.observe(el)
    } else {
      animateCount(el, target, decimals)
    }
  },
  unmounted(el) {
    el._countObserver?.disconnect()
  }
}
