/* 站点自定义交互：交错淡入 / 数字滚动 / 阅读进度条
   主题自带的 main.js 只负责 .reveal，这里补主题没有的部分。
   尊重 prefers-reduced-motion：用户要求减少动效时全部直接呈现。 */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    /* 0) 补挂交错淡入：内容页里的时间线、技术栈标签、组织架构、合作模式网格
          都是逐个子项出现的结构，复用上面 .ht-stagger 的编排，不用逐页改 Markdown */
    Array.prototype.forEach.call(
      document.querySelectorAll('.ht-timeline, .ht-chips, .ht-stack, .ht-modes, .ht-scenes'),
      function (el) { el.classList.add('ht-stagger'); }
    );

    /* 1) 交错淡入容器：先加 ht-anim 才会启用隐藏样式，
          JS 没执行时页面内容照常完整显示 */
    var groups = Array.prototype.slice.call(document.querySelectorAll('.ht-stagger'));
    if (groups.length) {
      if (reduce || !('IntersectionObserver' in window)) {
        /* 用户要求减少动效 / 老浏览器：不做动画，直接呈现 */
      } else {
        groups.forEach(function (g) { g.classList.add('ht-anim'); });
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('ht-in'); io.unobserve(e.target); }
          });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
        groups.forEach(function (g) { io.observe(g); });
      }
    }

    /* 2) 数字滚动 */
    var nums = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
    function run(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      if (isNaN(target)) return;
      var final = target.toFixed(decimals);
      /* 先把终值写进去：动画没跑起来（rAF 被挂起、后台标签页）也不会停在 0 */
      el.textContent = final;
      if (reduce || !window.requestAnimationFrame) return;
      var dur = 1100, t0 = null;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = final;
      }
      requestAnimationFrame(frame);
      /* 兜底：动画异常也在规定时长后落到终值 */
      setTimeout(function () { el.textContent = final; }, dur + 250);
    }
    if (nums.length) {
      if (!('IntersectionObserver' in window)) {
        nums.forEach(run);
      } else {
        var io2 = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { run(e.target); io2.unobserve(e.target); }
          });
        }, { threshold: 0.4 });
        nums.forEach(function (n) { io2.observe(n); });
      }
    }

    /* 4) logo 明暗切换：主题只支持一张 logo，这里按 data-theme 换图。
          文件名约定 logo-light.png / logo-dark.png，只替换文件名，
          保留 url_for 生成的相对前缀，换域名换子路径都不受影响。 */
    var logos = Array.prototype.slice.call(document.querySelectorAll('img[class*="brand__logo"]'));
    logos.forEach(function (img) {
      var src = img.getAttribute('src') || '';
      if (!/logo-(light|dark)\.png/.test(src)) return;
      img.setAttribute('data-logo-light', src.replace(/logo-(light|dark)\.png/, 'logo-light.png'));
      img.setAttribute('data-logo-dark', src.replace(/logo-(light|dark)\.png/, 'logo-dark.png'));
    });
    function applyLogo() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      logos.forEach(function (img) {
        var next = img.getAttribute(dark ? 'data-logo-dark' : 'data-logo-light');
        if (next && img.getAttribute('src') !== next) img.setAttribute('src', next);
      });
    }
    if (logos.length) {
      applyLogo();
      if ('MutationObserver' in window) {
        new MutationObserver(applyLogo).observe(document.documentElement, {
          attributes: true, attributeFilter: ['data-theme']
        });
      }
    }

    /* 3) 阅读进度条 */
    var bar = document.createElement('div');
    bar.className = 'ht-progress';
    document.body.appendChild(bar);
    if (!reduce) {
      var tick = false;
      var update = function () {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        bar.style.width = (max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0) + '%';
        tick = false;
      };
      window.addEventListener('scroll', function () {
        if (!tick) { tick = true; requestAnimationFrame(update); }
      }, { passive: true });
      update();
    }
  });
})();

