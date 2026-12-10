/* ============================================================
   main.js — 全站唯一原生脚本
   职责：导航折叠 / 项目标签筛选 / mailto 组装 / 邮箱复制 / 返回顶部
   无依赖、无构建步骤；所有 mailto 一律经 buildMailto() 生成
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 收件人三键映射（site-spec v1.1 §5.2，冻结） ----------
     三键默认同指 [联系邮箱]。老板填一个改一处；填三个分别替换。 */
  var SITE_EMAILS = {
    partnership: '[联系邮箱]',
    student: '[联系邮箱]',
    visits: '[联系邮箱]'
  };

  /* ---------- 六个 mailto 入口（site-spec v1.1 §5.2，逐字冻结） ---------- */
  var MAILTO_ENTRIES = {
    cooperation: { key: 'partnership', subject: '合作咨询',     body: '您好，我想咨询：' },
    research:    { key: 'partnership', subject: '研究方向咨询', body: '您好，我想咨询：' },
    project:     { key: 'partnership', subject: '项目合作咨询', body: '您好，我想咨询：' },
    teacher:     { key: 'partnership', subject: '找老师咨询',   body: '您好，我想咨询：' },
    student:     { key: 'student',     subject: '学生加入咨询', body: '您好，我想了解：' },
    visits:      { key: 'visits',      subject: '参观预约',     body: '您好，我想预约参观，人数与时间是：' }
  };

  /**
   * 全站唯一 mailto 组装入口。
   * to 不做编码；subject / body 一律 encodeURIComponent。
   */
  function buildMailto(to, subject, body) {
    return 'mailto:' + to +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  // 暴露给部署自测使用：window.buildMailto(to, subject, body)
  window.buildMailto = buildMailto;

  function toArray(nodeList) {
    return Array.prototype.slice.call(nodeList);
  }

  function getEntryEmail(entryName) {
    var entry = MAILTO_ENTRIES[entryName];
    if (!entry) return SITE_EMAILS.partnership;
    return SITE_EMAILS[entry.key];
  }

  /* ---------- mailto 组装 + 邮箱明文同源同步 ---------- */
  function initMailto() {
    toArray(document.querySelectorAll('[data-mailto]')).forEach(function (link) {
      var entry = MAILTO_ENTRIES[link.getAttribute('data-mailto')];
      if (!entry) return;
      var to = SITE_EMAILS[entry.key];
      link.setAttribute('href', buildMailto(to, entry.subject, entry.body));
      link.setAttribute('title', '发送至 ' + to);
    });

    // 显示的邮箱明文从同一份 SITE_EMAILS 写入，杜绝「显示一个、跳转另一个」
    toArray(document.querySelectorAll('[data-mailto-email]')).forEach(function (node) {
      var email = getEntryEmail(node.getAttribute('data-mailto-email'));
      node.textContent = email;
      node.setAttribute('title', email);
    });
  }

  /* ---------- 复制邮箱（含 execCommand 兜底，适配 file:// 预览） ---------- */
  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-1000px';
      document.body.appendChild(textarea);
      textarea.select();
      var copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }
      document.body.removeChild(textarea);
      if (copied) resolve();
      else reject(new Error('copy failed'));
    });
  }

  function initCopyButtons() {
    toArray(document.querySelectorAll('[data-copy-for]')).forEach(function (button) {
      button.addEventListener('click', function () {
        var box = document.getElementById(button.getAttribute('data-copy-for'));
        if (!box) return;
        var valueNode = box.querySelector('[data-mailto-email]');
        var text = valueNode ? valueNode.textContent.trim() : '';
        var status = document.getElementById(button.getAttribute('data-copy-status'));

        if (status) status.textContent = '';
        copyText(text).then(function () {
          if (status) status.textContent = '已复制';
        }).catch(function () {
          if (status) status.textContent = '复制失败，请手动选择邮箱地址';
        });

        window.setTimeout(function () {
          if (status) status.textContent = '';
        }, 2400);
      });
    });
  }

  /* ---------- 移动端导航折叠 ---------- */
  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.getElementById('primary-menu');
    if (!toggle || !menu) return;

    var links = toArray(menu.querySelectorAll('a'));

    function setLinksTabIndex(value) {
      links.forEach(function (link) {
        if (value === 0) link.removeAttribute('tabindex');
        else link.setAttribute('tabindex', '-1');
      });
    }

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
      if (open) {
        menu.classList.add('is-open');
        menu.removeAttribute('inert');
        setLinksTabIndex(0);
      } else {
        menu.classList.remove('is-open');
        menu.setAttribute('inert', '');
        setLinksTabIndex(-1);
      }
    }

    function syncViewport() {
      if (window.innerWidth >= 768) {
        menu.classList.remove('is-open');
        menu.removeAttribute('inert');
        setLinksTabIndex(0);
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '展开导航菜单');
      } else {
        setOpen(false);
      }
    }

    syncViewport();
    window.addEventListener('resize', syncViewport);

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 768) setOpen(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (window.innerWidth >= 768) return;
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
        // 点空白处关闭时把焦点还给汉堡；点到其它可交互元素时不抢焦点
        var target = event.target;
        var isInteractive = target.closest && target.closest('a, button, input, select, textarea, [tabindex]');
        if (!isInteractive) toggle.focus();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- 项目标签筛选（渐进增强：无 JS 时 chip 隐藏、卡片全显） ---------- */
  function initFilter() {
    var bar = document.querySelector('[data-filter-bar]');
    if (!bar) return;

    bar.hidden = false;
    var chips = toArray(bar.querySelectorAll('[data-filter]'));
    var cards = toArray(document.querySelectorAll('[data-tags]'));

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var tag = chip.getAttribute('data-filter');
        chips.forEach(function (item) {
          item.setAttribute('aria-pressed', item === chip ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          var tags = (card.getAttribute('data-tags') || '').split('|').filter(Boolean);
          card.hidden = !(tag === 'all' || tags.indexOf(tag) !== -1);
        });
      });
    });
  }

  /* ---------- 返回顶部 ---------- */
  function initBackToTop() {
    var button = document.querySelector('[data-back-to-top]');
    if (!button) return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function sync() {
      button.hidden = window.scrollY <= window.innerHeight;
    }

    window.addEventListener('scroll', sync, { passive: true });
    sync();

    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      var logo = document.querySelector('.site-nav__logo');
      if (logo) logo.focus();
    });
  }

  /* ---------- 禁用态详情链接：阻止跳到 # ---------- */
  function initDisabledLinks() {
    toArray(document.querySelectorAll('a[aria-disabled="true"]')).forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
      });
    });
  }

  function init() {
    initMailto();
    initCopyButtons();
    initNav();
    initFilter();
    initBackToTop();
    initDisabledLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
