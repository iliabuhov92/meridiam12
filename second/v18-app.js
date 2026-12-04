
'use strict';const DATA = [
  {
    "label": "Промышленное оборудование и техника",
    "coverMotion": "equipment",
    "img": "v18-desktop-card_01.jpg",
    "mobile": "v18-mobile-card_01.jpg",
    "hover": "Покажите технику в работе до встречи.",
    "details": [
      "Производителям, поставщикам и дилерам промышленного, профессионального и бытового оборудования.",
      "В интерактивной презентации покупатель сможет увидеть рабочий цикл, разобраться в назначении узлов и режимов, оценить габариты и сравнить комплектации.",
      "Одну презентацию можно использовать на сайте, выставке и переговорах. Она помогает показать технику без физического образца и перейти к предметному обсуждению модели, комплектации и расчёта."
    ]
  },
  {
    "label": "Строительство и недвижимость",
    "coverMotion": "property",
    "img": "v18-desktop-card_02.jpg",
    "mobile": "v18-mobile-card_02.jpg",
    "hover": "Помогите покупателю примерить пространство.",
    "details": [
      "Компаниям, которые строят, продают или презентуют готовые и строящиеся объекты.",
      "В виртуальном обзоре покупатель сможет пройти по объекту, сравнить планировки и сверить размеры прямо в помещениях: от стены до стены, между окнами или от дверного проёма до стены. Так проще прикинуть, где встанет мебель и останется ли проход.",
      "Менеджер может отправить ссылку на конкретный объект и вместе с покупателем открыть ту же планировку на звонке. Это помогает обсудить детали заранее и сделать очный показ более предметным."
    ]
  },
  {
    "label": "Инженерия",
    "coverMotion": "engineering",
    "img": "v18-desktop-card_03.jpg",
    "mobile": "v18-mobile-card_03.jpg",
    "hover": "Объясните, как устроена система.",
    "details": [
      "Производителям компонентов и оборудования, проектировщикам, поставщикам, монтажным и обслуживающим компаниям.",
      "На интерактивной схеме заказчик сможет увидеть, из чего состоит система, как связаны её части, где они разместятся и чем отличаются варианты. При необходимости покажем этапы монтажа.",
      "Специалисты и люди, принимающие решение о покупке, смогут обсуждать одну и ту же схему. Подрядчику проще объяснить состав работ и обосновать смету."
    ]
  },
  {
    "label": "Мебель",
    "coverMotion": "furniture",
    "img": "v18-desktop-card_04.jpg",
    "mobile": "v18-mobile-card_04.jpg",
    "hover": "Покажите мебель в интерьере.",
    "details": [
      "Компаниям, которые проектируют, производят или продают мебель и интерьерные решения.",
      "В интерактивном каталоге или конфигураторе покупатель сможет посмотреть мебель в жилом интерьере, сравнить материалы, цвета, модули и размеры, а затем сохранить вариант для обсуждения.",
      "Можно показать исполнения, которых нет в салоне, и раскрыть качество материалов и деталей. Менеджер получает параметры для проверки выполнимости и расчёта изделия."
    ]
  },
  {
    "label": "Техника и авто",
    "coverMotion": "auto",
    "demo": "demo.html?show=auto",
    "img": "v18-desktop-card_05.jpg",
    "mobile": "v18-mobile-card_05.jpg",
    "hover": "Дайте сравнить модели и доработки.",
    "details": [
      "Компаниям, которые производят, продают, обслуживают, дооснащают или модернизируют транспорт и технику.",
      "В интерактивном обзоре покупатель сможет осмотреть модель снаружи и внутри, сравнить комплектации и варианты доработок, решить, что проверить при личном осмотре.",
      "Можно показать варианты, которых сейчас нет на площадке, или согласовать ожидаемый вид доработки до начала работ. Так проще перейти к показу, тест-драйву или расчёту конкретного варианта."
    ]
  },
  {
    "label": "IT и цифровые продукты",
    "coverMotion": "digital",
    "img": "v18-desktop-card_06.jpg",
    "mobile": "v18-mobile-card_06.jpg",
    "hover": "Покажите продукт на реальной задаче.",
    "details": [
      "Командам, которые создают, продают или внедряют программы, приложения, онлайн-сервисы и цифровые платформы.",
      "В интерактивном демо клиент сможет пройти типовой сценарий, увидеть, какие действия выполняет он сам, что делает программа и какой результат получается.",
      "Демо помогает показать пользу продукта до созвона и без установки системы. На встрече можно сразу обсудить задачи клиента и условия внедрения."
    ]
  },
  {
    "label": "HoReCa",
    "coverMotion": "restaurant",
    "demo": "demo.html?show=restaurant",
    "img": "v18-desktop-card_07.jpg",
    "mobile": "v18-mobile-card_07.jpg",
    "hover": "Передайте атмосферу до визита.",
    "details": [
      "Ресторанам, отелям и другим площадкам, где гости едят, отдыхают или проводят мероприятия.",
      "В виртуальном обзоре гость сможет оценить атмосферу, расстановку столов и вид из окон, выбрать общий зал, террасу, VIP или другую зону, например кальянную, если она есть. Можно изучить меню и винную карту, выбрать блюда, а при наличии брони по столам — забронировать конкретное место.",
      "Заведение может заранее показать уровень сервиса и доступные зоны, объяснить условия бронирования и снять типовые вопросы о посадке. В демо студии бронирование и предзаказ работают в тестовом режиме."
    ]
  },
  {
    "label": "Интеллектуальные и интерактивные услуги",
    "coverMotion": "services",
    "img": "v18-desktop-card_08.jpg",
    "mobile": "v18-mobile-card_08.jpg",
    "hover": "Покажите, за что платит заказчик.",
    "details": [
      "Компаниям и специалистам, которые продают консультации, обучение, экспертизу и другие услуги, результат которых сложно представить заранее.",
      "На странице услуги клиент сможет понять, с какой задачей обратиться, что подготовить, как проходит работа и какой результат он получит. Это можно показать на образце отчёта или разборе типовой задачи.",
      "Понятный пример помогает обосновать стоимость услуги и получить более предметное обращение. Первую встречу можно начать с задачи самого клиента."
    ]
  },
  {
    "label": "Медицина",
    "coverMotion": "medicine",
    "img": "v18-desktop-card_09.jpg",
    "mobile": "v18-mobile-card_09.jpg",
    "hover": "Объясните, как проходит процедура.",
    "details": [
      "Клиникам, косметологическим центрам, производителям и поставщикам оборудования и средств.",
      "На странице услуги пациент сможет разобраться, как проходит процедура, для чего используют аппарат или средство и какого эффекта можно ожидать. Примеры «до и после» показываем с согласия пациентов, а иллюстрации явно обозначаем.",
      "Страница помогает объяснить различия между процедурами и наглядно показать оборудование или средства. Пациент сможет прийти на консультацию с конкретными вопросами, а материалы для страницы согласуем с клиникой."
    ]
  },
  {
    "label": "Выставки",
    "coverMotion": "exhibitions",
    "img": "v18-desktop-card_10.jpg",
    "mobile": "v18-mobile-card_10.jpg",
    "hover": "Помогите найти участников и стенды.",
    "details": [
      "Организаторам выставок, владельцам площадок и компаниям-участникам.",
      "На сайте выставки посетитель сможет посмотреть программу и тематические зоны, найти компанию по названию, открыть её карточку и проложить путь к стенду. После события он сможет вернуться к материалам и контактам.",
      "Организатор помогает гостям спланировать визит и ориентироваться в павильоне. Экспоненты могут представить продукты и договориться о встречах. Выставка заканчивается. Знакомство с участниками продолжается."
    ]
  },
  {
    "label": "Интернет-магазины",
    "coverMotion": "commerce",
    "img": "v18-desktop-card_11.jpg",
    "mobile": "v18-mobile-card_11.jpg",
    "hover": "Помогите выбрать товар и оформить заказ.",
    "details": [
      "Компаниям, которые продают онлайн или запускают собственный интернет-магазин.",
      "Покупатель сможет найти товар, сравнить варианты, сверить размеры, совместимость и комплектацию, затем оформить заказ в том же магазине.",
      "Подробные карточки отвечают на типовые вопросы там, где покупатель принимает решение, и помогают согласовать ожидания до заказа. При проектировании продумываем весь путь от поиска товара до оформления покупки."
    ]
  },
  {
    "label": "Территории и пространства",
    "coverMotion": "landscape",
    "img": "v18-desktop-card_12.jpg",
    "mobile": "v18-mobile-card_12.jpg",
    "hover": "Покажите, как устроено пространство.",
    "details": [
      "Владельцам и операторам территорий, открытых для гостей, в том числе частным загородным клубам и комплексам отдыха.",
      "На интерактивной карте или в виртуальном обзоре гость сможет найти въезд и парковку, увидеть услуги и зоны отдыха и выбрать маршрут. Заказчику или инвестору обзор поможет оценить возможности пространства целиком.",
      "Можно показать зоны и услуги, которые легко пропустить в фотогалерее. Гости смогут лучше спланировать визит, а сотрудникам будет проще отвечать на вопросы о навигации."
    ]
  },
  {
    "label": "Индивидуальный проект",
    "coverMotion": "custom",
    "img": "v18-desktop-card_13.jpg",
    "mobile": "v18-mobile-card_13.jpg",
    "hover": "Подберём формат под вашу задачу.",
    "details": [
      "Компаниям с нестандартной задачей или проектом на стыке нескольких направлений.",
      "В одном сценарии клиент сможет разобраться в сложном предложении, сравнить варианты и сделать следующий шаг, например подобрать решение или отправить запрос с нужными параметрами.",
      "Начинаем с обсуждения, чтобы понять, чего клиент пока не может выяснить или сделать самостоятельно. По этой задаче подбираем формат: сайт, 3D-презентацию, интерактивную демонстрацию или сочетание этих решений."
    ],
    "contactLabel": "Описать задачу"
  }
];
const gallery = document.getElementById('gallery');
const stage = document.getElementById('stage');
const title = document.getElementById('activeName');
const preview = document.getElementById('preview');
const orbit = document.querySelector('.orbit-trace');
const N = DATA.length;
const STEP = Math.PI * 2 / N;
const START = 11;
const DURATION = 360;
let position = 0;
let target = 0;
let drag = null;
let activeIndex = START;
let frontIndex = START;
let transition = null;
let suppressPointerClick = false;
let frameId = null;
let previousFocus = null;
let layoutWidth = 0;
let layoutHeight = 0;
let settledIndex = START;
let hapticPending = false;
let lastHaptic = -Infinity;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function renderLabel(element, label) {
  const latin = /^(IT|HoReCa)(?= |$)/.exec(label);
  if (!latin) {
    element.textContent = label;
    return;
  }

  // The brand font maps some Latin letters to Cyrillic-looking glyphs.
  const prefix = document.createElement('span');
  prefix.lang = 'en';
  prefix.style.fontFamily = '"Helvetica Neue", "Segoe UI", system-ui, sans-serif';
  prefix.style.fontWeight = '300';
  prefix.style.textTransform = 'none';
  prefix.textContent = latin[0];
  element.replaceChildren(prefix, label.slice(latin[0].length));
}

