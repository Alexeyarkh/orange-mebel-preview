const select = selector => document.querySelector(selector);
const photos = 'assets/';
function detailPhotos(file, label, focus) {
  const url = file;
  return [[url, 'Общий вид'], [url, label, focus]];
}
const kitchens = [
  {
    id: 'wood', title: 'Дерево и графит', style: 'modern',
    tone: 'Дерево', layout: 'Со стойкой или островом',
    type: 'Современная кухня · Фото и визуализации',
    story: 'Над стойкой пересекаются две световые дуги. В торцах стойки оставили открытые полки для мелочей, а в верхнем ряду у стены разместили стеклянную витрину.',
    focus: '74% 50%',
    finishes: [['Древесный рисунок', 72, 73], ['Графитовый фартук', 81, 50], ['Стеклянная витрина', 87, 27]],
    images: [
      ['photo-51b75e516251.webp', 'Визуализация'],
      ['photo-f75f5b84490e.webp', 'Фото кухни'],
      ['photo-8cc2a88a7ca9.webp', 'Рендер детали']
    ]
  },
  {
    id: 'island', title: 'Светлый остров', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Со стойкой или островом',
    type: 'Современная кухня с островом',
    story: 'У острова два места для завтрака. Столешница переходит в боковую опору, а под ней есть место, чтобы задвинуть стулья. С потолка над островом спускается тонкий светильник.',
    focus: '70% 55%',
    finishes: [['Светлые фасады', 84, 39], ['Рельеф острова', 75, 70], ['Фасады над рабочей зоной', 49, 38]],
    images: [
      ['photo-dc82bc7a8e38.webp', 'Общий вид'],
      ['photo-dc82bc7a8e38.webp', 'Остров', '74% 66%']
    ]
  },
  {
    id: 'ivory', title: 'Светлая классика', style: 'classic',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Классическая кухня · Визуализация',
    story: 'В этом эскизе рабочая поверхность продолжается под окном. У светлых фасадов тонкая рамка, а у витрины справа тёмный контур. Вечером полки и фартук освещает тёплая подсветка.',
    focus: '58% 50%',
    finishes: [['Рамочные фасады', 34, 40], ['Рисунок камня', 41, 55], ['Витрина с подсветкой', 93, 38]],
    images: [
      ['photo-81fe72b407ef.webp', 'Визуализация'],
      ['photo-81fe72b407ef.webp', 'Рамка фасада', '32% 30%']
    ]
  },
  {
    id: 'pine', title: 'Хвойный зелёный', style: 'modern',
    tone: 'Зелёные оттенки', layout: 'Угловая',
    type: 'Современная угловая кухня',
    story: 'Верхний ряд занимает одну стену, а столешница поворачивает за угол к окну. По левому краю зелёных фасадов проходит узкая стеклянная витрина.',
    focus: '57% 49%', portrait: true,
    finishes: [['Хвойные фасады', 53, 32], ['Светлый фартук', 49, 45], ['Встроенная техника', 52, 59]],
    images: [
      ['photo-1a639a0b3166.webp', 'Общий вид'],
      ['photo-1a639a0b3166.webp', 'Витрина', '17% 37%']
    ]
  },
  {
    id: 'linen', title: 'Лён и дерево', style: 'modern',
    tone: 'Дерево', layout: 'Прямая',
    type: 'Современная прямая кухня',
    story: 'Две высокие секции с рисунком дерева обрамляют светлую рабочую зону. Мойка и варочная панель расположены в один ряд. Между ними осталось место для нарезки продуктов.',
    focus: '52% 50%',
    finishes: [['Светлые фасады', 48, 33], ['Древесный рисунок', 74, 32], ['Тёмные акценты', 72, 64]],
    images: [
      ['photo-c56d4aee07aa.webp', 'Общий вид'],
      ['photo-c56d4aee07aa.webp', 'Рабочая зона', '53% 68%']
    ]
  },
  {
    id: 'sage', title: 'Шалфей и стекло', style: 'modern',
    tone: 'Зелёные оттенки', layout: 'Угловая',
    type: 'Современная кухня с витриной',
    story: 'С одного края кухни стоит высокая витрина, с другого разместили холодильник. Тёплая подсветка подчёркивает рисунок фартука и освещает столешницу в углу.',
    focus: '48% 50%', portrait: true,
    finishes: [['Шалфейные фасады', 34, 39], ['Деревянные полки', 14, 52], ['Тёплая подсветка', 56, 54]],
    images: [
      ['photo-c7063dd11d80.webp', 'Общий вид'],
      ['photo-c7063dd11d80.webp', 'Подсветка', '62% 53%']
    ]
  },
  {
    id: 'sand', title: 'Тёплый песок', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Современная кухня у окна',
    story: 'Нижний ряд продолжается под окном. Справа от него узкая витрина со стеклянной дверцей. Над обеденным столом в ряд висят пять светильников.',
    focus: '47% 50%',
    finishes: [['Фасады песочного цвета', 44, 26], ['Светлый фартук', 40, 47], ['Стеклянная витрина', 78, 32]],
    images: [
      ['photo-72e27cd2804d.webp', 'Общий вид'],
      ['photo-72e27cd2804d.webp', 'У окна', '70% 45%']
    ]
  },
  {
    id: 'lagoon', title: 'Лагуна', style: 'modern',
    tone: 'Зелёные оттенки', layout: 'Прямая',
    type: 'Кухня с обеденной зоной',
    story: 'Фасады с тонкими вертикальными линиями проходят над всей столешницей. У окна поставили стол напротив дивана. Над столом висят три узких светильника, а шторы повторяют оттенок стульев.',
    focus: '70% 50%', portrait: false,
    finishes: [['Рельеф фасадов',61,37],['Нижний ряд',69,66],['Бирюзовая обивка',37,87]],
    images: detailPhotos('photo-99928d8ed317.webp', 'Обеденная зона', '29% 69%')
  },
  {
    id: 'milk', title: 'Молочный белый', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Угловая кухня с пеналом',
    story: 'Духовой шкаф и микроволновую печь разместили в пенале рядом с холодильником. Рабочая поверхность тянется от пенала до мойки на короткой стороне кухни. Тёмные линии между ящиками подчёркивают длину нижнего ряда.',
    focus: '51% 52%', portrait: false,
    finishes: [['Гладкие фасады',57,32],['Светлый фартук',63,53],['Чёрное стекло',30,59]],
    images: detailPhotos('photo-435c96773cc4.webp', 'Мойка в углу', '74% 56%')
  },
  {
    id: 'olive', title: 'Тёмная олива', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Кухня с тёмным фартуком',
    story: 'Ряд верхних шкафов с рисунком дерева поворачивает за угол. Подсветка отделяет его от тёмного фартука. Духовой шкаф справа установлен на высоте столешницы.',
    focus: '51% 48%', portrait: true,
    finishes: [['Фасады с рисунком дерева',48,40],['Тёмный фартук',69,49],['Оливковые ящики',56,59]],
    images: detailPhotos('photo-f31877cc40a2.webp', 'Рабочая поверхность', '58% 48%')
  },
  {
    id: 'dawn', title: 'Рассвет', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Светлая кухня у окна',
    story: 'Столешница проходит вдоль окна. Тёмная витрина слева и открытые полки в углу обрамляют светлый ряд шкафов. Вечером мягкий свет у пола подчёркивает линию нижних секций.',
    focus: '54% 49%', portrait: true,
    finishes: [['Витрина',9,44],['Вертикальный рельеф',48,39],['Столешница',68,61]],
    images: detailPhotos('photo-8a0b8caf83a8.webp', 'Стол у окна', '76% 57%')
  },
  {
    id: 'stone', title: 'Камень и дерево', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Кухня с высокими секциями',
    story: 'Холодильник и духовку разместили по разным сторонам рабочей зоны. Горизонтальный ряд фасадов под дерево проходит над фартуком с крупным рисунком камня. Выше идут шкафы до потолка.',
    focus: '59% 50%', portrait: false,
    finishes: [['Рисунок дерева',69,36],['Фартук',59,50],['Серые фасады',66,66]],
    images: detailPhotos('photo-aba6642d58cb.webp', 'Сочетание фактур', '62% 48%')
  },
  {
    id: 'blue', title: 'Небесный голубой', style: 'modern',
    tone: 'Голубые оттенки', layout: 'Угловая',
    type: 'Угловая кухня с мойкой у окна',
    story: 'Мойку расположили под окном, варочную панель и духовой шкаф - слева. Голубые ящики огибают угол, а светлые шкафы над ними заканчиваются у окна.',
    focus: '54% 46%', portrait: true,
    finishes: [['Голубые фасады',74,56],['Столешница',42,50],['Светлые шкафы',35,36]],
    images: detailPhotos('photo-c46e8f54c664.webp', 'Мойка под окном', '66% 48%')
  },
  {
    id: 'smoke', title: 'Дымчатое стекло', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Кухня с верхними витринами',
    story: 'Под потолком оставили горизонтальный ряд витрин в тёмной рамке. Угол кухни отмечает узкая вертикальная секция с полками. Рядом с ней встроены духовка и микроволновая печь.',
    focus: '29% 45%', portrait: false,
    finishes: [['Верхние витрины',23,17],['Светлые фасады',27,34],['Рисунок фартука',19,48]],
    images: detailPhotos('photo-4ec9a557d206.webp', 'Витрины', '25% 22%')
  },
  {
    id: 'pearl', title: 'Жемчужный серый', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Прямая',
    type: 'Прямая кухня с рельефными фасадами',
    story: 'Мойка, варочная панель и духовой шкаф стоят в один ряд. Над гладкими дверцами идёт полоса рельефных фасадов. Она продолжается над пеналом до самого края кухни.',
    focus: '62% 55%', portrait: true,
    finishes: [['Рельефная полоса',80,32],['Фартук',57,53],['Нижние фасады',62,69]],
    images: detailPhotos('photo-a573f21f93a2.webp', 'Пенал с духовкой', '81% 56%')
  }
];

