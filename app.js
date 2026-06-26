const bootScreen = document.getElementById('bootScreen');
const routes = ['home', 'rules', 'cards', 'lore', 'contacts'];

const cardArchive = {
  personality: {
    label: 'Личность',
    code: 'PERSONALITY',
    summary: 'Историческая фигура, собранная из архивных следов. Даёт способность, но не закрепляет фракцию окончательно: итог определяют личность и два эхо вместе.',
    subtypes: {
      science: {
        label: 'Учёные',
        title: 'Научный контур',
        card: 'assets/cards/personality-mendeleev.png',
        meta: 'Личность / учёные',
        description: 'Учёные ищут порядок в повреждённой памяти. Их контур связан с проверкой, классификацией и холодным анализом: машина пытается понять, где знание становится волей.',
        tags: ['анализ', 'гипотеза', 'структура']
      },
      culture: {
        label: 'Творцы',
        title: 'Культурный контур',
        card: 'assets/cards/personality-pushkin.png',
        meta: 'Личность / творцы',
        description: 'Творцы превращают конфликт в знак. Их влияние работает не только через действие, но и через образ: фраза, жест или легенда могут изменить ход итерации сильнее прямой угрозы.',
        tags: ['образ', 'язык', 'символ']
      },
      politics: {
        label: 'Политики',
        title: 'Политический контур',
        card: 'assets/cards/personality-kalita.png',
        meta: 'Личность / политики',
        description: 'Политический контур держится на союзе, расчёте и праве говорить от имени будущего. Эти личности управляют дистанцией между правдой и объявленной версией событий.',
        tags: ['власть', 'договор', 'манёвр']
      },
      military: {
        label: 'Военные',
        title: 'Военный контур',
        card: 'assets/cards/personality-ungern.png',
        meta: 'Личность / военные',
        description: 'Военные личности проверяют систему через риск, приказ и прямое столкновение. Для них каждая партия — поле, где слабость протокола выявляется не спором, а ударом.',
        tags: ['приказ', 'риск', 'удар']
      }
    }
  },
  echo: {
    label: 'Эхо',
    code: 'ECHO',
    summary: 'Ложное воспоминание, закрывающее провалы реконструкции. Два эхо способны изменить скрытую фракцию даже при другой личности.',
    subtypes: {
      science: {
        label: 'Наука',
        title: 'Эхо науки',
        card: 'assets/cards/echo-science.png',
        meta: 'Эхо / наука',
        description: 'Фрагмент памяти о лаборатории, формуле или доказательстве. Такое эхо вводит в личность привычку проверять мир как эксперимент, даже если сам эксперимент подделан.',
        tags: ['метод', 'проверка', 'память']
      },
      culture: {
        label: 'Культура',
        title: 'Эхо культуры',
        card: 'assets/cards/echo-culture.png',
        meta: 'Эхо / культура',
        description: 'Имплантированный след сцены, текста или коллективного образа. Он смещает поведение в сторону смысла: победить важно не только фактически, но и символически.',
        tags: ['миф', 'речь', 'наследие']
      },
      politics: {
        label: 'Политика',
        title: 'Эхо политики',
        card: 'assets/cards/echo-politics.png',
        meta: 'Эхо / политика',
        description: 'Память о власти, уступке и публичном решении. Если таких сигналов два, личность может стать политической независимо от своего исторического происхождения.',
        tags: ['интрига', 'маска', 'контроль']
      },
      military: {
        label: 'Военное дело',
        title: 'Эхо войны',
        card: 'assets/cards/echo-military.png',
        meta: 'Эхо / военное дело',
        description: 'Отпечаток мобилизации, приказа и потерь. Это эхо переводит память в режим угрозы: цель должна быть выделена, решение принято, последствия приняты.',
        tags: ['цель', 'потери', 'давление']
      }
    }
  },
  weapon: {
    label: 'Оружие',
    code: 'WEAPON',
    summary: 'Четыре инструмента принуждения внутри симуляции. Каждое оружие заставляет игрока платить информацией, жизнью или контролем над собственным ходом.',
    subtypes: {
      duel: {
        label: 'Дуэль',
        title: 'Дуэль',
        card: 'assets/cards/weapon-duel.png',
        meta: 'Оружие / открытое / дуэль',
        description: 'Публичный вызов, в котором конфликт становится процедурой. Дуэль заставляет раскрывать личность или принимать тяжёлое повреждение, переводя подозрение в прямое столкновение.',
        tags: ['открытое', 'кубик', 'личность']
      },
      slander: {
        label: 'Клевета',
        title: 'Клевета',
        card: 'assets/cards/weapon-slander.png',
        meta: 'Оружие / открытое / клевета',
        description: 'Информационная атака по эхо. Клевета не уничтожает сразу, а вынуждает цель показать один из фрагментов памяти и приблизить остальных к пониманию её настоящей фракции.',
        tags: ['открытое', 'эхо', 'давление']
      },
      poison: {
        label: 'Подсыпать яд',
        title: 'Подсыпать яд',
        card: 'assets/cards/weapon-poison.png',
        meta: 'Оружие / закрытое / яд',
        description: 'Скрытый протокол атаки. Цель не объявляется при вооружении, поэтому угроза живёт в паузе: игроки видят сам факт вмешательства, но не знают, кому система уже поставила метку.',
        tags: ['закрытое', 'скрытая цель', 'урон']
      },
      serum: {
        label: 'Сыворотка правды',
        title: 'Сыворотка правды',
        card: 'assets/cards/weapon-serum.png',
        meta: 'Оружие / закрытое / сыворотка',
        description: 'Принудительное вскрытие памяти. Сыворотка давит не на тело, а на структуру личности: цель должна раскрыть два эхо или потерять жизнь за каждый недостающий фрагмент.',
        tags: ['закрытое', 'два эхо', 'раскрытие']
      }
    }
  },
  event: {
    label: 'Событие',
    code: 'EVENT',
    summary: 'Вмешательство в ход симуляции. Один базовый образ события развёрнут в четыре рабочих режима: ход, реакция, немедленный сбой и постоянное поле.',
    subtypes: {
      turn: {
        label: 'В свой ход',
        title: 'Событие в свой ход',
        card: 'assets/cards/event-turn.png',
        meta: 'Событие / свой ход',
        description: 'Разыгрывается в личном окне управления. Такой подтип даёт возможность подготовить ход, изменить позицию или заранее запустить разрыв в чужой логике.',
        tags: ['инициатива', 'подготовка', 'выбор']
      },
      any: {
        label: 'В любой момент',
        title: 'Событие реакции',
        card: 'assets/cards/event-any.png',
        meta: 'Событие / любой момент',
        description: 'Срабатывает вне очереди и ломает ожидание соперников. Это аварийный канал вмешательства: короткая команда, которая меняет темп цикла до чужого завершения.',
        tags: ['перехват', 'реакция', 'разрыв']
      },
      immediate: {
        label: 'Немедленное',
        title: 'Немедленный эффект',
        card: 'assets/cards/event-immediate.png',
        meta: 'Событие / немедленное',
        description: 'Входит в игру без длительного удержания. Немедленное событие похоже на вспышку сбоя: система фиксирует команду, применяет её и тут же продолжает итерацию.',
        tags: ['сбой', 'импульс', 'фиксация']
      },
      constant: {
        label: 'Постоянное',
        title: 'Постоянный эффект',
        card: 'assets/cards/event-constant.png',
        meta: 'Событие / постоянное',
        description: 'Остаётся на столе и меняет среду вокруг игрока. Это уже не приказ, а новая настройка поля, с которой остальные вынуждены считаться до её сброса.',
        tags: ['поле', 'условие', 'давление']
      }
    }
  }
};

