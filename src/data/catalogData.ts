export interface HubItem {
  id: string;
  itemCode: string;
  type: 'dismantle' | 'part' | 'tires';
  title: string;
  subtitle: string;
  brand: string;
  model: string;
  year: string;
  engine: string;
  oem?: string;
  price: number | null;
  priceLabel: string;
  oldPrice?: string;
  category: string[];
  qualityBadge: '4K' | 'HD' | 'ОТС' | 'ХТС' | 'VIP';
  topBadge: string;
  durationBadge: string; // e.g. mileage or warranty
  views: string;
  rating: number; // e.g. 99%
  postedAgo: string;
  image: string;
  description: string;
  catalogUrl: string;
  inStock: boolean;
}

export const COMPANY_INFO = {
  name: 'CarHub54',
  legalTag: 'CarHubNsk • Авторазбор & Выкуп авто 54',
  city: 'Новосибирск',
  address: 'ул. Игарская, 64 к3',
  fullAddress: 'г. Новосибирск, Калининский район, ул. Игарская, 64 к3',
  landmark: 'Ориентир: ГСК «Север-5» / ГСК «Волна» (ул. Фадеева / Мясниковой)',
  phoneDisplay: '+7 (913) 797-78-88',
  phoneRaw: '+79137977888',
  hours: 'ПН — ВС: 10:00 – 19:00',
  hoursNote: 'По предварительному звонку!',
  siteUrl: 'https://carhub54.ru/',
  telegramUrl: 'https://t.me/CAR_HUB54',
  telegramHandle: '@CAR_HUB54',
  maxUrl: 'https://max.ru/channel_carhub54',
  maxHandle: 'channel_carhub54',
  dgisUrl: 'https://2gis.ru/novosibirsk/firm/70000001076310143',
  dgisReviewUrl: 'https://2gis.ru/novosibirsk/firm/70000001076310143/tab/reviews',
  yandexMapsUrl: 'https://yandex.ru/maps/65/novosibirsk/?text=CarHub54%20%D0%98%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2064%D0%BA3',
  dgisRating: '4.9',
  dgisVotes: '33 оценки',
};

export const CATEGORIES = [
  { id: 'all', label: '🔥 Все горячие', count: '240+' },
  { id: 'dismantle', label: '🔞 Полный разбор (Целиком)', count: '12' },
  { id: 'engine', label: '💪 Мощные ДВС и КПП', count: '38' },
  { id: 'body', label: '🍑 Кузовня и бамперы', count: '85' },
  { id: 'korea', label: '🇰🇷 Доступные корейцы', count: '44' },
  { id: 'vag', label: '🇩🇪 Опытные немцы (VAG)', count: '96' },
  { id: 'japan', label: '🇯🇵 Горячие японцы', count: '52' },
  { id: 'france', label: '🇫🇷 Французский шарм', count: '41' },
  { id: 'chassis', label: '🔩 Подвеска и тормоза', count: '63' },
  { id: 'tires', label: '🛞 Шины с пупырышками', count: '14' },
];

export const BRANDS_IN_STOCK = [
  { name: 'Volkswagen', url: 'https://carhub54.ru/' },
  { name: 'Skoda', url: 'https://carhub54.ru/skoda/' },
  { name: 'Kia', url: 'https://carhub54.ru/' },
  { name: 'Hyundai', url: 'https://carhub54.ru/' },
  { name: 'Renault', url: 'https://carhub54.ru/' },
  { name: 'Nissan', url: 'https://carhub54.ru/' },
  { name: 'Mitsubishi', url: 'https://carhub54.ru/' },
  { name: 'Chevrolet', url: 'https://carhub54.ru/chevrolet/' },
  { name: 'Audi', url: 'https://carhub54.ru/audi/' },
  { name: 'BMW', url: 'https://carhub54.ru/' },
  { name: 'Mercedes-Benz', url: 'https://carhub54.ru/' },
  { name: 'Ford', url: 'https://carhub54.ru/' },
  { name: 'Opel', url: 'https://carhub54.ru/' },
  { name: 'Peugeot', url: 'https://carhub54.ru/' },
  { name: 'Subaru', url: 'https://carhub54.ru/' },
  { name: 'Chery', url: 'https://carhub54.ru/' },
  { name: 'Changan', url: 'https://carhub54.ru/' },
  { name: 'Лада (ВАЗ)', url: 'https://carhub54.ru/' },
];

