<script setup>
import { dishes } from '../data/dishes'
</script>

<template>
  <section class="menu" id="menu">
    <div class="container">
      <header class="section-head" v-reveal>
        <p class="section-kicker">SIGNATURE DISHES</p>
        <h2>招牌菜品</h2>
        <p class="section-desc">菜单常换，这几道始终在列。</p>
      </header>

      <div class="menu-grid">
        <article class="dish-card" v-for="dish in dishes" :key="dish.name" v-reveal>
          <div class="dish-art">
            <span class="dish-tag" :class="dish.tagClass">{{ dish.tag }}</span>
            <div v-html="dish.svg"></div>
          </div>
          <div class="dish-body">
            <div class="dish-title">
              <h3>{{ dish.name }}</h3>
              <span class="dish-price">¥{{ dish.price }}</span>
            </div>
            <p>{{ dish.desc }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
