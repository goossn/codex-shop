<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import MenuSection from './components/MenuSection.vue'
import GallerySection from './components/GallerySection.vue'
import ReviewsSection from './components/ReviewsSection.vue'
import ReserveSection from './components/ReserveSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import AppToast from './components/AppToast.vue'
</script>

<template>
  <div class="announce">
    🐭 今日主厨推荐：秘制红烧肉，每天限量 80 份，卖完就打烊～
  </div>

  <SiteHeader />

  <main>
    <HeroSection />
    <AboutSection />
    <MenuSection />
    <GallerySection />
    <ReviewsSection />
    <ReserveSection />
  </main>

  <SiteFooter />
  <AppToast />
</template>
