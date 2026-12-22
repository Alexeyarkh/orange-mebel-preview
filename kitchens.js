const select = selector => document.querySelector(selector);
const photos = 'assets/';
const kitchens = [
  {
    id: 'dawn', title: 'Рассвет', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Светлая кухня у окна',
    story: 'Столешница с рисунком дерева идёт вдоль окна и переходит в обеденный стол. У самой рамы расположили мойку. По краям кухни стоят две узкие витрины, а под нижними модулями проходит полоса тёплого света.',
    focus: '54% 49%', portrait: true,
    finishes: [['Витрина',9,44],['Вертикальный рельеф',48,39],['Столешница',68,61]],
    images: [
      ['photo-effcc87013de.webp', 'Общий вид'],
      ['photo-31ec6efce310.webp', 'Витрина и холодильник'],
      ['photo-9c5407b73a4c.webp', 'Мойка у окна'],
      ['photo-1b00510b2bc6.webp', 'Варочная панель'],
      ['photo-9c32b17eef72.webp', 'Обеденный стол'],
      ['photo-6e8f78305f16.webp', 'Вид вдоль столешницы']
    ]
  },
  {
    id: 'midnight', title: 'Полночь', style: 'modern',
    tone: 'Тёмные оттенки', layout: 'Угловая',
    type: 'Тёмная кухня с витриной',
    story: 'Верхние фасады с тёмным вертикальным рельефом продолжаются от окна до пенала с техникой. Под ними проходит светлая полоса фартука. У обеденного стола тёплая подсветка выделяет узкую витрину с бокалами.',
    focus: '50% 50%', portrait: true,
    finishes: [['Рельеф', 49, 35], ['Подсветка', 95, 58], ['Обивка', 41, 66]],
    images: [
      ['photo-a808b50db5ce.webp', 'Общий вид'],
      ['photo-3d27b3dd13ea.webp', 'Фасады и подсветка'],
      ['photo-a603edda64e1.webp', 'Торец витрины'],
      ['photo-f830d475cfb9.webp', 'Мойка у окна'],
      ['photo-ff439af8231d.webp', 'Обеденная зона'],
      ['photo-692006d54dd0.webp', 'Вид из гостиной']
    ]
  },
  {
    id: 'island', title: 'Светлый остров', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Со стойкой или островом',
    type: 'Кухня с островом на два места',
    story: 'У острова столешница с рисунком камня переходит в боковую опору. Со стороны окна оставили место для двух стульев. За островом видны рельефные фасады, а рядом с мойкой устроили подсвеченную витрину для бокалов.',
    focus: '70% 55%', portrait: true,
    finishes: [['Светлые фасады', 84, 39], ['Рельеф острова', 75, 70], ['Фасады над рабочей зоной', 49, 38]],
    images: [
      ['photo-73d497f2653c.webp', 'Общий вид'],
      ['photo-315cccc2268b.webp', 'Остров и стулья'],
      ['photo-85f402e6db41.webp', 'Проход у острова'],
      ['photo-201d39718b1b.webp', 'Витрина для бокалов'],
      ['photo-4c3c148dfd12.webp', 'Встроенная техника'],
      ['photo-8591c5f48cd6.webp', 'Мойка и фасады']
    ]
  },
  {
    id: 'wood', title: 'Дерево и графит', style: 'modern',
    tone: 'Дерево', layout: 'Со стойкой или островом',
    type: 'Кухня с полуостровом',
    story: 'Полуостров отделяет рабочую зону от круглого обеденного стола. С торца оставили открытые полки, а графитовую столешницу продолжили вдоль двух стен. Над ней модули с рисунком дерева переходят в узкую стеклянную витрину.',
    focus: '50% 50%', portrait: true,
    finishes: [['Древесный рисунок', 56, 68], ['Графитовый фартук', 52, 45], ['Витрина', 83, 34]],
    images: [
      ['photo-8eae72196d82.webp', 'Общий вид'],
      ['photo-b6f07425613f.webp', 'Вид от полуострова'],
      ['photo-3b589b8725ce.webp', 'Угловая секция'],
      ['photo-88ce722a09c9.webp', 'Открытые полки'],
      ['photo-926fa027ba0a.webp', 'Обеденная зона'],
      ['photo-aa5f80a4c3a6.webp', 'Проход на кухню']
    ]
  },
  {
    id: 'lagoon', title: 'Лагуна', style: 'modern',
    tone: 'Зелёные оттенки', layout: 'Прямая',
    type: 'Кухня с обеденной зоной',
    story: 'Над столешницей проходит ряд рельефных фасадов. Свет из окна подчёркивает каждую вертикальную линию, а встроенная подсветка освещает мойку и рабочую поверхность. Напротив кухни поставили круглый стол с бирюзовыми креслами.',
    focus: '70% 50%', portrait: true,
    finishes: [['Рельеф фасадов',61,37],['Нижний ряд',69,66],['Бирюзовая обивка',37,87]],
    images: [
      ['photo-08d0fedfc517.webp', 'Общий вид'],
      ['photo-d9f1c87aaa16.webp', 'Вид от дивана'],
      ['photo-66c9e57e1d8d.webp', 'Мойка'],
      ['photo-395b046a951e.webp', 'Рельеф фасадов'],
      ['photo-016553a89006.webp', 'Подсветка'],
      ['photo-2a1d8da2c852.webp', 'Высокие секции']
    ]
  },
  {
    id: 'gold', title: 'Шампань', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Прямая',
    type: 'Кухня со скрытой техникой',
    story: 'Золотистый холодильник перекликается со смесителем и светильником над диваном. За гладкими нижними фасадами спрятали стиральную и посудомоечную машины. Над столешницей вертикальный рельеф ловит свет из окна.',
    focus: '50% 50%', portrait: true,
    finishes: [['Рельеф', 53, 29], ['Фартук', 53, 49], ['Холодильник', 85, 55]],
    images: [
      ['photo-ed8870c6fad5.webp', 'Общий вид'],
      ['photo-eaf95363de1e.webp', 'Прямой ракурс'],
      ['photo-3483a16dc279.webp', 'Рельеф фасадов'],
      ['photo-5ba19e0e0ddf.webp', 'Мойка'],
      ['photo-4c72a5339c6e.webp', 'Выдвижные ящики'],
      ['photo-1f6d0f5ec756.webp', 'Скрытая техника']
    ]
  },
  {
    id: 'graphite', title: 'Графит и дуб', style: 'modern',
    tone: 'Тёмные оттенки', layout: 'Угловая',
    type: 'Угловая кухня с двумя окнами',
    story: 'Под одним окном разместили мойку, у второго поставили обеденный стол. Между ними встали высокие модули с рисунком дерева и встроенной техникой. Графитовые фасады нижнего ряда огибают угол. Над варочной панелью чёрную цилиндрическую вытяжку обрамляют две светлые секции с подсветкой.',
    focus: '49% 48%', portrait: true,
    finishes: [['Графитовые фасады', 42, 63], ['Рисунок дерева', 72, 39], ['Светлый фартук', 24, 46]],
    images: [
      ['photo-e28fafc79c69.webp', 'Общий вид'],
      ['photo-e43daa209efc.webp', 'Вид к окну'],
      ['photo-9fd8b79f2d0c.webp', 'Вытяжка и ящики'],
      ['photo-596c9ef4b78a.webp', 'Подсветка столешницы'],
      ['photo-38acc1b12216.webp', 'Мойка у окна'],
      ['photo-207ea713ee53.webp', 'Вид от стола']
    ]
  },
  {
    id: 'smoke', title: 'Дымчатое стекло', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Кухня с верхними витринами',
    story: 'Под потолком проходит ряд горизонтальных витрин в тёмных рамках. В углу узкая витрина связывает рабочую зону с высокими секциями. Чёрная мойка и варочная панель повторяют цвет рамок на фоне светлых фасадов.',
    focus: '29% 45%', portrait: true,
    finishes: [['Верхние витрины',23,17],['Светлые фасады',27,34],['Рисунок фартука',19,48]],
    images: [
      ['photo-6c5cf04b2f25.webp', 'Общий вид'],
      ['photo-d5eddd44cdbf.webp', 'Верхние витрины'],
      ['photo-77d65f2acc3b.webp', 'Фартук и мойка'],
      ['photo-3fe728674dc5.webp', 'Варочная панель'],
      ['photo-0ed190941a6b.webp', 'Угловая витрина'],
      ['photo-5bfebb94f264.webp', 'Вид от стола']
    ]
  },
  {
    id: 'pine', title: 'Хвойный зелёный', style: 'modern',
    tone: 'Зелёные оттенки', layout: 'Угловая',
    type: 'Угловая кухня с витриной',
    story: 'Столешница поворачивает под окно, где установлена мойка. Слева от зелёных фасадов расположена витрина с подсветкой. Внизу у края гарнитура оставили отдельную нишу для миски питомца.',
    focus: '57% 49%', portrait: true,
    finishes: [['Хвойные фасады', 53, 32], ['Светлый фартук', 49, 45], ['Встроенная техника', 52, 59]],
    images: [
      ['photo-7c649d183a7b.webp', 'Общий вид'],
      ['photo-8d41ca4c91f6.webp', 'Стойка'],
      ['photo-599ee5b7d191.webp', 'Витрина'],
      ['photo-dd22b64db847.webp', 'Ниша для питомца'],
      ['photo-a11f61bb501f.webp', 'Варочная панель'],
      ['photo-fe1e915962be.webp', 'Вид к окну']
    ]
  },
  {
    id: 'wave', title: 'Волна', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Угловая кухня с подсветкой',
    story: 'Мойку поставили у окна, а под варочной панелью предусмотрели ящики для приборов и посуды. Серый фартук переходит в столешницу того же оттенка. Справа светлая витрина расположена прямо над духовкой.',
    focus: '50% 50%', portrait: true,
    finishes: [['Древесный рисунок', 65, 36], ['Фартук', 64, 49], ['Стол', 44, 63]],
    images: [
      ['photo-559e23d90570.webp', 'Общий вид'],
      ['photo-5e5c5c2538ca.webp', 'Витрина'],
      ['photo-b215e4d860bd.webp', 'Ящики под панелью'],
      ['photo-da60e7012e69.webp', 'Рабочая зона'],
      ['photo-dff5a28f8391.webp', 'Мойка и фартук'],
      ['photo-dc786eb9f8d2.webp', 'Обеденный стол']
    ]
  },
  {
    id: 'citrus', title: 'Ваниль', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Со стойкой или островом',
    type: 'Прямая кухня с островом',
    story: 'Между пеналом с техникой и холодильником разместили светлые рельефные фасады и открытую полку для бутылок. Со стороны кухни у острова выдвигаются ящики. С другой стороны за столешницей можно собраться за завтраком.',
    focus: '50% 50%', portrait: true,
    finishes: [['Фасады', 41, 36], ['Пенал', 31, 40], ['Остров', 65, 71]],
    images: [
      ['photo-802f719d73f6.webp', 'Общий вид'],
      ['photo-22aebb8658e4.webp', 'Вид от острова'],
      ['photo-780a28381f93.webp', 'Рельеф и полки'],
      ['photo-51c1e1a587f7.webp', 'Ящики острова'],
      ['photo-9755be5aa819.webp', 'Столешница'],
      ['photo-d8df8885ea29.webp', 'Мойка и подсветка']
    ]
  },
  {
    id: 'olive', title: 'Тёмная олива', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Кухня с тёмным фартуком',
    story: 'Ряд верхних фасадов с рисунком дерева поворачивает за угол. Подсветка отделяет его от тёмного фартука. Духовка справа установлена на высоте столешницы.',
    focus: '51% 48%', portrait: true,
    finishes: [['Фасады с рисунком дерева',48,40],['Тёмный фартук',69,49],['Оливковые ящики',56,59]],
    images: [
      ['photo-f31877cc40a2.webp', 'Общий вид'],
      ['photo-5a92939460aa.webp', 'Вид от входа'],
      ['photo-8d6ec3d16236.webp', 'Пенал у окна'],
      ['photo-2852498788f9.webp', 'Вдоль столешницы'],
      ['photo-02bf47b7d329.webp', 'Подсветка фартука'],
      ['photo-cb9977a71f61.webp', 'Угол у холодильника']
    ]
  },
  {
    id: 'sky', title: 'Дерево и свет', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Угловая кухня с мойкой у окна',
    story: 'У окна оставили длинную столешницу с мойкой. Она поворачивает к варочной панели и высокому чёрному пеналу. Белые фасады отражают свет от окна, а модули с рисунком дерева объединяют обе стены.',
    focus: '50% 50%', portrait: true,
    finishes: [['Светлые фасады', 63, 62], ['Древесный рисунок', 47, 42], ['Пенал', 9, 44]],
    images: [
      ['photo-a8e44d56bec3.webp', 'Общий вид'],
      ['photo-6cf4f148d70d.webp', 'Угловая секция'],
      ['photo-f815f68d522f.webp', 'Мойка'],
      ['photo-5731cfef11cc.webp', 'Фасады под дерево'],
      ['photo-736177b058ff.webp', 'Обеденная зона'],
      ['photo-68f1c68aa7e7.webp', 'Вид от входа']
    ]
  },
  {
    id: 'sand', title: 'Тёплый песок', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Современная кухня у окна',
    story: 'Нижний ряд продолжается под окном. Справа от него узкая витрина со стеклянной дверцей. Над обеденным столом в ряд висят пять светильников.',
    focus: '47% 50%', portrait: true,
    finishes: [['Фасады песочного цвета', 44, 26], ['Светлый фартук', 40, 47], ['Стеклянная витрина', 78, 32]],
    images: [
      ['photo-72e27cd2804d.webp', 'Общий вид'],
      ['photo-97010cc1b7e2.webp', 'Обеденная зона'],
      ['photo-869dc4bb112f.webp', 'Пенал с техникой'],
      ['photo-c6ca1c0840c6.webp', 'Варочная панель'],
      ['photo-bfcb9af65e2a.webp', 'Столешница у окна'],
      ['photo-e23f01eb65ae.webp', 'Угловая секция']
    ]
  },
  {
    id: 'walnut', title: 'Орех и белый', style: 'modern',
    tone: 'Дерево', layout: 'Прямая',
    type: 'Кухня со встроенным холодильником',
    story: 'За высокими фасадами с древесным рисунком скрывается двухдверный холодильник. На торце этого блока устроили витрину, которую видно из комнаты. Тот же рисунок дерева повторяется на фартуке и столешнице под белыми фасадами.',
    focus: '50% 50%', portrait: true,
    finishes: [['Пенал', 30, 47], ['Белые фасады', 69, 30], ['Фартук', 62, 47]],
    images: [
      ['photo-0b503228f94d.webp', 'Общий вид'],
      ['photo-155d934662bf.webp', 'Столешница'],
      ['photo-30535f108766.webp', 'Мойка'],
      ['photo-bfb8bb673f25.webp', 'Холодильник'],
      ['photo-95739eecf320.webp', 'Витрина на торце'],
      ['photo-08bd232b842d.webp', 'Обеденная зона']
    ]
  },
  {
    id: 'stone', title: 'Камень и дерево', style: 'modern',
    tone: 'Дерево', layout: 'Угловая',
    type: 'Кухня с высокими секциями',
    story: 'Холодильник и духовку разместили по разным сторонам рабочей зоны. Горизонтальный ряд фасадов под дерево проходит над фартуком с крупным рисунком камня. Выше идут антресоли до потолка.',
    focus: '59% 50%', portrait: true,
    finishes: [['Рисунок дерева',69,36],['Фартук',59,50],['Серые фасады',66,66]],
    images: [
      ['photo-aba6642d58cb.webp', 'Общий вид'],
      ['photo-e23616e659ae.webp', 'Вид с торца'],
      ['photo-b63a9a4e2f6a.webp', 'Закрытые фасады'],
      ['photo-f129febf0405.webp', 'Варочная панель'],
      ['photo-c95699ae6d5e.webp', 'Рисунок камня'],
      ['photo-b45f917d25e5.webp', 'Угловая секция']
    ]
  },
  {
    id: 'blue', title: 'Небесный голубой', style: 'modern',
    tone: 'Голубые оттенки', layout: 'Угловая',
    type: 'Угловая кухня с мойкой у окна',
    story: 'Мойку расположили под окном, варочную панель и духовку - слева. Голубые ящики огибают угол, а светлые фасады над ними заканчиваются у окна.',
    focus: '54% 46%', portrait: true,
    finishes: [['Голубые фасады',74,56],['Столешница',42,50],['Светлые фасады',35,36]],
    images: [
      ['photo-c46e8f54c664.webp', 'Общий вид'],
      ['photo-0aad5be7c279.webp', 'Рабочая зона'],
      ['photo-2c3919486eae.webp', 'Мойка у окна'],
      ['photo-ab318fdd9167.webp', 'Вытяжка и духовка'],
      ['photo-92d775515c92.webp', 'Секция у окна'],
      ['photo-dccacc72ca7d.webp', 'Вид от стола']
    ]
  },
  {
    id: 'cream', title: 'Сливочный', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Прямая',
    type: 'Светлая кухня с узорным фартуком',
    story: 'Светлые фасады образуют нишу вокруг рабочей зоны. Над фартуком с крупным рисунком чередуются гладкие и рельефные дверцы. Слева в пенал встроили духовку, справа оставили место для широкого холодильника.',
    focus: '50% 50%', portrait: true,
    finishes: [['Фасады', 52, 33], ['Фартук', 45, 44], ['Холодильник', 69, 49]],
    images: [
      ['photo-8541bbe5a4a1.webp', 'Общий вид'],
      ['photo-1b8576fe1566.webp', 'Вытяжка'],
      ['photo-ebc5d47d3d64.webp', 'Холодильник'],
      ['photo-8d56d113a21a.webp', 'Мойка и фартук'],
      ['photo-ebd2ec1d5078.webp', 'Рабочая зона'],
      ['photo-498e23d27cba.webp', 'Кухня и гостиная']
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
      ['photo-b054fa98b40a.webp', 'Витрина и техника'],
      ['photo-fec0c5982319.webp', 'Рабочая поверхность'],
      ['photo-69200f54ef79.webp', 'Подсветка и вытяжка'],
      ['photo-5f2d304892a8.webp', 'Угол у холодильника'],
      ['photo-cd2537645f5b.webp', 'Вид вдоль фасадов']
    ]
  },
  {
    id: 'pearl', title: 'Жемчужный серый', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Прямая',
    type: 'Прямая кухня с рельефными фасадами',
    story: 'Мойка, варочная панель и духовка стоят в один ряд. Над гладкими дверцами идёт полоса рельефных фасадов. Она продолжается над пеналом до самого края кухни.',
    focus: '62% 55%', portrait: true,
    finishes: [['Рельефная полоса',80,32],['Фартук',57,53],['Нижние фасады',62,69]],
    images: [
      ['photo-a573f21f93a2.webp', 'Общий вид'],
      ['photo-731ed987340c.webp', 'Прямой ракурс'],
      ['photo-7b837466acdf.webp', 'Витрина'],
      ['photo-800aa0b5fe53.webp', 'Мойка и фартук'],
      ['photo-376ae64a1ecf.webp', 'Смеситель'],
      ['photo-a38fda1ef1cb.webp', 'Рельеф фасадов']
    ]
  },
  {
    id: 'milk', title: 'Молочный белый', style: 'modern',
    tone: 'Светлые оттенки', layout: 'Угловая',
    type: 'Угловая кухня с пеналом',
    story: 'Духовку и микроволновую печь разместили в пенале рядом с холодильником. Рабочая поверхность тянется от пенала до мойки на короткой стороне кухни. Тёмные линии между ящиками подчёркивают длину нижнего ряда.',
    focus: '51% 52%', portrait: true,
    finishes: [['Гладкие фасады',57,32],['Светлый фартук',63,53],['Чёрное стекло',30,59]],
    images: [
      ['photo-435c96773cc4.webp', 'Общий вид'],
      ['photo-4928d2c91828.webp', 'Вид от мойки'],
      ['photo-2271d0695522.webp', 'Пенал с техникой'],
      ['photo-140af18c03cc.webp', 'Вид вдоль столешницы'],
      ['photo-a5c3672c1ff2.webp', 'Фартук и подсветка'],
      ['photo-7c772f0a2eb4.webp', 'Мойка и смеситель']
    ]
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
let portfolioHash = '#projects';
const connection = navigator.connection;
const slowNetwork = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
let wantsPlayback = !reducedMotion.matches && !connection?.saveData;
let filmVisible = false;

function loadFilm() {
  if (movie.hasAttribute('src')) return;
  const portrait = movie.clientWidth / movie.clientHeight < 0.8;
  const pixels = Math.max(movie.clientWidth, movie.clientHeight * 16 / 9) * devicePixelRatio;
  const highDensity = pixels > 2000 && !matchMedia('(pointer: coarse)').matches;
  const variant = portrait ? 'portrait' : highDensity ? '4k' : 'hd';
  movie.src = slowNetwork ? 'hero-03-1280.mp4' : 'hero-04-' + variant + '.mp4';
}

let stallTimer;
function lighterFilm() {
  clearTimeout(stallTimer);
  if (!movie.src || movie.src.endsWith('hero-03-960.mp4')) {
    updatePlayback();
    return;
  }
  const time = movie.currentTime;
  movie.src = movie.src.endsWith('hero-04-4k.mp4') ? 'hero-04-hd.mp4'
    : movie.src.includes('hero-04-') ? 'hero-03-1280.mp4' : 'hero-03-960.mp4';
  movie.currentTime = time;
  syncVideo();
}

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
// Times in seconds from the start of the 24-second edit. Focus is for portrait screens.
const chapters = [
  ['island',   0,    2,    67, 72],
  ['lagoon',   4,    6,    57, 39],
  ['midnight', 8,    10.2, 55, 55],
  ['dawn',     12.2, 14.3, 54, 64],
  ['gold',     16.2, 18.4, 58, 67],
  ['wood',     20.2, 22.3, 54, 52]
].map(([id, start, cut, wide, detail]) => ({
  kitchen: kitchens.find(k => k.id === id), start, cut, wide, detail
}));
function chapterAt(time) {
  return chapters.reduce((current, chapter, i) => time >= chapter.start ? i : current, 0);
}
const tracks = chapters.map(({ kitchen }, index) => {
  const track = document.createElement('button');
  track.setAttribute('aria-label', kitchen.title);
  track.onclick = () => jumpTo(index);
  select('.chapters').append(track);
  return track;
});

function showChapter(time) {
  const index = chapterAt(time);
  const { kitchen, cut, wide, detail } = chapters[index];
  movie.style.setProperty('--focus', movie.src.endsWith('-portrait.mp4') ? '50%' : (time < cut ? wide : detail) + '%');
  if (featured.dataset.chapter !== kitchen.id) {
    featured.dataset.chapter = kitchen.id;
    featured.href = '#kitchen/' + kitchen.id;
    featured.textContent = kitchen.title;
    fillSamples(select('.film .samples'), kitchen);
  }
  tracks.forEach((button, i) => {
    const start = chapters[i].start;
    const end = chapters[i + 1]?.start ?? 24;
    const progress = Math.min(1, Math.max(0, (time - start) / (end - start)));
    button.style.setProperty('--progress', progress * 100 + '%');
    button.setAttribute('aria-pressed', i === index);
  });
}

function jumpTo(index) {
  const time = chapters[(index + chapters.length) % chapters.length].start;
  movie.preload = 'metadata';
  loadFilm();
  movie.currentTime = time;
  showChapter(time);
}

function syncVideo() {
  if (!home.hidden && collection.hidden && filmVisible && !document.querySelector('dialog[open]') && !document.hidden && wantsPlayback) {
    loadFilm();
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
  if (movie.error) movie.load();
  syncVideo();
};
select('.film .prev').onclick = () => jumpTo(chapterAt(movie.currentTime) - 1);
select('.film .next').onclick = () => jumpTo(chapterAt(movie.currentTime) + 1);
movie.addEventListener('timeupdate', () => showChapter(movie.currentTime));
movie.addEventListener('error', lighterFilm);
movie.addEventListener('waiting', () => {
  clearTimeout(stallTimer);
  if (!movie.seeking) stallTimer = setTimeout(() => {
    if (!movie.paused && movie.readyState < 3) lighterFilm();
  }, 4000);
});
for (const event of ['playing', 'pause', 'seeking']) {
  movie.addEventListener(event, () => clearTimeout(stallTimer));
}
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

const reviewBlock = select('.reviews');
const priceLine = select('.price-line');
const reviewTrack = select('.review-track');
const reviewSlides = [...reviewTrack.children];
const reviewWindow = select('.review-window');
const reviewCount = select('.review-count');
function currentReview() {
  const stride = reviewSlides[1].offsetLeft - reviewSlides[0].offsetLeft;
  return Math.min(reviewSlides.length - 1, Math.max(0, Math.round(reviewWindow.scrollLeft / stride) || 0));
}
function updateReviewCount() {
  const index = currentReview();
  const label = (index + 1) + ' / ' + reviewSlides.length;
  if (reviewCount.textContent === label) return;
  reviewCount.textContent = label;
  reviewSlides.forEach((slide, i) => slide.setAttribute('aria-hidden', i !== index));
}
function goToReview(index) {
  const slide = reviewSlides[(index + reviewSlides.length) % reviewSlides.length];
  reviewWindow.scrollTo({ left: slide.offsetLeft - reviewSlides[0].offsetLeft,
    behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
reviewBlock.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => goToReview(currentReview() + Number(button.dataset.step));
});
reviewWindow.addEventListener('scroll', updateReviewCount, { passive: true });
reviewWindow.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  goToReview(currentReview() + (event.key === 'ArrowRight' ? 1 : -1));
});
reviewSlides.forEach((slide, index) => {
  slide.onclick = () => { if (index !== currentReview()) goToReview(index); };
});
updateReviewCount();

function fillPortfolio() {
  const grid = select('.grid');
  grid.replaceChildren();
  let shown = 0;
  for (const kitchen of kitchens) {
    if (filter !== 'projects' && kitchen.style !== filter) continue;
    const card = document.createElement('article');
    card.innerHTML = `
      <a href="#kitchen/${kitchen.id}">
        <div class="cover">
          <img loading="lazy" alt="" src="${photos + kitchen.images[0][0]}" style="object-position:${kitchen.focus}">
        </div>
        <div class="caption">
          <h3>${kitchen.title}</h3>
          <small>${kitchen.type}</small>
        </div>
      </a>
      <div class="samples" role="group" aria-label="Отделка кухни «${kitchen.title}»"></div>`;
    fillSamples(card.querySelector('.samples'), kitchen);
    grid.append(card);
    shown++;
    if (filter === 'projects' && shown === 6) grid.append(priceLine);
    if (filter === 'projects' && shown === 12) grid.append(reviewBlock);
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
  select('#back').href = portfolioHash;
  select('#back').textContent = '← ' + ({projects:'Наши работы', modern:'Современные кухни'})[filter];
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
  modern: ['Современные кухни', 'photo-8cc2a88a7ca9.webp']
};

function route() {
  highestScroll = 0;
  const hash = location.hash.slice(1);
  const backToGrid = activeKitchen && location.hash === portfolioHash;
  activeKitchen = kitchens.find(k => 'kitchen/' + k.id === hash);
  home.hidden = Boolean(activeKitchen);
  project.hidden = !activeKitchen;
  if (viewer.open) viewer.close();
  if (finish.open) finish.close();
  if (quiz.open) quiz.close();
  if (lead.open) lead.close();
  if (welcome.open) welcome.close();
  if (parting.open) parting.close();
  if (activeKitchen) {
    if (filter !== activeKitchen.style) {
      filter = 'projects';
      portfolioHash = '#projects';
    }
    document.title = activeKitchen.title + ' | ОРАНЖ Мебель';
    displayKitchen(activeKitchen);
    window.scrollTo(0, 0);
  } else {
    const category = Object.hasOwn(categories, hash);
    const inlineStyle = /^projects\/(modern)$/.exec(hash)?.[1];
    filter = category ? hash : inlineStyle || 'projects';
    portfolioHash = category || inlineStyle ? location.hash : '#projects';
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
    if (backToGrid || inlineStyle) select('#projects').scrollIntoView();
    else if (category) window.scrollTo(0, 0);
    else if (hash === 'estimate') {
      window.scrollTo(0, 0);
      openLead('estimate');
    } else (document.getElementById(hash) || document.body).scrollIntoView();
  }
  select('.crumb').hidden = collection.hidden || !!activeKitchen;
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
  {title:'Куда для вас изготовить кухню?', choices:[['В частный дом','island'],['В квартиру','lagoon']]},
  {title:'Какая планировка вам подходит?', choices:[['Линейная','line'],['Параллельная','parallel'],['Угловая','corner'],['П-образная','u'],['С островом','isle']]},
  {title:'Какой стиль вам нравится?', choices:[['Дерево и графит','wood'],['Тёмные фасады','midnight'],['Мягкий зелёный','sage'],['Лаконичный светлый','milk']]}
];
const answers = [];
let quizStep = 0;
const contact = select('#quiz-contact');
const choices = select('.quiz-choices');
const advance = select('#advance');
const previous = select('#previous');
// Each plan uses the same scale. Coordinates describe cabinets and appliance centers.
const kitchenPlans = {
  line: { runs: [[15,50,150,31]], sink:[87,65], hob:[145,65], fridge:[31,65] },
  parallel: { runs: [[15,24,150,31],[15,95,150,31]], sink:[88,39], hob:[142,110], fridge:[32,110] },
  corner: { runs: [[15,24,150,31],[15,55,31,71]], sink:[90,39], hob:[30,95], fridge:[149,39] },
  u: { runs: [[15,24,150,31],[15,55,31,71],[134,55,31,71]], sink:[90,39], hob:[149,93], fridge:[31,109] },
  isle: { runs: [[15,24,150,31],[15,55,31,71],[87,92,76,34]], sink:[90,39], hob:[125,109], fridge:[149,39] }
};

function drawKitchenPlan(key) {
  const canvas = document.createElement('canvas');
  canvas.width = 540;
  canvas.height = 450;
  canvas.className = 'plan-drawing';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const { runs, sink, hob, fridge } = kitchenPlans[key];
  ctx.scale(3, 3);

  function box(x, y, width, height, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, width, height);
    ctx.strokeRect(x, y, width, height);
  }
  function path(points, close = false) {
    ctx.beginPath();
    for (const [index, point] of points.entries()) {
      if (index === 0) ctx.moveTo(...point);
      else ctx.lineTo(...point);
    }
    if (close) ctx.closePath();
    ctx.stroke();
  }
  function circle(x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.lineWidth = 0.9;
  ctx.strokeStyle = '#80736a';
  for (const [x,y,w,h] of runs) {
    box(x,y,w,h,'#e9e3dc');
    const horizontal = w > h;
    const span = horizontal ? w : h;
    for (let offset = 30; offset < span - 15; offset += 30) {
      if (horizontal) path([[x+offset,y],[x+offset,y+h]]);
      else path([[x,y+offset],[x+w,y+offset]]);
    }
  }

  const [fx,fy] = fridge;
  const [sx,sy] = sink;
  const [hx,hy] = hob;
  ctx.strokeStyle = '#ac7956';
  ctx.setLineDash([3,3]);
  if (key === 'line') {
    path([[fx,fy+14],[fx,100],[hx,100],[hx,hy+14]]);
    path([[sx,sy+14],[sx,100]]);
  } else {
    const front = ([x,y]) => y < 50 ? [x,59] : x < 46 ? [49,y] : x > 145 && key === 'u' ? [131,y] : [x,y-19];
    path([front(sink),front(hob),front(fridge)], true);
  }
  ctx.setLineDash([]);

  ctx.strokeStyle = '#584e46';
  box(fx-13,fy-13,26,26,'#fdfaf6');
  path([[fx-13,fy+6],[fx+13,fy+6]]);
  path([[fx+8,fy-2],[fx+8,fy+3]]);
  box(sx-13,sy-11,26,22,'#fdfaf6');
  ctx.beginPath();
  ctx.roundRect(sx-9,sy-7,18,14,2);
  ctx.stroke();
  circle(sx,sy+2,1.4);
  path([[sx,sy-12],[sx,sy-4],[sx+4,sy-4]]);
  box(hx-12,hy-12,24,24,'#fdfaf6');
  for (const dx of [-5.5,5.5]) {
    for (const dy of [-5.5,5.5]) circle(hx+dx,hy+dy,3.4);
  }
  return canvas;
}

function paintQuiz() {
  const item = questions[quizStep];
  quiz.classList.toggle('contact-step', !item);
  select('.step').textContent = item ? 'Как выбрать кухню · Шаг ' + (quizStep + 1) + ' из 4' : 'Шаг 4 из 4';
  const heading = select('#question');
  heading.textContent = item?.title || 'Обсудить дизайн-проект';
  choices.replaceChildren();
  contact.hidden = !!item;
  advance.hidden = !item;
  previous.hidden = false;
  previous.textContent = quizStep ? '← Назад' : 'В каталог кухонь';
  advance.textContent = quizStep === 2 ? 'К заявке' : 'Следующий вопрос';
  advance.disabled = !answers[quizStep];
  choices.dataset.kind = quizStep === 1 ? 'plans' : 'photos';
  if (item) {
    for (const [label, key] of item.choices) {
      const button = document.createElement('button');
      button.setAttribute('aria-pressed', answers[quizStep] === label);
      const kitchen = kitchens.find(k => k.id === key);
      if (quizStep === 1) {
        button.append(drawKitchenPlan(key));
      } else {
        const img = new Image();
        img.src = photos + kitchen.images[0][0];
        img.alt = '';
        button.append(img);
      }
      const caption = document.createElement('span');
      caption.textContent = label;
      button.append(caption);
      button.onclick = () => {
        answers[quizStep] = label;
        for (const other of choices.children) other.setAttribute('aria-pressed', other === button);
        advance.disabled = false;
      };
      choices.append(button);
    }
  } else {
    select('#quiz-summary').textContent = answers.join(' · ');
  }
  quiz.scrollTop = 0;
  heading.focus({preventScroll:true});
}
advance.onclick = () => { if (answers[quizStep]) { quizStep++; paintQuiz(); } };
previous.onclick = () => {
  if (quizStep) { quizStep--; paintQuiz(); }
  else { quiz.close(); location.hash = 'projects'; select('#projects').scrollIntoView(); }
};
select('#start-quiz').onclick = () => {
  quizStep = 0;
  answers.length = 0;
  contact.reset();
  contact.elements.phone.setCustomValidity('');
  quiz.showModal();
  paintQuiz();
  syncVideo();
};
contact.elements.phone.oninput = () => contact.elements.phone.setCustomValidity('');
contact.onsubmit = event => {
  event.preventDefault();
  const phone = contact.elements.phone;
  if (!/^(?:7|8)?\d{10}$/.test(phone.value.replace(/[\s()+-]/g,''))) {
    phone.setCustomValidity('Проверьте номер телефона.');
    phone.reportValidity();
    return;
  }
  rememberGift();
  contact.hidden = previous.hidden = true;
  select('#question').textContent = 'Демонстрационная заявка заполнена';
  select('.step').textContent = answers.join(' · ');
  select('#question').focus();
};
quiz.onclose = syncVideo;

// Start once when the offer is actually seen. A reload must not extend it.
const countdown = select('.countdown');
const offerKey = 'orangeKitchen.offer.site24.v1';
const offerWindow = 24 * 60 * 60 * 1000;
const units = [['час', 'часа', 'часов'], ['минута', 'минуты', 'минут'], ['секунда', 'секунды', 'секунд']];
const plurals = new Intl.PluralRules('ru');
let deadline = 0;
let offerTimer;
function readDeadline() {
  for (const storage of ['localStorage', 'sessionStorage']) {
    try {
      const saved = Number(window[storage].getItem(offerKey));
      if (Number.isSafeInteger(saved) && saved > 0) return saved;
    } catch {}
  }
  return 0;
}
function startOffer() {
  deadline = readDeadline() || deadline;
  if (!deadline) {
    deadline = Date.now() + offerWindow;
    try { localStorage.setItem(offerKey, String(deadline)); }
    catch {
      try { sessionStorage.setItem(offerKey, String(deadline)); } catch {}
    }
  }
  tickOffer();
}
function expireOfferForm() {
  select('#offer-clock').textContent = 'Срок предложения истёк.';
  form.querySelector('[type=submit]').disabled = true;
}
function tickOffer() {
  clearTimeout(offerTimer);
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  countdown.hidden = false;
  if (!remaining) {
    countdown.hidden = true;
    select('#offer h2').textContent = 'Предложение завершено';
    select('.offer-note').textContent = 'Обсудите с дизайнером планировку и стоимость вашей кухни.';
    select('#offer button').firstChild.textContent = 'Получить консультацию ';
    if (lead.open && form.dataset.kind === 'offer' && !form.hidden) expireOfferForm();
    return;
  }
  const values = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60];
  countdown.querySelectorAll('b').forEach((number, i) => {
    const value = String(values[i]).padStart(2, '0');
    if (number.textContent === value) return;
    number.textContent = value;
    const plural = plurals.select(values[i]);
    number.nextElementSibling.textContent = units[i][plural === 'one' ? 0 : plural === 'few' ? 1 : 2];
  });
  const clock = values.map(value => String(value).padStart(2, '0')).join(':');
  select('#offer-clock').textContent = 'Осталось ' + clock;
  offerTimer = setTimeout(tickOffer, 1000);
}
const offerObserver = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !document.hidden) {
    startOffer();
    offerObserver.disconnect();
  }
}, {threshold: 0.15});
offerObserver.observe(select('#offer'));
function resumeOffer() {
  const saved = readDeadline();
  if (saved) deadline = saved;
  if (deadline) tickOffer();
  else offerObserver.observe(select('#offer'));
}
window.addEventListener('pageshow', resumeOffer);
window.addEventListener('storage', event => { if (event.key === offerKey) resumeOffer(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeOffer(); });

// Local preview only. No request or file upload leaves the browser.
const leads = {
  founder: ['Предложение от Юрия Архипенкова', 'Куда отправить вам условия спецпредложения?', 'Получить предложение'],
  gift: ['Выберите гарантированный подарок', 'Оставьте контакты, чтобы обсудить выбранный подарок с дизайнером.', 'Получить подарок'],
  catalog: ['Каталог кухонь', 'Куда прислать каталог?', 'Получить каталог'],
  estimate: ['Расчёт стоимости', 'Оставьте контакты. Если уже знаете размеры кухни, укажите их ниже.', 'Запросить расчёт'],
  consult: ['Получить консультацию', 'Оставьте свои контакты и выберите удобный способ связи.', 'Получить консультацию'],
  offer: ['Спецпредложение месяца', 'Предложение доступно только по заявке на этом сайте. Укажите, куда прислать условия.', 'Получить предложение']
};
const form = lead.querySelector('form');
const tel = form.elements.tel;
function openLead(kind, kitchen = activeKitchen, preferences = []) {
  if (kind === 'offer') {
    startOffer();
    if (Date.now() >= deadline) kind = 'expired';
  }
  form.querySelector('[type=submit]').disabled = false;
  select('#offer-clock').hidden = kind !== 'offer';
  const expired = kind === 'expired';
  if (expired) kind = 'consult';
  const [title, text, action] = leads[kind];
  const estimate = kind === 'estimate';
  form.reset();
  tel.setCustomValidity('');
  form.dataset.kind = kind;
  select('#offer-email').hidden = kind !== 'offer';
  form.elements.email.disabled = kind !== 'offer';
  form.dataset.project = kitchen?.id || '';
  form.dataset.source = preferences.length ? 'quiz' : location.hash || 'home';
  form.elements.comment.value = preferences.slice(0, 2).join(' · ');
  form.elements.layout.value = preferences[2] || kitchen?.layout || 'Пока не знаю';
  form.hidden = false;
  select('#done').hidden = true;
  select('#lead-title').textContent = title;
  select('#explain').textContent = kitchen && estimate
    ? 'За основу возьмём проект «' + kitchen.title + '». Если знаете размеры кухни, укажите их ниже.'
    : expired ? 'Срок спецпредложения истёк. Вы можете оставить заявку на консультацию.' : text;
  select('#gift-options').hidden = kind !== 'gift';
  select('#gift-options').disabled = kind !== 'gift';
  const allowCall = estimate || ['consult', 'gift', 'founder'].includes(kind);
  select('#by-phone').hidden = !allowCall;
  select('#by-phone input').disabled = !allowCall;
  select('#details').hidden = !estimate;
  select('#details').disabled = !estimate;
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  form.querySelector('[type=submit]').replaceChildren(action, arrow);
  lead.dispatchEvent(new Event('restore-channel'));
  lead.showModal();
  lead.scrollTop = 0;
  syncVideo();
}
for (const button of document.querySelectorAll('[data-lead]')) {
  button.onclick = () => {
    if (welcome.open) welcome.close();
    if (parting.open) parting.close();
    openLead(button.dataset.lead);
    if (button.dataset.contact) form.elements.channel.value = button.dataset.contact;
  };
}
tel.oninput = () => tel.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  if (form.dataset.kind === 'offer' && Date.now() >= deadline) {
    expireOfferForm();
    return;
  }
  const phone = tel.value.replace(/[\s()+-]/g, '');
  if (!/^(?:7|8)?\d{10}$/.test(phone)) {
    tel.setCustomValidity('Проверьте номер телефона, включая код города или оператора.');
    tel.reportValidity();
    return;
  }
  rememberGift();
  form.hidden = true;
  select('#offer-clock').hidden = true;
  select('#lead-title').textContent = 'Форма заполнена';
  select('#explain').textContent = 'Это пример заявки. Отправка в Битрикс24 пока отключена.';
  select('#done').hidden = false;
  select('#done').focus();
};
select('#done').onclick = () => lead.close();
lead.onclose = () => {
  form.reset();
  if (location.hash === '#estimate') history.replaceState(null, '', location.pathname + location.search);
  syncVideo();
};
const welcomeCard = select('#welcome-card');
const welcome = select('#welcome');
const parting = select('#parting');
const greeting = select('#welcome-preview video');
let scrolled = false;
let welcomeDue = false;
let remainingView = 75000;
let viewStarted;
let welcomeTimer;
let highestScroll = 0;
let giftShown = false;
let dismissed = false;
try {
  dismissed = sessionStorage.getItem('orange.welcomeClosed') === '1';
  giftShown = sessionStorage.getItem('orange.giftShown') === '1';
} catch {}

