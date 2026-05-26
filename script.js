/* ============================================
   北纬二十八度 · 成都荷花池职业装供应商
   JavaScript
   ============================================ */

;(function () {
  'use strict';

  /* ---------- DOM 引用 ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  var header = document.getElementById('header');
  var faqItems = document.querySelectorAll('.faq-item');
  var quoteForm = document.getElementById('quoteForm');
  var wechatModal = document.getElementById('wechatModal');
  var modalClose = document.getElementById('modalClose');
  var copyWechat = document.getElementById('copyWechat');
  var wechatBtns = document.querySelectorAll('.js-wechat');

  /* ---------- 移动端菜单 ---------- */
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      nav.classList.toggle('active');
    });
  }

  /* 点击导航链接后关闭菜单 */
  var navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  /* 滚动时给 header 加阴影 */
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  /* ---------- FAQ 手风琴 ---------- */
  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    question.addEventListener('click', function () {
      var isActive = item.classList.contains('active');

      /* 关闭所有 FAQ */
      faqItems.forEach(function (other) {
        other.classList.remove('active');
      });

      /* 如果之前不是 active 状态则打开 */
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  /* ---------- 微信弹窗 ---------- */
  function openWechatModal(e) {
    if (e) e.preventDefault();
    wechatModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeWechatModal() {
    wechatModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  wechatBtns.forEach(function (btn) {
    btn.addEventListener('click', openWechatModal);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeWechatModal);
  }

  wechatModal.addEventListener('click', function (e) {
    if (e.target === wechatModal) {
      closeWechatModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && wechatModal.classList.contains('active')) {
      closeWechatModal();
    }
  });

  /* ---------- 复制微信号 ---------- */
  if (copyWechat) {
    copyWechat.addEventListener('click', function () {
      var wechatId = 'WeChat_ID';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wechatId).then(function () {
          showToast('微信号已复制：' + wechatId);
        }).catch(function () {
          fallbackCopy(wechatId);
        });
      } else {
        fallbackCopy(wechatId);
      }
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('微信号已复制：' + text);
    } catch (e) {
      showToast('复制失败，请手动输入微信号：' + text);
    }
    document.body.removeChild(textarea);
  }

  /* ---------- Toast 提示 ---------- */
  var toastTimer = null;

  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) {
      existing.remove();
    }

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add('show');
    });

    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 400);
      toastTimer = null;
    }, 4000);
  }

  /* ---------- 表单提交 ---------- */
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var formData = new FormData(quoteForm);
      var data = {};
      formData.forEach(function (value, key) {
        data[key] = value;
      });

      showToast(
        '已收到需求。你也可以直接添加微信，发送"城市 + 人数 + 用途 + 预算 + 是否需要logo / 上门量体"，我们会优先发对应图册和报价区间。'
      );

      quoteForm.reset();
    });
  }

  /* ---------- 平滑锚点滚动 ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = 80;
        var elementPosition = target.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- IntersectionObserver - 高端定制滚动动画 ---------- */
  var premiumSection = document.querySelector('.premium-section');

  if (premiumSection && window.IntersectionObserver) {
    /* 设置卡片延迟变量 */
    var cards = premiumSection.querySelectorAll('.premium-card');
    cards.forEach(function (card) {
      var delay = card.getAttribute('data-delay') || '0';
      card.style.setProperty('--card-delay', delay + 'ms');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    observer.observe(premiumSection);
  }

})();