/* ------------------------------------------------------------------
 * 全站动效增强（Apple 官网风格）：标题幕帘 / 图片渐显 / 卡片光斑倾斜 /
 * 磁吸按钮 / hero 视差 / 时间线生长 / 首页卡片错峰。
 * 两条硬性原则：
 *  1) 所有"隐藏态"（幕帘、裁切）只挂在 JS 运行时添加的类上，
 *     脚本没跑起来时内容照常完整显示，与上面 ht-stagger 同一套兜底逻辑；
 *  2) 标题动画只整体包一层 span，绝不拆分文本节点——
 *     ui-i18n.js 的中英词典靠完整文本节点匹配，拆词会让切换失效。
 * prefers-reduced-motion：直接整体跳过，纯 CSS 部分由 site.css 末尾的
 * 同名媒体查询关掉，页面以静态形态呈现。
 * ---------------------------------------------------------------- */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* 进入视口时给元素加 ht-seen（一次性），无 IntersectionObserver 时立即触发 */
  function onSeen(el, opts) {
    if (!('IntersectionObserver' in window)) { el.classList.add('ht-seen'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('ht-seen'); io.unobserve(e.target); }
      });
    }, opts || { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
  }

  ready(function () {
    if (reduce) return;
    var doc = document;

    /* 1) 标题幕帘：整段内容包进 span，进入视口后自下升入裁切窗口 */
    Array.prototype.forEach.call(
      doc.querySelectorAll('.section-head h2, article.page .page-content h2, .ht-founder__name'),
      function (h) {
        var span = doc.createElement('span');
        span.className = 'ht-line';
        while (h.firstChild) span.appendChild(h.firstChild);
        h.appendChild(span);
        h.classList.add('ht-lines');
        onSeen(h, { threshold: 0.5 });
      }
    );

    /* 2) 图片渐显：卡片封面、配图进入视口后淡入。
          lazy 图片要等真正下载完（img.complete + naturalWidth）才允许动画，
          否则渐显演完了画布还是空的，看起来就像封面丢失。 */
    Array.prototype.forEach.call(
      doc.querySelectorAll('.ht-media img, .post-card__cover img, .product-card__cover img, .about-contact__image, .ht-founder__portrait img'),
      function (img) {
        img.classList.add('ht-wipe');
        if (img.complete && img.naturalWidth) img.classList.add('ht-ready');
        else img.addEventListener('load', function () { img.classList.add('ht-ready'); }, { once: true });
        /* 加载失败（404/断网）也别永久隐身：直接放行显示（此时就是普通的空图占位） */
        img.addEventListener('error', function () { img.classList.add('ht-ready'); }, { once: true });
        onSeen(img, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
      }
    );

    /* 3) 首页网格错峰：给主题 .reveal 的卡片按位置加递增延迟 */
    Array.prototype.forEach.call(
      doc.querySelectorAll('.services__grid, .products__grid, .post-grid, .quicklinks__grid'),
      function (g) {
        Array.prototype.forEach.call(g.children, function (c, i) {
          c.style.transitionDelay = (Math.min(i, 6) * 0.09).toFixed(2) + 's';
        });
      }
    );

    /* 4) 卡片：指针跟随光斑 + 3D 微倾斜（仅精确指针，触屏不绑） */
    if (fine) {
      Array.prototype.forEach.call(
        doc.querySelectorAll('.service-card, .product-card, .post-card, .ht-mode, .ht-scene, .ht-stat, .quicklink'),
        function (card) {
          card.classList.add('ht-glow', 'ht-tilt');
          card.addEventListener('pointermove', function (e) {
            var r = card.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width;
            var py = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
            card.style.transition = 'transform .12s ease-out';
            card.style.transform = 'perspective(760px) rotateX(' + ((0.5 - py) * 5).toFixed(2) + 'deg) rotateY(' +
              ((px - 0.5) * 6).toFixed(2) + 'deg) translateY(-5px)';
          });
          card.addEventListener('pointerleave', function () {
            card.style.transition = 'transform .5s cubic-bezier(.22,.61,.36,1)';
            card.style.transform = '';
          });
        }
      );

      /* 5) 磁吸按钮：主 CTA 随指针轻微吸附 */
      Array.prototype.forEach.call(
        doc.querySelectorAll('.hero__actions .btn, .cta-band .btn'),
        function (b) {
          b.addEventListener('pointermove', function (e) {
            var r = b.getBoundingClientRect();
            b.style.transition = 'transform .12s ease-out';
            b.style.transform = 'translate(' +
              ((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1) + 'px,' +
              ((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1) + 'px)';
          });
          b.addEventListener('pointerleave', function () {
            b.style.transition = 'transform .45s cubic-bezier(.22,.61,.36,1)';
            b.style.transform = '';
          });
        }
      );
    }

    /* 6) 滚动联动：hero 配图视差 + 时间线竖线随滚动生长 */
    var heroImg = doc.querySelector('.hero__media img');
    var tl = doc.querySelector('.ht-timeline');
    if (heroImg || tl) {
      var ticking = false;
      var update = function () {
        var vh = window.innerHeight || 1;
        if (heroImg) {
          var p = Math.min(window.scrollY / (vh * 0.9), 1);
          /* hero 图入场渐显只动 opacity，transform 留给这里的视差 */
          heroImg.style.transform = 'translateY(' + (p * 46).toFixed(1) + 'px) scale(' + (1 + p * 0.05).toFixed(3) + ')';
        }
        if (tl) {
          var r = tl.getBoundingClientRect();
          var prog = (vh * 0.7 - r.top) / (r.height || 1);
          tl.style.setProperty('--ht-tl', Math.max(0.04, Math.min(prog, 1)).toFixed(3));
        }
        ticking = false;
      };
      var onScroll = function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();
    }
  });
})();

/* ------------------------------------------------------------------
 * 404 页两件小事（只在有对应元素时生效，其它页面零开销）
 *  1) 把访客真正要找的地址回填进那张终端卡片。线上 Vercel 是用 404.html 兜底，
 *     浏览器地址栏就是那个不存在的路径，所以能直接显示；本地 hexo server 打开
 *     /404.html 时显示的就是 /404.html 本身，属正常。
 *  2) "复制这段提问"按钮：把那段写给 AI 的提示词复制到剪贴板。
 *     clipboard API 只在安全上下文可用（https 与 localhost），失败就退回提示手动选中，
 *     绝不静默——按钮文案会告诉你成没成。
 * ---------------------------------------------------------------- */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var slot = document.querySelector('[data-404-path]');
    if (slot && location.pathname && location.pathname !== '/404.html') {
      slot.textContent = decodeURIComponent(location.pathname);
    }

    var btn = document.querySelector('[data-404-copy]');
    if (!btn) return;
    var label = btn.querySelector('span') || btn;
    btn.addEventListener('click', function () {
      var src = document.getElementById(btn.getAttribute('data-404-copy'));
      var text = src ? src.textContent.trim() : '';
      var done = function (ok) {
        label.textContent = ok ? '已复制，去粘给 AI' : '复制没成功，请手动选中这段文字';
        if (window.umami && window.umami.track) {
          window.umami.track('404复制提问', { 成功: ok ? '是' : '否' });
        }
      };
      if (!text || !navigator.clipboard || !navigator.clipboard.writeText) { done(false); return; }
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    });
  });
})();