function promoAllowed() {
  return !document.hidden && !document.querySelector('dialog[open]') && !header.classList.contains('open') && !products.open;
}

function updateWelcome() {
  if (welcome.open) {
    if (document.hidden) greeting.pause();
    return;
  }
  const show = welcomeDue && scrolled && !dismissed && promoAllowed() &&
    !document.querySelector('.cookie-notice:not([hidden])');
  welcomeCard.hidden = !show;
  if (!show || reducedMotion.matches || connection?.saveData) {
    greeting.pause();
  } else if (greeting.dataset.video && greeting.paused) {
    if (!greeting.hasAttribute('src')) greeting.src = greeting.dataset.video;
    greeting.play().catch(() => {});
  }
}

function dismissWelcome() {
  dismissed = true;
  try { sessionStorage.setItem('orange.welcomeClosed', '1'); } catch {}
  updateWelcome();
}
select('#welcome-card .close').onclick = dismissWelcome;
select('#welcome-open').onclick = () => {
  welcomeCard.hidden = true;
  select('#welcome-media').append(greeting);
  welcome.showModal();
  syncVideo();
  if (greeting.dataset.video) {
    if (!greeting.hasAttribute('src')) greeting.src = greeting.dataset.video;
    greeting.controls = true;
    greeting.loop = false;
    greeting.currentTime = 0;
    greeting.muted = false;
    greeting.play().catch(() => {});
  }
};
welcome.onclose = () => {
  greeting.pause();
  greeting.muted = true;
  greeting.controls = false;
  greeting.loop = true;
  select('#welcome-preview').append(greeting);
  dismissWelcome();
  syncVideo();
};

