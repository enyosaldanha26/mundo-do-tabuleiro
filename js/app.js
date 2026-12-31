(function () {
  'use strict';

  const GAMES = Array.isArray(window.MUNDO_GAMES) ? window.MUNDO_GAMES : [];
  const PLAYABLE_GAMES = GAMES.filter((g) => g.status !== 'coming-soon');
  const UPCOMING_GAMES = GAMES.filter((g) => g.status === 'coming-soon');

  const ICONS = {
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    users: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    badge: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
    cube: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    arrowUpRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>'
  };

  const MYSTERY_ICONS = {
    shield: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 6-6"/><path d="m15 12-6-6"/></svg>',
    move: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>',
    radar: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="12"/><line x1="12" y1="12" x2="18.3" y2="18.3"/></svg>',
    spark: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    box: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>'
  };

  const el = {
    homeView: document.getElementById('home-view'),
    playableBlock: document.getElementById('playable-block'),
    upcomingBlock: document.getElementById('upcoming-block'),
    gamesGrid: document.getElementById('games-grid'),
    upcomingGrid: document.getElementById('upcoming-grid'),
    upcomingCountBadge: document.getElementById('upcoming-count-badge'),

    catalogFilters: document.getElementById('catalog-filters'),
    countAll: document.getElementById('count-all'),
    countPlayable: document.getElementById('count-playable'),
    countSoon: document.getElementById('count-soon'),
    btnInstallApp: document.getElementById('btn-install-app'),

    stageView: document.getElementById('stage-view'),
    stageWorkspace: document.getElementById('stage-workspace'),
    stageGameTitle: document.getElementById('stage-game-title'),
    stageEditions: document.getElementById('stage-editions'),
    stageQuickSwitch: document.getElementById('stage-quick-switch'),
    stageLoader: document.getElementById('stage-loader'),
    stageFileWarning: document.getElementById('stage-file-warning'),
    stageToast: document.getElementById('stage-toast'),
    gameIframe: document.getElementById('game-iframe'),

    btnBackHome: document.getElementById('btn-back-home'),
    btnWarningBack: document.getElementById('btn-warning-back'),
    btnToggleRules: document.getElementById('btn-toggle-rules'),
    btnCloseRules: document.getElementById('btn-close-rules'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    fullscreenLabel: document.getElementById('fullscreen-label'),
    btnQrCode: document.getElementById('btn-qr-code'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    btnReloadGame: document.getElementById('btn-reload-game'),
    btnOpenExternal: document.getElementById('btn-open-external'),

    qrDialog: document.getElementById('qr-dialog'),
    qrDialogSubtitle: document.getElementById('qr-dialog-subtitle'),
    qrCodeBox: document.getElementById('qr-code-box'),
    qrUrlText: document.getElementById('qr-url-text'),
    btnCloseQr: document.getElementById('btn-close-qr'),
    btnQrCopy: document.getElementById('btn-qr-copy'),
    btnQrDone: document.getElementById('btn-qr-done'),

    rulesBackdrop: document.getElementById('rules-backdrop'),
    rulesDrawer: document.getElementById('rules-drawer'),
    rulesGameName: document.getElementById('rules-game-name'),
    rulesGameAuthors: document.getElementById('rules-game-authors'),
    rulesBody: document.getElementById('rules-body'),
    rulesPdfLink: document.getElementById('rules-pdf-link')
  };

  let activeGame = null;
  let activeEdition = null;
  let activeRoomCode = '';
  let rulesOpen = false;
  let pseudoFullscreen = false;
  let toastTimer = null;
  let deferredInstallPrompt = null;
  const defaultTitle = document.title;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function withViewTransition(fn) {
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  function showToast(message) {
    if (!el.stageToast) return;
    el.stageToast.textContent = message;
    el.stageToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.stageToast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }

  function renderCoverMarkup(game) {
    const cover = game.cover || {};
    const imgW = cover.width || 1000;
    const imgH = cover.height || 1000;

    if (cover.type === 'collage') {
      const cards = cover.cards || [];
      const tokens = cover.tokens || [];
      return `
        <div class="art-stage art-stage--collage" data-tilt-stage>
          <span class="art-badge">${escapeHtml(game.highlight || 'Jogo de cartas')}</span>
          <div class="box-3d-rig" aria-hidden="true">
            ${cards[0] ? `<img src="${escapeHtml(cards[0])}" alt="" class="collage-card collage-card--left" width="224" height="314" fetchpriority="high" />` : ''}
            ${cards[1] ? `<img src="${escapeHtml(cards[1])}" alt="" class="collage-card collage-card--center" width="224" height="314" fetchpriority="high" />` : ''}
            ${cards[2] ? `<img src="${escapeHtml(cards[2])}" alt="" class="collage-card collage-card--right" width="224" height="314" fetchpriority="high" />` : ''}
            ${tokens[0] ? `<img src="${escapeHtml(tokens[0])}" alt="" class="collage-token collage-token--0" width="96" height="96" fetchpriority="high" />` : ''}
            ${tokens[1] ? `<img src="${escapeHtml(tokens[1])}" alt="" class="collage-token collage-token--2" width="96" height="96" fetchpriority="high" />` : ''}
            ${tokens[2] ? `<img src="${escapeHtml(tokens[2])}" alt="" class="collage-token collage-token--5" width="96" height="96" fetchpriority="high" />` : ''}
          </div>
          <div class="box-3d-glare" aria-hidden="true"></div>
          <span class="art-play-hint">${ICONS.play}<span>Abrir mesa</span></span>
        </div>
      `;
    }

    if (cover.type === 'product') {
      return `
        <div class="art-stage art-stage--product" data-tilt-stage>
          <span class="art-badge">${escapeHtml(game.highlight || 'Jogo de tabuleiro')}</span>
          <div class="box-3d-rig box-3d-rig--product">
            <img
              src="${escapeHtml(cover.src || '')}"
              alt="${escapeHtml(cover.alt || game.title)}"
              class="art-product-img"
              width="${escapeHtml(imgW)}"
              height="${escapeHtml(imgH)}"
              fetchpriority="high"
            />
          </div>
          <div class="box-3d-glare" aria-hidden="true"></div>
          <span class="art-play-hint">${ICONS.play}<span>Abrir mesa</span></span>
        </div>
      `;
    }

    return `
      <div class="art-stage art-stage--box" data-tilt-stage>
        <span class="art-badge">${escapeHtml(game.highlight || 'Jogo de tabuleiro')}</span>
        <div class="box-3d-rig box-3d-rig--box">
          <img
            src="${escapeHtml(cover.src || '')}"
            alt="${escapeHtml(cover.alt || game.title)}"
            class="art-box-img"
            width="${escapeHtml(imgW)}"
            height="${escapeHtml(imgH)}"
            fetchpriority="high"
          />
        </div>
        <div class="box-3d-glare" aria-hidden="true"></div>
        <span class="art-play-hint">${ICONS.play}<span>Abrir mesa</span></span>
      </div>
    `;
  }

  function renderCatalog() {
    if (el.countAll) el.countAll.textContent = String(GAMES.length);
    if (el.countPlayable) el.countPlayable.textContent = String(PLAYABLE_GAMES.length);
    if (el.countSoon) el.countSoon.textContent = String(UPCOMING_GAMES.length);

    if (el.upcomingCountBadge) {
      el.upcomingCountBadge.textContent =
        UPCOMING_GAMES.length === 1 ? '1 projeto' : `${UPCOMING_GAMES.length} projetos`;
    }

    if (el.gamesGrid) {
      el.gamesGrid.innerHTML = PLAYABLE_GAMES.map((game) => {
        const tagsHtml = (game.tags || [])
          .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
          .join('');

        const editionsHtml =
          game.editions && game.editions.length > 1
            ? `
              <div class="game-card__editions">
                <span>Também disponível:</span>
                ${game.editions
                  .slice(1)
                  .map(
                    (ed) => `
                      <button
                        type="button"
                        class="edition-shortcut"
                        data-action="play"
                        data-game="${escapeHtml(game.id)}"
                        data-edition="${escapeHtml(ed.id)}"
                        title="${escapeHtml(ed.badge || ed.label)}"
                      >
                        ${ICONS.cube}
                        <span>${escapeHtml(ed.label)}</span>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            `
            : '';

        return `
          <article class="game-card" data-game-id="${escapeHtml(game.id)}">
            <button
              type="button"
              class="game-card__art-btn"
              data-action="play"
              data-game="${escapeHtml(game.id)}"
              aria-label="Jogar ${escapeHtml(game.title)}"
            >
              ${renderCoverMarkup(game)}
            </button>

            <div class="game-card__body">
              <div class="game-card__tags">${tagsHtml}</div>
              <h2 class="game-card__title" translate="no">${escapeHtml(game.title)}</h2>
              <p class="game-card__tagline">${escapeHtml(game.tagline)}</p>
              <p class="game-card__desc">${escapeHtml(game.description)}</p>

              <div class="game-card__meta">
                <span class="meta-item" title="Número de jogadores">${ICONS.users}<span>${escapeHtml(game.players)}</span></span>
                <span class="meta-item" title="Duração média">${ICONS.clock}<span>${escapeHtml(game.duration)}</span></span>
                <span class="meta-item" title="Idade recomendada">${ICONS.badge}<span>${escapeHtml(game.age)}</span></span>
              </div>

              ${editionsHtml}

              <div class="game-card__actions">
                <button
                  type="button"
                  class="btn btn--primary btn--grow"
                  data-action="play"
                  data-game="${escapeHtml(game.id)}"
                >
                  ${ICONS.play}
                  <span>Jogar agora</span>
                </button>
                <button
                  type="button"
                  class="btn btn--secondary"
                  data-action="rules"
                  data-game="${escapeHtml(game.id)}"
                >
                  ${ICONS.book}
                  <span>Regras</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    if (el.upcomingGrid) {
      el.upcomingGrid.innerHTML = UPCOMING_GAMES.map((game) => {
        const theme = escapeHtml(game.theme || 'amber');
        const iconSvg = MYSTERY_ICONS[game.icon] || MYSTERY_ICONS.box;
        return `
          <article class="mystery-card" data-game-id="${escapeHtml(game.id)}">
            <div class="mystery-stage mystery-stage--${theme}" data-tilt-stage>
              <span class="mystery-badge">EM BREVE</span>
              <div class="mystery-emblem">${iconSvg}</div>
            </div>
            <div class="mystery-card__body">
              <h3 class="mystery-card__title" translate="no">${escapeHtml(game.title)}</h3>
              <p class="mystery-card__text">${escapeHtml(game.teaser || 'Em desenvolvimento.')}</p>
              <a
                href="https://www.instagram.com/enyo.bg/"
                target="_blank"
                rel="noopener noreferrer"
                class="mystery-card__link"
              >
                <span>Acompanhar <span translate="no">@enyo.bg</span></span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </article>
        `;
      }).join('');

      if (el.upcomingBlock) {
        el.upcomingBlock.classList.toggle('hidden', UPCOMING_GAMES.length === 0);
      }
    }
  }

  function applyFilter(filterKey) {
    if (!el.catalogFilters) return;
    const valid = ['all', 'playable', 'coming-soon'].includes(filterKey) ? filterKey : 'all';

    el.catalogFilters.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-filter') === valid;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (el.playableBlock) {
      const showPlayable = valid === 'all' || valid === 'playable';
      el.playableBlock.classList.toggle('hidden', !showPlayable);
    }

    if (el.upcomingBlock) {
      const showSoon = (valid === 'all' || valid === 'coming-soon') && UPCOMING_GAMES.length > 0;
      el.upcomingBlock.classList.toggle('hidden', !showSoon);
    }
  }

  function initBoxTilt() {
    if (prefersReducedMotion()) return;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

    const stages = document.querySelectorAll('[data-tilt-stage]');
    stages.forEach((stage) => {
      let rafId = null;

      function applyTilt(clientX, clientY) {
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

        stage.classList.add('is-tilting');
        stage.style.setProperty('--rx', `${(-ny * 12).toFixed(2)}deg`);
        stage.style.setProperty('--ry', `${(nx * 14).toFixed(2)}deg`);
        stage.style.setProperty('--sx', `${(-nx * 14).toFixed(1)}px`);
        stage.style.setProperty('--sy', `${(12 - ny * 10).toFixed(1)}px`);
        stage.style.setProperty('--gx', `${(((nx + 1) / 2) * 100).toFixed(1)}%`);
        stage.style.setProperty('--gy', `${(((ny + 1) / 2) * 100).toFixed(1)}%`);
        stage.style.setProperty('--bs', '1.06');
      }

      function resetTilt() {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        stage.classList.remove('is-tilting');
        stage.style.setProperty('--rx', '0deg');
        stage.style.setProperty('--ry', '0deg');
        stage.style.setProperty('--sx', '0px');
        stage.style.setProperty('--sy', '12px');
        stage.style.setProperty('--bs', '1');
      }

      stage.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'touch') return;
        applyTilt(event.clientX, event.clientY);
      });

      stage.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const x = event.clientX;
        const y = event.clientY;
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          applyTilt(x, y);
          rafId = null;
        });
      });

      stage.addEventListener('pointerleave', resetTilt);
    });
  }

  function buildGameUrl(edition, roomCode) {
    if (!edition || !edition.url) return 'about:blank';
    if (!roomCode) return edition.url;
    const sep = edition.url.includes('?') ? '&' : '?';
    return `${edition.url}${sep}sala=${encodeURIComponent(roomCode)}`;
  }

  function renderEditionSwitcher(game, currentEdition) {
    if (!game.editions || game.editions.length <= 1) {
      el.stageEditions.classList.add('hidden');
      el.stageEditions.innerHTML = '';
      return;
    }

    el.stageEditions.classList.remove('hidden');
    el.stageEditions.innerHTML = game.editions
      .map(
        (ed) => `
          <button
            type="button"
            class="pill-tab ${ed.id === currentEdition.id ? 'active' : ''}"
            data-edition="${escapeHtml(ed.id)}"
            title="${escapeHtml(ed.badge || ed.label)}"
          >
            ${escapeHtml(ed.label)}
          </button>
        `
      )
      .join('');
  }

  function renderQuickSwitch(currentGame) {
    if (PLAYABLE_GAMES.length <= 1) {
      el.stageQuickSwitch.classList.add('hidden');
      return;
    }

    el.stageQuickSwitch.classList.remove('hidden');
    el.stageQuickSwitch.innerHTML = PLAYABLE_GAMES.map(
      (game) => `
        <button
          type="button"
          class="pill-tab ${game.id === currentGame.id ? 'active' : ''}"
          data-switch-game="${escapeHtml(game.id)}"
          translate="no"
        >
          ${escapeHtml(game.title)}
        </button>
      `
    ).join('');
  }

  function renderQuickRules(game) {
    el.rulesGameName.textContent = game.title;
    if (el.rulesGameAuthors) {
      el.rulesGameAuthors.textContent = game.authors ? `Por ${game.authors}` : '';
      el.rulesGameAuthors.classList.toggle('hidden', !game.authors);
    }
    el.rulesPdfLink.href = game.manualPdf || '#';
    el.rulesPdfLink.classList.toggle('hidden', !game.manualPdf);

    const blocks = (game.quickRules || []).map((section) => {
      let bodyHtml = '';
      if (section.text) {
        bodyHtml = `<p>${section.text}</p>`;
      } else if (Array.isArray(section.items)) {
        bodyHtml = `<ul>${section.items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
      } else if (Array.isArray(section.suitsTriangle)) {
        const chips = section.suitsTriangle
          .map(
            (s) =>
              `<span class="suit-chip suit-chip--${escapeHtml(s.id)}">${escapeHtml(s.label)}</span> <span class="suit-verb">${escapeHtml(s.verb)}</span>`
          )
          .join(' ');
        const first = section.suitsTriangle[0];
        bodyHtml = `<div class="suits-triangle">${chips} <span class="suit-chip suit-chip--${escapeHtml(first.id)}">${escapeHtml(first.label)}</span></div>`;
      }

      return `
        <section class="rule-block">
          <h4>${escapeHtml(section.title)}</h4>
          ${bodyHtml}
        </section>
      `;
    });

    el.rulesBody.innerHTML = blocks.join('');
  }

  function setRulesOpen(open) {
    rulesOpen = Boolean(open);
    el.rulesDrawer.classList.toggle('is-open', rulesOpen);
    el.rulesDrawer.setAttribute('aria-hidden', rulesOpen ? 'false' : 'true');
    el.btnToggleRules.setAttribute('aria-expanded', rulesOpen ? 'true' : 'false');
    if (el.stageWorkspace) {
      el.stageWorkspace.classList.toggle('has-rules-open', rulesOpen);
    }

    const isOverlayMode = window.innerWidth < 1120;
    el.rulesBackdrop.classList.toggle('hidden', !(rulesOpen && isOverlayMode));
  }

  function openQrDialog() {
    if (!el.qrDialog || !activeGame) return;
    const shareUrl = window.location.href;
    const edLabel =
      activeEdition && activeGame.editions && activeGame.editions.length > 1
        ? ` · ${activeEdition.label}`
        : '';

    if (el.qrDialogSubtitle) {
      el.qrDialogSubtitle.textContent = `${activeGame.title}${edLabel}`;
    }
    if (el.qrUrlText) {
      el.qrUrlText.textContent = shareUrl;
    }

    if (el.qrCodeBox) {
      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(shareUrl);
        qr.make();
        el.qrCodeBox.innerHTML = qr.createSvgTag({ scalable: true, margin: 0 });
      } else {
        el.qrCodeBox.textContent = 'QR Code indisponível offline.';
      }
    }

    if (typeof el.qrDialog.showModal === 'function') {
      if (!el.qrDialog.open) el.qrDialog.showModal();
    }
  }

  function closeQrDialog() {
    if (el.qrDialog && el.qrDialog.open && typeof el.qrDialog.close === 'function') {
      el.qrDialog.close();
    }
  }

  function syncHistory(game, edition, roomCode, replace = false) {
    if (window.location.protocol === 'file:') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('jogo');
    url.searchParams.delete('versao');
    url.searchParams.delete('sala');

    if (game) {
      url.searchParams.set('jogo', game.id);
      if (edition && game.editions && game.editions[0] && edition.id !== game.editions[0].id) {
        url.searchParams.set('versao', edition.id);
      }
      if (roomCode && game.id === 'impar' && edition && edition.id === '2d') {
        url.searchParams.set('sala', roomCode);
      }
    }

    const method = replace ? 'replaceState' : 'pushState';
    window.history[method](
      { jogo: game ? game.id : null, versao: edition ? edition.id : null, sala: roomCode || '' },
      '',
      url.toString()
    );
  }

  function loadEditionIntoFrame(game, edition, roomCode) {
    const targetUrl = buildGameUrl(edition, game.id === 'impar' && edition.id === '2d' ? roomCode : '');
    el.btnOpenExternal.href = targetUrl;

    if (window.location.protocol === 'file:') {
      el.stageLoader.classList.add('is-done');
      el.stageFileWarning.classList.remove('hidden');
      el.gameIframe.src = 'about:blank';
      return;
    }

    el.stageFileWarning.classList.add('hidden');
    el.stageLoader.classList.remove('is-done');
    el.gameIframe.src = targetUrl;
  }

  function openGame(gameId, options = {}) {
    const game = PLAYABLE_GAMES.find((g) => g.id === gameId);
    if (!game) return;

    const editions = game.editions || [];
    const requestedEdition = editions.find((e) => e.id === options.editionId);
    const edition = requestedEdition || editions[0];
    const roomCode = typeof options.roomCode === 'string' ? options.roomCode.trim().toUpperCase() : '';
    const wasHome = el.stageView.classList.contains('hidden');

    activeGame = game;
    activeEdition = edition;
    activeRoomCode = roomCode;

    const applyOpen = () => {
      el.stageGameTitle.textContent = game.title;
      document.title = `${game.title} — Mundo do Tabuleiro`;

      renderEditionSwitcher(game, edition);
      renderQuickSwitch(game);
      renderQuickRules(game);

      document.body.classList.add('stage-active');
      el.homeView.classList.add('hidden');
      el.stageView.classList.remove('hidden');

      setRulesOpen(Boolean(options.openRules));
      loadEditionIntoFrame(game, edition, roomCode);

      if (!options.skipHistory) {
        syncHistory(game, edition, roomCode, Boolean(options.replaceHistory));
      }
    };

    if (wasHome && !options.skipTransition) {
      withViewTransition(applyOpen);
    } else {
      applyOpen();
    }
  }

  function closeGame(options = {}) {
    closeQrDialog();
    exitFullscreenIfActive();

    const applyClose = () => {
      setRulesOpen(false);
      activeGame = null;
      activeEdition = null;
      activeRoomCode = '';

      el.gameIframe.src = 'about:blank';
      el.stageFileWarning.classList.add('hidden');
      el.stageView.classList.add('hidden');
      el.homeView.classList.remove('hidden');
      document.body.classList.remove('stage-active');
      document.title = defaultTitle;

      if (!options.skipHistory) {
        syncHistory(null, null, '', Boolean(options.replaceHistory));
      }
    };

    if (!options.skipTransition) {
      withViewTransition(applyClose);
    } else {
      applyClose();
    }
  }

  function updateFullscreenUI() {
    const isNativeFs = document.fullscreenElement === el.stageView;
    const isFs = isNativeFs || pseudoFullscreen;
    el.stageView.classList.toggle('is-pseudo-fullscreen', pseudoFullscreen && !isNativeFs);
    el.fullscreenLabel.textContent = isFs ? 'Sair' : 'Tela cheia';
    el.btnFullscreen.setAttribute('aria-pressed', isFs ? 'true' : 'false');
    el.btnFullscreen.setAttribute('aria-label', isFs ? 'Sair da tela cheia' : 'Ativar tela cheia');
  }

  function exitFullscreenIfActive() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (pseudoFullscreen) {
      pseudoFullscreen = false;
      updateFullscreenUI();
    }
  }

  async function toggleFullscreen() {
    const isNativeFs = document.fullscreenElement === el.stageView;
    if (isNativeFs) {
      await document.exitFullscreen().catch(() => {});
      return;
    }

    if (pseudoFullscreen) {
      pseudoFullscreen = false;
      updateFullscreenUI();
      return;
    }

    if (el.stageView.requestFullscreen) {
      try {
        await el.stageView.requestFullscreen();
        return;
      } catch {
        // Fallback para tela cheia via CSS se bloqueado pelo navegador
      }
    }

    pseudoFullscreen = true;
    updateFullscreenUI();
  }

  function applyUrlRoute(replaceHistory = false) {
    const params = new URLSearchParams(window.location.search);
    const jogo = (params.get('jogo') || '').trim().toLowerCase();
    const versao = (params.get('versao') || '').trim().toLowerCase();
    const sala = (params.get('sala') || '').trim().toUpperCase();

    if (jogo && PLAYABLE_GAMES.some((g) => g.id === jogo)) {
      openGame(jogo, {
        editionId: versao || undefined,
        roomCode: sala,
        skipHistory: !replaceHistory,
        skipTransition: true,
        replaceHistory
      });
      return;
    }

    if (sala) {
      openGame('impar', {
        editionId: '2d',
        roomCode: sala,
        skipHistory: !replaceHistory,
        skipTransition: true,
        replaceHistory
      });
      return;
    }

    if (activeGame) {
      closeGame({ skipHistory: true, skipTransition: true });
    }
  }

  function registerPwa() {
    const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    if (isHttp && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (el.btnInstallApp) {
        el.btnInstallApp.classList.remove('hidden');
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      if (el.btnInstallApp) {
        el.btnInstallApp.classList.add('hidden');
      }
    });

    if (el.btnInstallApp) {
      el.btnInstallApp.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice.catch(() => {});
        deferredInstallPrompt = null;
        el.btnInstallApp.classList.add('hidden');
      });
    }
  }

  function bindEvents() {
    if (el.catalogFilters) {
      el.catalogFilters.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-filter]');
        if (!btn) return;
        applyFilter(btn.getAttribute('data-filter'));
      });
    }

    if (el.gamesGrid) {
      el.gamesGrid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-action]');
        if (!trigger) return;
        const gameId = trigger.getAttribute('data-game');
        const editionId = trigger.getAttribute('data-edition') || undefined;
        const action = trigger.getAttribute('data-action');
        openGame(gameId, { editionId, openRules: action === 'rules' });
      });
    }

    el.stageEditions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-edition]');
      if (!btn || !activeGame) return;
      const editionId = btn.getAttribute('data-edition');
      if (activeEdition && activeEdition.id === editionId) return;
      openGame(activeGame.id, {
        editionId,
        openRules: rulesOpen,
        skipTransition: true,
        roomCode: editionId === '2d' ? activeRoomCode : ''
      });
    });

    el.stageQuickSwitch.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-switch-game]');
      if (!btn) return;
      const gameId = btn.getAttribute('data-switch-game');
      if (activeGame && activeGame.id === gameId) return;
      openGame(gameId, { openRules: rulesOpen, skipTransition: true });
    });

    el.btnBackHome.addEventListener('click', () => closeGame());
    el.btnWarningBack.addEventListener('click', () => closeGame());

    el.btnToggleRules.addEventListener('click', () => setRulesOpen(!rulesOpen));
    el.btnCloseRules.addEventListener('click', () => setRulesOpen(false));
    el.rulesBackdrop.addEventListener('click', () => setRulesOpen(false));

    el.btnFullscreen.addEventListener('click', () => toggleFullscreen());

    if (el.btnQrCode) {
      el.btnQrCode.addEventListener('click', () => openQrDialog());
    }
    if (el.btnCloseQr) {
      el.btnCloseQr.addEventListener('click', () => closeQrDialog());
    }
    if (el.btnQrDone) {
      el.btnQrDone.addEventListener('click', () => closeQrDialog());
    }
    if (el.btnQrCopy) {
      el.btnQrCopy.addEventListener('click', async () => {
        const ok = await copyText(window.location.href);
        showToast(ok ? 'Link do jogo copiado!' : 'Copie o endereço na barra do navegador.');
      });
    }
    if (el.qrDialog) {
      el.qrDialog.addEventListener('click', (event) => {
        if (event.target === el.qrDialog) {
          closeQrDialog();
        }
      });
    }

    if (el.btnCopyLink) {
      el.btnCopyLink.addEventListener('click', async () => {
        const ok = await copyText(window.location.href);
        showToast(ok ? 'Link do jogo copiado!' : 'Copie o endereço na barra do navegador.');
      });
    }

    el.btnReloadGame.addEventListener('click', () => {
      if (!activeGame || !activeEdition) return;
      loadEditionIntoFrame(activeGame, activeEdition, activeRoomCode);
    });

    el.gameIframe.addEventListener('load', () => {
      el.stageLoader.classList.add('is-done');
    });

    document.addEventListener('fullscreenchange', updateFullscreenUI);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && rulesOpen && !(el.qrDialog && el.qrDialog.open)) {
        setRulesOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (!rulesOpen) return;
      const isOverlayMode = window.innerWidth < 1120;
      el.rulesBackdrop.classList.toggle('hidden', !isOverlayMode);
    });

    window.addEventListener('popstate', () => {
      applyUrlRoute(false);
    });
  }

  function init() {
    renderCatalog();
    applyFilter('all');
    initBoxTilt();
    bindEvents();
    registerPwa();
    applyUrlRoute(false);
  }

  init();
})();
