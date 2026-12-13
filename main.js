const SITE = {
  name: 'Артём',
  role: 'Фронтенд-разработчик',
  city: '',
  email: '',
  telegram: '',
  github: '',
  about: 'Делаю интерфейсы, игры и офлайн-приложения. Работаю на чистом JavaScript, Phaser 3 и canvas, без тяжёлых зависимостей. Собираю интерфейс так, чтобы он быстро открывался, работал без сети и оставался понятным в коде. Для серверной части подключаю Python и лёгкий API.',
  works: [
    {
      title: 'Слоты',
      text: 'PWA-игра в браузере: офлайн-режим, установка на домашний экран и весь интерфейс без фреймворков. Собрана на Vanilla JS, данные и оболочка кэшируются, магазин приложений не нужен.',
      tags: ['PWA', 'Vanilla JS'],
      year: 2026,
      image: '',
      link: ''
    },
    {
      title: 'Расписание',
      text: 'Android-обёртка школьного расписания: WebView, локальное хранение данных и лёгкий APK. Расписание открывается без интернета, а интерфейс остаётся веб-стеком.',
      tags: ['Android', 'WebView'],
      year: 2026,
      image: '',
      link: ''
    },
    {
      title: 'Арена',
      text: '2D-экшен на Phaser 3: хитстоп, процедурная графика и синтез звука. Управление, столкновения и эффекты собраны в одном игровом цикле.',
      tags: ['Phaser 3', 'Canvas'],
      year: 2026,
      image: '',
      link: ''
    },
    {
      title: 'Абиссаль',
      text: 'Сайт глубоководной станции: процедурные сцены на canvas, без растровых изображений. Вся графика и звук генерируются в браузере.',
      tags: ['Canvas', 'Web Audio'],
      year: 2026,
      image: '',
      link: ''
    }
  ],
  description: 'Портфолио фронтенд-разработчика: интерфейсы, PWA и игры на чистом JS',
  portrait: '',
  facts: [
    { label: 'Стек', value: 'Vanilla JS, Phaser 3, Canvas' },
    { label: 'Формат', value: 'PWA, WebView, офлайн' },
    { label: 'Подход', value: 'Без тяжёлых зависимостей' }
  ]
};