function rememberGift() {
  giftShown = true;
  try { sessionStorage.setItem('orange.giftShown', '1'); } catch {}
}
function showGift() {
  if (giftShown || !promoAllowed() || performance.now() < 5000) return;
  rememberGift();
  parting.showModal();
  syncVideo();
}
select('#parting-close').onclick = () => parting.close();
parting.onclose = syncVideo;
// Detect a pointer leaving for the browser toolbar without blocking navigation.
document.addEventListener('mouseout', event => {
  if (!event.relatedTarget && event.clientY <= 4 && event.clientX > 0 &&
      event.clientX < innerWidth && matchMedia('(any-pointer:fine)').matches) showGift();
});
window.addEventListener('scroll', () => {
  highestScroll = Math.max(highestScroll, scrollY);
  if (!scrolled && scrollY > 120) {
    scrolled = true;
    updateWelcome();
  }
  if (highestScroll > innerHeight && scrollY < innerHeight * 0.25 && matchMedia('(pointer:coarse)').matches) {
    highestScroll = 0;
    showGift();
  }
}, { passive: true });
function countViewTime() {
  if (document.hidden) {
    clearTimeout(welcomeTimer);
    if (viewStarted !== undefined) remainingView -= performance.now() - viewStarted;
    viewStarted = undefined;
  } else if (!dismissed && !welcomeDue && viewStarted === undefined) {
    viewStarted = performance.now();
    welcomeTimer = setTimeout(() => {
      welcomeDue = true;
      updateWelcome();
    }, remainingView);
  }
  updateWelcome();
}
countViewTime();
document.addEventListener('visibilitychange', countViewTime);
const promoObserver = new MutationObserver(updateWelcome);
for (const item of document.querySelectorAll('dialog, header, #products')) {
  promoObserver.observe(item, { attributes:true, attributeFilter:['open','class'] });
}
window.addEventListener('DOMContentLoaded', () => {
  const notice = select('.cookie-notice');
  if (notice) promoObserver.observe(notice, { attributes:true, attributeFilter:['hidden'] });
});
const street = select('#street');
select('.entrance').onclick = () => {
  street.showModal();
  syncVideo();
};
street.onclose = syncVideo;
for (const dialog of [lead, viewer, finish, quiz, welcome, parting, street]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  };
}
resumeOffer();
route();