const header = select('header');
const home = select('#home');
const project = select('#project');
const menuButton = select('.mobile');
const products = select('#products');
const viewer = select('#viewer');
const finish = select('#finish');
const quiz = select('#quiz');
const collection = select('#collection');
const lead = select('#lead');
const movie = select('video');
const play = select('#play');
const featured = select('#featured');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activeKitchen;
let currentPhoto = 0;
let filter = 'projects';
let wantsPlayback = !reducedMotion.matches;
let filmVisible = true;
select('.skip').onclick = () => (home.hidden ? project : home).focus();

function updateHeader() {
  header.classList.toggle('solid', home.hidden || !collection.hidden || scrollY > 36);
}

function toggleMenu(open) {
  header.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  products.open = false;
}

menuButton.onclick = () => toggleMenu(!header.classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.target.closest('.mobile, #products summary')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
window.addEventListener('scroll', updateHeader, { passive: true });

// The order of the film is independent from the gallery filters and sorting.
const chapters = ['wood', 'island', 'ivory', 'lagoon', 'linen', 'stone']
  .map(id => kitchens.find(kitchen => kitchen.id === id));
const framing = [
  { cut: 5.2, wide: '77%', detail: '28%' },
  { cut: 4.4, wide: '67%', detail: '58%' },
  { cut: 4.8, wide: '40%', detail: '49%' },
  { cut: 8, wide: '66%' },
  { cut: 8, wide: '55%' },
  { cut: 8, wide: '66%' }
];
const seconds = 8;
const tracks = chapters.map((kitchen, index) => {
  const track = document.createElement('button');
  track.setAttribute('aria-label', kitchen.title);
  track.onclick = () => jumpTo(index);
  select('.chapters').append(track);
  return track;
});

function showChapter(time) {
  const index = Math.min(Math.floor(time / seconds), chapters.length - 1);
  const kitchen = chapters[index];
  const frame = framing[index];
  movie.style.setProperty('--focus', time % seconds < frame.cut ? frame.wide : frame.detail);
  if (featured.dataset.chapter !== kitchen.id) {
    featured.dataset.chapter = kitchen.id;
    featured.href = '#kitchen/' + kitchen.id;
    featured.textContent = kitchen.title;
    fillSamples(select('.film .samples'), kitchen);
  }
  tracks.forEach((button, i) => {
    const progress = Math.min(1, Math.max(0, time / seconds - i));
    button.style.setProperty('--progress', progress * 100 + '%');
    button.setAttribute('aria-pressed', i === index);
  });
}

function jumpTo(index) {
  const time = ((index + chapters.length) % chapters.length) * seconds + 0.65;
  movie.currentTime = time;
  showChapter(time);
}

function syncVideo() {
  if (!home.hidden && collection.hidden && filmVisible && !document.querySelector('dialog[open]') && !document.hidden && wantsPlayback) {
    movie.play().catch(() => {});
  } else {
    movie.pause();
  }
}

function updatePlayback() {
  play.classList.toggle('playing', !movie.paused);
  play.setAttribute('aria-label', movie.paused ? 'Запустить видео' : 'Приостановить видео');
}

play.onclick = () => {
  wantsPlayback = movie.paused;
  syncVideo();
};
select('.film .prev').onclick = () => jumpTo(Math.floor(movie.currentTime / seconds) - 1);
select('.film .next').onclick = () => jumpTo(Math.floor(movie.currentTime / seconds) + 1);
movie.addEventListener('timeupdate', () => showChapter(movie.currentTime));
movie.addEventListener('play', updatePlayback);
movie.addEventListener('pause', updatePlayback);
document.addEventListener('visibilitychange', syncVideo);
new IntersectionObserver(([entry]) => {
  filmVisible = entry.intersectionRatio >= .2;
  syncVideo();
}, { threshold: .2 }).observe(movie);
showChapter(0);

// Coordinates are percentages of the uncropped project image.
function fillSamples(container, kitchen) {
  container.replaceChildren();
  kitchen.finishes.forEach(([label, x, y], index) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.style.setProperty('--x', x + '%');
    button.style.setProperty('--y', y + '%');
    button.style.setProperty('--photo', 'url("' + photos + kitchen.images[0][0] + '")');
    button.onclick = () => showFinish(kitchen, index);
    container.append(button);
  });
}

