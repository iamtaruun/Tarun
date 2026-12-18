/* ==========================================================================
   YOGESH. — Interactive Layer over 1:1 Stitch Layout
   Centralized PROJECTS • <video> Hover Cards • Lightbox • Wheel • Form
   ========================================================================== */

/**
 * Swap `videoUrl` with your local `assets/*.mp4` files or external links
 * (supports direct .mp4/.webm, YouTube, Google Drive, and Vimeo URLs).
 */
const PROJECTS = [
  {
    id: 'midnight-drive',
    title: 'Midnight Drive',
    category: 'Cinematic Reel',
    categories: ['all', 'reels', 'cinematic'],
    aspect: '9:16',
    duration: '00:42',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_midnight_drive.jpg',
    externalLink: '',
    description: 'High-contrast nocturnal automotive reel cut to percussive bass hits and speed-ramped transitions.',
    wheelClass: 'wheel-dark',
    wheelLabel: '01 • Reel'
  },
  {
    id: 'urban-monolith',
    title: 'Urban Monolith',
    category: 'Cinematic Edit',
    categories: ['all', 'cinematic'],
    aspect: '16:9',
    duration: '02:14',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_urban_monolith.jpg',
    externalLink: '',
    description: 'Architectural visual essay exploring brutalist light, shadow, and atmospheric sound design.',
    wheelClass: 'wheel-dark',
    wheelLabel: '06 • Cinematic'
  },
  {
    id: 'chasing-dusk',
    title: 'Chasing Dusk',
    category: 'Reels & Shorts',
    categories: ['all', 'reels'],
    aspect: '9:16',
    duration: '00:58',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_athlete_focus.jpg',
    externalLink: '',
    description: 'Fast-paced athlete mindset short driven by breath-synced foley and tight match cuts.',
    wheelClass: 'wheel-dark',
    wheelLabel: '04 • Reel'
  },
  {
    id: 'watchmakers-hand',
    title: "The Watchmaker's Hand",
    category: 'Storytelling Short',
    categories: ['all', 'reels', 'storytelling'],
    aspect: '9:16',
    duration: '00:49',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_studio_craft.jpg',
    externalLink: '',
    description: 'Intimate micro-documentary reel highlighting tactile craft, macro detail, and quiet tension.',
    wheelClass: 'wheel-white',
    wheelLabel: '05 • Story'
  },
  {
    id: 'silent-hours',
    title: 'Silent Hours',
    category: 'Storytelling Film',
    categories: ['all', 'storytelling', 'cinematic'],
    aspect: '16:9',
    duration: '03:05',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_silent_hours.jpg',
    externalLink: '',
    description: 'Slow-burn mountain narrative built on ambient wind layers, patient pacing, and monochrome grading.',
    wheelClass: 'wheel-red',
    wheelLabel: '02 • Showreel'
  },
  {
    id: 'desert-echoes',
    title: 'Desert Echoes',
    category: 'Cinematic Edit',
    categories: ['all', 'cinematic', 'storytelling'],
    aspect: '16:9',
    duration: '01:52',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_desert_echoes.jpg',
    externalLink: '',
    description: 'Minimalist travel piece balancing sweeping wide shots with rhythmic J-cuts and subtle sub-bass.',
    wheelClass: 'wheel-red',
    wheelLabel: '07 • Color Grade'
  },
  {
    id: 'kinetic-rhythm',
    title: 'Kinetic Rhythm',
    category: 'Cinematic Reel',
    categories: ['all', 'reels', 'cinematic'],
    aspect: '9:16',
    duration: '00:36',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_kinetic_rhythm.jpg',
    externalLink: '',
    description: 'Frame-accurate choreography edit pairing studio silhouette lighting with crisp beat drops.',
    wheelClass: 'wheel-white',
    wheelLabel: '08 • Sound Edit'
  },
  {
    id: 'unbroken-mind',
    title: 'Unbroken Mind',
    category: 'Storytelling Film',
    categories: ['all', 'storytelling'],
    aspect: '16:9',
    duration: '02:28',
    videoUrl: 'YOUR_VIDEO_LINK_HERE',
    poster: 'assets/work_unbroken_mind.jpg',
    externalLink: '',
    description: 'Raw monologue-driven storytelling piece focused on emotional buildup and retention.',
    wheelClass: 'wheel-white',
    wheelLabel: '03 • Yogesh'
  }
];

