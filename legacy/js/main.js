/* 烟火食堂首页交互脚本 */
(function () {
  "use strict";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  /* ---------- 页头：滚动后固定 ---------- */
  const header = $("#siteHeader");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 移动端导航 ---------- */
  const navToggle = $("#navToggle");
  const closeNav = () => {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开导航菜单");
  };

  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  });

  $$(".site-nav a").forEach((link) => link.addEventListener("click", closeNav));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  /* ---------- 滚动显现 ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- 数字滚动 ---------- */
  const counters = $$(".count");
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => countObserver.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- 评价轮播 ---------- */
  const slider = $("#reviewSlider");
  const track = $("#reviewTrack");
  const cards = $$(".review-card", track);
  const dotsWrap = $("#reviewDots");
  let index = 0;
  let autoTimer = null;

  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `查看第 ${i + 1} 条评价`);
    dot.addEventListener("click", () => {
      goTo(i);
      restartAuto();
    });
    dotsWrap.appendChild(dot);
  });
  const dots = $$(".dot", dotsWrap);

  const goTo = (next) => {
    index = (next + cards.length) % cards.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.setAttribute("aria-selected", String(i === index));
    });
  };

  const restartAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(index + 1), 6000);
  };

  $("#prevReview").addEventListener("click", () => {
    goTo(index - 1);
    restartAuto();
  });
  $("#nextReview").addEventListener("click", () => {
    goTo(index + 1);
    restartAuto();
  });

  slider.addEventListener("mouseenter", () => clearInterval(autoTimer));
  slider.addEventListener("mouseleave", restartAuto);

  /* 触屏滑动 */
  let touchX = null;
  slider.addEventListener("touchstart", (event) => {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  slider.addEventListener("touchend", (event) => {
    if (touchX === null) return;
    const delta = event.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 42) {
      goTo(index + (delta < 0 ? 1 : -1));
      restartAuto();
    }
    touchX = null;
  }, { passive: true });

  goTo(0);
  restartAuto();

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastTimer = null;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
  };

  /* ---------- 订座表单 ---------- */
  const form = $("#reserveForm");
  const successBox = $("#formSuccess");
  const today = new Date();
  const dateInput = $("#rDate");
  dateInput.min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const setFieldError = (input, message) => {
    const field = input.closest(".field");
    const errorEl = $(".field-error", field);
    if (!message) {
      field.classList.remove("error");
      errorEl.hidden = true;
      errorEl.textContent = "";
      return;
    }
    field.classList.add("error");
    errorEl.textContent = message;
    errorEl.hidden = false;
  };

  const validators = {
    name: (value) => {
      if (!value.trim()) return "请填写您的姓名";
      if (value.trim().length < 2) return "姓名至少需要 2 个字";
      return "";
    },
    phone: (value) => {
      if (!value.trim()) return "请填写手机号";
      if (!/^1[3-9]\d{9}$/.test(value.trim())) return "请填写有效的 11 位手机号";
      return "";
    },
    date: (value) => {
      if (!value) return "请选择就餐日期";
      if (value < dateInput.min) return "预约日期不能早于今天";
      return "";
    },
    time: (value) => {
      if (!value) return "请选择就餐时间";
      return "";
    },
    guests: (value) => {
      if (!value) return "请选择就餐人数";
      return "";
    }
  };

  $$("input, select", form).forEach((input) => {
    input.addEventListener("input", () => {
      const validator = validators[input.name];
      if (validator) setFieldError(input, validator(input.value));
    });
    input.addEventListener("blur", () => {
      const validator = validators[input.name];
      if (validator) setFieldError(input, validator(input.value));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    Object.keys(validators).forEach((name) => {
      const input = form.elements[name];
      const message = validators[name](input.value);
      setFieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showToast("还有信息没填好，请检查一下");
      return;
    }

    successBox.hidden = false;
    form.reset();
    showToast("预约提交成功，我们会尽快致电与您确认");
    setTimeout(() => {
      successBox.hidden = true;
    }, 8000);
  });
})();