export const HUB_ITEMS: HubItem[] = [
  {
    id: 'nissan-almera-g15-full',
    itemCode: 'TG-01',
    type: 'dismantle',
    title: 'В полный разбор! Nissan Almera 2014 (K4M + АКПП) — вся кузовщина в родной краске без цензуры',
    subtitle: 'Свежий завоз в бокс • ДВС K4M под АКПП со скидкой',
    brand: 'Nissan',
    model: 'Almera G15',
    year: '2014',
    engine: '1.6 K4M (АКПП)',
    price: 75000,
    priceLabel: 'ДВС 75 000 ₽',
    oldPrice: '90 000 ₽',
    category: ['dismantle', 'engine', 'japan', 'france', 'body'],
    qualityBadge: '4K',
    topBadge: 'СВЕЖИЙ ЗАВОЗ 🔥',
    durationBadge: '∞ пробег 🤣',
    views: '6.4K',
    rating: 99,
    postedAgo: 'Из Telegram @CAR_HUB54',
    image: 'https://images.pexels.com/photos/8985969/pexels-photo-8985969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'В полный разбор зашла Nissan Almera 2014 года, двигатель K4M на классическом автомате! Вся целая кузовщина в родной заводской краске (печально только бамперам, крыльям и крышке багажника). Большинство технической части отдаём с отличным дисконтом — например, живой ДВС K4M под АКПП всего 75 000 ₽! Подписчикам канала — персональная скидка.',
    catalogUrl: 'https://t.me/CAR_HUB54',
    inStock: true,
  },
  {
    id: 'pajero-sport-6b31-engine',
    itemCode: 'ID-9800',
    type: 'part',
    title: 'Мощный японец 3.0 V6 (6B31) Mitsubishi Pajero Sport 2013 — шепчет, есть видео работы до снятия!',
    subtitle: 'Контрактный двигатель 1000C204 • Реальный пробег 110 тыс. км',
    brand: 'Mitsubishi',
    model: 'Pajero Sport II',
    year: '2013',
    engine: '3.0 V6 6B31',
    oem: '1000C204',
    price: 430000,
    priceLabel: '430 000 ₽',
    category: ['engine', 'japan'],
    qualityBadge: 'VIP',
    topBadge: 'ВИДЕО РАБОТЫ 🎥',
    durationBadge: '110 000 км',
    views: '11.2K',
    rating: 100,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/8985461/pexels-photo-8985461.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Двигатель Mitsubishi Pajero Sport 2013 г.в., маркировка 6B31 (OEM 1000C204). ХТС, сухой, проверенный! Есть подробное видео запуска и работы ДВС до снятия с автомобиля. Пробег всего 110 000 км. Гарантия на установку и проверку — 7 дней.',
    catalogUrl: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fd948/',
    inStock: true,
  },
  {
    id: 'skoda-rapid-full-dismantle',
    itemCode: 'MAX-17',
    type: 'dismantle',
    title: 'Молодая чешка Skoda Rapid (2017–2019, 1.6 CWVA / CWVB) разделась догола в нашем гараже',
    subtitle: 'В наличии 115+ деталей: привода, двери, блоки SRS/ABS, обшивки, ходовка',
    brand: 'Skoda',
    model: 'Rapid',
    year: '2017–2019',
    engine: '1.6 MPI CWVA / CWVB',
    price: 2500,
    priceLabel: 'от 500 ₽',
    category: ['dismantle', 'vag', 'body', 'chassis'],
    qualityBadge: '4K',
    topBadge: 'ХИТ ПРОДАЖ 🔥',
    durationBadge: '115 деталей',
    views: '9.8K',
    rating: 98,
    postedAgo: 'Канал MAX + Склад',
    image: 'https://images.pexels.com/photos/13249371/pexels-photo-13249371.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Полный разбор автомобилей Skoda Rapid (2017, 2019 г.в., двигатели CWVA / CWVB) и унифицированных узлов VAG! В наличии на складе в Новосибирске: привода передние (2 500 ₽), стеклоподъемники (2 000 ₽), бардачки, обшивки, защита днища, блоки управления, балки подвески и тормозные механизмы.',
    catalogUrl: 'https://carhub54.ru/skoda/',
    inStock: true,
  },
  {
    id: 'kia-rio-4-door-right',
    itemCode: 'ID-8953',
    type: 'part',
    title: 'Горячая кореянка Kia Rio 4 (2019, G4LC) — дверь передняя правая оригинал 76004H0000',
    subtitle: 'Оригинальное железо Hyundai/KIA • Снято с авто 2019 года',
    brand: 'Kia',
    model: 'Rio 4 / X-Line',
    year: '2019',
    engine: '1.4 G4LC',
    oem: '76004H0000',
    price: 40000,
    priceLabel: '40 000 ₽',
    category: ['body', 'korea'],
    qualityBadge: 'ХТС',
    topBadge: 'ОРИГИНАЛ KIA',
    durationBadge: 'ГАРАНТИЯ 3 ДН',
    views: '5.1K',
    rating: 96,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/10182856/pexels-photo-10182856.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Оригинальная передняя правая боковая дверь на Kia Rio 4 / Rio X-Line (2019 г.в., ДВС G4LC). Заводской номер 76004H0000. ХТС (присутствует небольшой скол/вмятина — покажем детальные фото в Telegram или MAX перед приездом).',
    catalogUrl: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fddf9/',
    inStock: true,
  },
  {
    id: 'renault-sandero-2-rear',
    itemCode: 'RS-2016',
    type: 'part',
    title: 'Упругий задок француженки Renault Sandero 2 (2016) — задний бампер, дроссель, стартер, печка',
    subtitle: 'Десятки живых позиций со свежего Sandero II на Игарской 64к3',
    brand: 'Renault',
    model: 'Sandero 2',
    year: '2016',
    engine: '1.6 бензин',
    price: 10000,
    priceLabel: 'Бампер 10 000 ₽',
    category: ['body', 'france', 'engine'],
    qualityBadge: 'HD',
    topBadge: 'В НАЛИЧИИ',
    durationBadge: 'ОТ 1 000 ₽',
    views: '4.3K',
    rating: 97,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Снято с Renault Sandero 2 (2016 г.): бампер задний (10 000 ₽), дроссельная заслонка (9 000 ₽), педаль сцепления (8 000 ₽), корпус печки (5 000 ₽), стартер (4 000 ₽), рулевая колонка (3 000 ₽), мотор печки (2 000 ₽), домкрат и буксировочная петля (по 1 000 ₽). Всё проверено и промаркировано!',
    catalogUrl: 'https://carhub54.ru/',
    inStock: true,
  },
  {
    id: 'vw-polo-sedan-parts',
    itemCode: 'VAG-54',
    type: 'dismantle',
    title: 'Немецкая классика без комплексов: Volkswagen Polo 5 & 6 (2014–2022, CWVA) на запчасти',
    subtitle: 'Суппорта, шкивы, пружины, электрика, молдинги, салонные элементы',
    brand: 'Volkswagen',
    model: 'Polo Sedan / Liftback',
    year: '2014–2022',
    engine: '1.6 CFNA / CWVA',
    price: 1000,
    priceLabel: 'от 500 ₽',
    category: ['dismantle', 'vag', 'chassis', 'body'],
    qualityBadge: '4K',
    topBadge: 'НАРОДНЫЙ ТОП',
    durationBadge: '113 000 км',
    views: '8.7K',
    rating: 99,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Огромный выбор проверенных оригинальных б/у деталей с российских Volkswagen Polo 5 (2014, 2019) и Polo 6 (2022): тормозные суппорта (1 000 ₽), пружины подвески (500 ₽), стеклоподъемные механизмы и моторы, шкив коленвала CWVA (2 000 ₽), детали салона и кузова.',
    catalogUrl: 'https://carhub54.ru/',
    inStock: true,
  },
  {
    id: 'hyundai-accent-2008-full',
    itemCode: 'MAX-25',
    type: 'dismantle',
    title: 'Безотказный Hyundai Accent (2008, ДВС 1.6) пущен в полный разбор — бюджетно и сердито!',
    subtitle: 'Живой мотор, навесное, ходовка, стекла, салон, электрика',
    brand: 'Hyundai',
    model: 'Accent',
    year: '2008',
    engine: '1.6 G4ED',
    price: 1500,
    priceLabel: 'ДОГОВОРНАЯ',
    category: ['dismantle', 'korea', 'engine', 'chassis'],
    qualityBadge: 'HD',
    topBadge: 'НОВИНКА БОКСА',
    durationBadge: 'В РАЗБОРЕ',
    views: '3.9K',
    rating: 98,
    postedAgo: 'Из канала MAX',
    image: 'https://images.pexels.com/photos/4489758/pexels-photo-4489758.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Свежее поступление из нашего MAX-канала: Hyundai Accent 2008 года с мотором 1.6 ушел в полный разбор! Спрашивайте любые мелочи, навесное оборудование, датчики, кузовные элементы и ходовую часть — отдаём по очень приятным ценам.',
    catalogUrl: 'https://max.ru/channel_carhub54',
    inStock: true,
  },
  {
    id: 'audi-a8-quattro-parts',
    itemCode: 'AUDI-A8',
    type: 'part',
    title: 'Премиальная милфа Audi A8 отдает самое дорогое: задний редуктор, пневму и блоки комфорта',
    subtitle: '33 позиции Audi в наличии • Редуктор, блок клапанов пневмы, катушки, ЭБУ',
    brand: 'Audi',
    model: 'A8 Quattro',
    year: 'D3 / D4',
    engine: 'Quattro V8',
    price: 10000,
    priceLabel: 'Редуктор 10 000 ₽',
    category: ['vag', 'chassis', 'engine'],
    qualityBadge: 'VIP',
    topBadge: 'PREMIUM VAG',
    durationBadge: '33 ТОВАРА',
    views: '7.5K',
    rating: 97,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/41657506/pexels-photo-41657506.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Оригинальные узлы с Audi A8: задний редуктор (10 000 ₽), блок клапанов пневмоподвески (6 000 ₽), блок управления двигателем и бортовой сети (от 500 ₽), блок SRS, блок парктроников, катушки зажигания (по 800 ₽), мотор подачи ремня и ТВ-тюнер.',
    catalogUrl: 'https://carhub54.ru/audi/',
    inStock: true,
  },
  {
    id: 'chevrolet-aveo-t300-pack',
    itemCode: 'CHEV-26',
    type: 'part',
    title: 'Горячая штучка Chevrolet Aveo T300 (2012, F16D4) — безопасность SRS, радиаторы, тормоза',
    subtitle: '26 проверенных запчастей на складе Игарская 64к3',
    brand: 'Chevrolet',
    model: 'Aveo 2 (T300)',
    year: '2012',
    engine: '1.6 F16D4',
    price: 3500,
    priceLabel: 'от 300 ₽',
    category: ['body', 'chassis', 'engine'],
    qualityBadge: 'ОТС',
    topBadge: '26 ДЕТАЛЕЙ',
    durationBadge: 'НА СКЛАДЕ',
    views: '3.2K',
    rating: 95,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/4116221/pexels-photo-4116221.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Разбор Chevrolet Aveo T300 2012 (мотор F16D4): подушка безопасности в руль (6 000 ₽), диффузор радиатора (4 000 ₽), радиатор охлаждения двигателя (3 500 ₽), тормозные диски (800 ₽), суппорта (500 ₽), подрамник, привода, насос ГУР и стойки подвески.',
    catalogUrl: 'https://carhub54.ru/chevrolet/',
    inStock: true,
  },
  {
    id: 'mitsubishi-l200-pajero-cool',
    itemCode: 'ID-7244',
    type: 'part',
    title: 'Суровые японские мужики Mitsubishi L200 (4N15) и Pajero Sport (6G72) — навесное и двери',
    subtitle: 'ОТС • Стеклоподъемник 5713A474 и вентилятор радиатора MR513487',
    brand: 'Mitsubishi',
    model: 'L200 V / Pajero Sport',
    year: '2005–2015',
    engine: '2.4D 4N15 / 3.0 6G72',
    oem: '5713A474 / MR513487',
    price: 2000,
    priceLabel: '2 000 ₽',
    category: ['japan', 'body', 'engine'],
    qualityBadge: 'ОТС',
    topBadge: 'КОНТРАКТ 🇯🇵',
    durationBadge: 'ОТС / ХТС',
    views: '4.6K',
    rating: 99,
    postedAgo: 'На складе НСК',
    image: 'https://images.pexels.com/photos/8986137/pexels-photo-8986137.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Контрактные и б/у запчасти для внедорожников Mitsubishi: стеклоподъемный механизм передний правый L200 5 2015 г. (4N15, OEM 5713A474, ОТС — 2 000 ₽), вентилятор охлаждения радиатора Pajero Sport K96W 6G72 (OEM MR513487 — 2 000 ₽) и другие агрегаты.',
    catalogUrl: 'https://carhub54.ru/autopart-product/0100000064afc165ce0fe34c/',
    inStock: true,
  },
  {
    id: 'nokian-nordman-7-wheels',
    itemCode: 'TIRE-03',
    type: 'tires',
    title: 'Резина с пупырышками и острыми шипами: Nokian Nordman 7 R16 215/65 на штампах 5x114.3',
    subtitle: 'Готовые комплекты зимних колес и шин в Новосибирске (от 10 000 ₽)',
    brand: 'Nokian / Matador',
    model: 'R16 215/65 & 205/55',
    year: 'Зима Шипы',
    engine: '5x114.3 ET50',
    price: 10000,
    priceLabel: 'от 10 000 ₽',
    category: ['tires', 'chassis'],
    qualityBadge: 'HD',
    topBadge: 'КОМПЛЕКТ 4 ШТ.',
    durationBadge: 'ШИПОВАННЫЕ',
    views: '2.9K',
    rating: 96,
    postedAgo: 'Раздел Шины и диски',
    image: 'https://images.pexels.com/photos/8985666/pexels-photo-8985666.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'В наличии комплекты зимних шипованных шин и колес в сборе для Сибири: 1) Комплект 4 шт. R16 215/65 Nordman 4 на дисках 5x114.3 ET50 — 10 000 ₽; 2) Комплект шин 205/55 R16 Matador MP 30 Sibir Ice — 12 000 ₽; 3) Комплект колес R16 215/65 Nokian Nordman 7 5x114.3 ET50 — 30 000 ₽.',
    catalogUrl: 'https://carhub54.ru/shiny-i-diski/shiny/',
    inStock: true,
  },
  {
    id: 'casting-buyout-promo',
    itemCode: 'CAST-54',
    type: 'dismantle',
    title: 'КАСТИНГ 18+: Выкупим твою битую, проблемную или уставшую тачку за 30 минут за наличку!',
    subtitle: 'Свой эвакуатор по Новосибирску и НСО • Оценка по фото в Telegram / MAX',
    brand: 'Любая марка',
    model: 'Битые / Проблемные / На разбор',
    year: '1998–2026',
    engine: 'Любое состояние',
    price: null,
    priceLabel: 'ПЛАТИМ СРАЗУ 💰',
    category: ['dismantle', 'korea', 'vag', 'japan', 'france'],
    qualityBadge: 'VIP',
    topBadge: 'CARHUB CASTING',
    durationBadge: 'ВЫЕЗД 30 МИН',
    views: '18.5K',
    rating: 100,
    postedAgo: 'Закреплено',
    image: 'https://images.pexels.com/photos/34337558/pexels-photo-34337558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description:
      'Автомобиль попал в ДТП, застучал мотор, легла коробка или просто надоело вкладывать? Пришлите 3–4 фото в наш Telegram @CAR_HUB54 или позвоните +7 (913) 797-78-88! Приедем, заберем своим эвакуатором, оформим документы и рассчитаемся сразу на месте.',
    catalogUrl: '#buyout',
    inStock: true,
  },
];