(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isPlaceholderUrl(url) {
    return !url || url === 'YOUR_VIDEO_LINK_HERE';
  }

  function getEmbedUrl(url) {
    if (isPlaceholderUrl(url)) return null;

    // YouTube (watch, shorts, youtu.be)
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
      return 'https://www.youtube.com/embed/' + ytMatch[1] + '?autoplay=1&rel=0';
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return 'https://player.vimeo.com/video/' + vimeoMatch[1] + '?autoplay=1';
    }

    // Google Drive
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
      return 'https://drive.google.com/file/d/' + driveMatch[1] + '/preview';
    }

    return null;
  }

  function createVideoElement(project) {
    const video = document.createElement('video');
    video.className = 'project-video';
    video.poster = project.poster;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';

    if (!isPlaceholderUrl(project.videoUrl) && !getEmbedUrl(project.videoUrl)) {
      video.src = project.videoUrl;
    }

    return video;
  }

  function attachHoverPlayback(container, video) {
    container.addEventListener('mouseenter', () => {
      if (video.src) {
        video.play().catch(() => {});
      }
    });
    container.addEventListener('mouseleave', () => {
      if (video.src) {
        video.pause();
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('mobile-drawer');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawerClose = document.getElementById('drawer-close-btn');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.showModal();
      menuBtn.setAttribute('aria-expanded', 'true');
    });
  }
  if (drawerClose && drawer) {
    drawerClose.addEventListener('click', () => {
      drawer.close();
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  }
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawer?.close();
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     2. 4-Face 3D Rotating "PORTFOLIO" Box
     ------------------------------------------------------------------------ */
  const boxRow = document.getElementById('boxRow');
  if (boxRow) {
    const word = 'PORTFOLIO';
    const cubes = [...word].map((ch) => {
      const cube = document.createElement('div');
      cube.className = 'cube';
      cube.style.setProperty('--depth', 'clamp(19px, 4.1vw, 53px)');
      cube.innerHTML =
        '<div class="face solid f1">' + ch + '</div>' +
        '<div class="face outline f2">' + ch + '</div>' +
        '<div class="face solid f3">' + ch + '</div>' +
        '<div class="face outline f4">' + ch + '</div>';
      boxRow.appendChild(cube);
      return cube;
    });

    if (prefersReducedMotion) {
      cubes.forEach((cube, i) => {
        cube.style.transform = 'rotateX(' + -(i * 24) + 'deg)';
      });
    } else {
      function spin(time) {
        const t = time * 0.045;
        for (let i = 0; i < cubes.length; i++) {
          const angle = -(t + i * 24);
          cubes[i].style.transform = 'rotateX(' + angle.toFixed(2) + 'deg)';
        }
        requestAnimationFrame(spin);
      }
      requestAnimationFrame(spin);
    }
  }

  /* ------------------------------------------------------------------------
     3. Radial Wheel & Scroll-Expand Card Deck (Rendered from PROJECTS)
     ------------------------------------------------------------------------ */
  const wheelSection = document.querySelector('.wheel-section');
  const wheelWrap = document.getElementById('wheelWrap');
  const centerDial = wheelWrap?.querySelector('.center-dial');

  const wheelOrderIds = [
    'midnight-drive',
    'silent-hours',
    'unbroken-mind',
    'chasing-dusk',
    'watchmakers-hand',
    'urban-monolith',
    'desert-echoes',
    'kinetic-rhythm'
  ];

  const wheelCards = [];
  if (wheelWrap) {
    wheelOrderIds.forEach((id) => {
      const project = PROJECTS.find((p) => p.id === id);
      if (!project) return;

      const card = document.createElement('div');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', 'Play ' + project.title);
      card.className = 'wheel-card ' + project.wheelClass + ' video-preview-trigger';
      card.dataset.projectId = project.id;

      const video = createVideoElement(project);
      card.appendChild(video);

      const scrim = document.createElement('div');
      scrim.className = 'wheel-scrim';
      card.appendChild(scrim);

      const playBadge = document.createElement('span');
      playBadge.className = 'wheel-play-badge';
      playBadge.setAttribute('aria-hidden', 'true');
      playBadge.innerHTML = '<span class="material-symbols-outlined fill-icon">play_arrow</span>';
      card.appendChild(playBadge);

      const meta = document.createElement('div');
      meta.className = 'wheel-meta';
      meta.textContent = project.wheelLabel;
      card.appendChild(meta);

      attachHoverPlayback(card, video);
      card.addEventListener('click', () => openPreview(project));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPreview(project);
        }
      });

      if (centerDial) {
        wheelWrap.insertBefore(card, centerDial);
      } else {
        wheelWrap.appendChild(card);
      }
      wheelCards.push(card);
    });
  }

  if (wheelSection && wheelWrap && wheelCards.length > 0) {
    let idleAngle = 0;
    let scrollProgress = 0;
    const totalWheelCards = wheelCards.length;
    const stepAngle = 360 / totalWheelCards;

    function updateWheelScroll() {
      const rect = wheelSection.getBoundingClientRect();
      const startY = window.innerHeight * 0.45;
      const travel = Math.max(1, window.innerHeight * 0.65);
      scrollProgress = Math.min(1, Math.max(0, (startY - rect.top) / travel));
    }

    function layoutWheel() {
      if (window.innerWidth < 768) {
        wheelCards.forEach((card) => {
          card.style.transform = '';
          card.style.zIndex = '';
        });
        return;
      }

      const wrapW = wheelWrap.clientWidth || window.innerWidth;
      const baseRadius = Math.max(290, Math.min(350, wrapW * 0.28));
      const expandRadius = baseRadius + scrollProgress * Math.min(55, wrapW * 0.05);
      const cardScale = 0.94 + scrollProgress * 0.08;

      wheelCards.forEach((card, index) => {
        const angle = index * stepAngle + idleAngle + scrollProgress * 45;
        const rad = (angle * Math.PI) / 180;
        const x = Math.sin(rad) * expandRadius;
        const y = -Math.cos(rad) * expandRadius;
        card.style.transform =
          'translate(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px) ' +
          'rotate(' + angle.toFixed(2) + 'deg) ' +
          'scale(' + cardScale.toFixed(3) + ')';
        card.style.zIndex = String(Math.round(100 - Math.abs(Math.sin(rad)) * 50));
      });
    }

    window.addEventListener('scroll', updateWheelScroll, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        updateWheelScroll();
        layoutWheel();
      },
      { passive: true }
    );

    updateWheelScroll();
    layoutWheel();

    if (!prefersReducedMotion) {
      function animateWheel() {
        idleAngle = (idleAngle + 0.12) % 360;
        layoutWheel();
        requestAnimationFrame(animateWheel);
      }
      requestAnimationFrame(animateWheel);
    }

    attachElasticOverscroll(wheelWrap);
  }

  /* ------------------------------------------------------------------------
     4. Selected Work Gallery (Rendered from PROJECTS + Skeleton + Empty State)
     ------------------------------------------------------------------------ */
  const tabs = Array.from(document.querySelectorAll('.filter-tab'));
  const searchInput = document.getElementById('work-search');
  const portfolioGrid = document.getElementById('portfolio-grid');
  const skeletonGrid = document.getElementById('skeleton-grid');
  const emptyState = document.getElementById('empty-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  function buildPortfolioCard(project, spanClass) {
    const article = document.createElement('article');
    article.setAttribute('role', 'button');
    article.setAttribute('tabindex', '0');
    article.setAttribute('aria-label', 'Watch ' + project.title);
    article.dataset.projectId = project.id;
    article.dataset.categories = project.categories.join(' ');
    article.className = 'portfolio-card video-preview-trigger ' + spanClass;

    const media = document.createElement('div');
    media.className = 'card-media ' + (project.aspect === '16:9' ? 'aspect-16-9' : 'aspect-9-16');

    const video = createVideoElement(project);
    media.appendChild(video);

    const scrim = document.createElement('div');
    scrim.className = 'card-scrim';
    media.appendChild(scrim);

    const playOverlay = document.createElement('div');
    playOverlay.className = 'card-play-overlay';
    playOverlay.innerHTML =
      '<span class="play-circle"><span class="material-symbols-outlined fill-icon">play_arrow</span></span>';
    media.appendChild(playOverlay);

    const captionBar = document.createElement('div');
    captionBar.className = 'card-caption-bar';
    captionBar.innerHTML =
      '<div class="card-caption-text">' +
      '<span class="card-meta-label">' + project.category + ' • ' + project.aspect + '</span>' +
      '<h3 class="card-title">' + project.title + '</h3>' +
      '</div>' +
      '<span class="card-duration tabular-nums">' + project.duration + '</span>';
    media.appendChild(captionBar);

    article.appendChild(media);

    attachHoverPlayback(article, video);
    article.addEventListener('click', () => openPreview(project));
    article.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPreview(project);
      }
    });

    return article;
  }

  let subgrid8 = null;
  const galleryItems = [];

  if (portfolioGrid) {
    // Row 1: Midnight Drive (col-span-4) + Subgrid-8 (Urban Monolith, Chasing Dusk, Watchmaker's Hand)
    const p0 = PROJECTS.find((p) => p.id === 'midnight-drive');
    const p1 = PROJECTS.find((p) => p.id === 'urban-monolith');
    const p2 = PROJECTS.find((p) => p.id === 'chasing-dusk');
    const p3 = PROJECTS.find((p) => p.id === 'watchmakers-hand');
    const p4 = PROJECTS.find((p) => p.id === 'silent-hours');
    const p5 = PROJECTS.find((p) => p.id === 'desert-echoes');
    const p6 = PROJECTS.find((p) => p.id === 'kinetic-rhythm');
    const p7 = PROJECTS.find((p) => p.id === 'unbroken-mind');

    if (p0) {
      const c0 = buildPortfolioCard(p0, 'col-span-4');
      portfolioGrid.appendChild(c0);
      galleryItems.push({ project: p0, el: c0 });
    }

    subgrid8 = document.createElement('div');
    subgrid8.className = 'col-span-8 subgrid-8';
    subgrid8.id = 'subgrid-8';
    [
      [p1, 'subgrid-span-2'],
      [p2, ''],
      [p3, '']
    ].forEach(([proj, cls]) => {
      if (!proj) return;
      const c = buildPortfolioCard(proj, cls);
      subgrid8.appendChild(c);
      galleryItems.push({ project: proj, el: c });
    });
    portfolioGrid.appendChild(subgrid8);

    // Row 2: Silent Hours (col-span-6) + Desert Echoes (col-span-6)
    [
      [p4, 'col-span-6'],
      [p5, 'col-span-6'],
      // Row 3: Kinetic Rhythm (col-span-4) + Unbroken Mind (col-span-8)
      [p6, 'col-span-4'],
      [p7, 'col-span-8']
    ].forEach(([proj, cls]) => {
      if (!proj) return;
      const c = buildPortfolioCard(proj, cls);
      portfolioGrid.appendChild(c);
      galleryItems.push({ project: proj, el: c });
    });
  }

  let activeFilter = 'all';
  let searchQuery = '';
  let filterTimer = null;

  function renderSkeletons(matching) {
    if (!skeletonGrid) return;
    const count = matching.length > 0 ? Math.min(matching.length, 6) : 3;
    skeletonGrid.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const ref = matching[i]?.project || PROJECTS[i % PROJECTS.length];
      const is16x9 = ref.aspect === '16:9';
      const skel = document.createElement('div');
      skel.className = 'skeleton-card ' + (is16x9 ? 'col-span-6' : 'col-span-4');
      skel.innerHTML =
        '<div class="skeleton-media ' + (is16x9 ? 'aspect-16-9' : 'aspect-9-16') + ' shimmer"></div>';
      skeletonGrid.appendChild(skel);
    }
  }

  function applyFilters(withSkeleton) {
    clearTimeout(filterTimer);
    const q = searchQuery.trim().toLowerCase();

    const matching = galleryItems.filter(({ project }) => {
      const matchesCat = activeFilter === 'all' || project.categories.includes(activeFilter);
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    const commit = () => {
      if (skeletonGrid) skeletonGrid.setAttribute('hidden', '');

      if (matching.length === 0) {
        portfolioGrid?.setAttribute('hidden', '');
        if (emptyState) {
          emptyState.removeAttribute('hidden');
          requestAnimationFrame(() => emptyState.classList.add('is-visible'));
        }
        return;
      }

      if (emptyState) {
        emptyState.classList.remove('is-visible');
        emptyState.setAttribute('hidden', '');
      }
      portfolioGrid?.removeAttribute('hidden');

      const matchEls = new Set(matching.map((m) => m.el));
      galleryItems.forEach(({ el }) => {
        if (matchEls.has(el)) {
          el.removeAttribute('hidden');
          if (!prefersReducedMotion) {
            el.classList.add('is-entering');
            requestAnimationFrame(() => el.classList.remove('is-entering'));
          }
        } else {
          el.setAttribute('hidden', '');
        }
      });

      if (subgrid8) {
        const subChildren = Array.from(subgrid8.querySelectorAll('.portfolio-card'));
        const anySubVisible = subChildren.some((c) => !c.hasAttribute('hidden'));
        if (anySubVisible) {
          subgrid8.removeAttribute('hidden');
        } else {
          subgrid8.setAttribute('hidden', '');
        }
      }
    };

    if (!withSkeleton || prefersReducedMotion) {
      commit();
      return;
    }

    renderSkeletons(matching);
    portfolioGrid?.setAttribute('hidden', '');
    emptyState?.setAttribute('hidden', '');
    skeletonGrid?.removeAttribute('hidden');

    // Wait for first matching video loadeddata if direct video, capped at 240ms
    const firstVideo = matching[0]?.el.querySelector('video');
    if (firstVideo && firstVideo.src && firstVideo.readyState < 2) {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(filterTimer);
        commit();
      };
      firstVideo.addEventListener('loadeddata', done, { once: true });
      filterTimer = setTimeout(done, 450);
    } else {
      filterTimer = setTimeout(commit, 220);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const next = tab.getAttribute('data-filter') || 'all';
      if (next === activeFilter) return;
      activeFilter = next;

      tabs.forEach((t) => {
        const isActive = t === tab;
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
        t.classList.toggle('is-active', isActive);
      });

      applyFilters(true);
    });
  });

  let searchDebounce = null;
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => applyFilters(true), 160);
  });

  resetFiltersBtn?.addEventListener('click', () => {
    activeFilter = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    tabs.forEach((t) => {
      const isAll = t.getAttribute('data-filter') === 'all';
      t.setAttribute('aria-selected', isAll ? 'true' : 'false');
      t.classList.toggle('is-active', isAll);
    });
    applyFilters(true);
  });

  applyFilters(true);
  if (portfolioGrid) attachElasticOverscroll(portfolioGrid);

  /* ------------------------------------------------------------------------
     5. Elastic Overscroll Swipe Physics (Mobile & Tablet)
     ------------------------------------------------------------------------ */
  function attachElasticOverscroll(container) {
    let startX = 0;
    let isPulling = false;

    const isHorizontalStrip = () =>
      window.innerWidth < 768 && container.scrollWidth > container.clientWidth;

    const rubberBand = (delta) => {
      const sign = delta < 0 ? -1 : 1;
      const abs = Math.abs(delta);
      return (sign * (abs * 0.34)) / (1 + abs / 240);
    };

    container.addEventListener(
      'touchstart',
      (e) => {
        if (!isHorizontalStrip() || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        container.style.transition = 'none';
      },
      { passive: true }
    );

    container.addEventListener(
      'touchmove',
      (e) => {
        if (!isHorizontalStrip() || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const atStart = container.scrollLeft <= 1;
        const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 1;

        if ((atStart && dx > 0) || (atEnd && dx < 0)) {
          isPulling = true;
          container.style.transform = 'translate3d(' + rubberBand(dx).toFixed(1) + 'px, 0, 0)';
        } else if (isPulling) {
          isPulling = false;
          container.style.transform = 'translate3d(0, 0, 0)';
        }
      },
      { passive: true }
    );

    const springBack = () => {
      if (!isPulling) return;
      isPulling = false;
      container.style.transition = 'transform 420ms cubic-bezier(0.22, 1.2, 0.36, 1)';
      container.style.transform = 'translate3d(0, 0, 0)';
    };

    container.addEventListener('touchend', springBack, { passive: true });
    container.addEventListener('touchcancel', springBack, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Video Lightbox Modal (<dialog>)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('preview-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFrame = document.getElementById('modal-video-frame');
  const modalNotes = document.getElementById('modal-notes');
  const modalExternalBtn = document.getElementById('modal-external-btn');
  const closeBtn = document.getElementById('modal-close-btn');
  const dismissBtn = document.getElementById('modal-dismiss-btn');
  const bookBtn = document.getElementById('modal-book-btn');

  function closeModalCleanly() {
    if (!modal) return;
    if (modalFrame) {
      const vid = modalFrame.querySelector('video');
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
        vid.removeAttribute('src');
        vid.load();
      }
      modalFrame.innerHTML = '';
    }
    if (modal.open) modal.close();
  }

  function openPreview(project) {
    if (!modal || !modalFrame) return;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.category + ' • ' + project.duration + ' • ' + project.aspect;
    if (modalNotes) modalNotes.textContent = project.description;

    modalFrame.classList.toggle('is-vertical', project.aspect === '9:16');
    modalFrame.innerHTML = '';

    const embedUrl = getEmbedUrl(project.videoUrl);
    if (embedUrl) {
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.title = project.title;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      modalFrame.appendChild(iframe);
    } else {
      const video = document.createElement('video');
      video.poster = project.poster;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      if (!isPlaceholderUrl(project.videoUrl)) {
        video.src = project.videoUrl;
      }
      modalFrame.appendChild(video);
    }

    if (modalExternalBtn) {
      if (project.externalLink) {
        modalExternalBtn.href = project.externalLink;
        modalExternalBtn.removeAttribute('hidden');
      } else {
        modalExternalBtn.setAttribute('hidden', '');
      }
    }

    modal.showModal();
  }

  [closeBtn, dismissBtn, bookBtn].forEach((btn) => {
    btn?.addEventListener('click', closeModalCleanly);
  });

  modal?.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModalCleanly();
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModalCleanly();
  });

  /* ------------------------------------------------------------------------
     7. Contact / Booking Form (Live Inline Validation + Morphing Submit)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('booking-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusNote = document.getElementById('form-status-note');

  if (form && submitBtn) {
    const fields = {
      name: {
        el: document.getElementById('field-name'),
        err: document.getElementById('error-name'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
      },
      email: {
        el: document.getElementById('field-email'),
        err: document.getElementById('error-email'),
        validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.')
      },
      type: {
        el: document.getElementById('field-type'),
        err: document.getElementById('error-type'),
        validate: (v) => (v ? '' : 'Please select a project type.')
      },
      message: {
        el: document.getElementById('field-message'),
        err: document.getElementById('error-message'),
        validate: (v) => (v.trim().length >= 10 ? '' : 'Share a brief summary (at least 10 characters).')
      }
    };

    const validateField = (key) => {
      const f = fields[key];
      if (!f?.el || !f?.err) return true;
      const wrap = f.el.closest('.form-field');
      const msg = f.validate(f.el.value);
      f.err.textContent = msg;
      wrap?.classList.toggle('is-invalid', Boolean(msg));
      wrap?.classList.toggle('is-valid', !msg);
      return !msg;
    };

    Object.keys(fields).forEach((key) => {
      const el = fields[key].el;
      if (!el) return;
      el.addEventListener('blur', () => validateField(key));
      el.addEventListener('input', () => {
        if (el.closest('.form-field')?.classList.contains('is-invalid') || el.value.trim().length > 0) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitBtn.dataset.state === 'sending') return;

      const valid = Object.keys(fields).map(validateField).every(Boolean);
      if (!valid) {
        form.classList.remove('is-shaking');
        void form.offsetWidth;
        form.classList.add('is-shaking');
        if (statusNote) statusNote.textContent = 'Please fix the highlighted fields above.';
        form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea')?.focus();
        return;
      }

      submitBtn.dataset.state = 'sending';
      submitBtn.disabled = true;
      if (statusNote) statusNote.textContent = '';

      setTimeout(() => {
        submitBtn.dataset.state = 'sent';
        if (statusNote) statusNote.textContent = 'Thanks! Yogesh will reply to your inquiry within 24 hours.';
        form.reset();
        form.querySelectorAll('.form-field').forEach((w) => w.classList.remove('is-valid', 'is-invalid'));

        setTimeout(() => {
          submitBtn.dataset.state = 'idle';
          submitBtn.disabled = false;
        }, 3500);
      }, 900);
    });
  }
})();
