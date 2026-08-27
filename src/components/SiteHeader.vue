<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import BrandMark from './BrandMark.vue'

const scrolled = ref(false)
const navOpen = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 30
}

const closeNav = () => {
  navOpen.value = false
}

const toggleNav = () => {
  navOpen.value = !navOpen.value
}

const onKeydown = (event) => {
  if (event.key === 'Escape') closeNav()
}

watch(navOpen, (open) => {
  document.body.classList.toggle('nav-open', open)
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKeydown)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('nav-open')
})
</script>

<template>
  <header class="site-header" :class="{ scrolled }">
    <div class="container header-inner">
      <a class="brand" href="#home" aria-label="鼠鼠大厨 - 返回首页">
        <BrandMark />
        <span class="brand-text">
          <span class="brand-name">鼠鼠大厨</span>
          <span class="brand-sub">SHUSHU CHEF</span>
        </span>
      </a>

      <nav id="siteNav" class="site-nav" aria-label="主导航">
        <a href="#about" @click="closeNav">关于我们</a>
        <a href="#menu" @click="closeNav">招牌菜品</a>
        <a href="#gallery" @click="closeNav">小馆一角</a>
        <a href="#reviews" @click="closeNav">食客评价</a>
        <a href="#reserve" @click="closeNav">预订座位</a>
        <a class="nav-cta" href="#reserve" @click="closeNav">立即订座</a>
      </nav>

      <button
        class="nav-toggle"
        :aria-expanded="navOpen"
        aria-controls="siteNav"
        :aria-label="navOpen ? '关闭导航菜单' : '打开导航菜单'"
        @click="toggleNav"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>