function showFinish(kitchen, index) {
  const samples = finish.querySelector('.samples');
  const link = finish.querySelector('.finish-project');
  if (!finish.open) {
    fillSamples(samples, kitchen);
    link.href = '#kitchen/' + kitchen.id;
    link.textContent = kitchen.title + ' ↗';
    link.hidden = activeKitchen === kitchen;
    select('.enlargement').replaceChildren(new Image());
    select('.enlargement img').src = photos + kitchen.images[0][0];
    finish.showModal();
    syncVideo();
  }
  const [label, x, y] = kitchen.finishes[index];
  const image = select('.enlargement img');
  image.alt = kitchen.title + '. ' + label;
  image.style.objectPosition = x + '% ' + y + '%';
  image.style.transformOrigin = image.style.objectPosition;
  select('#finish-title').textContent = label;
  Array.from(samples.children).forEach((button, i) => button.setAttribute('aria-pressed', i === index));
}
finish.onclose = syncVideo;

function fillPortfolio() {
  const grid = select('.grid');
  grid.replaceChildren();
  for (const kitchen of kitchens) {
    if (filter !== 'projects' && kitchen.style !== filter) continue;
    const card = document.createElement('article');
    card.innerHTML = `
      <a href="#kitchen/${kitchen.id}">
        <div class="cover">
          <img loading="lazy" alt="" src="${photos + kitchen.images[0][0]}" style="object-position:${kitchen.focus}">
          <span aria-hidden="true">↗</span>
        </div>
        <div class="caption">
          <h3>${kitchen.title}</h3>
          <small>${kitchen.type}</small>
        </div>
      </a>
      <div class="samples" role="group" aria-label="Отделка кухни «${kitchen.title}»"></div>`;
    fillSamples(card.querySelector('.samples'), kitchen);
    grid.append(card);
  }
  for (const link of document.querySelectorAll('.filters a')) {
    if (link.hash === '#' + filter) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

function picture([file, label, focus]) {
  const image = new Image();
  image.src = photos + file;
  image.alt = activeKitchen.title + '. ' + label;
  if (focus) {
    image.classList.add('enlarged');
    image.style.objectPosition = focus;
    image.style.transformOrigin = focus;
  }
  return image;
}

function showPhoto(index) {
  const images = activeKitchen.images;
  currentPhoto = (index + images.length) % images.length;
  const image = images[currentPhoto];
  select('.stage').classList.toggle('portrait', Boolean(activeKitchen.portrait));
  select('#expand').replaceChildren(picture(image));
  select('.frame').replaceChildren(picture(image));
  select('#viewer p').textContent = image[1] + ' · ' + (currentPhoto + 1) + ' / ' + images.length;
  document.querySelectorAll('.strip button').forEach((button, i) => {
    button.setAttribute('aria-pressed', currentPhoto === i);
  });
}

function displayKitchen(kitchen) {
  fillSamples(select('.description .samples'), kitchen);
  select('#project h1').textContent = kitchen.title;
  select('.type').textContent = kitchen.type;
  select('.story').textContent = kitchen.story;
  select('#back').href = '#' + filter;
  select('#back').textContent = '← ' + ({projects:'Все проекты', modern:'Современные кухни', classic:'Классические кухни'})[filter];
  const strip = select('.strip');
  strip.replaceChildren();
  kitchen.images.forEach((image, i) => {
    const button = document.createElement('button');
    const preview = document.createElement('span');
    preview.append(picture(image));
    button.append(preview, image[1]);
    button.onclick = () => showPhoto(i);
    strip.append(button);
  });
  showPhoto(0);
  const group = filter === 'projects' ? kitchens : kitchens.filter(item => item.style === filter);
  const next = group[(group.indexOf(kitchen) + 1) % group.length];
  select('#following').href = group.length === 1 ? '#projects' : '#kitchen/' + next.id;
  select('#following').textContent = group.length === 1 ? 'Все проекты →' : next.title + ' →';
}

select('#expand').onclick = () => viewer.showModal();
for (const area of [select('.stage'), viewer]) {
  area.querySelector('.prev').onclick = () => showPhoto(currentPhoto - 1);
  area.querySelector('.next').onclick = () => showPhoto(currentPhoto + 1);
  let start;
  area.addEventListener('touchstart', event => { start = event.touches[0].clientX; }, {passive: true});
  area.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 60) showPhoto(currentPhoto - Math.sign(dx));
  });
}
document.addEventListener('keydown', event => {
  if (!activeKitchen || lead.open || finish.open || quiz.open) return;
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});

