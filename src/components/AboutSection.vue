<script setup>
import { features } from '../data/features'
</script>

<template>
  <section class="about" id="about">
    <div class="container">
      <header class="section-head" v-reveal>
        <p class="section-kicker">WHY SHUSHU</p>
        <h2>为什么是鼠鼠大厨</h2>
        <p class="section-desc">十年里，我们把简单的菜做成了日常，也把日常做成了惦记。</p>
      </header>

      <div class="feature-grid">
        <article class="feature-card" v-for="feature in features" :key="feature.title" v-reveal>
          <div v-html="feature.svg"></div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