export const WARRANTY_RULES = {
  enginesDays: 7,
  otherPartsDays: 3,
  tkDeliveryPrice: '500 ₽',
  tkList: ['СДЭК', 'Энергия', 'Деловые Линии'],
  cityDelivery: 'Яндекс Доставка по г. Новосибирску',
  returnConditionsGood: [
    'соблюдение срока возврата (7 дней для ДВС и КПП, 3 дня для остальных запчастей);',
    'сохранение внешнего вида товара и упаковки;',
    'сохранение защитных пломб;',
    'сохранение маркировки;',
    'сохранение комплектности.',
  ],
  exceptions: [
    'Детали и части кузова, отрезанные по вашим размерам (отрезные детали) – возврату и обмену не подлежат.',
    'Отрезанные части электропроводки, штекера, разъемы, блоки предохранителей и т.д. возврату и обмену не подлежат.',
    'Детали в состоянии «Под восстановление» и «По уценке» к возврату не принимаются.',
  ],
  paintMarkWarning:
    'На все б/у детали специалисты нашей организации наносят специальные отметки краской и (или) идентификационные стикеры. При установке деталей на автомобиль запрещается смывать, уничтожать, снимать или частично повреждать эти отметки. В противном случае претензии по качеству запасных частей рассматриваться не будут, денежные средства не возвращаются!',
  defectDocs: [
    'Правоустанавливающие документы организации и сертификаты на проведение данного вида работ.',
    'Заказ-наряд на проведение данных работ в автосервисе. В заказ-наряде должны быть указаны: модель автомобиля, VIN-код, модель двигателя, номер устанавливаемой детали, пробег автомобиля на момент установки и демонтажа детали.',
    'Акт дефектовки (заключение автосервиса) о неисправности детали. В заключении должны быть указаны: модель автомобиля, VIN-код, модель двигателя, номер устанавливаемой детали, параметры, по которым определили неисправность детали, оборудование, на котором производилась проверка, пробег изделия.',
  ],
  refundTerms: [
    '2.3.1. Если товар был оплачен банковской картой, возврат средств за товары или услуги, оплаченные банковской картой, производится только на карту клиента, оплатившего товар, и осуществляется в срок до 30 дней.',
    '2.3.2. В случае, если на момент возврата товара карта клиента прекратила свое действие (утрачена / окончился срок действия / возвращена в банк), возврат может быть произведен на другую карту того же клиента, либо на банковский счет по заявлению клиента.',
    '2.3.3. Если товар был оплачен наличными в магазине, деньги выплачиваются из кассы магазина на основании письменного заявления покупателя с указанием фамилии, имени, отчества и только при предъявлении документа, удостоверяющего личность (паспорта или документа, его заменяющего).',
  ],
  importantFootnotes: [
    'Расходы на монтаж, демонтаж, транспортировку осуществляются за счет покупателя!',
    'Во избежание спорных ситуаций, могут присутствовать дефекты, не выявленные при фотографировании либо не указанные в описании!',
  ],
};