const homeTitle = document.title;
const categories = {
  modern: ['Современные кухни', 'photo-8cc2a88a7ca9.webp'],
  classic: ['Классические кухни', 'photo-81fe72b407ef.webp']
};

function route() {
  const hash = location.hash.slice(1);
  const backToGrid = activeKitchen && hash === filter;
  activeKitchen = kitchens.find(k => 'kitchen/' + k.id === hash);
  home.hidden = Boolean(activeKitchen);
  project.hidden = !activeKitchen;
  if (viewer.open) viewer.close();
  if (finish.open) finish.close();
  if (quiz.open) quiz.close();
  if (lead.open) lead.close();
  if (activeKitchen) {
    if (filter !== activeKitchen.style) filter = 'projects';
    document.title = activeKitchen.title + ' | ОРАНЖ Мебель';
    displayKitchen(activeKitchen);
    window.scrollTo(0, 0);
  } else {
    const category = Object.hasOwn(categories, hash);
    filter = category ? hash : 'projects';
    home.classList.toggle('category', category);
    collection.hidden = !category;
    document.title = homeTitle;
    if (category) {
      const [title, cover] = categories[hash];
      collection.querySelector('h1').textContent = title;
      collection.querySelector('img').src = photos + cover;
      document.title = title + ' | ОРАНЖ Мебель';
    }
    fillPortfolio();
    if (backToGrid) select('#projects').scrollIntoView();
    else if (category) window.scrollTo(0, 0);
    else if (hash === 'estimate') {
      window.scrollTo(0, 0);
      openLead('estimate');
    } else (document.getElementById(hash) || document.body).scrollIntoView();
  }
  select('.crumb').hidden = !categories[filter] || !!activeKitchen;
  select('.crumb span').textContent = categories[filter]?.[0] || '';
  updateHeader();
  syncVideo();
}
select('#collection button').onclick = () => {
  select('#projects').scrollIntoView();
};
window.addEventListener('hashchange', route);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    route();
  }
});