// Coordinates follow the original cover art in a 300 × 235 view box.
const coverScenes = {
  equipment: ['#ffc37a', (trail, glow) =>
    glow(256, 135, 32, 12, 'spark') +
    trail('M230 128l-11 -9 M242 127l-8 -17 M259 126l5 -16 M266 132l15 -11 M275 135l18 -4', 'spark') +
    glow(268, 145, 33, 6, 'echo')],
  property: ['#ffc27b', (trail, glow) =>
    glow(263, 117, 13, 19) + glow(285, 110, 9, 21) +
    glow(251, 181, 10, 18, 'echo') + glow(280, 184, 14, 19, 'echo')],
  engineering: ['#8bd9ff', (trail, glow) =>
    trail('M82 184C75 135 89 109 114 97L179 68Q220 51 222 31Q224 15 241 1') +
    glow(222, 47, 13, 17, 'echo')],
  furniture: ['#ffd3a2', (trail, glow) =>
    trail('M30 207Q59 213 96 191L121 177Q169 182 215 164', 'steady') +
    glow(103, 180, 73, 14, 'echo')],
  auto: ['#b6e8ff', (trail, glow) =>
    glow(177, 126, 27, 7) + glow(261, 121, 12, 5) +
    trail('M157 123Q171 131 193 127M252 119l15 3', 'steady') +
    glow(192, 198, 38, 11, 'echo')],
  digital: ['#59dcff', trail =>
    trail('M133 122Q148 138 167 132Q190 126 201 96Q216 73 231 81Q252 105 278 94')],
  restaurant: ['#ffc67c', (trail, glow) =>
    glow(216, 161, 59, 26) + glow(144, 150, 36, 16) +
    '<g color="#b6dcff">' + glow(250, 112, 46, 11, 'late') + glow(177, 110, 21, 10, 'late') + '</g>'],
  services: ['#66e3ff', (trail, glow) =>
    '<ellipse class="scene-ring" cx="202" cy="174" rx="96" ry="18"/>' +
    trail('M147 158V109L187 94V158M203 151V73L225 64V153M244 157V59L259 47V152', 'late') +
    glow(204, 159, 80, 21, 'late')],
  medicine: ['#b7f5ff', trail =>
    trail('M187 124C185 94 198 72 224 74C252 75 267 99 266 128C265 149 253 170 239 176')],
  exhibitions: ['#a5e4ff', (trail, glow) =>
    trail('M126 63C116 58 126 52 154 53Q172 53 185 57', 'steady') +
    trail('M91 65C71 57 84 44 125 30C168 15 221 13 254 25Q270 31 260 38', 'echo') +
    trail('M191 138C188 112 204 83 234 62Q267 43 300 36', 'late') +
    glow(208, 100, 18, 39, 'late')],
  commerce: ['#a4eaff', (trail, glow) =>
    trail('M172 115Q171 83 194 72Q220 66 220 98L212 110') +
    glow(265, 106, 25, 23, 'late') +
    '<g class="scene-commerce"><g class="scene-basket" transform="translate(265 108)">' +
    '<rect x="-23" y="-25" width="46" height="50" rx="5" fill="#163b54" stroke="#a4eaff"/>' +
    '<path d="M-16 -14h5l5 22h14l5-16h-22m3 10h16M-2 -8l2 16M6 -8L5 8"/>' +
    '<circle cx="-4" cy="13" r="1.8"/><circle cx="8" cy="13" r="1.8"/></g>' +
    '<path class="scene-pointer" d="M0 0v14l4-4 4 7 3-2-4-7h6Z"/></g>'],
  landscape: ['#ffca79', (trail, glow) =>
    glow(259, 207, 32, 10) + glow(216, 184, 27, 9, 'echo') +
    glow(160, 160, 25, 8, 'late') + glow(116, 151, 16, 7, 'later') +
    glow(218, 211, 14, 25, 'echo') + glow(139, 177, 8, 18, 'later')],
  custom: ['#f7d6a0', trail =>
    trail('M24 145C51 171 73 166 91 126C116 77 140 65 166 108C183 135 213 199 244 180Q272 168 295 128')]
};