export interface DonorModelPerformer {
  id: string;
  rank: number;
  name: string;
  nickname: string;
  partsCount: string;
  views: string;
  avatar: string;
  filterBrand: string;
}

export const TOP_DONOR_MODELS: DonorModelPerformer[] = [
  {
    id: 'skoda-rapid',
    rank: 1,
    name: 'Skoda Rapid',
    nickname: 'Чешская отличница',
    partsCount: '115 поз.',
    views: '42.1K',
    avatar:
      'https://images.pexels.com/photos/13249371/pexels-photo-13249371.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Skoda',
  },
  {
    id: 'vw-polo',
    rank: 2,
    name: 'VW Polo 5 / 6',
    nickname: 'Немецкая классика',
    partsCount: '96 поз.',
    views: '38.7K',
    avatar:
      'https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Volkswagen',
  },
  {
    id: 'nissan-almera',
    rank: 3,
    name: 'Nissan Almera G15',
    nickname: 'В родной краске',
    partsCount: 'Свежий разбор',
    views: '29.4K',
    avatar:
      'https://images.pexels.com/photos/8985969/pexels-photo-8985969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Nissan',
  },
  {
    id: 'kia-rio',
    rank: 4,
    name: 'Kia Rio 4',
    nickname: 'Горячая кореянка',
    partsCount: '44 поз.',
    views: '31.0K',
    avatar:
      'https://images.pexels.com/photos/10182856/pexels-photo-10182856.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Kia',
  },
  {
    id: 'audi-a8',
    rank: 5,
    name: 'Audi A8 Quattro',
    nickname: 'Опытная милфа V8',
    partsCount: '33 поз.',
    views: '27.8K',
    avatar:
      'https://images.pexels.com/photos/41657506/pexels-photo-41657506.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Audi',
  },
  {
    id: 'chevrolet-aveo',
    rank: 6,
    name: 'Chevrolet Aveo T300',
    nickname: 'Американский вайб',
    partsCount: '26 поз.',
    views: '19.3K',
    avatar:
      'https://images.pexels.com/photos/4116221/pexels-photo-4116221.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Chevrolet',
  },
  {
    id: 'renault-sandero',
    rank: 7,
    name: 'Renault Sandero 2',
    nickname: 'Упругий клиренс',
    partsCount: '41 поз.',
    views: '22.6K',
    avatar:
      'https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Renault',
  },
  {
    id: 'mitsubishi-pajero',
    rank: 8,
    name: 'Pajero / L200',
    nickname: 'Тяжелая артиллерия',
    partsCount: 'Контракт',
    views: '25.9K',
    avatar:
      'https://images.pexels.com/photos/8985461/pexels-photo-8985461.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    filterBrand: 'Mitsubishi',
  },
];