const questions = [
  {
    title: 'Какой стиль вам ближе?',
    choices: [['Современный', 'linen'], ['Классический', 'ivory'], ['Рассмотрю оба', 'wood']]
  },
  {
    title: 'Что нравится в отделке?',
    choices: [['Светлые оттенки', 'sand'], ['Дерево', 'wood'], ['Зелёные оттенки', 'pine']]
  },
  {
    title: 'Какая планировка вам нужна?',
    choices: [['Прямая', 'linen'], ['Угловая', 'sage'], ['Со стойкой или островом', 'island'], ['Пока не знаю']]
  }
];
const answers = [];
const result = select('#match');
const question = select('#question');
const options = select('.options');
const previous = select('#previous');

function showQuestion() {
  const step = answers.length;
  const current = questions[step];
  previous.hidden = step === 0;
  result.hidden = Boolean(current);
  options.hidden = !current;
  options.replaceChildren();
  if (current) {
    select('.step').textContent = 'Вопрос ' + (step + 1) + ' из ' + questions.length;
    question.textContent = current.title;
    for (const [label, sample] of current.choices) {
      const button = document.createElement('button');
      if (sample) {
        const kitchen = kitchens.find(item => item.id === sample);
        const image = new Image();
        image.alt = '';
        image.src = photos + kitchen.images[0][0];
        image.style.objectPosition = kitchen.focus;
        button.append(image);
      }
      button.append(label);
      button.onclick = () => {
        answers.push(label);
        showQuestion();
      };
      options.append(button);
    }
  } else {
    showRecommendation();
  }
  quiz.scrollTop = 0;
  question.focus({preventScroll: true});
}

