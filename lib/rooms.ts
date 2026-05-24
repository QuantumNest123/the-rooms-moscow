export type RoomFeature = string;

export type Room = {
  id: string;
  index: number;
  name: string;
  tagline: string;
  /** Short factual sentence shown inside the expanded accordion panel */
  mini: string;
  capacity: string;
  description: string;
  features: RoomFeature[];
  price: { weekday: number; weekend: number };
  /** Procedural gradient stops — falls back to this if `image` is missing */
  palette: {
    a: string; // deepest tone
    b: string; // mid
    c: string; // accent / glow
  };
  /** Decorative SVG hint shown on the card */
  motif: "screen" | "table" | "fireplace" | "sofa" | "lantern" | "wheel" | "sphere" | "arch";
  /** Optional photo — drop to /public/rooms/<id>.webp to enable */
  image?: string;
};

export const rooms: Room[] = [
  {
    id: "cinema",
    index: 1,
    name: "Кинозал",
    tagline: "Кадр, который остаётся с тобой",
    mini: "11 раскладных кресел, 4-метровый экран и звук 5.1. Подписки на все стриминги — выбор фильма с пульта.",
    capacity: "до 8 гостей",
    description:
      "Идеальное место для комфортного отдыха. Наслаждайтесь просмотром фильмов в одиночестве или компании друзей.",
    features: [
      "Подписки на стриминговые сервисы",
      "Комфортные раскладные кресла",
      "PS5",
      "Звук 5.1",
      "4-метровый экран",
      "Еда, напитки и паровые коктейли",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#0c0a14", b: "#3a1b3d", c: "#e29a57" },
    motif: "screen",
    image: "/rooms/cinema.jpg",
  },
  {
    id: "dofamin",
    index: 2,
    name: "Дофамин",
    tagline: "Большой диван, большой экран",
    mini: "Огромный угловой диван перед широким экраном. Геймпады, стриминги и расслабленный полумрак.",
    capacity: "6–8 гостей",
    description: "Комната с большим диваном для просмотра фильмов и игр.",
    features: [
      "Большой диван",
      "PS5",
      "4-метровый экран",
      "Стриминговые сервисы",
      "Еда и напитки",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#0e0a13", b: "#4a2a65", c: "#b294e0" },
    motif: "sofa",
    image: "/rooms/dofamin.jpg",
  },
  {
    id: "blef",
    index: 3,
    name: "Блеф",
    tagline: "Карты, кубики, ставки",
    mini: "Большой игровой стол, библиотека и LED 75″. Мафия, покер, монополия и десятки других — выдаём по запросу.",
    capacity: "до 10 гостей",
    description: "Комната для настольных игр в атмосфере приватного клуба.",
    features: [
      "Мафия, Монополия, Уно, Крокодил и другие",
      "Большой игровой стол",
      "LED экран 75″",
      "Атмосфера private club",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#0b0908", b: "#3a2410", c: "#c76b3f" },
    motif: "table",
    image: "/rooms/blef.jpg",
  },
  {
    id: "velvet",
    index: 4,
    name: "Вельвет",
    tagline: "Тактильная роскошь",
    mini: "Малиновый велюр, бирюзовые стены, хрустальная люстра. Театральный lounge для кино и долгих разговоров.",
    capacity: "6–8 гостей",
    description: "Яркая lounge-комната для кино и игр.",
    features: [
      "Большой диван",
      "PS5",
      "4-метровый экран",
      "Стриминговые сервисы",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#0c0913", b: "#5a1f3a", c: "#e9648b" },
    motif: "sofa",
    image: "/rooms/velvet.jpg",
  },
  {
    id: "duna",
    index: 5,
    name: "Дюна",
    tagline: "Пустыня, песок, цвет заката",
    mini: "Раскалённый оранжевый интерьер, песчаные текстуры, мягкий cinematic свет. Для тех, кто хочет необычно.",
    capacity: "6–8 гостей",
    description: "Ярко-оранжевая cinematic-комната с необычным декором.",
    features: [
      "Авторский интерьер",
      "Большой диван",
      "PS5",
      "4-метровый экран",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#1a0a06", b: "#6e2d11", c: "#ffae57" },
    motif: "sphere",
    image: "/rooms/duna.jpg",
  },
  {
    id: "mexico",
    index: 6,
    name: "Мексика",
    tagline: "Терракотовый вечер",
    mini: "Глиняные стены, плетёные арки, восковые свечи. Тёплый ужин в духе мексиканских патио.",
    capacity: "6–8 гостей",
    description: "Комната в мексиканском стиле с атмосферой вестерна.",
    features: [
      "Тёплый cinematic свет",
      "Большой диван",
      "PS5",
      "Lounge vibe",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#150806", b: "#5e2412", c: "#e2843b" },
    motif: "arch",
    image: "/rooms/mexico.jpg",
  },
  {
    id: "versailles",
    index: 7,
    name: "Версаль",
    tagline: "Большие сцены, большая ночь",
    mini: "Парадная зала с панорамой Москвы, банкетный стол и аудиосистема. Под событие до 20 гостей.",
    capacity: "16–20 гостей",
    description:
      "Большая premium-комната с панорамным видом. Для мероприятий, презентаций и закрытых вечеринок.",
    features: [
      "Банкетный стол",
      "Аудиосистема",
      "Панорамный вид",
      "Blackout-шторы",
    ],
    price: { weekday: 3500, weekend: 4000 },
    palette: { a: "#0b0a10", b: "#2c1d4a", c: "#d4b06a" },
    motif: "wheel",
    image: "/rooms/versailles.jpg",
  },
  {
    id: "rendezvous",
    index: 8,
    name: "Рандеву",
    tagline: "На двоих, у камина",
    mini: "Камин, мягкий плед, панорамные окна на закат. Самый приватный сценарий — для пары или близкой встречи.",
    capacity: "2–3 гостя",
    description:
      "Уютная приватная комната с камином и видом на город.",
    features: [
      "Камин",
      "Панорамный вид",
      "AirPlay",
      "PS5",
      "Blackout-шторы",
    ],
    price: { weekday: 2500, weekend: 3000 },
    palette: { a: "#0d0807", b: "#3e1c10", c: "#ff9e6a" },
    motif: "fireplace",
    image: "/rooms/rendezvous.jpg",
  },
  {
    id: "mafia",
    index: 9,
    name: "Мафия",
    tagline: "Underground под велюром",
    mini: "Длинный стол, велюровые кресла, тёмное дерево и панорамный вид. Атмосфера закрытого клуба.",
    capacity: "до 10 гостей",
    description: "Тематическая комната по мотивам игры Mafia.",
    features: [
      "Большой игровой стол",
      "Велюровые кресла",
      "Панорамный вид",
      "Атмосфера underground club",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#080807", b: "#1c1c1f", c: "#9a7950" },
    motif: "table",
    image: "/rooms/mafia.jpg",
  },
  {
    id: "cuba",
    index: 10,
    name: "Куба",
    tagline: "Тропики, ром, медь",
    mini: "Бамбук, медные светильники, тропические листья. Сигарный lounge с экраном и тёплым tropical vibe.",
    capacity: "до 7 гостей",
    description: "Комната с атмосферой тропиков.",
    features: [
      "Большой диван",
      "PS5",
      "4-метровый экран",
      "Tropical vibe",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#06140e", b: "#1a3d2a", c: "#e8b34a" },
    motif: "lantern",
    image: "/rooms/cuba.jpg",
  },
  {
    id: "glasgow",
    index: 11,
    name: "Глазго",
    tagline: "Английский клуб у Темзы",
    mini: "Тёмно-зелёные стены, кожаные честерфилды, торшеры и круглый стол. Английский клуб в сердце Москвы.",
    capacity: "до 10 гостей",
    description: "Комната в английском стиле.",
    features: [
      "Круглый стол",
      "Диван",
      "PS5",
      "AirPlay",
      "Атмосфера английского клуба",
    ],
    price: { weekday: 3000, weekend: 3500 },
    palette: { a: "#0a0c0e", b: "#1f3340", c: "#94b8a8" },
    motif: "lantern",
    image: "/rooms/glasgow.jpg",
  },
];

export const contact = {
  phone: "+7 (499) 111-59-77",
  phoneHref: "tel:+74991115977",
  address: "Москва, проспект Вернадского, 29",
  hours: [
    { d: "ВС–ЧТ", t: "12:00 — 03:00" },
    { d: "ПТ–СБ", t: "12:00 — 06:00" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Telegram", href: "https://t.me" },
  ],
  /* Geo anchor — exact address of проспект Вернадского, 29.
     bbox is symmetric around this point so the visual center of the iframe = geo center,
     and the absolutely-positioned pin overlay always lands on the real address. */
  mapCenter: { lat: 55.681825, lng: 37.516604 },
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=37.511604%2C55.679325%2C37.521604%2C55.684325&layer=mapnik",
  yandexMapRoute:
    "https://yandex.ru/maps/?rtext=~55.681825%2C37.516604&rtt=auto",
};

export const navLinks = [
  { id: "intro", label: "Пространство" },
  { id: "features", label: "Что внутри" },
  { id: "rooms", label: "Комнаты" },
  { id: "booking", label: "Бронь" },
  { id: "contact", label: "Контакты" },
];