export const POPULAR_SEARCHES = [
  'ДВС K4M',
  'Polo CWVA',
  'Skoda Rapid',
  'Kia Rio 4',
  'Бампер',
  'Суппорт',
  'Pajero 6B31',
  'Audi A8',
  'Aveo T300',
  'Шины R16',
];

export interface HubReview {
  id: string;
  author: string;
  badge: string;
  source: '2ГИС' | 'Яндекс Карты' | 'Telegram';
  timeAgo: string;
  text: string;
  likes: number;
  reply?: string;
}

export const PH_STYLE_REVIEWS: HubReview[] = [
  {
    id: 'rev-1',
    author: 'Алексей_VAG54',
    badge: 'Проверенный покупатель',
    source: '2ГИС',
    timeAgo: '3 дня назад',
    text: 'Зашел на сайт чисто из любопытства, а в итоге уехал с живым приводом и стеклоподъемником на Rapid 😂 Парни на Игарской адекватные: позвонил заранее, приехал — деталь уже ждет, метки поставили, за подписку на ТГ сделали приятную скидку!',
    likes: 84,
    reply: 'Всегда рады довести ваш VAG до удовольствия! Ждем снова в гараже 54 🔥',
  },
  {
    id: 'rev-2',
    author: 'Дмитрий_НСК',
    badge: 'Подписчик @CAR_HUB54',
    source: 'Яндекс Карты',
    timeAgo: 'неделю назад',
    text: 'Искал живые запчасти на Sandero 2 по всему правому берегу. В CarHub54 скинули честные фото без ретуши, показали все нюансы. Забрал моторчик печки и стартер — крутит божественно!',
    likes: 61,
  },
  {
    id: 'rev-3',
    author: 'Сергей_СТО_Калининский',
    badge: 'Постоянный клиент',
    source: '2ГИС',
    timeAgo: '2 недели назад',
    text: 'Регулярно берем тут кузовню и ходовку клиентам на Polo, Rio и Aveo. Главный кайф — без сказок «не бита не крашена», все дефекты говорят прямо на берегу, и по гарантии на проверку вообще без вопросов. Рейтинг 4.9 заслуженный!',
    likes: 112,
  },
];