function showRecommendation() {
  const [style, tone, layout] = answers;
  const selectedStyle = { 'Современный': 'modern', 'Классический': 'classic' }[style];
  const candidates = kitchens.filter(k => !selectedStyle || k.style === selectedStyle);
  const score = k => Number(k.layout === layout) * 2 + Number(k.tone === tone);
  const kitchen = candidates.sort((a,b) => score(b) - score(a))[0];
  const tips = {
    'Прямая': 'Для прямой кухни оставьте между мойкой и плитой свободную поверхность для готовки.',
    'Угловая': 'В угловой кухне проверьте, смогут ли соседние дверцы и ящики открываться одновременно.',
    'Со стойкой или островом': 'Перед выбором острова отметьте его контур на полу и проверьте, удобно ли проходить мимо открытых ящиков.',
    'Пока не знаю': 'Отметьте на плане окно, дверь и выводы воды. Это поможет выбрать место для мойки и расставить технику.'
  };
  const changes = [];
  if (layout !== 'Пока не знаю' && kitchen.layout !== layout) changes.push('планировку');
  if (tone !== kitchen.tone) changes.push('отделку');
  const note = changes.length ? 'В этом проекте под ваши пожелания стоит изменить ' + changes.join(' и ') + '. ' : '';
  select('.step').textContent = 'За основу можно взять проект';
  question.textContent = kitchen.title;
  result.querySelector('img').src = photos + kitchen.images[0][0];
  result.querySelector('a').href = '#kitchen/' + kitchen.id;
  result.querySelector('span').textContent = 'Смотреть проект ↗';
  result.querySelector('p').textContent = note + tips[layout];
  result.querySelector('button').onclick = () => {
    quiz.close();
    openLead('estimate', kitchen, answers);
  };
}
select('#start-quiz').onclick = () => {
  answers.length = 0;
  quiz.showModal();
  showQuestion();
  syncVideo();
};
previous.onclick = () => {
  answers.pop();
  showQuestion();
};
quiz.onclose = syncVideo;

