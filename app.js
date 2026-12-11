(function () {
  'use strict';

  var OFFER_URL = 'https://trkoffer.org/cl/v/d23646';
  var MATCH_COST_COINS = 9;

  var MODEL_NAME_POOL = [
    'Amelia',
    'Olivia',
    'Emma',
    'Charlotte',
    'Ava',
    'Sophia',
    'Isabella',
    'Mia',
    'Evelyn',
    'Harper',
    'Luna',
    'Camila',
    'Elizabeth',
    'Eleanor',
    'Ella',
    'Abigail',
    'Emily',
    'Avery',
    'Scarlett',
    'Grace',
    'Chloe',
    'Victoria',
    'Riley',
    'Aria',
    'Lily',
    'Nora',
    'Zoey',
    'Hannah',
    'Stella',
    'Natalie',
    'Madison',
    'Layla',
    'Penelope',
    'Audrey',
    'Claire',
    'Lucy',
    'Brooklyn',
    'Savannah',
    'Bella',
    'Skylar',
    'Paisley',
    'Anna',
    'Caroline',
    'Sarah',
    'Allison',
    'Samantha',
    'Hailey',
    'Julia',
    'Kennedy',
    'Maya',
  ];

  var IMAGE_EXTENSIONS = ['.jpg', '.png', '.webp', '.web', '.jpeg', '.avif', '.gif'];

  var LANGUAGES = [
    { code: 'en', label: 'EN', name: 'English', dir: 'ltr' },
    { code: 'ar', label: 'AR', name: 'العربية', dir: 'rtl' },
    { code: 'de', label: 'DE', name: 'Deutsch', dir: 'ltr' },
    { code: 'es', label: 'ES', name: 'Español', dir: 'ltr' },
    { code: 'fr', label: 'FR', name: 'Français', dir: 'ltr' },
  ];

  var COPY = {
    en: {
      headline: 'Sexy Video Call with Hot Girls',
      supporting: 'Discover new people and enjoy spontaneous video conversations.',
      cta: 'Enter & Start Matching',
      caption: '18+ Only · Anonymous Entry · Browser Video Ready',
    },
    es: {
      headline: 'Sexy Video Call with Hot Girls',
      supporting: 'Descubre nuevas personas y disfruta de conversaciones espontáneas en video.',
      cta: 'Enter & Start Matching',
      caption: 'Solo 18+ · Acceso Anónimo · Video en Navegador',
    },
    fr: {
      headline: 'Sexy Video Call with Hot Girls',
      supporting: 'Découvrez de nouvelles personnes et profitez de conversations vidéo spontanées.',
      cta: 'Enter & Start Matching',
      caption: '18+ Uniquement · Accès Anonyme · Vidéo Navigateur',
    },
    de: {
      headline: 'Sexy Video Call with Hot Girls',
      supporting: 'Entdecke neue Menschen und genieße spontane Videogespräche.',
      cta: 'Enter & Start Matching',
      caption: 'Nur 18+ · Anonymer Zugang · Browser-Video',
    },
    ar: {
      headline: 'Sexy Video Call with Hot Girls',
      supporting: 'تعرّف على أشخاص جدد واستمتع بمحادثات فيديو عفوية.',
      cta: 'Enter & Start Matching',
      caption: 'للبالغين 18+ فقط · دخول مجهول · فيديو مباشر عبر المتصفح',
    },
  };

  var DEFAULT_IMAGE_PATHS = [
    'images/elena.jpg',
    'images/camila.jpg',
    'images/sora.jpg',
    'images/nadia.jpg',
    'images/clara.jpg',
  ];

  var CURATED_META = {
    camila: {
      region: 'America',
      country: 'USA',
      city: 'Miami',
      languages: ['Spanish', 'English'],
      isNew: true,
      intro:
        'Fiery Latina who loves late-night secrets & spontaneous 1-on-1 dares 🔥 Tap Try Video Call and show me what makes you blush when nobody is watching.',
    },
    amelia: {
      region: 'Europe',
      country: 'UK',
      city: 'London',
      languages: ['English'],
      isNew: true,
      intro:
        'Sweet accent with a naughty streak 💋 Up late in bed right now looking for someone bold enough to turn my camera on tonight.',
    },
    sophia: {
      region: 'Europe',
      country: 'Italy',
      city: 'Milan',
      languages: ['English', 'Italian'],
      isNew: true,
      intro:
        'Italian temptation with late-night bedroom energy ✨ Let’s skip the small talk on a private 1-on-1 video call and get closer.',
    },
    luna: {
      region: 'America',
      country: 'USA',
      city: 'Los Angeles',
      languages: ['English', 'Spanish'],
      isNew: false,
      intro:
        'Cozy lights, zero rules 😘 Tap Try Video Call and tell me your wildest secret one-on-one while nobody else is watching.',
    },
  };

  var FALLBACK_BIOS = [
    'Up late in bed with my cam ready 💋 Tap Try Video Call and tell me your wildest secret one-on-one.',
    'Feeling playful tonight 🔥 Come say hi on private cam and see how close we can get without anyone watching.',
    'Cozy room, soft lights, zero rules 😘 Looking for a bold partner to tease and flirt with live right now.',
    'Always ready for spontaneous late-night video fun ✨ Turn your camera on and let me take the lead tonight.',
    'Sweet smile, naughty mind 🍷 Hit Try Video Call if you want real private attention right now.',
    'Warm nights & zero inhibitions 💫 Whisper what you are craving on private video — I never hold back.',
    'Just got comfortable in my room 💋 Looking for a confident guy who knows how to keep things exciting live.',
  ];

  var FALLBACK_LOCS = [
    { region: 'America', country: 'USA', city: 'Los Angeles', languages: ['English', 'Spanish'] },
    { region: 'Europe', country: 'France', city: 'Paris', languages: ['French', 'English'] },
    { region: 'Europe', country: 'Spain', city: 'Madrid', languages: ['Spanish', 'English'] },
    { region: 'America', country: 'USA', city: 'Miami', languages: ['English', 'Spanish'] },
    { region: 'Europe', country: 'Italy', city: 'Milan', languages: ['Italian', 'English'] },
    { region: 'Asia', country: 'Japan', city: 'Tokyo', languages: ['English', 'Japanese'] },
  ];

  var CALLER_HANDLES = [
    'Adam3489',
    'Liam9021',
    'Noah4410',
    'Mason7742',
    'Lucas2098',
    'Ethan6312',
    'Jake5580',
    'Ryan1194',
    'Tyler8831',
    'Chris4072',
    'Daniel9150',
    'Kevin6820',
    'Alex3349',
    'Marco7104',
    'Samir5281',
    'Omar8490',
    'David2615',
    'Leo7792',
    'Julian3108',
    'Mark9542',
    'Victor6014',
    'Ben4829',
    'Dylan7391',
    'Eric1940',
    'Sean8625',
    'Max5038',
    'Nathan2471',
    'Brandon6913',
    'Carlos3840',
    'Justin7256',
    'Trevor4189',
    'Andre9032',
    'Matteo6417',
    'Kieran5804',
    'Zack1293',
    'Hector7648',
  ];

  function randomCoins() {
    return Math.floor(Math.random() * 12) + 9; // 9..20 coins
  }

  function shuffleArray(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function normalizePath(rawPath) {
    var clean = String(rawPath || '').trim();
    if (!clean) return '';
    if (!/^(https?:|\/|images\/)/i.test(clean)) {
      clean = 'images/' + clean;
    }
    return clean;
  }

  function extractStemAndWords(imagePath) {
    var file = String(imagePath).split(/[\\/]/).pop() || '';
    try {
      file = decodeURIComponent(file);
    } catch (_e) {
      // Keep raw filename
    }
    var rawStem = file.replace(/\.[^.]+$/, '').toLowerCase();
    var words = rawStem
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return {
      stem: rawStem.replace(/[^a-z0-9]/g, ''),
      words: words,
    };
  }

  function findPoolMatchIndex(imagePath, remainingPool) {
    var info = extractStemAndWords(imagePath);
    if (!info.stem) return -1;

    // 1) Exact match (e.g. camila.jpg, Sophia.png, maya.web)
    for (var i = 0; i < remainingPool.length; i += 1) {
      if (remainingPool[i].toLowerCase() === info.stem) {
        return i;
      }
    }

    // 2) Word token match (e.g. amelia_1.webp)
    for (var j = 0; j < remainingPool.length; j += 1) {
      if (info.words.indexOf(remainingPool[j].toLowerCase()) !== -1) {
        return j;
      }
    }
    return -1;
  }

  function createModelItem(cleanPath, displayName, index) {
    var key = displayName.toLowerCase().replace(/[^a-z0-9]/g, '');
    var curated = CURATED_META[key];

    var hash = index;
    for (var i = 0; i < key.length; i += 1) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    var loc = FALLBACK_LOCS[hash % FALLBACK_LOCS.length];

    return {
      id: 'model-' + index + '-' + (key || 'img'),
      image: cleanPath,
      displayName: displayName,
      country: curated ? curated.country : loc.country,
      city: curated ? curated.city : loc.city,
      region: curated ? curated.region : loc.region,
      languages: curated ? curated.languages : loc.languages,
      isNew: curated ? Boolean(curated.isNew) : hash % 3 === 0,
      intro: curated ? curated.intro : FALLBACK_BIOS[hash % FALLBACK_BIOS.length],
      coinsPerMin: randomCoins(),
    };
  }

  /**
   * 2-Pass Name Pool + Pop-Out:
   * 1) If a filename matches any name in MODEL_NAME_POOL, assign that exact name & pop it out.
   * 2) Pop random unused names from the remaining shuffled pool for every other file.
   */
  function buildModelsFromPaths(paths) {
    var seen = {};
    var uniquePaths = [];
    paths.forEach(function (raw) {
      var p = normalizePath(raw);
      if (!p || /mobile-showcase\./i.test(p)) return;
      var dedupeKey = p.toLowerCase();
      if (!seen[dedupeKey]) {
        seen[dedupeKey] = true;
        uniquePaths.push(p);
      }
    });

    var remainingPool = shuffleArray(MODEL_NAME_POOL);
    var assignedNames = new Array(uniquePaths.length);

    // Pass 1: exact or word-matched names from file get popped out first
    for (var i = 0; i < uniquePaths.length; i += 1) {
      var matchIdx = findPoolMatchIndex(uniquePaths[i], remainingPool);
      if (matchIdx !== -1) {
        assignedNames[i] = remainingPool.splice(matchIdx, 1)[0];
      }
    }

    // Pass 2: pop random unused names for remaining images
    var refill = [];
    for (var k = 0; k < uniquePaths.length; k += 1) {
      if (assignedNames[k]) continue;
      if (remainingPool.length > 0) {
        assignedNames[k] = remainingPool.pop();
      } else {
        if (refill.length === 0) refill = shuffleArray(MODEL_NAME_POOL);
        assignedNames[k] = refill.pop();
      }
    }

    var models = uniquePaths.map(function (p, idx) {
      var fallbackName = MODEL_NAME_POOL[idx % MODEL_NAME_POOL.length];
      return createModelItem(p, assignedNames[idx] || fallbackName, idx);
    });

    return shuffleArray(models);
  }

  function loadConfiguredImagePaths() {
    var list = window.SEXYHOTLINE_MODEL_IMAGES;
    if (Array.isArray(list) && list.length > 0) {
      return list.filter(function (p) {
        return typeof p === 'string' && p.trim().length > 0 && !/mobile-showcase\./i.test(p);
      });
    }
    return DEFAULT_IMAGE_PATHS;
  }

  function shuffleModels(list) {
    return shuffleArray(list).map(function (m) {
      return Object.assign({}, m, { coinsPerMin: randomCoins() });
    });
  }

  function buildRandomCallNotifications(modelsList) {
    var girlNames = modelsList.map(function (m) {
      return m.displayName;
    });
    if (girlNames.length === 0) {
      girlNames = MODEL_NAME_POOL.slice(0, 10);
    }

    var handles = shuffleArray(CALLER_HANDLES);
    var updates = handles.map(function (handle, idx) {
      var mins = Math.floor(Math.random() * 14) + 1;
      var minLabel = mins === 1 ? '1min' : mins + 'mins';
      var girl = girlNames[idx % girlNames.length];
      var kind = (idx + Math.floor(Math.random() * 3)) % 5;

      if (kind === 0) return handle + ' is currently on Call for ' + minLabel;
      if (kind === 1) return handle + ' is on Live Meet with ' + girl + ' · ' + minLabel;
      if (kind === 2) return handle + ' started a private Video Call (' + minLabel + ')';
      if (kind === 3) return handle + ' & ' + girl + ' are on Call for ' + minLabel;
      return handle + ' just joined 1-on-1 cam · ' + minLabel + ' ago';
    });

    return shuffleArray(updates);
  }

  function storageGet(key, fallback) {
    try {
      var val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function storageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_e) {
      // Ignore file:// storage restrictions
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var initialModels = buildModelsFromPaths(loadConfiguredImagePaths());

  var state = {
    lang: storageGet('sh_lang', 'en'),
    ageAccepted: storageGet('sh_age_ok', '0') === '1',
    coins: parseInt(storageGet('sh_coins', '0'), 10) || 0,
    ledger: (function () {
      try {
        return JSON.parse(storageGet('sh_ledger', '[]')) || [];
      } catch (_e) {
        return [];
      }
    })(),
    favorites: (function () {
      try {
        return JSON.parse(storageGet('sh_favorites', '[]')) || [];
      } catch (_e) {
        return [];
      }
    })(),
    history: [],
    gender: storageGet('sh_gender', 'female'),
    sessionId: storageGet('sh_sess', '') || 'local_' + Math.random().toString(36).slice(2, 10),
    models: initialModels,
    notifications: buildRandomCallNotifications(initialModels),
    notificationIndex: 0,
    notificationTimer: null,
    activeTab: 'discover',
    pendingEntryProfile: null,
    previewProfile: null,
    callProfile: null,
    countdownTimer: null,
    countdownSec: 180,
    callTimer: null,
    callSec: 0,
    stream: null,
    micOn: true,
    camOn: true,
  };

  storageSet('sh_sess', state.sessionId);

  function el(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    var root = el('toast-root');
    if (!root) return;
    root.innerHTML = '<div class="toast-pill">' + escapeHtml(msg) + '</div>';
    window.clearTimeout(root._t);
    root._t = window.setTimeout(function () {
      root.innerHTML = '';
    }, 3000);
  }

  function saveWallet() {
    storageSet('sh_coins', String(state.coins));
    storageSet('sh_ledger', JSON.stringify(state.ledger.slice(0, 40)));
    renderWalletUI();
  }

  function addLedger(type, amount, reason) {
    state.ledger.unshift({
      type: type,
      amount: amount,
      reason: reason,
      at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }

  function renderLanguageBars() {
    var t = COPY[state.lang] || COPY.en;
    var langObj = LANGUAGES.find(function (l) {
      return l.code === state.lang;
    });
    document.documentElement.lang = state.lang;
    document.documentElement.dir = langObj ? langObj.dir : 'ltr';

    el('hero-headline').textContent = t.headline;
    el('hero-supporting').textContent = t.supporting;
    el('hero-cta-label').textContent = t.cta;
    el('hero-caption').textContent = t.caption;

    var topHtml = LANGUAGES.map(function (item) {
      return (
        '<button type="button" class="lang-btn ' +
        (item.code === state.lang ? 'active' : '') +
        '" data-lang="' +
        item.code +
        '">' +
        item.label +
        '</button>'
      );
    }).join('');
    el('landing-lang-bar').innerHTML = topHtml;

    var footerHtml = LANGUAGES.map(function (item) {
      return (
        '<button type="button" class="' +
        (item.code === state.lang ? 'active' : '') +
        '" data-lang="' +
        item.code +
        '">' +
        item.name +
        '</button>'
      );
    }).join('');
    el('footer-lang-links').innerHTML = footerHtml;

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lang = btn.getAttribute('data-lang') || 'en';
        storageSet('sh_lang', state.lang);
        renderLanguageBars();
      });
    });
  }

  // Probe alternate image extensions (.png, .webp, .web, .jpeg) if extension in images/ differs
  function attachSmartImageFallback(container) {
    container.querySelectorAll('img[data-model-id]').forEach(function (img) {
      img.addEventListener('error', function () {
        var tried = parseInt(img.getAttribute('data-ext-try') || '0', 10);
        if (tried >= IMAGE_EXTENSIONS.length) {
          // Remove broken card cleanly if file was deleted from disk
          var id = img.getAttribute('data-model-id');
          state.models = state.models.filter(function (m) {
            return m.id !== id;
          });
          var card = img.closest('.profile-card');
          if (card && card.parentNode) {
            card.parentNode.removeChild(card);
          }
          return;
        }
        var orig = img.getAttribute('src') || '';
        var stem = orig.replace(/\.[^.]+$/, '');
        var nextExt = IMAGE_EXTENSIONS[tried];
        img.setAttribute('data-ext-try', String(tried + 1));
        if (stem + nextExt !== orig) {
          img.src = stem + nextExt;
        }
      });
    });
  }

  function buildProfileCardHTML(profile) {
    var isFav = state.favorites.indexOf(profile.id) !== -1;
    return (
      '<article class="profile-card">' +
      '  <button type="button" class="profile-card-btn" data-open-profile="' +
      escapeHtml(profile.id) +
      '">' +
      '    <img class="profile-card-img" data-model-id="' +
      escapeHtml(profile.id) +
      '" src="' +
      escapeHtml(profile.image) +
      '" alt="' +
      escapeHtml(profile.displayName) +
      '" loading="lazy" />' +
      '    <div class="profile-card-scrim"></div>' +
      (profile.isNew ? '<span class="badge-new">New</span>' : '') +
      '    <div class="profile-card-bottom">' +
      '      <div class="profile-meta">' +
      '        <div class="profile-name">' +
      escapeHtml(profile.displayName) +
      '</div>' +
      '        <div class="profile-sub">' +
      '          <span class="online-text"><span class="pulse-dot"></span>Online</span>' +
      '          <span>·</span>' +
      '          <span class="coin-rate"><span class="coin-dot"></span>' +
      profile.coinsPerMin +
      '</span>' +
      '        </div>' +
      '      </div>' +
      '      <span class="card-cam-circle" aria-hidden="true"><span class="icon-cam"></span></span>' +
      '    </div>' +
      '  </button>' +
      '  <button type="button" class="fav-card-btn ' +
      (isFav ? 'saved' : '') +
      '" data-toggle-fav="' +
      escapeHtml(profile.id) +
      '" aria-label="Toggle favorite">' +
      (isFav ? '♥' : '♡') +
      '</button>' +
      '</article>'
    );
  }

  function bindCardEvents(container) {
    attachSmartImageFallback(container);

    container.querySelectorAll('[data-open-profile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-open-profile');
        var profile = state.models.find(function (m) {
          return m.id === id;
        });
        if (!profile) return;
        if (el('stage-lobby').classList.contains('hidden')) {
          enterApp(profile);
        } else {
          openPreviewModal(profile);
        }
      });
    });

    container.querySelectorAll('[data-toggle-fav]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-toggle-fav');
        var idx = state.favorites.indexOf(id);
        if (idx === -1) {
          state.favorites.push(id);
          showToast('Saved to favorites.');
        } else {
          state.favorites.splice(idx, 1);
          showToast('Removed from favorites.');
        }
        storageSet('sh_favorites', JSON.stringify(state.favorites));
        renderAllCards();
        renderFavorites();
      });
    });
  }

  function renderDiscoverGrid() {
    var grid = el('discover-grid');
    grid.innerHTML = state.models.map(buildProfileCardHTML).join('');
    bindCardEvents(grid);
  }

  function renderAllCards() {
    el('hero-avatar-stack').innerHTML = state.models
      .slice(0, 4)
      .map(function (m) {
        return '<img src="' + escapeHtml(m.image) + '" alt="' + escapeHtml(m.displayName) + '" />';
      })
      .join('');

    var landingGrid = el('landing-preview-grid');
    landingGrid.innerHTML = state.models.slice(0, 4).map(buildProfileCardHTML).join('');
    bindCardEvents(landingGrid);

    var matchGrid = el('match-browse-grid');
    matchGrid.innerHTML = state.models.slice(0, 4).map(buildProfileCardHTML).join('');
    bindCardEvents(matchGrid);

    renderDiscoverGrid();
  }

  // Merge newly discovered image paths into state.models without discarding current names unless paths changed
  function applyDiscoveredImagePaths(foundPaths) {
    if (!foundPaths || foundPaths.length === 0) return;
    var existingByLower = {};
    state.models.forEach(function (m) {
      existingByLower[m.image.toLowerCase()] = m;
    });

    var hasNew = foundPaths.some(function (p) {
      return !existingByLower[normalizePath(p).toLowerCase()];
    });
    if (!hasNew) return;

    var combinedPaths = state.models
      .map(function (m) {
        return m.image;
      })
      .concat(foundPaths);
    state.models = buildModelsFromPaths(combinedPaths);
    state.notifications = buildRandomCallNotifications(state.models);
    renderAllCards();
    renderFavorites();
  }

  // Background auto-discovery for images dropped into static-site/images/ (works via HTTP OR file://!)
  function discoverLocalFolderImages() {
    // 1) Over HTTP(S): try Express /api/models or Apache/Python/VSCode images/ HTML directory index
    if (window.location && /^https?:$/i.test(window.location.protocol)) {
      window
        .fetch('/api/models')
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (data) {
          if (data && Array.isArray(data.images) && data.images.length > 0) {
            applyDiscoveredImagePaths(
              data.images.map(function (p) {
                return String(p).replace(/^\/+/, '');
              })
            );
            return;
          }
          // Try static directory index fallback (e.g. python3 -m http.server)
          return window
            .fetch('images/')
            .then(function (r) {
              return r.ok ? r.text() : '';
            })
            .then(function (html) {
              if (!html) return;
              var matches = html.match(/href=["']([^"']+\.(?:jpe?g|png|webp|web|avif|gif))["']/gi);
              if (!matches) return;
              var parsed = matches.map(function (attr) {
                var href = attr.replace(/^href=["']|["']$/gi, '').split('/').pop();
                return 'images/' + href;
              });
              applyDiscoveredImagePaths(parsed);
            });
        })
        .catch(function () {
          // Ignore HTTP probe failure
        });
    }

    // 2) Over file:// (and static hosting): probe all 50 pool names across .jpg, .png, .webp, .web, .jpeg
    var knownSet = {};
    state.models.forEach(function (m) {
      knownSet[m.image.toLowerCase()] = true;
    });

    var probeExts = ['.jpg', '.png', '.webp', '.web', '.jpeg'];
    var discovered = [];
    var pending = 0;

    function finishProbe() {
      if (discovered.length > 0) {
        applyDiscoveredImagePaths(discovered);
      }
    }

    MODEL_NAME_POOL.forEach(function (name) {
      var variants = [name.toLowerCase(), name];
      variants.forEach(function (stem) {
        probeExts.forEach(function (ext) {
          var candidate = 'images/' + stem + ext;
          if (knownSet[candidate.toLowerCase()]) return;
          knownSet[candidate.toLowerCase()] = true;
          pending += 1;
          var probe = new window.Image();
          probe.onload = function () {
            discovered.push(candidate);
            pending -= 1;
            if (pending === 0) finishProbe();
          };
          probe.onerror = function () {
            pending -= 1;
            if (pending === 0) finishProbe();
          };
          probe.src = candidate;
        });
      });
    });
  }

  function renderNextCallNotification() {
    var textEl = el('live-call-update-text');
    if (!textEl || state.notifications.length === 0) return;
    var msg = state.notifications[state.notificationIndex % state.notifications.length];
    textEl.classList.remove('slide-in');
    void textEl.offsetWidth;
    textEl.textContent = msg;
    textEl.classList.add('slide-in');
  }

  function startNotificationSlider() {
    renderNextCallNotification();
    window.clearInterval(state.notificationTimer);
    state.notificationTimer = window.setInterval(function () {
      state.notificationIndex = (state.notificationIndex + 1) % state.notifications.length;
      renderNextCallNotification();
    }, 3400);
  }

  function renderFavorites() {
    var favDot = el('fav-dot');
    if (state.favorites.length > 0) favDot.classList.remove('hidden');
    else favDot.classList.add('hidden');

    var favModels = state.models.filter(function (m) {
      return state.favorites.indexOf(m.id) !== -1;
    });
    var box = el('favorites-list');
    if (favModels.length === 0) {
      box.innerHTML =
        '<div class="empty-box" style="text-align:center"><p>No favorites yet. Tap the heart on any online girl to save her here.</p></div>';
      return;
    }
    box.innerHTML = favModels
      .map(function (m) {
        return (
          '<div class="list-row">' +
          '  <div class="row-left"><img src="' +
          escapeHtml(m.image) +
          '" alt="" /><div><strong>' +
          escapeHtml(m.displayName) +
          '</strong><div><small>' +
          escapeHtml(m.country) +
          '</small></div></div></div>' +
          '  <button type="button" class="mini-call-btn" data-fav-call="' +
          escapeHtml(m.id) +
          '">Call</button>' +
          '</div>'
        );
      })
      .join('');

    box.querySelectorAll('[data-fav-call]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-fav-call');
        var p = state.models.find(function (m) {
          return m.id === id;
        });
        if (p) openPreviewModal(p);
      });
    });
  }

  function renderHistory() {
    var box = el('history-list');
    if (state.history.length === 0) {
      box.innerHTML =
        '<div class="empty-box" style="text-align:center"><p>No call sessions yet from this visit.</p></div>';
      return;
    }
    box.innerHTML = state.history
      .map(function (item) {
        return (
          '<div class="list-row">' +
          '  <div class="row-left"><div><strong>' +
          escapeHtml(item.name) +
          '</strong><div><small class="mono">' +
          item.seconds +
          's · ' +
          escapeHtml(item.at) +
          '</small></div></div></div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderWalletUI() {
    el('lobby-coins-count').textContent = String(state.coins);
    el('wallet-balance-num').textContent = String(state.coins);
    el('call-coins-count').textContent = String(state.coins);
    el('wallet-session-id').textContent = state.sessionId;

    var listEl = el('wallet-ledger-list');
    if (state.ledger.length === 0) {
      listEl.innerHTML = '<p style="font-size:12px;opacity:.7">No verified transactions yet.</p>';
      return;
    }
    listEl.innerHTML = state.ledger
      .map(function (entry) {
        var sign = entry.type === 'credit' ? '+' : '-';
        var color = entry.type === 'credit' ? '#51cf66' : '#ff5c9d';
        return (
          '<div class="list-row">' +
          '  <div><strong>' +
          escapeHtml(entry.reason) +
          '</strong><div><small class="mono">' +
          escapeHtml(entry.at) +
          '</small></div></div>' +
          '  <strong class="mono" style="color:' +
          color +
          '">' +
          sign +
          entry.amount +
          '</strong>' +
          '</div>'
        );
      })
      .join('');
  }

  function switchLobbyTab(tabName) {
    state.activeTab = tabName;
    ['discover', 'favorites', 'match', 'history', 'wallet'].forEach(function (t) {
      el('tab-' + t).classList.toggle('hidden', t !== tabName);
    });
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    el('stage-lobby').classList.toggle('match-bg', tabName !== 'discover');
  }

  function enterApp(profile) {
    if (!state.ageAccepted) {
      state.pendingEntryProfile = profile || null;
      el('modal-age').classList.remove('hidden');
      return;
    }
    el('stage-landing').classList.add('hidden');
    el('stage-lobby').classList.remove('hidden');
    switchLobbyTab('discover');
    if (profile) openPreviewModal(profile);
  }

  function openPreviewModal(profile) {
    state.previewProfile = profile;
    el('preview-photo').src = profile.image;
    el('preview-photo').alt = profile.displayName;
    el('preview-name').textContent = profile.displayName;
    el('preview-location').textContent =
      profile.city + ', ' + profile.country + ' · ' + profile.languages.join(', ');
    el('preview-bio').textContent = profile.intro;
    el('preview-rate-note').textContent =
      'Private 1-on-1 cam · ' + profile.coinsPerMin + ' coins/min';
    el('modal-preview').classList.remove('hidden');
  }

  function closePreviewModal() {
    state.previewProfile = null;
    el('modal-preview').classList.add('hidden');
  }

  function formatMMSS(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function openCoinUnlockModal(profile, requiredCost) {
    state.countdownSec = 180;
    el('unlock-countdown').textContent = formatMMSS(state.countdownSec);
    window.clearInterval(state.countdownTimer);
    state.countdownTimer = window.setInterval(function () {
      state.countdownSec = state.countdownSec > 0 ? state.countdownSec - 1 : 180;
      el('unlock-countdown').textContent = formatMMSS(state.countdownSec);
    }, 1000);

    el('unlock-balance-eyebrow').textContent = 'COIN BALANCE: ' + state.coins;

    var pill = el('unlock-target-pill');
    if (profile) {
      pill.classList.remove('hidden');
      pill.innerHTML =
        '<img src="' +
        escapeHtml(profile.image) +
        '" alt="" />' +
        '<span class="pulse-dot"></span>' +
        '<span>' +
        escapeHtml(profile.displayName) +
        ' · Online Now</span>';
      el('unlock-heading').textContent = 'Not Enough Coins to Make This Call';
      el('unlock-subheading').textContent =
        profile.displayName +
        ' is online now. Visit the offer page to see the available options.';
    } else {
      pill.classList.add('hidden');
      pill.innerHTML = '';
      el('unlock-heading').textContent = 'Not Enough Coins to Start Matching';
      el('unlock-subheading').textContent =
        'Visit the offer page to see the available options before continuing.';
    }

    var missing = Math.max(0, requiredCost - state.coins);
    el('unlock-needed-text').innerHTML =
      'Needed: <strong>' +
      requiredCost +
      '</strong> coins' +
      (missing > 0 ? ' <span style="color:#ff5c9d">(' + missing + ' short)</span>' : '');

    el('unlock-get-coins-link').href = OFFER_URL;
    el('modal-coin-unlock').classList.remove('hidden');
  }

  function closeCoinUnlockModal() {
    window.clearInterval(state.countdownTimer);
    el('modal-coin-unlock').classList.add('hidden');
  }

  function attemptCallProfile(profile) {
    var cost = profile.coinsPerMin || MATCH_COST_COINS;
    if (state.coins < cost) {
      openCoinUnlockModal(profile, cost);
      return;
    }
    state.coins -= cost;
    addLedger('debit', cost, 'Video call with ' + profile.displayName);
    saveWallet();
    startCallRoom(profile);
  }

  function attemptFindMatch() {
    if (state.coins < MATCH_COST_COINS) {
      openCoinUnlockModal(null, MATCH_COST_COINS);
      return;
    }
    state.coins -= MATCH_COST_COINS;
    addLedger('debit', MATCH_COST_COINS, '1-on-1 Match');
    saveWallet();
    startCallRoom(null);
  }

  function startCallRoom(profile) {
    state.callProfile = profile;
    state.callSec = 0;
    el('call-peer-name').textContent = profile
      ? profile.displayName + ' (Private Cam)'
      : 'Waiting Room';
    el('call-room-title').textContent = profile
      ? 'Connecting to ' + profile.displayName
      : 'Waiting Room — Local Preview';
    el('call-timer').textContent = '00:00 · Local Camera Ready';
    el('call-chat-log').innerHTML = '';
    el('stage-call').classList.remove('hidden');

    window.clearInterval(state.callTimer);
    state.callTimer = window.setInterval(function () {
      state.callSec += 1;
      el('call-timer').textContent = formatMMSS(state.callSec) + ' · Local Camera Ready';
    }, 1000);
  }

  function exitCallRoom() {
    window.clearInterval(state.callTimer);
    if (state.stream) {
      state.stream.getTracks().forEach(function (t) {
        t.stop();
      });
      state.stream = null;
    }
    el('local-cam-video').classList.add('hidden');
    el('call-placeholder').classList.remove('hidden');
    if (state.callSec > 0) {
      state.history.unshift({
        name: state.callProfile ? state.callProfile.displayName : 'Match Session',
        seconds: state.callSec,
        at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      renderHistory();
    }
    el('stage-call').classList.add('hidden');
  }

  function enableCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Camera preview is unavailable in this browser.');
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' }, audio: true })
      .then(function (stream) {
        state.stream = stream;
        var v = el('local-cam-video');
        v.srcObject = stream;
        v.classList.remove('hidden');
        el('call-placeholder').classList.add('hidden');
      })
      .catch(function () {
        showToast('Camera permission denied.');
      });
  }

  function updateGenderButtons() {
    el('gender-female-btn').classList.toggle('active', state.gender === 'female');
    el('gender-male-btn').classList.toggle('active', state.gender === 'male');
    el('radar-subtitle').textContent =
      (state.gender === 'female' ? 'Female' : 'Male') + ' preference · 9 coins/match';
  }

  function init() {
    el('footer-year').textContent = '© ' + new Date().getFullYear() + ' 18+ only';
    renderLanguageBars();
    renderAllCards();
    startNotificationSlider();
    renderFavorites();
    renderHistory();
    renderWalletUI();
    updateGenderButtons();
    discoverLocalFolderImages();

    el('hero-enter-btn').addEventListener('click', function () {
      enterApp(null);
    });
    el('big-join-btn').addEventListener('click', function () {
      enterApp(null);
    });

    el('lobby-back-btn').addEventListener('click', function () {
      el('stage-lobby').classList.add('hidden');
      el('stage-landing').classList.remove('hidden');
    });

    el('lobby-wallet-pill').addEventListener('click', function () {
      switchLobbyTab('wallet');
    });

    el('disc-queue-btn').addEventListener('click', function () {
      switchLobbyTab('match');
    });
    el('disc-online-btn').addEventListener('click', function () {
      state.models = shuffleModels(state.models);
      renderDiscoverGrid();
    });
    el('filter-sliders-btn').addEventListener('click', function () {
      state.models = shuffleModels(state.models);
      renderDiscoverGrid();
    });
    el('filter-featured-btn').addEventListener('click', function () {
      state.models = shuffleModels(state.models);
      renderDiscoverGrid();
    });

    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchLobbyTab(btn.getAttribute('data-tab'));
      });
    });

    el('gender-female-btn').addEventListener('click', function () {
      state.gender = 'female';
      storageSet('sh_gender', 'female');
      updateGenderButtons();
    });
    el('gender-male-btn').addEventListener('click', function () {
      state.gender = 'male';
      storageSet('sh_gender', 'male');
      updateGenderButtons();
    });
    el('tap-match-btn').addEventListener('click', attemptFindMatch);

    el('age-close-btn').addEventListener('click', function () {
      el('modal-age').classList.add('hidden');
    });
    el('age-accept-btn').addEventListener('click', function () {
      if (!el('age-agree-checkbox').checked) {
        showToast('Please confirm you are 18+ to continue.');
        return;
      }
      state.ageAccepted = true;
      storageSet('sh_age_ok', '1');
      el('modal-age').classList.add('hidden');
      var queued = state.pendingEntryProfile;
      state.pendingEntryProfile = null;
      enterApp(queued);
    });

    el('preview-close-btn').addEventListener('click', closePreviewModal);
    el('modal-preview').addEventListener('click', function (e) {
      if (e.target === el('modal-preview')) closePreviewModal();
    });
    el('preview-try-call-btn').addEventListener('click', function () {
      var target = state.previewProfile;
      closePreviewModal();
      if (target) attemptCallProfile(target);
    });

    el('unlock-close-btn').addEventListener('click', closeCoinUnlockModal);


    el('call-exit-btn').addEventListener('click', exitCallRoom);
    el('end-call-btn').addEventListener('click', exitCallRoom);
    el('call-wallet-btn').addEventListener('click', function () {
      exitCallRoom();
      switchLobbyTab('wallet');
    });
    el('enable-cam-btn').addEventListener('click', enableCamera);

    el('toggle-mic-btn').addEventListener('click', function () {
      state.micOn = !state.micOn;
      if (state.stream) {
        state.stream.getAudioTracks().forEach(function (t) {
          t.enabled = state.micOn;
        });
      }
      showToast(state.micOn ? 'Mic on' : 'Mic muted');
    });

    el('toggle-cam-btn').addEventListener('click', function () {
      state.camOn = !state.camOn;
      if (state.stream) {
        state.stream.getVideoTracks().forEach(function (t) {
          t.enabled = state.camOn;
        });
      }
      showToast(state.camOn ? 'Camera on' : 'Camera off');
    });

    el('call-chat-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = el('call-chat-input');
      var txt = inp.value.trim();
      if (!txt) return;
      var node = document.createElement('span');
      node.className = 'chat-bubble';
      node.textContent = txt;
      el('call-chat-log').appendChild(node);
      inp.value = '';
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