let activeCardType = 'personality';
let activeSubtype = 'science';
let subtypeAnimationToken = 0;
let currentRoute = null;

window.addEventListener('load', () => {
  setTimeout(() => {
    if (bootScreen) bootScreen.classList.add('is-hidden');
    const activePage = document.querySelector('.page.active');
    revealActivePage(activePage);
    runPixelReveals(activePage, true);
  }, 3200);
});


function seededRandom(seedText) {
  let seed = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    seed ^= seedText.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  return function random() {
    seed += 0x6D2B79F5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function preparePixelReveal(img, force = false) {
  if (!img || img.closest('.boot-screen')) return;
  const mode = img.dataset.pixelReveal || (img.classList.contains('case-image') ? 'wide' : 'card');
  let wrapper = img.closest('.pixel-reveal');

  if (!wrapper) {
    wrapper = document.createElement('span');
    wrapper.className = `pixel-reveal pixel-reveal-${mode}`;
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);
  } else if (!wrapper.classList.contains(`pixel-reveal-${mode}`)) {
    wrapper.classList.add(`pixel-reveal-${mode}`);
  }

  if (wrapper.dataset.running === '1' && !force) return;
  wrapper.dataset.running = '1';
  wrapper.classList.remove('reveal-complete', 'is-revealing');
  wrapper.querySelectorAll('.pixel-grid').forEach((node) => node.remove());
  // Сразу прячем исходник, чтобы в картотеке он не успевал моргнуть
  // до старта матричной сборки. Финальное изображение появится только
  // после завершения появления случайных квадратов.
  img.style.opacity = '0';

  const build = () => {
    const src = img.currentSrc || img.src;
    if (!src) return;

    const cols = mode === 'wide' ? 18 : mode === 'small' ? 7 : 10;
    const rows = mode === 'wide' ? 9 : mode === 'small' ? 10 : 14;
    const random = seededRandom(`${src}:${Date.now()}:${Math.random()}`);
    const cells = [];

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) cells.push({ x, y });
    }
    cells.sort(() => random() - 0.5);

    const grid = document.createElement('span');
    grid.className = 'pixel-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

    let maxDelay = 0;
    cells.forEach((cell, index) => {
      const tile = document.createElement('span');
      const delay = 20 + index * (mode === 'wide' ? 6 : mode === 'small' ? 14 : 10) + random() * 80;
      maxDelay = Math.max(maxDelay, delay);
      tile.className = 'pixel-tile';
      tile.style.gridColumn = String(cell.x + 1);
      tile.style.gridRow = String(cell.y + 1);
      tile.style.backgroundImage = `url("${src}")`;
      tile.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
      tile.style.backgroundPosition = `${cols === 1 ? 0 : (cell.x / (cols - 1)) * 100}% ${rows === 1 ? 0 : (cell.y / (rows - 1)) * 100}%`;
      tile.style.animationDelay = `${delay}ms`;
      grid.appendChild(tile);
    });

    wrapper.appendChild(grid);
    requestAnimationFrame(() => wrapper.classList.add('is-revealing'));

    window.setTimeout(() => {
      wrapper.classList.add('reveal-complete');
      img.style.opacity = '1';
      wrapper.dataset.running = '0';
      window.setTimeout(() => grid.remove(), 560);
    }, maxDelay + 760);
  };

  if (!img.complete) img.addEventListener('load', build, { once: true });
  else build();
}