/* ------------------------------------------------------------------
 * 转化事件上报（Umami）：页面 PV 由采集脚本自己发，这里只补三类"动作"。
 * - 点电话 / 点邮箱：官网最该看的转化，直接对应询盘
 * - 点联系方式旁边的二维码图：说明有人在扫码加微信，也算询盘
 * - 点站外链接：看访客被谁接走（GitHub、云服务控制台等）
 * umami 脚本是 defer 的，正常点击时已就绪；万一没加载（被拦/未部署 ID），
 * 这里静默跳过，不影响页面任何功能。
 * ---------------------------------------------------------------- */
(function () {
  function track(name, props) {
    var u = window.umami;
    if (u && typeof u.track === 'function') u.track(name, props);
  }

  function payload(el) {
    return {
      目标: el.getAttribute('href') || el.getAttribute('src') || '',
      所在页: location.pathname
    };
  }

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a,img') : null;
    if (!el) return;
    var ref = el.getAttribute('href') || '';

    if (/^tel:/i.test(ref)) { track('点击电话', payload(el)); return; }
    if (/^mailto:/i.test(ref)) { track('点击邮箱', payload(el)); return; }

    var cls = el.className || '';
    if (el.tagName === 'IMG' && /qrcode/i.test(cls)) { track('长按二维码', payload(el)); return; }

    if (el.tagName === 'A' && /^https?:\/\//i.test(ref) && el.host !== location.host) {
      var p = payload(el);
      p.域名 = el.hostname;
      track('点击外链', p);
    }
  }, true);
})();