(() => {
  'use strict';

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);

  const setMeta = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.setAttribute('content', value || '');
  };

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value || '';
    });
  };

  const renderContacts = () => {
    const box = document.querySelector('[data-site="contacts"]');
    if (!box) return;

    const email = String(SITE.email || '').trim().replace(/^mailto:/, '');
    const telegram = String(SITE.telegram || '').trim()
      .replace(/^@/, '')
      .replace(/^https?:\/\/t\.me\//, '')
      .replace(/\/+$/, '');
    const github = String(SITE.github || '').trim()
      .replace(/^@/, '')
      .replace(/^https?:\/\/github\.com\//, '')
      .replace(/\/+$/, '');

    const links = [];

    if (email) {
      links.push(`<a href="mailto:${esc(email)}" target="_blank" rel="noopener">${esc(email)}</a>`);
    }
    if (telegram) {
      links.push(`<a href="https://t.me/${esc(telegram)}" target="_blank" rel="noopener">@${esc(telegram)}</a>`);
    }
    if (github) {
      links.push(`<a href="https://github.com/${esc(github)}" target="_blank" rel="noopener">github.com/${esc(github)}</a>`);
    }

    box.innerHTML = links.join('');
    box.hidden = links.length === 0;
  };

  const renderFacts = () => {
    const box = document.querySelector('[data-site="facts"]');
    if (!box) return;

    const facts = Array.isArray(SITE.facts) ? SITE.facts : [];
    box.innerHTML = facts.map((fact) => (
      `<div><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`
    )).join('');
    box.hidden = facts.length === 0;
  };

  const renderPortrait = () => {
    const box = document.querySelector('[data-site="portrait"]');
    if (!box) return;

    const image = box.querySelector('.portrait-img');
    const mark = box.querySelector('.portrait-mark');
    const letter = String(SITE.name || '').trim().charAt(0).toUpperCase();

    if (image) image.alt = SITE.name;

    if (SITE.portrait && image && mark) {
      image.src = SITE.portrait;
      image.hidden = false;
      mark.hidden = true;
    } else if (mark) {
      if (image) {
        image.hidden = true;
        image.removeAttribute('src');
      }
      mark.textContent = letter;
      mark.setAttribute('aria-label', `Монограмма: ${letter}`);
      mark.hidden = false;
    }
  };

  const caseArtwork = (work, index) => {
    const cell = 32 + (index % 2) * 8;
    const number = String(index + 1).padStart(2, '0');
    const tag = work.tags && work.tags[0] ? String(work.tags[0]).toUpperCase() : '';

    return `<svg viewBox="0 0 640 400" role="img" aria-label="${esc(`Кейс «${work.title}»`)}" focusable="false">
      <defs>
        <pattern id="work-grid-${index}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
          <path d="M${cell} 0H0V${cell}" fill="none" stroke="#f2f5f3" stroke-opacity=".06"></path>
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#0b0e0c"></rect>
      <rect width="640" height="400" fill="url(#work-grid-${index})"></rect>
      <circle cx="360" cy="196" r="${112 + (index % 2) * 10}" fill="none" stroke="#7ee0c1" stroke-opacity=".28"></circle>
      <circle cx="360" cy="196" r="150" fill="none" stroke="#f2f5f3" stroke-opacity=".09"></circle>
      <circle cx="360" cy="196" r="188" fill="none" stroke="#f2f5f3" stroke-opacity=".05"></circle>
      <text x="32" y="86" font-size="58" font-family="Inter, Segoe UI, sans-serif" font-weight="700" letter-spacing="-2" fill="none" stroke="#f2f5f3" stroke-opacity=".18">${number}</text>
      <text x="608" y="362" font-size="11" letter-spacing="2.4" text-anchor="end" font-family="Inter, Segoe UI, sans-serif" fill="#93a09a">${esc(tag)}</text>
    </svg>`;
  };

  const caseItem = (work, index) => {
    const tags = Array.isArray(work.tags) ? work.tags.filter(Boolean) : [];
    const number = String(index + 1).padStart(2, '0');
    const variant = [1, 2, 3, 2][index] || ((index % 3) + 1);
    const media = work.image
      ? `<img src="${esc(work.image)}" alt="Кейс «${esc(work.title)}»" width="640" height="400" loading="lazy">`
      : caseArtwork(work, index);
    const indexLabel = tags.length ? `${number} / ${esc(tags[0])}` : number;

    const mediaHtml = `<div class="case-media">${media}</div>`;
    const bodyHtml = `<div class="case-body">
        <p class="case-index">${indexLabel}</p>
        <h3 class="case-title">${esc(work.title)}</h3>
        ${work.text ? `<p class="case-text">${esc(work.text)}</p>` : ''}
        ${tags.length ? `<ul class="tags" aria-label="Технологии">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>` : ''}
        <p class="case-year">${esc(work.year || 2026)}</p>
        ${work.link ? `<a class="case-link" href="${esc(work.link)}" target="_blank" rel="noopener">Смотреть кейс</a>` : ''}
      </div>`;

    return `<article class="case case--${variant} reveal" id="case-${index + 1}">
      ${variant === 2 ? bodyHtml + mediaHtml : mediaHtml + bodyHtml}
    </article>`;
  };

  const renderWorks = () => {
    const box = document.querySelector('.cases');
    if (!box) return;

    const works = Array.isArray(SITE.works) ? SITE.works : [];
    box.innerHTML = works.map(caseItem).join('');
    box.hidden = works.length === 0;
  };

  const renderSite = () => {
    const title = `${SITE.name} — портфолио`;

    document.title = title;
    setMeta('meta[name="author"]', SITE.name);
    setMeta('meta[name="description"]', SITE.description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', SITE.description);

    setText('[data-site="name"]', SITE.name);

    const wordmark = document.querySelector('.wordmark');
    if (wordmark) wordmark.setAttribute('aria-label', `${SITE.name}, на главную`);

    const role = document.querySelector('[data-site="role"]');
    if (role) {
      role.textContent = SITE.role;
      role.hidden = !SITE.role;
    }

    const city = document.querySelector('[data-site="city"]');
    if (city) {
      city.textContent = SITE.city;
      city.hidden = !SITE.city;
    }

    const about = document.querySelector('[data-site="about"]');
    if (about) {
      about.textContent = SITE.about;
      about.hidden = !SITE.about;
    }

    renderContacts();
    renderFacts();
    renderPortrait();
    renderWorks();
  };

  renderSite();

  const stage = document.querySelector('.stage');
  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const items = document.querySelectorAll('.reveal');
  let raf = 0;
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let lastX = '';
  let lastY = '';
  let lastScroll = '';
  let lastOpacity = '';

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* Stagger inside groups: 60 ms per item. */
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    group.querySelectorAll(':scope > .reveal').forEach((el, i) => {
      el.style.setProperty('--i', String(Math.min(i, 5)));
    });
  });

  /* Section reveal: 14 px up, fade in, 60 ms stagger. */
  if (items.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

      items.forEach((el) => io.observe(el));
    } else {
      items.forEach((el) => el.classList.add('in'));
    }
  }

  /* Single rAF: pointer parallax (max 8 px, smoothing .08) + scroll fade. */
  function writeVars(x, y, scrollY, opacity) {
    const xValue = x.toFixed(2) + 'px';
    const yValue = y.toFixed(2) + 'px';
    const scrollValue = scrollY.toFixed(2) + 'px';
    const opacityValue = opacity.toFixed(3);

    if (xValue !== lastX) {
      stage.style.setProperty('--mx', xValue);
      lastX = xValue;
    }
    if (yValue !== lastY) {
      stage.style.setProperty('--my', yValue);
      lastY = yValue;
    }
    if (scrollValue !== lastScroll) {
      stage.style.setProperty('--sy', scrollValue);
      lastScroll = scrollValue;
    }
    if (opacityValue !== lastOpacity) {
      stage.style.setProperty('--so', opacityValue);
      lastOpacity = opacityValue;
    }
  }

  function frame() {
    const rect = stage.getBoundingClientRect();
    const progress = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;

    writeVars(curX * 8, curY * 8, progress * -20, 1 - progress * 0.4);
    raf = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (raf || !stage || reduceQuery.matches) return;
    raf = requestAnimationFrame(frame);
  }

  function stopLoop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function resetMotion() {
    stopLoop();
    targetX = 0;
    targetY = 0;
    curX = 0;
    curY = 0;
    if (stage) {
      stage.style.setProperty('--mx', '0px');
      stage.style.setProperty('--my', '0px');
      stage.style.setProperty('--sy', '0px');
      stage.style.setProperty('--so', '1');
    }
    lastX = '0px';
    lastY = '0px';
    lastScroll = '0px';
    lastOpacity = '1';
  }

  if (stage) {
    window.addEventListener('pointermove', (event) => {
      if (reduceQuery.matches || event.pointerType !== 'mouse') return;
      targetX = clamp((event.clientX / innerWidth - 0.5) * 2, -1, 1);
      targetY = clamp((event.clientY / innerHeight - 0.5) * 2, -1, 1);
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    if (reduceQuery.addEventListener) {
      reduceQuery.addEventListener('change', () => {
        if (reduceQuery.matches) resetMotion();
        else startLoop();
      });
    }

    startLoop();
  }

  /* Form: validation, focus management, local success state. */
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const resetButton = document.getElementById('form-reset');
  const nameInput = document.getElementById('name');
  const contactInput = document.getElementById('contact');
  const taskInput = document.getElementById('task');

  if (form && success && nameInput && contactInput && taskInput) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const telegramPattern = /^@[a-zA-Z0-9_]{4,}$/;
    const phonePattern = /^\+?[\d\s()\-]{7,}$/;

    const rules = [
      {
        el: nameInput,
        test: (value) => value.trim().length >= 2,
        message: 'Напишите имя — хотя бы два символа.'
      },
      {
        el: contactInput,
        test: (value) => {
          const v = value.trim();
          return emailPattern.test(v) || telegramPattern.test(v) || phonePattern.test(v);
        },
        message: 'Укажите почту, @telegram или телефон.'
      },
      {
        el: taskInput,
        test: (value) => value.trim().length >= 10,
        message: 'Добавьте пару слов о задаче — от десяти символов.'
      }
    ];

    const setError = (input, message) => {
      const node = document.getElementById(input.id + '-error');
      if (node) node.textContent = message;
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    };

    rules.forEach((rule) => {
      rule.el.addEventListener('input', () => {
        if (rule.el.getAttribute('aria-invalid') === 'true' && rule.test(rule.el.value)) {
          setError(rule.el, '');
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      rules.forEach((rule) => {
        const valid = rule.test(rule.el.value);
        setError(rule.el, valid ? '' : rule.message);
        if (!valid && !firstInvalid) firstInvalid = rule.el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        form.reset();
        rules.forEach((rule) => setError(rule.el, ''));
        success.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }
})();