<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { reviews } from '../data/reviews'

const index = ref(0)
let autoTimer = null
let touchX = null

const goTo = (next) => {
  index.value = (next + reviews.length) % reviews.length
}

const restartAuto = () => {
  clearInterval(autoTimer)
  autoTimer = setInterval(() => goTo(index.value + 1), 6000)
}

const pauseAuto = () => clearInterval(autoTimer)

const onTouchStart = (event) => {
  touchX = event.changedTouches[0].clientX
}

const onTouchEnd = (event) => {
  if (touchX === null) return
  const delta = event.changedTouches[0].clientX - touchX
  if (Math.abs(delta) > 42) {
    goTo(index.value + (delta < 0 ? 1 : -1))
    restartAuto()
  }
  touchX = null
}

onMounted(() => {
  goTo(0)
  restartAuto()
})

onUnmounted(() => {
  clearInterval(autoTimer)
})
</script>

<template>
  <section class="reviews" id="reviews">
    <div class="container">
      <header class="section-head" v-reveal>
        <p class="section-kicker">WHAT GUESTS SAY</p>
        <h2>食客评价</h2>
        <p class="section-desc">四年里攒下的 2300+ 条好评，我们一条条认真看过。</p>
      </header>

      <div
        class="slider"
        v-reveal
        @mouseenter="pauseAuto"
        @mouseleave="restartAuto"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <div class="slider-track" :style="{ transform: `translateX(-${index * 100}%)` }">
          <figure class="review-card" v-for="review in reviews" :key="review.name">
            <div class="stars" :aria-label="review.label">{{ review.stars }}</div>
            <blockquote>{{ review.quote }}</blockquote>
            <figcaption>
              <span class="avatar">{{ review.avatar }}</span>
              <span class="who">
                <strong>{{ review.name }}</strong>
                <small>{{ review.tag }}</small>
              </span>
            </figcaption>
          </figure>
        </div>

        <div class="slider-nav">
          <button
            class="slider-btn"
            aria-label="上一条评价"
            @click="goTo(index - 1); restartAuto()"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
          </button>
          <div class="slider-dots" role="tablist" aria-label="评价翻页">
            <button
              v-for="(review, i) in reviews"
              :key="i"
              class="dot"
              :class="{ active: i === index }"
              role="tab"
              :aria-label="`查看第 ${i + 1} 条评价`"
              :aria-selected="String(i === index)"
              @click="goTo(i); restartAuto()"
            ></button>
          </div>
          <button
            class="slider-btn"
            aria-label="下一条评价"
            @click="goTo(index + 1); restartAuto()"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
