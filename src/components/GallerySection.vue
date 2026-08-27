<script setup>
import { scenes } from '../data/scenes'
</script>

<template>
  <section class="gallery" id="gallery">
    <div class="container">
      <header class="section-head" v-reveal>
        <p class="section-kicker">INSIDE THE HOUSE</p>
        <h2>小馆一角</h2>
        <p class="section-desc">没有华丽装潢，只有让人想多坐一会儿的角落。</p>
      </header>

      <div class="gallery-grid">
        <div
          v-for="scene in scenes"
          :key="scene.title"
          class="scene-card"
          :class="scene.cls"
          v-reveal
        >
          <span class="scene-char">{{ scene.char }}</span>
          <div class="scene-copy">
            <h3>{{ scene.title }}</h3>
            <p>{{ scene.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
