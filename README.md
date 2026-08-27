# 鼠鼠大厨 · 烟火食堂首页（Vue 3）

使用 Vue 3 + Vite 重构的食堂首页演示站点，全部视觉元素由代码绘制（CSS + SVG），无外部图片依赖。

## 技术栈

- Vue 3（`<script setup>` 组合式 API）
- Vite 构建
- 纯 CSS 样式与动画（含响应式布局、`prefers-reduced-motion`）

## 项目结构

```
src/
├── main.js                 # 应用入口，注册 v-reveal / v-count 指令
├── App.vue                 # 根组件（公告栏 + 各区块 + 页脚 + Toast）
├── assets/style.css        # 全局样式（沿用原版样式）
├── components/             # 区块组件
│   ├── SiteHeader.vue      # 页头：滚动固定 + 移动端抽屉导航
│   ├── HeroSection.vue     # 首屏：标语、动态数字、蒸汽动画插画
│   ├── AboutSection.vue    # 关于我们：四项特色
│   ├── MenuSection.vue     # 招牌菜品：六道菜（数据驱动）
│   ├── GallerySection.vue  # 小馆一角：氛围卡片
│   ├── ReviewsSection.vue  # 食客评价：自动轮播 + 触屏滑动
│   ├── ReserveSection.vue  # 预订座位：带校验的表单
│   ├── SiteFooter.vue      # 页脚
│   ├── BrandMark.vue       # 品牌 Logo（页头/页脚复用）
│   └── AppToast.vue        # 全局轻提示
├── directives/             # reveal（滚动显现）、count（数字滚动）
├── composables/useToast.js # Toast 全局状态
└── data/                   # 菜品、评价、特色、场景数据
```

原静态版本保留在 `legacy/` 目录，可随时对照。

## 如何运行

```bash
npm install
npm run dev        # 开发模式：http://localhost:5173
npm run build      # 生产构建：输出到 dist/
npm run preview    # 预览构建产物
```

## 功能一览

- 首屏 Hero：品牌标语、动态数字、蒸汽动画插画
- 关于我们：四项特色
- 招牌菜品：六道菜（数据驱动，全部为手绘 SVG 插画）
- 小馆一角：氛围卡片
- 食客评价：自动轮播 + 触屏滑动 + 圆点导航
- 预订座位：带实时校验的订座表单（姓名 / 手机号 / 日期 / 时间 / 人数）
- 移动端：抽屉式导航、单列布局
