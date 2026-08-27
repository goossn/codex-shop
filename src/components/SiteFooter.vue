<script setup>
import BrandMark from './BrandMark.vue'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a class="brand" href="#home" aria-label="鼠鼠大厨 - 返回首页">
          <BrandMark />
          <span class="brand-text">
            <span class="brand-name">鼠鼠大厨</span>
            <span class="brand-sub">SHUSHU CHEF</span>
          </span>
        </a>
        <p>十年如一日，用一餐一饭，陪你过好每一个平凡又滚烫的日子。</p>
      </div>
      <div class="footer-col">
        <h4>快速导航</h4>
        <a href="#about">关于我们</a>
        <a href="#menu">招牌菜品</a>
        <a href="#gallery">小馆一角</a>
        <a href="#reviews">食客评价</a>
        <a href="#reserve">预订座位</a>
      </div>
      <div class="footer-col">
        <h4>联系我们</h4>
        <a href="tel:4008886666">400-888-6666</a>
        <span>幸福路 88 号</span>
        <span>每天 11:00 – 次日 1:00</span>
      </div>
      <div class="footer-col">
        <h4>扫码订座</h4>
        <div class="qr-box" aria-label="微信小程序二维码示意图">🐭 二维码</div>
        <span class="qr-note">微信扫一扫，提前订位</span>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        © 2026 鼠鼠大厨 Shushu Chef · 本页面为演示站点
      </div>
    </div>
  </footer>
</template>
