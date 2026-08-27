<template>
  <section class="hero" id="home">
    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="hero-eyebrow" v-reveal>🐭 营业十年 · 街角的老味道</p>
        <h1 v-reveal>人间烟火气<br>最抚凡人心</h1>
        <p class="hero-text" v-reveal>
          精选当日新鲜食材，坚持手工现做，<br>
          把一餐一饭的踏实与温暖，端上你的餐桌。
        </p>
        <div class="hero-actions" v-reveal>
          <a class="btn btn-primary" href="#reserve">立即订座</a>
          <a class="btn btn-ghost" href="#menu">查看招牌菜</a>
        </div>
        <div class="hero-stats" v-reveal>
          <div class="stat">
            <strong><span v-count="{ target: 4.9, decimals: 1 }">0</span></strong>
            <span>食客评分</span>
          </div>
          <div class="stat">
            <strong><span v-count="{ target: 120 }">0</span>+</strong>
            <span>精选菜品</span>
          </div>
          <div class="stat">
            <strong><span v-count="{ target: 10 }">0</span>年</strong>
            <span>街角坚守</span>
          </div>
        </div>
      </div>

      <div class="hero-art" v-reveal aria-hidden="true">
        <svg class="hero-bowl" viewBox="0 0 520 520" role="img" aria-label="一碗热气腾腾的面">
          <defs>
            <radialGradient id="heroBlob" cx="50%" cy="42%" r="65%">
              <stop offset="0%" stop-color="#ffe7de"/>
              <stop offset="100%" stop-color="#ffd0c0"/>
            </radialGradient>
            <linearGradient id="bowlGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fffaf0"/>
              <stop offset="100%" stop-color="#f1e3c8"/>
            </linearGradient>
            <linearGradient id="soupGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#efb04c"/>
              <stop offset="100%" stop-color="#dc8f2f"/>
            </linearGradient>
          </defs>

          <circle cx="260" cy="272" r="226" fill="url(#heroBlob)"/>
          <ellipse cx="260" cy="452" rx="182" ry="26" fill="rgba(43,33,24,.08)"/>

          <g class="steam" stroke="#ffb39b" stroke-width="9" stroke-linecap="round" fill="none">
            <path class="steam-line" d="M196 148 q-12 -22 4 -36 q16 -14 -2 -30"/>
            <path class="steam-line" d="M260 122 q-12 -22 4 -36 q16 -14 -2 -30"/>
            <path class="steam-line" d="M324 148 q-12 -22 4 -36 q16 -14 -2 -30"/>
          </g>

          <path d="M105 296 a155 108 0 0 0 310 0 z" fill="url(#bowlGrad)" stroke="#e4d2b2" stroke-width="4"/>
          <ellipse cx="260" cy="296" rx="155" ry="36" fill="#f2e5c9" stroke="#e4d2b2" stroke-width="4"/>
          <ellipse cx="260" cy="298" rx="134" ry="28" fill="url(#soupGrad)"/>

          <g fill="none" stroke="#f6e6bd" stroke-width="11" stroke-linecap="round">
            <path d="M150 306 q24 -12 48 0 q24 12 48 0 q24 -12 48 0 q24 12 48 0"/>
            <path d="M164 318 q22 -10 44 0 q22 10 44 0 q22 -10 44 0"/>
            <path d="M186 294 q22 -10 44 0 q22 10 44 0 q22 -10 44 0"/>
          </g>

          <circle cx="322" cy="294" r="17" fill="#fffaf2" stroke="#eed9b8" stroke-width="2"/>
          <circle cx="322" cy="294" r="8" fill="#e5a03a"/>

          <path d="M216 300 q-16 -14 -26 -4 q10 -20 30 -14" fill="#79a05e"/>
          <path d="M240 306 q-14 -18 -24 -10 q8 -22 30 -18" fill="#8bb46f"/>
          <path d="M198 314 q-18 -6 -22 4 q18 -2 26 -2" fill="#79a05e"/>

          <g stroke="#b3d09a" stroke-width="4" stroke-linecap="round" fill="none">
            <circle cx="176" cy="300" r="3"/>
            <circle cx="206" cy="288" r="3"/>
            <circle cx="150" cy="310" r="3"/>
          </g>

          <g stroke="#8a5a33" stroke-width="11" stroke-linecap="round">
            <line x1="352" y1="186" x2="462" y2="336"/>
            <line x1="380" y1="174" x2="490" y2="324"/>
          </g>
          <g fill="#c2410c">
            <circle cx="126" cy="212" r="7"/>
            <circle cx="392" cy="226" r="6"/>
            <circle cx="436" cy="158" r="5"/>
          </g>
        </svg>

        <div class="float-card float-card-a">
          <span class="float-icon">🔥</span>
          <span><strong>锅气十足</strong><small>猛火现炒</small></span>
        </div>
        <div class="float-card float-card-b">
          <span class="float-icon">🌿</span>
          <span><strong>当日鲜采</strong><small>清晨到店</small></span>
        </div>

        <span class="sparkle" style="top:7%;left:12%;animation-delay:.2s">✦</span>
        <span class="sparkle" style="top:15%;right:7%;animation-delay:.8s">♡</span>
        <span class="sparkle" style="bottom:20%;left:6%;animation-delay:1.4s">✿</span>
        <span class="sparkle" style="top:28%;right:15%;animation-delay:2s">♪</span>

        <svg class="mouse-chef" viewBox="0 0 120 110" aria-hidden="true">
          <circle cx="35" cy="35" r="16" fill="#f7cfa9"/>
          <circle cx="85" cy="35" r="16" fill="#f7cfa9"/>
          <circle cx="35" cy="35" r="8" fill="#ffb9c6"/>
          <circle cx="85" cy="35" r="8" fill="#ffb9c6"/>
          <rect x="45" y="18" width="30" height="14" rx="5" fill="#fff" stroke="#f0dfca" stroke-width="2"/>
          <rect x="42" y="31" width="36" height="7" rx="3.5" fill="#ffb9c6"/>
          <ellipse cx="60" cy="62" rx="34" ry="30" fill="#fff3e2" stroke="#f2ddc4" stroke-width="2.4"/>
          <circle cx="48" cy="60" r="3.4" fill="#6b4a3a"/>
          <circle cx="72" cy="60" r="3.4" fill="#6b4a3a"/>
          <circle cx="36" cy="68" r="5.5" fill="#ffc2cd" opacity=".8"/>
          <circle cx="84" cy="68" r="5.5" fill="#ffc2cd" opacity=".8"/>
          <ellipse cx="60" cy="70" rx="3.6" ry="2.6" fill="#e58a8a"/>
          <path d="M55 77q5 3.5 10 0" fill="none" stroke="#b08a78" stroke-width="2" stroke-linecap="round"/>
          <g stroke="#d4b39e" stroke-width="1.8" stroke-linecap="round">
            <path d="M18 62h10M18 68h10M102 62h-10M102 68h-10"/>
          </g>
        </svg>
        <span class="speech-bubble">开饭啦～</span>
      </div>
    </div>

    <a class="scroll-hint" href="#about">
      <span>向下探索</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </a>
  </section>
</template>