// One fixed deadline for the mock offer, shared across visits.
const countdown = select('.countdown');
const deadline = Date.parse(countdown.dataset.until);
const units = [
  ['день', 'дня', 'дней'], ['час', 'часа', 'часов'],
  ['минута', 'минуты', 'минут'], ['секунда', 'секунды', 'секунд']
];
const plurals = new Intl.PluralRules('ru');
function tickOffer() {
  const remaining = Math.ceil((deadline - Date.now()) / 1000);
  countdown.hidden = !(remaining > 0);
  if (countdown.hidden) return;
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60, remaining % 60];
  countdown.querySelectorAll('b').forEach((number, i) => {
    const value = String(values[i]).padStart(2, '0');
    if (number.textContent === value) return;
    number.textContent = value;
    const plural = plurals.select(values[i]);
    number.nextElementSibling.textContent = units[i][plural === 'one' ? 0 : plural === 'few' ? 1 : 2];
  });
  setTimeout(tickOffer, 1000);
}
tickOffer();

// Local preview only. No request or file upload leaves the browser.
const leads = {
  catalog: ['Каталог кухонь', 'Куда прислать каталог современных и классических кухонь?', 'Получить каталог'],
  estimate: ['Расчёт кухни', 'Укажите размеры или приложите фото. Если плана пока нет, обсудим детали с вами.', 'Запросить расчёт'],
  offer: ['Предложение месяца', 'Куда прислать условия спецпредложения на кухню и срок его действия?', 'Узнать условия']
};
const form = lead.querySelector('form');
const tel = form.elements.tel;
const plan = form.elements.plan;
const files = select('.files');
function showFiles() {
  files.replaceChildren();
  for (const file of plan.files) {
    const item = document.createElement('span');
    item.textContent = file.name;
    files.append(item);
  }
  if (plan.files.length) {
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = 'Отменить выбор';
    reset.onclick = () => {
      plan.value = '';
      showFiles();
      plan.focus();
    };
    files.append(reset);
  }
}
plan.onchange = showFiles;
function openLead(kind, kitchen = activeKitchen, preferences = []) {
  const [title, text, action] = leads[kind];
  const estimate = kind === 'estimate';
  form.reset();
  tel.setCustomValidity('');
  form.dataset.kind = kind;
  form.dataset.project = kitchen?.id || '';
  form.dataset.source = preferences.length ? 'quiz' : location.hash || 'home';
  form.elements.comment.value = preferences.slice(0, 2).join(' · ');
  form.elements.layout.value = preferences[2] || kitchen?.layout || 'Пока не знаю';
  showFiles();
  form.hidden = false;
  select('#done').hidden = true;
  select('#lead-title').textContent = title;
  select('#explain').textContent = kitchen && estimate
    ? 'За основу возьмём проект «' + kitchen.title + '». Укажите размеры комнаты или приложите план.'
    : text;
  select('#by-phone').hidden = !estimate;
  select('#by-phone input').disabled = !estimate;
  select('#details').hidden = !estimate;
  select('#details').disabled = !estimate;
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  form.querySelector('[type=submit]').replaceChildren(action, arrow);
  lead.showModal();
  lead.scrollTop = 0;
  syncVideo();
}
for (const button of document.querySelectorAll('[data-lead]')) {
  button.onclick = () => openLead(button.dataset.lead);
}
tel.oninput = () => tel.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  const phone = tel.value.replace(/[\s()+-]/g, '');
  if (!/^(?:7|8)?\d{10}$/.test(phone)) {
    tel.setCustomValidity('Проверьте номер телефона, включая код города или оператора.');
    tel.reportValidity();
    return;
  }
  form.hidden = true;
  select('#lead-title').textContent = 'Форма заполнена';
  select('#explain').textContent = 'Это пример заявки. Отправка в Битрикс24 пока отключена.';
  select('#done').hidden = false;
  select('#done').focus();
};
select('#done').onclick = () => lead.close();
lead.onclose = () => {
  form.reset();
  showFiles();
  if (location.hash === '#estimate') history.replaceState(null, '', location.pathname + location.search);
  syncVideo();
};
for (const dialog of [lead, viewer, finish, quiz]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  };
}
route();