function renderCoverLight(key) {
  const scene = coverScenes[key];
  if (!scene) return '';
  const [color, draw] = scene;
  const trail = (path, phase = 'sweep') => `<path class="scene-trail ${phase}" pathLength="100" d="${path}"/>`;
  const glow = (x, y, rx, ry, phase = 'steady') =>
    `<ellipse class="scene-glow ${phase}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
  return `<svg class="cover-light" width="0" height="0" style="color:${color}" viewBox="0 0 300 235" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw(trail, glow)}</svg>`;
}

gallery.classList.add("gallery-photo-loading");
const els = DATA.map((item, index) => {
  const card = document.createElement('button');
  card.className = 'card';
  card.type = 'button';
  if (item.coverMotion) card.dataset.coverMotion = item.coverMotion;
  card.setAttribute('aria-label', item.label);
  const distanceFromStart = Math.abs(normalize(index - START));
  const imagePriority = distanceFromStart <= 2 ? 'high' : 'low';
  card.innerHTML = `<picture><source media="(max-width: 699px)" srcset="${item.mobile}"><img class="photo" alt="" draggable="false" decoding="async" fetchpriority="${imagePriority}" src="${item.img}"></picture><div class="depth-shade" aria-hidden="true"></div><div class="rim"></div>${renderCoverLight(item.coverMotion)}<div class="content"></div><div class="hover-desc"></div>`;
  const photo = card.querySelector('.photo');
  const showCard = () => card.classList.add('image-ready');
  photo.addEventListener('load', showCard, {once:true});
  photo.addEventListener('error', showCard, {once:true});
  if (photo.complete && photo.naturalWidth) showCard();
  renderLabel(card.querySelector('.content'), item.label);
  card.querySelector('.hover-desc').textContent = item.hover;
  card.addEventListener('click', event => {
    if (suppressPointerClick && event.detail !== 0) return;
    updatePosition(performance.now());
    // Use the visible angle, including completed turns and an ongoing transition.
    const offset = normalize(index - START + position / STEP);
    if (Math.abs(offset) > .01) {
      beginTransition(Math.round((position - offset * STEP) / STEP) * STEP);
    } else {
      openCard(index);
    }
  });
  gallery.appendChild(card);
  return card;
});

function normalize(offset) {
  return ((offset + N / 2) % N + N) % N - N / 2;
}

function layout() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const resized = width !== layoutWidth || height !== layoutHeight;
  layoutWidth = width;
  layoutHeight = height;
  const mobile = width < 700;
  const radius = Math.min(width * (mobile ? .82 : .445), mobile ? 440 : 745);
  const preferredWidth = mobile ? Math.min(248, width * .70) : Math.min(348, Math.max(270, width * .217));
  const cardWidth = Math.min(preferredWidth, Math.max(132, (height - 200) * .72));
  const cardHeight = cardWidth / 1.285;
  const radiusY = Math.min(height * (mobile && height < 700 ? .07 : height < 560 ? .09 : .15), 140);
  const preferredCenter = height < 560 ? height * .46 : height * (mobile ? .53 : .54);
  const centerY = mobile && height >= 560 ? Math.min(preferredCenter, height - 200 - radiusY - cardHeight / 2) : preferredCenter;

  // The ellipse follows the feet of the cards, including depth scaling.
  const backScale = mobile ? .44 : .54;
  const frontScale = mobile ? 1 : 1.04;
  const scaleMiddle = (frontScale + backScale) / 2;
  const scaleDepth = (frontScale - backScale) / 2;
  const orbitCenter = centerY + cardHeight * scaleMiddle / 2;
  const orbitRadiusY = radiusY + cardHeight * scaleDepth / 2;
  if (resized) {
    orbit.style.top = orbitCenter + 'px';
    orbit.style.width = radius * 2 + 'px';
    orbit.style.height = orbitRadiusY * 2 + 'px';
  }

  const nearest = ((START - Math.round(position / STEP)) % N + N) % N;
  const frontOffset = normalize(frontIndex - START + position / STEP);
  // Keep the selected card above its neighbours until most of the step is travelled.
  if (!mobile || Math.abs(frontOffset) > .64) frontIndex = nearest;

  for (let index = 0; index < N; index++) {
    const angle = (index - START) * STEP + position;
    const depth = Math.cos(angle);
    const side = Math.sin(angle);
    const frontDepth = Math.max(0, depth);
    const separation = cardWidth * (mobile ? .9 : 0) * side * frontDepth * frontDepth;
    const x = side * radius + separation;
    // The front arc is flatter, so the card slides sideways before receding.
    const shapedDepth = mobile && depth >= 0 ? 1 - Math.pow(1 - depth, 1.55) : depth;
    const y = centerY + shapedDepth * radiusY;
    const scale = scaleMiddle + shapedDepth * scaleDepth;
    // A shallower turn retains image proportions and readable side-card titles.
    const tilt = -side * (mobile ? 18 : 34);
    const card = els[index];
    if (resized) {
      card.style.width = cardWidth + 'px';
      card.style.height = cardHeight + 'px';
    }
    card.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px),${(y - cardHeight / 2).toFixed(2)}px,0) perspective(1400px) rotateY(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    const distance = (depth + 1) / 2;
    const mobileBackdrop = mobile && depth < .4 ? .55 : 1;
    card.style.opacity = ((.48 + distance * .52) * mobileBackdrop).toFixed(3);
    card.querySelector('.depth-shade').style.opacity = (.42 * (1 - distance)).toFixed(3);
    card.style.zIndex = String(mobile && index === frontIndex ? 300 : Math.round((depth + 1) * 100));
    const isActive = index === frontIndex;
    card.classList.toggle('is-active', isActive);
    card.tabIndex = isActive ? 0 : -1;
  }

  if (nearest !== activeIndex) {
    activeIndex = nearest;
    renderLabel(title, DATA[activeIndex].label);
  }
}

function ease(progress) {
  return 1 - Math.pow(1 - progress, 3);
}

function updatePosition(now) {
  if (!transition) return;
  const progress = Math.max(0, Math.min(1, (now - transition.start) / transition.duration));
  position = transition.from + (transition.to - transition.from) * ease(progress);
  if (progress >= 1) transition = null;
}

function beginTransition(to, duration = DURATION) {
  const now = performance.now();
  updatePosition(now);
  const distance = Math.abs(to - position) / STEP;
  const mobile = layoutWidth < 700;
  if (!mobile && duration === DURATION) duration = 430;
  const adjustedDuration = Math.min(mobile ? 460 : 620, Math.max(mobile ? 130 : 140, duration * Math.sqrt(distance)));
  target = to;
  if (reducedMotion.matches) {
    position = target;
    transition = null;
  } else {
    transition = { from: position, to: target, start: now, duration: adjustedDuration };
  }
  hapticPending = true;
  scheduleFrame();
}

function scheduleFrame() {
  if (frameId === null && !document.hidden) frameId = requestAnimationFrame(frame);
}

function frame(now) {
  frameId = null;
  if (!drag) updatePosition(now);
  layout();
  if (transition && !drag) scheduleFrame();
  if (!transition && !drag && hapticPending) {
    hapticPending = false;
    if (activeIndex !== settledIndex && now - lastHaptic > 100 && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(8); } catch (_) { /* Browser may decline haptics. */ }
      lastHaptic = now;
    }
    settledIndex = activeIndex;
  }
}

renderLabel(title, DATA[activeIndex].label);
scheduleFrame();

function move(direction) {
  if (drag) return;
  beginTransition(target + direction * STEP);
}

document.getElementById('prev').addEventListener('click', () => move(1));
document.getElementById('next').addEventListener('click', () => move(-1));
document.addEventListener('keydown', event => {
  if (preview.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    move(1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    move(-1);
  }
});

gallery.addEventListener('pointerdown', event => {
  if (!event.isPrimary || drag || event.button !== 0) return;
  updatePosition(performance.now());
  transition = null;
  target = position;
  suppressPointerClick = false;
  drag = {
    pointerId: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    start: position,
    startStep: Math.round(position / STEP),
    lastX: event.clientX,
    lastTime: performance.now(),
    velocity: 0,
    moved: false
  };
  // Capture after horizontal dragging starts so an ordinary tap reaches its card.
});

gallery.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) <= 5) return;
    if (Math.abs(dy) > Math.abs(dx)) {
      release(event);
      return;
    }
    drag.moved = true;
    suppressPointerClick = true;
    gallery.setPointerCapture(event.pointerId);
    gallery.classList.add('dragging');
  }
  const now = performance.now();
  const elapsed = now - drag.lastTime;
  const pixelsPerStep = Math.max(155, layoutWidth * .19);
  if (elapsed > 0) {
    const speed = (event.clientX - drag.lastX) / elapsed / pixelsPerStep * STEP;
    drag.velocity = elapsed > 80 ? speed : drag.velocity * .25 + speed * .75;
  }
  drag.lastX = event.clientX;
  drag.lastTime = now;
  position = drag.start + dx / pixelsPerStep * STEP;
  target = position;
  scheduleFrame();
});

function release(event) {
  if (!drag || event.pointerId !== drag.pointerId) return;
  const moved = drag.moved;
  const startStep = drag.startStep;
  const travelled = Math.abs(position / STEP - startStep);
  // Only a fresh pointer release carries momentum. A cancelled gesture settles in place.
  const velocity = event.type === 'pointerup' && performance.now() - drag.lastTime < 80
    ? drag.velocity : 0;
  const mobile = layoutWidth < 700;
  const intentional = !mobile || travelled >= .22;
  const limit = (mobile ? 1 : 2) * STEP;
  const momentum = intentional
    ? Math.max(-limit, Math.min(limit, velocity * (mobile ? 100 : 140))) : 0;
  const destination = event.type !== 'pointerup'
    ? Math.round(position / STEP)
    : intentional ? Math.round((position + momentum) / STEP) : startStep;
  drag = null;
  gallery.classList.remove('dragging');
  if (gallery.hasPointerCapture(event.pointerId)) {
    gallery.releasePointerCapture(event.pointerId);
  }
  // Also settle an interrupted animation or cancelled gesture on a whole card.
  if (moved || Math.abs(position / STEP - Math.round(position / STEP)) > .001) {
    beginTransition(destination * STEP, mobile ? 260 : 310);
  }
}

window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);
gallery.addEventListener('lostpointercapture', event => {
  // Touch starts with implicit capture on the card. Transferring capture to
  // the gallery emits a bubbling event from that card, not a finished drag.
  if (event.target === gallery) release(event);
});

let wheelLock = -Infinity;
gallery.addEventListener('wheel', event => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (Math.abs(delta) <= 12) return;
  event.preventDefault();
  const now = performance.now();
  if (now - wheelLock > 190) {
    move(-Math.sign(delta));
    wheelLock = now;
  }
}, { passive: false });

const detailFields = ['previewAudience', 'previewCustomer', 'previewBusiness']
  .map(id => document.getElementById(id));
const previewContact = document.getElementById('previewContact');
const previewDemo = document.getElementById('previewDemo');
const contactToggle = document.getElementById('contactToggle');
let openingContacts = false;
let previewAnimations = [];

function animatePreview(source) {
  const panel = preview.querySelector('.preview-inner');
  const cover = document.getElementById('previewImage').getBoundingClientRect();
  const panelBounds = panel.getBoundingClientRect();
  const scale = Math.min(1, source.width / cover.width, source.height / cover.height);
  const x = source.left + source.width / 2 - panelBounds.left - cover.width * scale / 2;
  const y = source.top + source.height / 2 - panelBounds.top - cover.height * scale / 2;
  const collapsed = panelBounds.height - cover.height;
  const duration = 420;

  previewAnimations = [
    preview.animate(
      [{backgroundColor: 'transparent', backdropFilter: 'blur(0px)'}, {}],
      {duration: 300, easing: 'ease-out'}
    ),
    panel.animate([
      {transformOrigin: 'top left', transform: `translate(${x}px, ${y}px) scale(${scale})`,
        clipPath: `inset(0 0 ${collapsed}px round 22px)`},
      {transformOrigin: 'top left', transform: 'translate(0, 0) scale(1)', clipPath: 'inset(0 round 22px)'}
    ], {duration, easing: 'cubic-bezier(.2,.75,.22,1)'}),
    ...[panel.querySelector('.preview-text'), previewDemo, document.getElementById('close')]
      .filter(element => element && !element.hidden)
      .map(element => element.animate([{opacity: 0}, {opacity: 1}],
        {duration: 220, delay: 120, fill: 'backwards', easing: 'ease-out'}))
  ];
}

function openCard(index) {
  if (preview.open) return;
  const source = els[index].getBoundingClientRect();
  previousFocus = document.activeElement;
  document.getElementById('previewImage').src = DATA[index].img;
  document.getElementById('previewImage').alt = DATA[index].label;
  renderLabel(document.getElementById('previewTitle'), DATA[index].label);
  const card = DATA[index];
  preview.dataset.coverMotion = card.coverMotion || '';
  const cover = preview.querySelector('.preview-cover');
  cover.querySelector('.cover-light')?.remove();
  cover.insertAdjacentHTML('beforeend', renderCoverLight(card.coverMotion));
  if (previewContact) {
    detailFields.forEach((field, position) => { field.textContent = card.details[position]; });
    renderLabel(previewContact, card.contactLabel || 'Обсудить похожий проект');
    previewDemo.hidden = !card.demo;
    if (card.demo) previewDemo.href = card.demo;
    else previewDemo.removeAttribute('href');
  } else {
    document.getElementById('previewDesc').textContent = card.details.join(' ');
  }
  preview.showModal();
  preview.scrollTop = 0;
  if (!reducedMotion.matches) animatePreview(source);
  document.getElementById('close').focus({preventScroll: true});
}
function closeCard() { preview.close(); }
preview.addEventListener('close', () => {
  previewAnimations.forEach(animation => animation.cancel());
  previewAnimations = [];
  if (openingContacts) {
    openingContacts = false;
    contactToggle.focus({preventScroll: true});
    if (contactToggle.getAttribute('aria-expanded') !== 'true') contactToggle.click();
    return;
  }
  if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
});
previewContact?.addEventListener('click', () => {
  openingContacts = true;
  closeCard();
});
document.getElementById('close').addEventListener('click', closeCard);
preview.addEventListener('click', event => { if (event.target === preview) closeCard(); });
window.addEventListener('resize', scheduleFrame);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    if (drag) { drag = null; gallery.classList.remove('dragging'); }
    position = Math.round(target / STEP) * STEP;
    target = position;
    transition = null;
  } else scheduleFrame();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches && transition) { position = target; transition = null; }
  scheduleFrame();
});


