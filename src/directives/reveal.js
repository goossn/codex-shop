/**
 * v-reveal：元素进入视口时添加 .in，配合 .reveal 的 CSS 过渡实现滚动显现。
 * 用法：<div v-reveal>...</div>，或 <div v-reveal="false"> 关闭动画。
 */
export const revealDirective = {
  mounted(el, binding) {
    if (binding.value === false) {
      el.classList.add('in')
      return
    }

    el.classList.add('reveal')

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.classList.add('in')
              observer.unobserve(el)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px' }
      )
      el._revealObserver = observer
      observer.observe(el)
    } else {
      el.classList.add('in')
    }
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  }
}