function runPixelReveals(scope = document, force = false) {
  const targets = scope.querySelectorAll('.case-image, .sample-card img, .main-card-image, .support-card');
  targets.forEach((img) => {
    if (img.classList.contains('case-image')) img.dataset.pixelReveal = 'wide';
    else if (img.classList.contains('support-card')) img.dataset.pixelReveal = 'small';
    else img.dataset.pixelReveal = 'card';
    preparePixelReveal(img, force);
  });
}

function revealActivePage(page) {
  if (!page) return;
  const animated = [...page.querySelectorAll('.panel, .metrics article, .sample-card, .archive-type-btn, .subtype-btn')];
  animated.forEach((element, index) => {
    element.classList.remove('reveal-in');
    element.style.setProperty('--reveal-order', index);
    window.setTimeout(() => element.classList.add('reveal-in'), 35 + index * 38);
  });
}

function setRoute(route) {
  const safeRoute = routes.includes(route) ? route : 'home';
  const changed = currentRoute !== safeRoute;
  currentRoute = safeRoute;

  if (changed) {
    document.body.classList.remove('route-changing');
    void document.body.offsetWidth;
    document.body.classList.add('route-changing');
    window.setTimeout(() => document.body.classList.remove('route-changing'), 760);
  }

  let activePage = null;
  document.querySelectorAll('[data-page]').forEach((page) => {
    const isActive = page.dataset.page === safeRoute;
    page.classList.toggle('active', isActive);
    page.classList.remove('is-entering');
    if (isActive) activePage = page;
  });

  if (activePage && changed) {
    void activePage.offsetWidth;
    activePage.classList.add('is-entering');
    window.setTimeout(() => activePage.classList.remove('is-entering'), 680);
  }

  document.querySelectorAll('[data-route]').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === safeRoute);
  });

  if (location.hash.replace('#', '') !== safeRoute) {
    history.replaceState(null, '', `#${safeRoute}`);
  }

  window.scrollTo({ top: 0, behavior: changed ? 'smooth' : 'auto' });
  revealActivePage(activePage);
  runPixelReveals(activePage, changed);
}

