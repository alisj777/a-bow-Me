(() => {
  'use strict';

  const S = window.SITE;
  const PX = window.PIXEL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- i18n */
  let lang = localStorage.getItem('rj-lang') || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
  const t = (v) => (v == null ? '' : typeof v === 'object' ? v[lang] ?? v.zh ?? v.en ?? '' : String(v));
  const T = (v) => esc(t(v));
  // like T, but **text** becomes a gold highlight (matches the bold in the resume)
  const TH = (v) => T(v).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
  const UI = {
    works: { zh: '作品', en: 'WORKS' },
    about: { zh: '关于', en: 'ABOUT' },
    contact: { zh: '联系', en: 'CONTACT' },
    resume: { zh: '简历 PDF', en: 'RESUME.PDF' },
    boardLabel: { zh: '作品看板', en: 'QUEST BOARD' },
    boardTitle: { zh: '作品看板', en: 'Quest Board' },
    profileLabel: { zh: '玩家档案', en: 'PLAYER PROFILE' },
    profileTitle: { zh: '关于我 & 技能', en: 'About & Skills' },
    aboutMe: { zh: '关于我', en: 'ABOUT ME' },
    skillTree: { zh: '技能树', en: 'SKILL TREE' },
    expLog: { zh: '经历', en: 'EXP LOG' },
    allLit: { zh: '已全部点亮', en: 'ALL UNLOCKED' },
    featured: { zh: '精选', en: 'FEATURED' },
    enter: { zh: '进入 >>', en: 'ENTER >>' },
    enterCase: { zh: '查看详情 >>', en: 'ENTER CASE STUDY >>' },
    soon: { zh: '即将上传', en: 'COMING SOON' },
    soonLaunch: { zh: '即将上线', en: 'LAUNCHING SOON' },
    entry: { zh: '入口', en: 'ENTRY' },
    contents: { zh: '目录', en: 'CONTENTS' },
    back: { zh: '< 返回', en: '< BACK' },
    overview: { zh: '项目介绍', en: 'PROJECT INTRO' },
    playDemo: { zh: '播放演示', en: 'PLAY DEMO' },
    did: { zh: '我做了什么', en: 'WHAT I DID' },
    features: { zh: '功能亮点', en: 'FEATURES' },
    media: { zh: '演示资料', en: 'MEDIA' },
    videos: { zh: '视频', en: 'VIDEO' },
    pdfs: { zh: '文档', en: 'PDF' },
    images: { zh: '图片', en: 'IMAGES' },
    links: { zh: '链接', en: 'LINKS' },
    open: { zh: '打开 ↗', en: 'OPEN ↗' },
    preview: { zh: '预览', en: 'PREVIEW' },
    prev: { zh: '<< 上一个', en: '<< PREV' },
    next: { zh: '下一个任务 >>', en: 'NEXT QUEST >>' },
    role: { zh: '角色', en: 'ROLE' },
    time: { zh: '时间', en: 'TIMELINE' },
    team: { zh: '团队', en: 'TEAM' },
    stack: { zh: '技术栈', en: 'STACK' },
    sayHi: { zh: '打个招呼 >>', en: 'SAY HI >>' },
    skip: { zh: '跳过 >>', en: 'SKIP >>' },
    anyKey: { zh: '按任意键跳过', en: 'PRESS ANY KEY TO SKIP' },
    booting: { zh: '正在载入 ALICE.LI', en: 'BOOTING ALICE.LI' },
    loading: { zh: '加载技能中', en: 'LOADING SKILLS' },
    close: { zh: '关闭', en: 'CLOSE' },
    click: { zh: '▼ 点击继续', en: '▼ CLICK' },
    talk: { zh: '和 RJ 聊聊', en: 'Talk to RJ' },
    built: { zh: '© 2026 · 一个像素一个像素搭起来', en: '© 2026 · BUILT PIXEL BY PIXEL' },
    langLabel: { zh: '切换语言', en: 'Switch language' },
  };
  const u = (k) => esc(t(UI[k]));

  /* ------------------------------------------------------- chick sprites */
  function mountChick(el, px, state = 'idle', frames = PX.CHICK) {
    el.classList.add('chick');
    el.innerHTML = Object.entries(frames)
      .map(([k, map]) => `<span class="fr fr-${k}">${PX.sprite(map, px)}</span>`)
      .join('');
    el.dataset.state = state;
    el.dataset.seed = String(Math.floor(Math.random() * 32));
  }
  let tick = 0;
  setInterval(() => {
    tick++;
    for (const el of document.querySelectorAll('.chick')) {
      const st = el.dataset.state || 'idle';
      let f = 'idle';
      if (st === 'walk') f = tick % 2 ? 'walk' : 'idle';
      else if (st === 'talk') f = tick % 4 < 2 ? 'happy' : 'idle';
      else if (st === 'idle') {
        const ph = (tick + +el.dataset.seed) % 28;
        f = ph < 2 ? 'blink' : 'idle';
      } else f = st; // happy / bow / aim / shot
      if (el.dataset.frame !== f) el.dataset.frame = f;
    }
  }, 130);

  // favicon from the chick
  {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = 'data:image/svg+xml,' + encodeURIComponent(PX.sprite(PX.CHICK.idle, 4));
    document.head.appendChild(link);
  }

  /* --------------------------------------------------- pixel box helper */
  const pbox = (inner, { bc = '', fill = '', sh = '', cls = '', tag = 'div', attrs = '' } = {}) => {
    const style = [bc && `--bc:${bc}`, fill && `--fill:${fill}`, sh && `--sh:${sh}`].filter(Boolean).join(';');
    return `<${tag} class="px-s ${cls}" ${style ? `style="${style}"` : ''} ${attrs}><div class="px"><div class="px-i">${inner}</div></div></${tag}>`;
  };
  const chip = (txt, cls = '') => `<span class="chip ${cls}">${esc(txt)}</span>`;
  const coverHTML = (p, i = 0) =>
    p.cover ? `<img src="${esc(t(p.cover))}" alt="${T(p.title)}" loading="lazy">` : PX.scene(p.scene || 'dusk', 3 + i * 7);
  const filled = (m) => !!(m.url || m.src);

  function mediaCounts(p) {
    const c = { video: 0, pdf: 0, image: 0, link: 0 };
    (p.media || []).forEach((m) => filled(m) && c[m.type]++);
    const parts = [];
    if (c.video) parts.push(`▶ ${c.video}`);
    if (c.pdf) parts.push(`PDF ${c.pdf}`);
    if (c.image) parts.push(`IMG ${c.image}`);
    if (c.link) parts.push(`LINK ${c.link}`);
    return parts.length ? parts.join(' · ') : t(UI.soon);
  }

  /* ---------------------------------------------------------- wipe FX */
  const Wipe = (() => {
    const root = $('#wipe');
    const DUR = 420;
    function build() {
      const size = innerWidth < 700 ? 40 : 56;
      const cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
      root.style.gridTemplateColumns = `repeat(${cols},1fr)`;
      root.style.gridTemplateRows = `repeat(${rows},1fr)`;
      let html = '';
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const d = ((x / cols) * 0.6 + (y / rows) * 0.4) * 0.8 + Math.random() * 0.2;
          const r = Math.random();
          const c = r > 0.93 ? ' class="v"' : r > 0.86 ? ' class="d"' : '';
          html += `<i${c} style="--d:${d.toFixed(3)}"></i>`;
        }
      root.innerHTML = html;
    }
    async function cover() {
      build();
      root.classList.add('active');
      void root.offsetHeight;
      root.classList.add('on');
      await wait(DUR + 80);
    }
    function instantCover() {
      build();
      root.classList.add('active', 'instant', 'on');
      void root.offsetHeight;
      root.classList.remove('instant');
    }
    async function reveal() {
      root.classList.remove('on');
      await wait(DUR + 80);
      root.classList.remove('active');
      root.innerHTML = '';
    }
    return { cover, reveal, instantCover };
  })();

  /* ---------------------------------------------------------- modal */
  const Modal = {
    lastFocus: null,
    open(html, label) {
      const m = $('#modal');
      this.lastFocus = document.activeElement;
      m.innerHTML = `<div class="modal-bg" data-close></div>
        <div class="modal-box" role="dialog" aria-modal="true" aria-label="${esc(label)}">
          ${pbox(`<div class="modal-head"><span>${esc(label)}</span><button class="btn-ghost" data-close>✕ ${u('close')}</button></div><div class="modal-body">${html}</div>`, { bc: 'var(--priL)', fill: 'var(--box)', sh: 'var(--deep)' })}
        </div>`;
      m.classList.add('open');
      document.body.classList.add('noscroll');
      $$('[data-close]', m).forEach((b) => b.addEventListener('click', () => this.close()));
      $('button[data-close]', m)?.focus();
    },
    close() {
      const m = $('#modal');
      if (!m.classList.contains('open')) return;
      m.classList.remove('open');
      m.innerHTML = '';
      document.body.classList.remove('noscroll');
      this.lastFocus?.focus?.();
    },
  };
  document.addEventListener('keydown', (e) => e.key === 'Escape' && Modal.close());

  /* ---------------------------------------------------------- RJ dock */
  const Dock = {
    el: null,
    defaultText: '',
    init() {
      this.el = $('#rj-dock');
      this.el.innerHTML = `
        <div class="dock-bubble">${pbox('<p id="dock-text"></p>', { bc: 'var(--priL)', fill: 'var(--box)', sh: 'var(--deep)' })}</div>
        <button class="dock-btn" aria-label="${u('talk')}"><span class="dock-chick"></span></button>`;
      mountChick($('.dock-chick', this.el), 4);
      $('.dock-btn', this.el).addEventListener('click', () => this.el.classList.toggle('open'));
    },
    show(v) {
      this.el.classList.toggle('show', v);
      if (!v) this.el.classList.remove('open');
    },
    setDefault(text) {
      this.defaultText = text;
      $('#dock-text').textContent = text;
    },
    say(text, open = true) {
      $('#dock-text').textContent = text;
      if (open && this.el.classList.contains('show')) this.el.classList.add('open');
    },
    reset() {
      $('#dock-text').textContent = this.defaultText;
      this.el.classList.remove('open');
    },
  };

  /* ---------------------------------------------------------- guide */
  const Guide = {
    i: 0,
    done: false,
    skipped: false,
    timer: null,
    typing: false,
    get last() {
      return S.guide.lines.length - 1;
    },
    mount() {
      const box = $('#dlg');
      if (!box) return;
      box.addEventListener('click', (e) => {
        if (e.target.closest('[data-choice]')) return;
        this.advance();
      });
      box.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('[data-choice]')) {
          e.preventDefault();
          this.advance();
        }
      });
      $$('[data-choice]', box).forEach((b) =>
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          this.choose(b.dataset.choice);
        })
      );
      if (document.body.classList.contains('entered')) this.show(true);
    },
    show(instant) {
      const el = $('#dlg-text');
      if (!el) return;
      clearInterval(this.timer);
      const chick = $('#guide-chick');
      const text = this.skipped ? t(S.guide.skipLine) : t(S.guide.lines[this.i]);
      const end = () => {
        this.typing = false;
        el.textContent = text;
        if (chick) chick.dataset.state = 'idle';
        const showChoices = !this.skipped && this.i === this.last;
        $('#dlg-choices').hidden = !showChoices;
        $('#dlg-next').hidden = showChoices || this.skipped;
        if (showChoices) this.done = true;
      };
      $('#dlg-choices').hidden = true;
      if (instant || REDUCED) return end();
      this.typing = true;
      if (chick) chick.dataset.state = 'talk';
      const chars = [...text];
      let n = 0;
      el.textContent = '';
      this.timer = setInterval(() => {
        n += 1;
        el.textContent = chars.slice(0, n).join('');
        if (n >= chars.length) {
          clearInterval(this.timer);
          end();
        }
      }, lang === 'zh' ? 42 : 24);
      this._end = end;
    },
    advance() {
      if (this.typing) {
        clearInterval(this.timer);
        this._end?.();
        return;
      }
      if (!this.skipped && this.i < this.last) {
        this.i++;
        this.show(false);
      }
    },
    choose(id) {
      if (id === 'works') scrollToId('sec-works');
      else if (id === 'about') scrollToId('sec-about');
      else {
        this.skipped = true;
        this.show(false);
        Dock.show(true);
      }
    },
  };

  /* ---------------------------------------------------------- topbar / footer */
  function renderTopbar() {
    $('#topbar').innerHTML = `
      <div class="container bar">
        <a class="logo" href="#/" aria-label="${esc(S.profile.logo)} home"><span class="logo-chick"></span><span>${esc(S.profile.logo)}</span></a>
        <nav class="nav" aria-label="Main">
          <button data-scroll="sec-works">${u('works')}</button>
          <button data-scroll="sec-about">${u('about')}</button>
          <button data-scroll="sec-contact">${u('contact')}</button>
        </nav>
        <div class="actions">
          <div class="lang" role="group" aria-label="${u('langLabel')}">
            <button data-lang="zh" aria-pressed="${lang === 'zh'}" lang="zh-CN">中</button>
            <button data-lang="en" aria-pressed="${lang === 'en'}" lang="en">EN</button>
          </div>
          <a class="btn-gold" href="${esc(t(S.profile.resume))}" target="_blank" rel="noopener">${u('resume')}</a>
        </div>
      </div>`;
    mountChick($('.logo-chick'), 2);
    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
    $$('#topbar [data-scroll]').forEach((b) => b.addEventListener('click', () => scrollToId(b.dataset.scroll)));
  }

  function renderFooter() {
    const socials = S.profile.socials
      .filter((s) => s.url)
      .map((s) => `<a class="chip chip-btn" href="${esc(s.url)}" target="_blank" rel="noopener">${T(s.label)}</a>`)
      .join('');
    $('#footer').innerHTML = `
      <div class="container foot" id="sec-contact">
        <div>
          <div class="pix gold small">${u('sayHi')}</div>
          <a class="mail" href="mailto:${esc(S.profile.email)}">${esc(S.profile.email)}</a>
        </div>
        <div class="socials">${socials}</div>
        <div class="mono muted tiny">${u('built')}</div>
      </div>`;
  }

  /* ---------------------------------------------------------- home */
  function renderHome() {
    document.title = `${S.profile.logo} · AI Builder Portfolio`;
    const p = S.profile;
    const letters = [...p.name]
      .map((ch, i) => `<span style="--i:${i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`)
      .join('');
    const stats = p.stats
      .map((s) => pbox(`<b class="pix gold">${esc(s.value)}</b><span class="mono muted tiny">${T(s.label)}</span>`, { cls: 'stat' }))
      .join('');
    const choices = S.guide.choices
      .map((c) => `<button data-choice="${esc(c.id)}"><b class="pix"></b>${T(c.label)}</button>`)
      .join('');
    const tail = `<svg class="tail" width="24" height="24" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="6" y="0" width="2" height="8" fill="#C4B5FD"/><rect x="4" y="2" width="2" height="6" fill="#C4B5FD"/><rect x="2" y="4" width="2" height="4" fill="#C4B5FD"/><rect x="0" y="6" width="2" height="2" fill="#C4B5FD"/><rect x="6" y="2" width="2" height="5" fill="#0B0818"/><rect x="4" y="4" width="2" height="3" fill="#0B0818"/></svg>`;

    const cats = S.categories
      .map((c, i) => {
        const n = c.id === 'all' ? S.projects.length : S.projects.filter((x) => x.cat === c.id).length;
        return `<button class="chip chip-btn${i === 0 ? ' active' : ''}" data-filter="${esc(c.id)}" aria-pressed="${i === 0}">${T(c.label)} ${n}</button>`;
      })
      .join('');

    const cards = S.projects
      .map((pr, i) => {
        const feat = pr.featured;
        const inner = `
          <div class="thumb">${coverHTML(pr, i)}${feat ? `<span class="badge pix">★ ${u('featured')}</span>` : `<span class="img-tag mono">${pr.cover ? 'IMG' : 'IMG · TBD'}</span>`}</div>
          <div class="card-b">
            <div class="mono meta">NO.${esc(pr.no)} · ${esc(pr.year)}${feat ? ` · ${u('featured')}` : ''}</div>
            <h3>${T(pr.title)}</h3>
            <p>${TH(pr.tagline)}</p>
            <div class="tags">${pr.tags.map((x) => chip(x)).join('')}</div>
            <div class="card-f"><span class="pix gold">${feat ? u('enterCase') : u('enter')}</span><span class="mono muted tiny">${esc(mediaCounts(pr))}</span></div>
          </div>`;
        return pbox(inner, {
          tag: 'a',
          cls: `card reveal${feat ? ' card--feat' : ''}`,
          bc: feat ? 'var(--pri)' : '',
          sh: feat ? 'var(--deep)' : '',
          attrs: `href="#/work/${esc(pr.id)}" data-id="${esc(pr.id)}" data-cat="${esc(pr.cat)}" style="--i:${i}"`,
        });
      })
      .join('');

    // skill tree: every node shown as "lit", nodes light up one by one when revealed
    let lit = 0;
    const skills = (S.skillTree || [])
      .map(
        (b) => `<div class="st-br">
          <div class="st-h"><span class="ic">${PX.icon(b.icon, 2)}</span><b class="pix">${T(b.name)}</b><em class="pix">★ ${b.nodes.length}</em></div>
          <div class="st-nodes">${b.nodes.map((n) => `<span class="st-n" style="--d:${lit++}"><i></i>${T(n)}</span>`).join('')}</div>
        </div>`
      )
      .join('');
    const exp = S.experience
      .map(
        (e) => `<li><i></i><div><div class="mono gold tiny">${T(e.time)}</div><div class="exp-t">${T(e.title)}</div><div class="muted small">${T(e.org)}</div>${
          e.desc?.length ? `<ul class="exp-d">${e.desc.map((d) => `<li>${TH(d)}</li>`).join('')}</ul>` : ''
        }</div></li>`
      )
      .join('');

    $('#app').innerHTML = `
      <section class="hero container">
        <div class="hero-top">
          <div class="status mono"><i></i>${T(p.status)}</div>
          <h1 class="title pix" aria-label="${esc(p.name)}">${letters}</h1>
        </div>
        <div class="hero-l">
          <p class="role">${T(p.role)}</p>
          <p class="tagline">${T(p.tagline)}</p>
          <div class="stats">${stats}</div>
        </div>
        <div class="guide" id="guide">
          <div class="guide-sprite"><span id="guide-chick"></span><i class="ground"></i></div>
          ${tail}
          ${pbox(
            `<div class="dlg-name"><b class="pix gold">${esc(S.guide.name)}</b><span class="mono muted tiny">// ${T(S.guide.role)}</span></div>
             <p class="dlg-text" id="dlg-text" aria-live="polite"></p>
             <div class="dlg-choices" id="dlg-choices" hidden>${choices}</div>
             <div class="dlg-next mono" id="dlg-next">${u('click')}</div>`,
            { cls: 'dialog', bc: 'var(--priL)', fill: 'var(--box)', sh: 'var(--deep)', attrs: 'id="dlg" tabindex="0"' }
          )}
        </div>
      </section>

      <section class="board container" id="sec-works">
        <div class="sec-head">
          <div><div class="pix label">// 01 &nbsp;${u('boardLabel')}</div><h2>${u('boardTitle')}</h2></div>
          <div class="filters" role="group">${cats}</div>
        </div>
        <div class="grid">${cards}</div>
      </section>

      <section class="profile container" id="sec-about">
        <div class="sec-head"><div><div class="pix label">// 02 &nbsp;${u('profileLabel')}</div><h2>${u('profileTitle')}</h2></div></div>
        <div class="profile-grid">
          ${pbox(`<h3 class="pix panel-t">${u('aboutMe')}</h3><p class="about-t">${TH(S.about.text)}</p>${S.about.availability ? `<div class="avail mono"><i></i>${T(S.about.availability)}</div>` : ''}<div class="tags">${S.about.keywords.map((k) => chip(k)).join('')}</div>`, { cls: 'panel panel-about reveal' })}
          ${pbox(`<h3 class="pix panel-t">${u('skillTree')} <span class="muted tiny">· ${u('allLit')}</span></h3><div class="stree">${skills}</div>`, { cls: 'panel panel-skill reveal' })}
          ${pbox(`<h3 class="pix panel-t">${u('expLog')}</h3><ul class="exp">${exp}</ul>`, { cls: 'panel panel-exp reveal' })}
        </div>
      </section>`;

    mountChick($('#guide-chick'), 8);
    Guide.mount();
    Dock.setDefault(t(S.guide.dockHome));

    // filters
    $$('[data-filter]').forEach((b) =>
      b.addEventListener('click', () => {
        $$('[data-filter]').forEach((x) => {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        });
        const f = b.dataset.filter;
        $$('.card').forEach((c) => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
      })
    );
    // RJ comments on hovered card
    $$('.card').forEach((c) => {
      const pr = S.projects.find((x) => x.id === c.dataset.id);
      const hint = t(S.guide.cardHint).replace('{title}', t(pr.title));
      c.addEventListener('mouseenter', () => Dock.say(hint));
      c.addEventListener('focus', () => Dock.say(hint));
      c.addEventListener('mouseleave', () => Dock.reset());
      c.addEventListener('blur', () => Dock.reset());
    });

    // dock visible when the guide is off-screen
    const g = $('#guide');
    const io = new IntersectionObserver(([e]) => Dock.show(!e.isIntersecting || Guide.skipped), { threshold: 0.15 });
    io.observe(g);
    cleanups.push(() => io.disconnect());
    observeReveals();
  }

  /* ---------------------------------------------------------- detail */
  function embedFor(url, title, poster) {
    let m;
    if ((m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/)))
      return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?cc_load_policy=0&rel=0${poster === 'autoplay' ? '&autoplay=1' : ''}" title="${esc(title)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    if ((m = url.match(/bilibili\.com\/video\/(BV\w+)/)))
      return `<iframe src="https://player.bilibili.com/player.html?bvid=${m[1]}&autoplay=0" title="${esc(title)}" allowfullscreen loading="lazy"></iframe>`;
    if (/\.(mp4|webm|mov)(\?|#|$)/i.test(url)) return `<video src="${esc(url)}"${poster ? ` poster="${esc(poster)}"` : ''} controls preload="metadata" playsinline></video>`;
    return null;
  }
  const host = (url) => {
    try {
      return new URL(url, location.href).host || url;
    } catch {
      return url;
    }
  };

  function mediaHTML(p, pi) {
    const g = { video: [], pdf: [], image: [], link: [] };
    (p.media || []).forEach((m) => g[m.type] && g[m.type].push(m));
    const soonTag = `<span class="soon pix">${u('soon')}</span>`;
    let out = '';

    if (g.video.length) {
      out += `<h4 class="m-h pix">${u('videos')}</h4><div class="m-videos">${g.video
        .map((m, i) => {
          const title = t(m.title);
          const url = t(m.url); // { zh, en } → video switches with the language
          const emb = url && embedFor(url, title, t(m.poster));
          if (url && !emb)
            return pbox(`<a class="m-card" href="${esc(url)}" target="_blank" rel="noopener"><span class="ic">${PX.icon('play')}</span><span><b>${esc(title)}</b><span class="mono muted tiny">${esc(host(url))} ↗</span></span></a>`);
          return pbox(
            `<div class="ratio${emb ? '' : ' is-soon'}">${emb || PX.scene(p.scene, 40 + pi * 5 + i) + `<span class="play-ic">${PX.icon('play', 6)}</span>` + soonTag}</div><div class="cap mono">${esc(title)}</div>`,
            { cls: 'm-video' }
          );
        })
        .join('')}</div>`;
    }
    if (g.pdf.length) {
      out += `<h4 class="m-h pix">${u('pdfs')}</h4><div class="m-cards">${g.pdf
        .map((m) => {
          const title = t(m.title);
          const act = m.url
            ? `<div class="m-act"><a class="btn-ghost" href="${esc(m.url)}" target="_blank" rel="noopener">${u('open')}</a><button class="btn-ghost" data-pdf="${esc(m.url)}" data-cap="${esc(title)}">${u('preview')}</button></div>`
            : soonTag;
          return pbox(`<div class="m-card"><span class="ic">${PX.icon('doc')}</span><span><b>${esc(title)}</b>${act}</span></div>`);
        })
        .join('')}</div>`;
    }
    if (g.image.length) {
      out += `<h4 class="m-h pix">${u('images')}</h4><div class="m-images">${g.image
        .map((m, i) => {
          const title = t(m.title);
          const src = t(m.src);
          const body = src
            ? `<button class="m-img" data-img="${esc(src)}" data-cap="${esc(title)}"><img src="${esc(src)}" alt="${esc(title)}" loading="lazy"></button>`
            : `<div class="m-img is-soon">${PX.scene(['blocks', 'graph', 'city', 'dusk'][i % 4], 60 + pi * 3 + i)}${soonTag}</div>`;
          return pbox(`${body}<div class="cap mono">${esc(title)}</div>`);
        })
        .join('')}</div>`;
    }
    if (g.link.length) {
      out += `<h4 class="m-h pix">${u('links')}</h4><div class="m-cards">${g.link
        .map((m) => {
          const title = t(m.title);
          return m.url
            ? pbox(`<a class="m-card" href="${esc(m.url)}" target="_blank" rel="noopener"><span class="ic">${PX.icon('link')}</span><span><b>${esc(title)}</b><span class="mono muted tiny">${esc(host(m.url))} ↗</span></span></a>`)
            : pbox(`<div class="m-card"><span class="ic">${PX.icon('link')}</span><span><b>${esc(title)}</b>${soonTag}</span></div>`);
        })
        .join('')}</div>`;
    }
    return out;
  }

  function renderDetail(id) {
    const idx = S.projects.findIndex((x) => x.id === id);
    if (idx < 0) {
      location.replace('#/');
      return;
    }
    const p = S.projects[idx];
    const prev = S.projects[(idx - 1 + S.projects.length) % S.projects.length];
    const next = S.projects[(idx + 1) % S.projects.length];
    document.title = `${t(p.title)} · ${S.profile.logo}`;

    // project intro: two-sentence summary + one compact row of facts
    const factRow = ['role', 'time', 'team', 'stack']
      .filter((k) => p.facts?.[k])
      .map((k) => `<div class="fact-i fact-${k}"><span class="pix muted tiny">${u(k)}</span><b>${T(p.facts[k])}</b></div>`)
      .join('');
    const intro = pbox(
      `<div class="pix label">// ${u('overview')}</div>
       ${p.summary ? `<p class="d-sum">${TH(p.summary)}</p>` : ''}
       ${factRow ? `<div class="fact-row">${factRow}</div>` : ''}
       ${p.kpis?.length ? `<div class="kpi-row">${p.kpis.map((k) => `<div class="kpi"><b class="pix">${esc(k.v)}</b><span>${T(k.l)}</span></div>`).join('')}</div>` : ''}`,
      { cls: 'd-intro' }
    );
    const cardsOf = (list) =>
      (list || [])
        .map((f) => pbox(`<span class="ic">${PX.icon(f.icon)}</span><h4>${T(f.title)}</h4><p>${TH(f.desc)}</p>`, { cls: 'feat reveal' }))
        .join('');
    // "what I did" as a tree: role → branches → action + gold-marked result
    const treeHTML = (tr) => `
      <div class="tree">
        <div class="tree-root"><span class="ic">${PX.icon('star', 2)}</span>${T(tr.root)}</div>
        <div class="tree-cols">
          ${tr.branches
            .map(
              (b) => `<div class="tree-col">
                <div class="tree-branch pix">${T(b.title)}</div>
                <ul class="tree-items">
                  ${b.items
                    .map(
                      (it) => `<li class="t-item reveal">
                        <h4>${T(it.title)}</h4>
                        <p>${TH(it.action)}</p>
                        ${it.result ? `<div class="t-result"><span class="ic">${PX.icon('trophy', 2)}</span><span>${TH(it.result)}</span></div>` : ''}
                      </li>`
                    )
                    .join('')}
                </ul>
              </div>`
            )
            .join('')}
        </div>
      </div>`;
    // "what I did" as a user journey, shown in parallel: AI foundation row → stage strip → feature-card grid (lead card spans rows)
    const resultHTML = (it) => (it.result ? `<div class="t-result"><span class="ic">${PX.icon('trophy', 2)}</span><span>${TH(it.result)}</span></div>` : '');
    const jCard = (it, s) => {
      const imgs = (it.imgs || []).filter((m) => t(m.src));
      const thumbs = imgs.length
        ? `<div class="jr-thumbs${it.portrait ? ' portrait' : ''}">${imgs
            .map((m) => `<button class="jr-thumb" data-img="${esc(t(m.src))}" data-cap="${T(m.cap)}" title="${T(m.cap)}"><img src="${esc(t(m.src))}" alt="${T(m.cap)}" loading="lazy"><span class="mono">${T(m.cap)}</span></button>`)
            .join('')}</div>`
        : '';
      return `<li class="jr-item reveal${s?.lead ? ' jr-lead' : ''}">
        ${s ? `<div class="jr-tag pix"><b>${esc(s.no)}</b> ${T(s.title)}</div>` : ''}
        ${thumbs}<h4>${T(it.title)}</h4><p>${TH(it.action)}</p>${resultHTML(it)}</li>`;
    };
    const journeyHTML = (j) => {
      const flow = j.stages.filter((s) => !s.lead);
      const lead = j.stages.filter((s) => s.lead);
      const cards = [...lead, ...flow].flatMap((s) => s.items.map((it) => jCard(it, s))).join('');
      return `
      <div class="jr">
        <div class="tree-root"><span class="ic">${PX.icon('star', 2)}</span>${T(j.root)}</div>
        ${j.base ? `<div class="jr-block jr-base">
          <div class="jr-h pix">${T(j.base.title)}</div>
          <ul class="jr-base-items">${j.base.items.map((it) => `<li class="jr-card reveal"><h4>${T(it.title)}</h4><p>${TH(it.action)}</p>${resultHTML(it)}</li>`).join('')}</ul>
        </div>` : ''}
        <div class="jr-block">
          <div class="jr-h pix">${T(j.flowTitle)}</div>
          <div class="jr-strip">
            ${lead.map((s) => `<span class="jr-step is-lead pix"><b>${esc(s.no)}</b>${T(s.title)}</span>`).join('')}
            ${flow.map((s, i) => `${i ? '<i class="jr-arrow pix">›</i>' : ''}<span class="jr-step pix"><b>${esc(s.no)}</b>${T(s.title)}</span>`).join('')}
          </div>
          <ul class="jr-grid">${cards}</ul>
        </div>
      </div>`;
    };
    // generic "what I did": sections of kind arch (diagram) / cards (with screenshots) / mini (teal, no images)
    const archHTML = (sec) => `<div class="arch">${sec.rows
      .map(
        (r, i) => `${i ? `<div class="arch-down pix">▼${r.via ? ` ${esc(r.via)}` : ''}</div>` : ''}
        <div class="arch-row${r.flow ? ' is-flow' : ''}"><span class="arch-label pix">${T(r.label)}</span>
          <div class="arch-nodes">${r.nodes
            .map((n, j) => `${r.flow && j ? '<i class="arch-arr pix">›</i>' : ''}<div class="arch-node${n.hl ? ' hl' : ''}${n.warn ? ' warn' : ''}"><b>${T(n.t)}</b>${n.s ? `<span>${TH(n.s)}</span>` : ''}</div>`)
            .join('')}</div></div>`
      )
      .join('')}</div>`;
    // three-tier architecture: client | on-device | cloud, with labelled data-flow connectors between columns
    const tiersHTML = (sec) => {
      const col = (c) => `<div class="tier tier-${esc(c.key)}">
          <div class="tier-h"><span class="pix">${esc(c.no)}</span><b>${T(c.title)}</b>${c.sub ? `<em>${TH(c.sub)}</em>` : ''}</div>
          <ul>${c.nodes.map((n) => `<li class="tier-n${n.hl ? ' hl' : ''}"><b>${T(n.t)}</b>${n.s ? `<span>${TH(n.s)}</span>` : ''}</li>`).join('')}</ul>
        </div>`;
      const link = (l) => `<div class="tier-link is-${esc(l.kind)}">
          <span class="tl-fwd"><i class="pix">›</i><em class="mono">${T(l.fwd)}</em></span>
          ${l.back ? `<span class="tl-back"><i class="pix">‹</i><em class="mono">${T(l.back)}</em></span>` : ''}
        </div>`;
      const [a, b, c] = sec.cols;
      return `<div class="tiers">
        ${sec.note ? `<p class="tiers-note mono">${TH(sec.note)}</p>` : ''}
        <div class="tiers-grid">${col(a)}${link(sec.links[0])}${col(b)}${link(sec.links[1])}${col(c)}</div>
        ${sec.foot ? `<p class="tiers-foot">${TH(sec.foot)}</p>` : ''}
        <div class="tiers-legend mono">${sec.legend.map((l) => `<span class="lg-${esc(l.k)}"><i></i>${T(l.t)}</span>`).join('')}</div>
      </div>`;
    };
    // "coming soon" window: pixel scene + badge
    const soonWin = (label, soon, hint) => `<div class="live-win is-soon">
        <div class="live-bar mono"><i></i><i></i><i></i><span>${T(label)}</span></div>
        <div class="ratio">${PX.scene('dusk', 77)}<div class="live-soon"><span class="live-rec pix"><i></i>REC</span><b class="pix">${T(soon)}</b>${hint ? `<span class="mono">${T(hint)}</span>` : ''}</div></div>
      </div>`;
    // headline feature: latency stat, senses pipeline, engineering fixes (+ optional demo window)
    const liveHTML = (sec) => {
      const stat = `<div class="live-stat">
          <span class="mono">${T(sec.stat.l)}</span>
          <div><s class="pix">${esc(sec.stat.from)}</s><i class="pix">›</i><b class="pix">${esc(sec.stat.to)}</b></div>
          <em>${TH(sec.stat.note)}</em>
        </div>`;
      const senses = `<ul class="live-senses">${sec.senses.map((s) => `<li><span class="ic">${PX.icon(s.icon, 2)}</span><div><b>${T(s.t)}</b><span>${TH(s.s)}</span></div></li>`).join('')}</ul>`;
      const fixes = `<div class="live-fix"><div class="pix">${T(sec.fixes.title)}</div><ol>${sec.fixes.items.map((f) => `<li><b>${T(f.t)}</b><span>${TH(f.s)}</span></li>`).join('')}</ol></div>`;
      const lead = sec.lead ? `<p class="live-lead">${TH(sec.lead)}</p>` : '';
      if (!sec.demo) return `<div class="live no-demo"><div class="live-l">${lead}${stat}</div><div class="live-r">${fixes}</div>${senses}</div>`;
      const d = sec.demo;
      const url = t(d.url);
      const emb = url ? embedFor(url, t(d.label), t(d.poster)) : '';
      return `<div class="live">
        <div class="live-l">${emb ? `<div class="live-win"><div class="live-bar mono"><i></i><i></i><i></i><span>${T(d.label)}</span></div><div class="ratio">${emb}</div></div>` : soonWin(d.label, d.soon, d.hint)}${stat}</div>
        <div class="live-r">${lead}${senses}${fixes}</div>
      </div>`;
    };
    // version roadmap: road strip left → right, then one column per version with text + media
    const roadMedia = (m) => {
      if (!m) return '';
      if (m.type === 'soon') return soonWin(m.label, m.soon, m.hint);
      if (m.type === 'video') {
        const url = t(m.url);
        const emb = url ? embedFor(url, t(m.label), t(m.poster)) : '';
        const tag = m.soonTag ? `<b class="live-tag pix"><i></i>${T(m.soonTag)}</b>` : '';
        return emb ? `<div class="live-win${tag ? ' has-tag' : ''}"><div class="live-bar mono"><i></i><i></i><i></i><span>${T(m.label)}</span>${tag}</div><div class="ratio">${emb}</div></div>` : soonWin(m.label, UI.soon, '');
      }
      const imgs = (m.imgs || []).filter((x) => t(x.src));
      return `<div class="road-imgs">${imgs.map((x) => `<button class="jr-thumb" data-img="${esc(t(x.src))}" data-cap="${T(x.cap)}" title="${T(x.cap)}"><img src="${esc(t(x.src))}" alt="${T(x.cap)}" loading="lazy"><span class="mono">${T(x.cap)}</span></button>`).join('')}</div>`;
    };
    const roadmapHTML = (sec) => `<div class="road">
        <ol class="road-strip">${sec.stages.map((s) => `<li class="road-stop is-${esc(s.status)}"><span class="road-dot pix">${esc(s.v)}</span><b>${T(s.name)}</b>${s.status === 'soon' ? `<em class="mono">${u('soonLaunch')}</em>` : s.date ? `<em class="mono">${T(s.date)}</em>` : ''}</li>`).join('')}</ol>
        <div class="road-cols">${sec.stages.map((s) => `<div class="road-col is-${esc(s.status)}">
            <div class="road-h"><span class="pix">${esc(s.v)}</span><b>${T(s.name)}</b></div>
            ${roadMedia(s.media)}
            <p>${TH(s.desc)}</p>
            ${s.points?.length ? `<ul>${s.points.map((x) => `<li>${TH(x)}</li>`).join('')}</ul>` : ''}
          </div>`).join('')}</div>
      </div>`;
    // agent graph: entry → decision rail → two lanes (generate / scoring) → learning loop → shared layer
    const agentsHTML = (sec) => {
      const tag = (g) => `<span class="ag-tag is-${esc(g.k)}">${T(g.t)}</span>`;
      const node = (n, col) => `<div class="ag-node${n.user ? ' is-user' : ''}" style="grid-column:${col}">
          <div class="ag-nh"><span class="ic">${PX.icon(n.icon, 2)}</span><b>${T(n.t)}</b></div>
          ${n.id ? `<code class="mono">${esc(n.id)}</code>` : ''}
          <p>${TH(n.s)}</p>
          ${n.tags?.length ? `<div class="ag-tags">${n.tags.map(tag).join('')}</div>` : ''}
        </div>`;
      const arrow = (label, col) => `<div class="ag-a" style="grid-column:${col}">${label ? `<em class="mono">${T(label)}</em>` : ''}<i></i></div>`;
      const r = sec.router;
      const n = sec.lanes.length;
      const lanes = sec.lanes
        .map((l, li) => {
          const last = li === n - 1;
          const lastCol = 2 * l.nodes.length;
          const cells = l.nodes.map((x, i) => node(x, 2 + 2 * i) + (i < l.nodes.length - 1 ? arrow(l.links?.[i], 3 + 2 * i) : '')).join('');
          const end = l.end ? `${arrow('', lastCol + 1)}<div class="ag-end" style="grid-column:${lastCol + 2}"><span class="ic">${PX.icon(l.end.icon, 2)}</span><b class="pix">${T(l.end.t)}</b></div>` : '';
          return `
            <div class="ag-r ag-lane-h"><i class="ag-x rail"></i><div class="ag-lt" style="grid-column:2/-1"><span class="ag-no">${esc(l.no)}</span><b class="pix">${T(l.label)}</b></div></div>
            <div class="ag-r ag-lane"><div class="ag-x rail branch${last ? ' is-last' : ''}"><span class="pix">${T(l.branch)}</span><i class="hd"></i></div>${cells}${end}</div>
            ${l.exit ? `<div class="ag-r ag-exit"><div class="ag-x rail in"><i class="hd"></i></div><div class="ag-x ag-hl" style="grid-column:2/${lastCol}"></div><div class="ag-x ag-corner" style="grid-column:${lastCol}"></div><p class="ag-note is-back" style="grid-column:2/${lastCol}"><i class="pix">↩</i>${TH(l.exit)}</p></div>` : ''}
            ${l.loop ? `<div class="ag-r ag-loop"><i class="ag-x lp-a" style="grid-column:2"></i><i class="ag-x lp-b" style="grid-column:3"></i><i class="ag-x lp-c" style="grid-column:4"></i><p class="ag-note is-back" style="grid-column:5/-1"><i class="pix">↺</i>${TH(l.loop)}</p></div>` : ''}`;
        })
        .join('');
      const c = sec.cycle;
      const cyc = c ? `<div class="ag-block"><div class="ag-bh pix">${T(c.title)}</div>
          <div class="ag-cyc">${c.nodes.map((x, i) => `${i ? `<div class="ag-a"><em class="mono">${T(c.links[i - 1])}</em><i></i></div>` : ''}<div class="ag-cn${i === 1 ? ' is-hub' : ''}"><span class="ic">${PX.icon(x.icon, 2)}</span><div><b>${T(x.t)}</b>${x.s ? `<span>${TH(x.s)}</span>` : ''}</div></div>`).join('')}</div>
          ${c.back ? `<div class="ag-cback"><span class="mono">${TH(c.back)}</span></div>` : ''}
        </div>` : '';
      const b = sec.base;
      const base = b ? `<div class="ag-block"><div class="ag-bh pix">${T(b.title)}</div><div class="ag-base">${b.items
        .map((x) => `<div class="ag-b is-${esc(x.key)}"><div class="ag-nh"><span class="ic">${PX.icon(x.icon, 2)}</span><b>${T(x.t)}</b></div><ul>${x.s.map((y) => `<li>${TH(y)}</li>`).join('')}</ul></div>`)
        .join('')}</div></div>` : '';
      return `<div class="agents">
        <div class="ag-graph">
          <div class="ag-r ag-start"><div class="ag-x-keep ag-go"><span class="pix">▶ ${T(r.start)}</span></div><p class="mono ag-sn" style="grid-column:2/-1">${T(r.startNote)}</p></div>
          <div class="ag-r ag-q"><div class="ag-x-keep ag-dia"><i></i><span class="pix">?</span></div><div class="ag-qt" style="grid-column:2/-1"><b>${T(r.q)}</b><span class="mono">${sec.lanes.map((l) => `${T(l.branch)} → ${esc(l.no)} ${T(l.label)}`).join('　·　')}</span></div></div>
          ${lanes}
        </div>
        ${cyc}${base}
        ${sec.foot ? `<p class="tiers-foot">${TH(sec.foot)}</p>` : ''}
        <div class="tiers-legend ag-legend mono">${sec.legend.map((l) => `<span class="lg-${esc(l.k)}"><i></i>${T(l.t)}</span>`).join('')}</div>
      </div>`;
    };
    // live examiner loop: entry / exit above, numbered steps with labelled arrows, loop-back below; parallel vision loop
    const loopflowHTML = (sec) => {
      const arrow = (label) => `<div class="ag-a">${label ? `<em class="mono">${T(label)}</em>` : ''}<i></i></div>`;
      const step = (x) => `<div class="lf-n is-${esc(x.where.k)}">
          ${x.inTag ? `<span class="lf-in mono"><i>↩</i>${T(x.inTag)}</span>` : ''}
          <div class="lf-nh"><span class="lf-no pix">${esc(x.no)}</span><b>${T(x.t)}</b></div>
          <span class="lf-where mono">${T(x.where.t)}</span>
          <p>${TH(x.s)}</p>
          <code class="mono">${T(x.tech)}</code>
          ${x.time ? `<span class="lf-time pix">${T(x.time)}</span>` : ''}
        </div>`;
      const row = (steps, links) => steps.map((x, i) => (i ? arrow(links?.[i - 1]) : '') + step(x)).join('');
      const m = sec.main;
      const p = sec.par;
      const kv = (r) => `<dt class="mono${r.cloud ? ' is-cloud' : ''}">${T(r.k)}</dt><dd>${TH(r.v)}</dd>`;
      return `<div class="agents lf">
        <div class="ag-bh pix">${T(m.title)}</div>
        <div class="lf-top"><div class="lf-go"><span class="pix">▶ ${T(m.start)}</span><em class="mono">${T(m.startNote)}</em></div><div class="lf-stop"><em class="mono">${T(m.endNote)}</em><span class="pix">■ ${T(m.end)}</span></div></div>
        <div class="lf-row n${m.steps.length}">${row(m.steps, m.links)}</div>
        <div class="lf-back n${m.steps.length}"><span class="mono">${TH(m.back)}</span></div>
        <div class="lf-side">${sec.side.map((c) => `<div class="ag-b is-${esc(c.key)}"><div class="ag-nh"><span class="ic">${PX.icon(c.icon, 2)}</span><b>${T(c.t)}</b></div><dl>${c.rows.map(kv).join('')}</dl></div>`).join('')}</div>
        ${p ? `<div class="ag-block"><div class="ag-bh pix">${T(p.title)}</div>
          <div class="lf-row n${p.steps.length} has-out">${row(p.steps, p.links)}${arrow('')}<div class="lf-out"><i class="pix">↑</i><span>${T(p.out)}</span></div></div>
          <div class="lf-back n${p.steps.length} has-out is-par"><span class="mono">${TH(p.back)}</span></div>
        </div>` : ''}
        ${sec.foot ? `<p class="tiers-foot">${TH(sec.foot)}</p>` : ''}
        <div class="tiers-legend ag-legend mono">${sec.legend.map((l) => `<span class="lg-${esc(l.k)}"><i></i>${T(l.t)}</span>`).join('')}</div>
      </div>`;
    };
    // reserved windows: images / files that will be uploaded later
    const slotsHTML = (slots) => `<div class="slots cols-${Math.min(slots.length, 3)}">${slots
      .map((s) => {
        const src = t(s.src);
        if (s.type === 'img')
          return src
            ? `<button class="slot slot-img" data-img="${esc(src)}" data-cap="${T(s.title)}"><img src="${esc(src)}" alt="${T(s.title)}" loading="lazy"><span class="mono">${T(s.title)}</span></button>`
            : `<div class="slot slot-img is-soon"><span class="ic">${PX.icon('img', 4)}</span><b>${T(s.title)}</b>${s.desc ? `<span>${TH(s.desc)}</span>` : ''}<em class="pix">${u('soon')}</em></div>`;
        return `${src ? `<a class="slot slot-file" href="${esc(src)}" target="_blank" rel="noopener">` : '<div class="slot slot-file is-soon">'}
            <span class="ic">${PX.icon('doc', 3)}</span><div><b>${T(s.title)}</b>${s.desc ? `<span>${TH(s.desc)}</span>` : ''}</div>
            <em class="pix">${src ? u('open') : u('soon')}</em>${src ? '</a>' : '</div>'}`;
      })
      .join('')}</div>`;
    const didHTML = (d) => `
      <div class="jr">
        <div class="tree-root"><span class="ic">${PX.icon('star', 2)}</span>${T(d.root)}</div>
        ${d.sections.length > 3 ? `<nav class="did-nav" aria-label="Contents"><span class="pix">${u('contents')}</span>${d.sections.map((sec, i) => `<button data-target="ds-${i}" class="mono">${String(i + 1).padStart(2, '0')} ${T(sec.nav || sec.title)}</button>`).join('')}</nav>` : ''}
        ${d.sections
          .map(
            (sec, i) => `<div class="jr-block${sec.kind === 'mini' ? ' jr-base' : ''}" id="ds-${i}">
              <div class="jr-h pix">${T(sec.title)}${sec.badge ? `<span class="sec-badge mono">${T(sec.badge)}</span>` : ''}</div>
              ${sec.lead && sec.kind !== 'live' ? `<p class="sec-lead">${TH(sec.lead)}</p>` : ''}
              ${sec.setup ? `<div class="sec-setup"><div class="pix">${T(sec.setup.title)}</div><dl>${sec.setup.rows.map((r) => `<dt class="mono">${T(r.k)}</dt><dd>${TH(r.v)}</dd>`).join('')}</dl></div>` : ''}
              ${sec.kind === 'arch'
                ? archHTML(sec)
                : sec.kind === 'tiers'
                ? tiersHTML(sec)
                : sec.kind === 'live'
                ? liveHTML(sec)
                : sec.kind === 'roadmap'
                ? roadmapHTML(sec)
                : sec.kind === 'agents'
                ? agentsHTML(sec)
                : sec.kind === 'loopflow'
                ? loopflowHTML(sec)
                : sec.kind === 'slots'
                ? ''
                : sec.kind === 'mini'
                ? `<ul class="jr-base-items cols-${sec.cols || 3}">${sec.items
                    .map((it) => `<li class="jr-card reveal">${it.big ? `<div class="jr-big"><b class="pix">${esc(it.big)}</b><span class="mono">${T(it.bigL)}</span></div>` : ''}<h4>${T(it.title)}</h4><p>${TH(it.action)}</p>${resultHTML(it)}</li>`)
                    .join('')}</ul>`
                : `<ul class="jr-grid cols-${sec.cols || 3}${sec.compact ? ' compact' : ''}">${sec.items.map((it) => jCard(it)).join('')}</ul>`}
              ${sec.conclusion ? `<div class="sec-concl"><span class="pix">${T(sec.conclusion.label)}</span><p>${TH(sec.conclusion.text)}</p></div>` : ''}
              ${sec.slots?.length ? slotsHTML(sec.slots) : ''}
            </div>`
          )
          .join('')}
      </div>`;
    const notice = p.notice ? `<div class="notice mono"><i></i>${T(p.notice)}</div>` : '';
    // sections are data-driven: only those with content are shown, in this order
    const secs = [
      p.did ? ['d-did', 'did', didHTML(p.did)] : p.journey ? ['d-did', 'did', journeyHTML(p.journey)] : p.tree ? ['d-did', 'did', treeHTML(p.tree)] : p.contributions?.length && ['d-did', 'did', `<div class="feat-grid did-grid">${cardsOf(p.contributions)}</div>`],
      p.features?.length && ['d-features', 'features', `<div class="feat-grid">${cardsOf(p.features)}</div>`],
      p.media?.length && ['d-media', 'media', notice + mediaHTML(p, idx)],
    ].filter(Boolean);

    $('#app').innerHTML = `
      <div class="detail container">
        <nav class="crumb" aria-label="Breadcrumb">
          <a class="btn-ghost" href="#/">${u('back')}</a>
          <span class="mono muted tiny">${u('boardLabel')} / NO.${esc(p.no)} / ${T(p.title)}</span>
        </nav>
        <div class="d-top">
          <header class="d-head">
            <div class="mono gold d-meta">NO.${esc(p.no)} · ${esc(p.year)} · ${p.tags.map(esc).join(' · ')}</div>
            <h1 class="d-title">${T(p.title)}</h1>
            <p class="d-tag">${TH(p.tagline)}</p>
            ${p.actions?.length ? `<div class="d-actions">${p.actions.map((a) => a.url ? `<a class="${a.primary ? 'btn-gold' : 'btn-ghost'}" href="${esc(a.url)}" target="_blank" rel="noopener">${T(a.label)}</a>` : `<span class="btn-ghost is-off" title="${u('soon')}">${T(a.label).replace(' ↗', '')} · ${u('soon')}</span>`).join('')}</div>` : ''}
          </header>
          ${pbox(
            `<div class="d-cover-i">${
              t(p.coverVideo)
                ? (/\.(mp4|webm|mov)(\?|#|$)/i.test(t(p.coverVideo))
                    ? `<video class="cv" src="${esc(t(p.coverVideo))}" poster="${esc(t(p.cover))}" preload="none" playsinline></video>`
                    : `<img class="cv" src="${esc(t(p.cover))}" alt="${T(p.title)}" data-embed="${esc(t(p.coverVideo))}">`) +
                  `<button class="cv-play" aria-label="Play">${PX.icon('play', 6)}<span class="pix">${u('playDemo')}</span></button>`
                : coverHTML(p, idx) + (p.cover ? '' : `<span class="img-tag mono">COVER · ${u('soon')}</span>`)
            }</div>`,
            { cls: 'd-cover', bc: 'var(--pri)', sh: 'var(--deep)' }
          )}
        </div>
        ${intro}
        <div class="d-body">
          <aside class="toc" aria-label="Sections">
            ${secs.map(([sid, k], i) => `<button data-target="${sid}" class="main${i === 0 ? ' active' : ''}"><i></i>0${i + 1} ${u(k)}</button>${sid === 'd-did' && p.did?.sections.length > 3 ? `<div class="toc-sub">${p.did.sections.map((sec, j) => `<button data-target="ds-${j}" class="sub">${T(sec.nav || sec.title)}</button>`).join('')}</div>` : ''}`).join('')}
          </aside>
          <article>
            ${secs.map(([sid, k, html], i) => `<section id="${sid}" class="d-sec"><div class="pix label">// 0${i + 1} &nbsp;${u(k)}</div>${html}</section>`).join('')}
          </article>
        </div>
        <nav class="d-nav">
          ${pbox(`<span class="pix muted tiny">${u('prev')}</span><b>${T(prev.title)}</b>`, { tag: 'a', cls: 'd-nav-a', attrs: `href="#/work/${esc(prev.id)}"` })}
          ${pbox(`<span class="pix gold tiny">${u('next')}</span><b>${T(next.title)}</b>`, { tag: 'a', cls: 'd-nav-a right', bc: 'var(--pri)', attrs: `href="#/work/${esc(next.id)}"` })}
        </nav>
      </div>`;

    $$('.toc [data-target], .did-nav [data-target]').forEach((b) =>
      b.addEventListener('click', () => $('#' + b.dataset.target)?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }))
    );
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) $$(e.target.id.startsWith('ds-') ? '.toc .sub' : '.toc .main').forEach((b) => b.classList.toggle('active', b.dataset.target === e.target.id));
        }),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    secs.forEach(([sid]) => io.observe($('#' + sid)));
    $$('[id^="ds-"]').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    $$('[data-img]').forEach((b) =>
      b.addEventListener('click', () => Modal.open(`<img class="lightbox" src="${esc(b.dataset.img)}" alt="${esc(b.dataset.cap)}">`, b.dataset.cap))
    );
    $$('.cv-play').forEach((b) =>
      b.addEventListener('click', () => {
        const v = b.previousElementSibling;
        if (v.dataset.embed) {
          v.outerHTML = embedFor(v.dataset.embed, t(p.title), 'autoplay') || '';
        } else {
          v.controls = true;
          v.play();
        }
        b.remove();
      })
    );
    $$('[data-pdf]').forEach((b) =>
      b.addEventListener('click', () => Modal.open(`<iframe class="pdf-frame" src="${esc(b.dataset.pdf)}" title="${esc(b.dataset.cap)}"></iframe>`, b.dataset.cap))
    );

    Dock.setDefault(t(S.guide.dockDetail));
    Dock.show(true);
    if (!REDUCED) {
      Dock.say(t(S.guide.dockDetail));
      clearTimeout(Dock._t);
      Dock._t = setTimeout(() => Dock.reset(), 4500);
    }
    observeReveals();
  }

  /* ---------------------------------------------------------- reveal on scroll */
  function observeReveals() {
    const els = $$('.reveal:not(.in)');
    if (REDUCED || !('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('in'));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
    cleanups.push(() => io.disconnect());
  }

  /* ---------------------------------------------------------- router */
  let cleanups = [];
  let pendingScroll = null;
  const isHome = () => !/^#\/work\//.test(location.hash);

  function route() {
    cleanups.forEach((f) => f());
    cleanups = [];
    Modal.close();
    const m = location.hash.match(/^#\/work\/([\w-]+)/);
    document.body.dataset.page = m ? 'detail' : 'home';
    if (m) renderDetail(m[1]);
    else {
      renderHome();
      Dock.show(Guide.skipped);
    }
  }

  function scrollToId(id) {
    if (!isHome()) {
      pendingScroll = id;
      location.hash = '#/';
      return;
    }
    $('#' + id)?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  }

  window.addEventListener('hashchange', async () => {
    if (!REDUCED) await Wipe.cover();
    route();
    if (pendingScroll) {
      $('#' + pendingScroll)?.scrollIntoView();
      pendingScroll = null;
    } else window.scrollTo(0, 0);
    if (!REDUCED) await Wipe.reveal();
  });

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    localStorage.setItem('rj-lang', l);
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    const y = scrollY;
    renderTopbar();
    renderFooter();
    route();
    window.scrollTo(0, y);
  }

  /* ---------------------------------------------------------- intro */
  function runIntro() {
    const el = $('#intro');
    const seen = sessionStorage.getItem('rj-intro');
    if (REDUCED || new URLSearchParams(location.search).has('nointro')) {
      el.remove();
      return Promise.resolve();
    }
    document.body.classList.add('intro-on');
    el.innerHTML = `
      <div class="intro-inner">
        <div class="intro-top pix"><span>${u('booting')}</span><span id="ib-pct">000%</span></div>
        <div class="track-wrap" id="ib-wrap">
          <span class="intro-chick" id="ib-chick"></span>
          <span class="intro-arrow" id="ib-arrow" hidden></span>
          <span class="intro-target" id="ib-target"></span>
          <div class="track"><div class="fill" id="ib-fill"></div></div>
        </div>
        <div class="mono muted tiny intro-sub">${u('loading')} …</div>
        <div class="kw pix" id="ib-kw"></div>
        <div class="kw-list" id="ib-list"></div>
      </div>
      <button class="btn-ghost intro-skip">${u('skip')}</button>
      <div class="intro-hint mono">${u('anyKey')}</div>`;

    /* Chick on the left end of the bar, target on the right end.
       The arrow's flight is the progress: it hits the bullseye exactly at 100%. */
    const px = innerWidth < 640 ? 3 : 5;
    el.style.setProperty('--px', px + 'px');
    const wrap = $('#ib-wrap');
    const chick = $('#ib-chick');
    mountChick(chick, px, 'bow', PX.ARCHER);
    const target = $('#ib-target');
    target.innerHTML = PX.sprite(PX.TARGET.slice(0, 13), px, PX.TARGET_PAL);
    const arrow = $('#ib-arrow');
    arrow.innerHTML = PX.sprite(PX.ARROW, px);
    // arrowhead x (right edge): from the nocked position to just past the bullseye centre
    const headX = (p) => {
      const W = wrap.clientWidth;
      const x0 = 24 * px, x1 = W - 5.5 * px;
      return Math.round((x0 + (x1 - x0) * p) / px) * px;
    };
    const placeArrow = (p) => (arrow.style.transform = `translateX(${headX(p) - 10 * px}px)`);

    const fill = $('#ib-fill'), pct = $('#ib-pct'), kw = $('#ib-kw'), list = $('#ib-list');
    const kws = S.intro.keywords;
    const draw = seen ? 350 : 800; // draw + aim before release
    const dur = seen ? 1500 : 4800; // flight = loading
    let start = null, last = -1, kwi = -1, done = false, typeTimer = null, released = false;
    setTimeout(() => !done && (chick.dataset.state = 'aim'), draw * 0.4);

    const bullseye = async () => {
      target.classList.add('hit');
      const cx = wrap.clientWidth - 6.5 * px;
      for (let i = 0; i < 10; i++) {
        const s = document.createElement('i');
        const a = (i / 10) * Math.PI * 2;
        s.className = 'spark';
        s.style.cssText = `left:${cx}px;bottom:calc(100% + ${4 + 5.5 * px}px);--dx:${Math.round(Math.cos(a) * 9) * px}px;--dy:${Math.round(Math.sin(a) * 9) * px}px`;
        wrap.appendChild(s);
      }
      chick.dataset.state = 'happy';
      el.classList.add('cheer');
      await wait(seen ? 600 : 1000);
    };

    const typeKw = (s) => {
      clearInterval(typeTimer);
      const chars = [...s];
      let n = 0;
      kw.textContent = '';
      typeTimer = setInterval(() => {
        n++;
        kw.textContent = chars.slice(0, n).join('');
        if (n >= chars.length) clearInterval(typeTimer);
      }, 40);
    };
    const addChip = (k) => list.insertAdjacentHTML('beforeend', `<span class="kchip pix">${T(k)}</span>`);

    return new Promise((resolve) => {
      const finish = async (fast) => {
        if (done) return;
        done = true;
        document.removeEventListener('keydown', onKey);
        clearInterval(typeTimer);
        fill.style.width = '100%';
        pct.textContent = '100%';
        el.classList.add('done');
        sessionStorage.setItem('rj-intro', '1');
        if (fast) await wait(120);
        else await bullseye();
        Wipe.instantCover();
        el.remove();
        document.body.classList.remove('intro-on');
        resolve();
        await Wipe.reveal();
      };
      const onKey = (e) => {
        if (e.key === 'Tab') return;
        finish(true);
      };
      document.addEventListener('keydown', onKey);
      $('.intro-skip', el).addEventListener('click', () => finish(true));

      const frame = (ts) => {
        if (done) return;
        if (start == null) start = ts;
        if (ts - start < draw) return requestAnimationFrame(frame); // chick draws the bow
        if (!released) {
          released = true;
          chick.dataset.state = 'shot';
          arrow.hidden = false;
        }
        const raw = Math.min(1, (ts - start - draw) / dur);
        const p = Math.floor(raw * 48) / 48; // stepped, pixel-y progress
        if (p !== last) {
          last = p;
          const v = Math.round(p * 100);
          fill.style.width = v + '%';
          pct.textContent = String(v).padStart(3, '0') + '%';
          placeArrow(p);
        }
        const k = Math.min(kws.length - 1, Math.floor(raw * kws.length));
        if (k !== kwi) {
          if (kwi >= 0) addChip(kws[kwi]);
          kwi = k;
          typeKw(t(kws[k]));
        }
        if (raw >= 1) {
          addChip(kws[kwi]);
          kw.textContent = t(kws[kwi]);
          finish(false);
          return;
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }

  /* ---------------------------------------------------------- boot */
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  Dock.init();
  renderTopbar();
  renderFooter();
  route();
  runIntro().then(() => {
    document.body.classList.add('entered');
    if (isHome()) setTimeout(() => Guide.show(false), REDUCED ? 0 : 1100);
  });
})();
