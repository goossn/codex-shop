export const dishes = [
  {
    name: '秘制红烧肉',
    tag: '今日推荐菜品',
    price: 58,
    desc: '慢炖三小时，入口即化，肥而不腻，配一碗热米饭刚好。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#ffe7df"/>
      <ellipse cx="100" cy="148" rx="66" ry="14" fill="#fffdf8" stroke="#ead9c0" stroke-width="2"/>
      <g stroke="#f3c9a4" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M76 58 q-8 -14 2 -22"/>
        <path d="M104 52 q-8 -14 2 -22"/>
        <path d="M128 58 q-8 -14 2 -22"/>
      </g>
      <ellipse cx="100" cy="116" rx="50" ry="10" fill="rgba(164,71,36,.32)"/>
      <rect x="58" y="82" width="42" height="34" rx="9" fill="#a44724"/>
      <rect x="90" y="70" width="44" height="36" rx="9" fill="#b9532c"/>
      <rect x="120" y="90" width="40" height="32" rx="9" fill="#a44724"/>
      <path d="M62 86h34M94 74h36M124 94h32" stroke="#d98a5f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M66 94l8-3M102 80l8-3M132 100l8-3" stroke="#f2b98b" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M72 116q8 -8 16 0M108 118q8 -8 16 0" stroke="#7d8f3f" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    name: '清蒸鲈鱼',
    tag: '新品',
    tagClass: 'tag-new',
    price: 88,
    desc: '现杀活鱼，蒸足八分钟，淋上热油豉汁，鲜嫩到骨。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#e4f0e2"/>
      <ellipse cx="100" cy="150" rx="68" ry="13" fill="#fffdf8" stroke="#e2d7c2" stroke-width="2"/>
      <g stroke="#8fb39a" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M74 58 q-8 -14 2 -22"/>
        <path d="M104 52 q-8 -14 2 -22"/>
      </g>
      <ellipse cx="92" cy="100" rx="52" ry="23" fill="#eef2f3" stroke="#c7d3d6" stroke-width="3"/>
      <path d="M140 100q18 -8 30 2q-10 10 -30 2" fill="#eef2f3" stroke="#c7d3d6" stroke-width="3"/>
      <path d="M52 94q-6 8 0 14" fill="none" stroke="#c7d3d6" stroke-width="3" stroke-linecap="round"/>
      <circle cx="118" cy="98" r="4" fill="#2f3e3a"/>
      <path d="M92 96q14 4 28 0" fill="none" stroke="#c7d3d6" stroke-width="3" stroke-linecap="round"/>
      <path d="M60 96a22 22 0 0 0 20 14" fill="none" stroke="#d9c9ae" stroke-width="4" stroke-linecap="round"/>
      <path d="M126 86a26 26 0 0 1 16 -4" fill="none" stroke="#d9c9ae" stroke-width="4" stroke-linecap="round"/>
      <g stroke="#8fbf5a" stroke-width="4" stroke-linecap="round">
        <path d="M70 108l34 2"/>
        <path d="M66 116l28 2"/>
        <path d="M72 100l26 2"/>
      </g>
    </svg>`
  },
  {
    name: '宫保鸡丁',
    tag: '招牌',
    tagClass: 'tag-hot',
    price: 46,
    desc: '荔枝口微辣回甜，鸡丁滑嫩，花生酥脆，颗颗入味。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#ffe6df"/>
      <path d="M34 120a66 54 0 0 0 132 0z" fill="#3d3a37"/>
      <path d="M34 120a66 30 0 0 0 132 0z" fill="#4a4642"/>
      <path d="M166 122h-12" stroke="#3d3a37" stroke-width="9" stroke-linecap="round"/>
      <rect x="58" y="100" width="24" height="20" rx="5" fill="#f0d5a8"/>
      <rect x="88" y="94" width="24" height="20" rx="5" fill="#f7dfb5"/>
      <rect x="118" y="102" width="24" height="20" rx="5" fill="#f0d5a8"/>
      <circle cx="70" cy="128" r="7" fill="#c98a4b"/>
      <circle cx="104" cy="126" r="7" fill="#c98a4b"/>
      <circle cx="136" cy="130" r="7" fill="#c98a4b"/>
      <path d="M50 88q6 -14 0 -22M56 96l14 -12" stroke="#d34b32" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M150 92q4 -14 12 -18" stroke="#d34b32" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M60 136q8 -6 16 0M112 138q8 -6 16 0" stroke="#8fbf5a" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    name: '麻婆豆腐',
    tag: '经典',
    price: 32,
    desc: '麻辣鲜香烫，豆腐滚烫嫩，一勺浇饭就是整晚的满足。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#ffdfd9"/>
      <g stroke="#d96846" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M74 58 q-8 -14 2 -22"/>
        <path d="M104 52 q-8 -14 2 -22"/>
        <path d="M130 58 q-8 -14 2 -22"/>
      </g>
      <path d="M38 128a62 46 0 0 0 124 0z" fill="#fff8ee" stroke="#e4d2b2" stroke-width="3"/>
      <ellipse cx="100" cy="128" rx="62" ry="17" fill="#f2e5c9"/>
      <ellipse cx="100" cy="130" rx="50" ry="13" fill="#d74a2a"/>
      <rect x="66" y="122" width="24" height="18" rx="4" fill="#fff6ec" opacity=".92"/>
      <rect x="96" y="116" width="26" height="20" rx="4" fill="#fffdf8" opacity=".95"/>
      <rect x="126" y="124" width="22" height="16" rx="4" fill="#fff6ec" opacity=".92"/>
      <circle cx="60" cy="118" r="5" fill="#b34024"/>
      <circle cx="86" cy="108" r="5" fill="#c94a2b"/>
      <circle cx="150" cy="114" r="5" fill="#b34024"/>
      <path d="M64 146q8 -6 16 0M112 148q8 -6 16 0" stroke="#7d8f3f" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    name: '上汤时蔬',
    tag: '清淡',
    tagClass: 'tag-light',
    price: 28,
    desc: '菜园当日直送，只加老火高汤调味，清甜回甘。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#e6f0e4"/>
      <g stroke="#8fb39a" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M76 58 q-8 -14 2 -22"/>
        <path d="M108 52 q-8 -14 2 -22"/>
      </g>
      <path d="M40 132a60 44 0 0 0 120 0z" fill="#fffaf1" stroke="#e4d2b2" stroke-width="3"/>
      <ellipse cx="100" cy="132" rx="60" ry="16" fill="#e9e0b8"/>
      <path d="M58 126q14 -26 30 -4q6 -18 20 -26q8 18 22 12q10 -4 18 14" fill="#6f9b5c"/>
      <path d="M66 138q12 -18 26 -2q10 -12 22 -6q8 4 14 -8" fill="#82ad6e"/>
      <path d="M76 148q6 -12 14 -2M104 150q6 -12 14 -2" stroke="#e9e0b8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="142" cy="118" r="4" fill="#c96b3a"/>
    </svg>`
  },
  {
    name: '桂花酒酿圆子',
    tag: '甜品',
    tagClass: 'tag-sweet',
    price: 22,
    desc: '手工小圆子配酒酿，撒一把金桂，暖胃又甜心。',
    svg: `<svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#fff3e0"/>
      <path d="M44 132a56 40 0 0 0 112 0z" fill="#fffdf8" stroke="#e9dcbe" stroke-width="3"/>
      <ellipse cx="100" cy="132" rx="56" ry="15" fill="#f7ecd2"/>
      <circle cx="82" cy="130" r="9" fill="#fffdf8" stroke="#e5d8b6" stroke-width="2"/>
      <circle cx="104" cy="126" r="9" fill="#fffdf8" stroke="#e5d8b6" stroke-width="2"/>
      <circle cx="122" cy="133" r="9" fill="#fffdf8" stroke="#e5d8b6" stroke-width="2"/>
      <circle cx="92" cy="140" r="9" fill="#fffdf8" stroke="#e5d8b6" stroke-width="2"/>
      <g fill="#f2c94c">
        <circle cx="72" cy="120" r="3"/>
        <circle cx="112" cy="114" r="3"/>
        <circle cx="136" cy="124" r="3"/>
        <circle cx="88" cy="112" r="2.5"/>
        <circle cx="128" cy="144" r="2.5"/>
        <circle cx="100" cy="148" r="2.5"/>
      </g>
      <g stroke="#d9a441" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M152 92q10 4 8 14"/>
      </g>
    </svg>`
  }
]