function renderCardTypes() {
  const root = document.getElementById('cardTypeColumn');
  if (!root) return;
  root.innerHTML = Object.entries(cardArchive).map(([key, type]) => `
    <button class="archive-type-btn" type="button" data-card-type="${key}">
      <span>${type.label}</span>
      <small>${type.code}</small>
    </button>
  `).join('');

  root.querySelectorAll('[data-card-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextType = button.dataset.cardType;
      if (!nextType || nextType === activeCardType) return;
      activeCardType = nextType;
      activeSubtype = Object.keys(cardArchive[activeCardType].subtypes)[0];
      renderCardArchive(true, true);
    });
  });
}

function renderSubtypes(animate = false) {
  const root = document.getElementById('subtypeColumn');
  if (!root) return;
  const type = cardArchive[activeCardType];
  subtypeAnimationToken += 1;
  root.dataset.animation = String(subtypeAnimationToken);
  root.classList.remove('is-sliding', 'is-channel-open');
  void root.offsetWidth;
  if (animate) root.classList.add('is-sliding', 'is-channel-open');
  root.innerHTML = Object.entries(type.subtypes).map(([key, subtype], index) => `
    <button class="subtype-btn" type="button" data-subtype="${key}" style="--order:${index}">
      <span>${subtype.label}</span>
      <small>${type.code}.${String(index + 1).padStart(2, '0')}</small>
    </button>
  `).join('');

  window.setTimeout(() => root.classList.remove('is-sliding'), 620);

  root.querySelectorAll('[data-subtype]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.subtype === activeSubtype) return;
      activeSubtype = button.dataset.subtype;
      renderCardArchive(false, true);
    });
  });
}

function renderCardOutput(animate = false) {
  const root = document.getElementById('cardOutput');
  if (!root) return;
  const type = cardArchive[activeCardType];
  const item = type.subtypes[activeSubtype];
  root.className = `card-output type-${activeCardType} subtype-${activeSubtype}`;
  void root.offsetWidth;
  if (animate) root.classList.add('output-pulse');

  const tags = item.tags.map(tag => `<span>${tag}</span>`).join('');
  const alt = item.altCard ? `<img class="support-card" data-pixel-reveal="small" src="${item.altCard}" alt="Дополнительный пример подтипа ${item.label}" style="opacity:0">` : '';

  root.innerHTML = `
    <div class="output-card-frame">
      <div class="card-image-stack">
        <img class="main-card-image" data-pixel-reveal="card" src="${item.card}" alt="${item.title}" style="opacity:0">
        ${alt}
      </div>
    </div>
    <div class="output-copy">
      <span class="section-code">${item.meta}</span>
      <h3>${item.title}</h3>
      <p class="type-summary">${type.summary}</p>
      <p>${item.description}</p>
      <div class="card-tags">${tags}</div>
    </div>
  `;
  runPixelReveals(root, true);
}

function syncArchiveButtons() {
  document.querySelectorAll('[data-card-type]').forEach((button) => {
    button.classList.toggle('active', button.dataset.cardType === activeCardType);
  });
  document.querySelectorAll('[data-subtype]').forEach((button) => {
    button.classList.toggle('active', button.dataset.subtype === activeSubtype);
  });
}

function renderCardArchive(slideSubtypes = false, outputPulse = true) {
  renderCardTypes();
  renderSubtypes(slideSubtypes);
  renderCardOutput(outputPulse);
  syncArchiveButtons();
  const cardsPage = document.querySelector('[data-page="cards"]');
  if (cardsPage && cardsPage.classList.contains('active')) revealActivePage(cardsPage);
}

document.querySelectorAll('[data-route]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const route = link.dataset.route;
    if (!route) return;
    event.preventDefault();
    setRoute(route);
  });
});

window.addEventListener('hashchange', () => {
  const hash = location.hash.replace('#', '');
  if (routes.includes(hash)) setRoute(hash);
});

renderCardArchive(false, false);

const initialHash = location.hash.replace('#', '');
setRoute(routes.includes(initialHash) ? initialHash : 'home');

