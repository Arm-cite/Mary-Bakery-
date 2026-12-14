/* =========================================================
   MARY-BAKERY — script.js
   Edit PART 1 (settings and products) and the website texts below it.
   ========================================================= */

/* ---------- PART 1: EDIT THESE ---------- */

// Your Instagram profile link
const instagramUrl = "https://www.instagram.com/mary_.bakery_/";

// Currency sign shown after every price (for example "֏", "$", "€")
const currency = "֏";

/*
  PRODUCTS
  id          must be different for every product (no spaces)
  category    the filter buttons are built from these names
  price       number only, no sign and no spaces (18000, not "18 000")
  image       path to your photo inside the images folder
  badge       optional small label, use "" for none
*/
const products = [
  {
    id: "chocolate-cake",
    name: { hy: "Թավշյա շոկոլադե տորթ", ru: "Бархатный шоколадный торт", en: "Velvet Chocolate Cake" },
    category: "Cakes",
    description: { hy: "Կակաոյով հագեցած բիսկվիթ և մետաքսե մուգ շոկոլադի կրեմ։", ru: "Насыщенный какао-бисквит с шёлковым кремом из тёмного шоколада.", en: "Deep cocoa sponge layered with silky dark chocolate cream." },
    price: 18000,
    image: "images/chocolate.jpg",
    badge: { hy: "Ֆիրմային", ru: "Фирменный", en: "Signature" }
  },
  {
    id: "cherry-cake",
    name: { hy: "Մուգ բալով տորթ", ru: "Торт с тёмной вишней", en: "Dark Cherry Cake" },
    category: "Cakes",
    description: { hy: "Շոկոլադե շերտեր, բալի կոմպոտ և թեթև վանիլային կրեմ։", ru: "Шоколадные коржи, вишнёвое компоте и лёгкий ванильный крем.", en: "Chocolate layers, cherry compote and light vanilla cream." },
    price: 19000,
    image: "images/cherry.jpg",
    badge: ""
  },
  {
    id: "vanilla-cake",
    name: { hy: "Վանիլային ամպ տորթ", ru: "Торт «Ванильное облако»", en: "Vanilla Cloud Cake" },
    category: "Cakes",
    description: { hy: "Օդային վանիլային բիսկվիթ և նուրբ մասկարպոնեի կրեմ։", ru: "Воздушный ванильный бисквит с нежным кремом из маскарпоне.", en: "Airy vanilla sponge with soft mascarpone frosting." },
    price: 16000,
    image: "images/vanilla.jpg",
    badge: ""
  },
  {
    id: "mochi-box",
    name: { hy: "Մոչիի հավաքածու", ru: "Набор моти", en: "Mochi Selection Box" },
    category: "Mochi",
    description: { hy: "Վեց փափուկ մոչի տարբեր համերով՝ պատրաստ նվիրելու։", ru: "Шесть нежных моти с разными вкусами — готовый подарок.", en: "Six soft mochi in assorted flavours, ready for gifting." },
    price: 5400,
    image: "images/mochi.jpg",
    badge: { hy: "Նվեր", ru: "Подарок", en: "Gift" }
  },
  {
    id: "strawberry-mochi",
    name: { hy: "Ելակով մոչի", ru: "Моти с клубникой", en: "Strawberry Mochi" },
    category: "Mochi",
    description: { hy: "Նուրբ բրնձի խմոր, կրեմ և թարմ ելակ։", ru: "Нежное рисовое тесто, крем и свежая клубника.", en: "Tender rice dough around cream and fresh strawberry." },
    price: 2000,
    image: "images/strawberry.svg",
    badge: ""
  },
  {
    id: "blueberry-mochi",
    name: { hy: "Մաչայով մոչի", ru: "Моти матча", en: "Matcha Mochi" },
    category: "Mochi",
    description: { hy: "Կանաչ թեյի նուրբ կրեմ՝ փափուկ մոչիի մեջ։", ru: "Деликатный крем из зелёного чая в мягкой оболочке моти.", en: "Delicate green tea cream in a pillowy mochi shell." },
    price: 3000,
    image: "images/blueberry.svg",
    badge:  "" 
  },
   {
    id: "rafaello-mochi",
    name: { hy: "Մաչայով մոչի", ru: "Моти матча", en: "Matcha Mochi" },
    category: "Mochi",
    description: { hy: "Կանաչ թեյի նուրբ կրեմ՝ փափուկ մոչիի մեջ։", ru: "Деликатный крем из зелёного чая в мягкой оболочке моти.", en: "Delicate green tea cream in a pillowy mochi shell." },
    price: 2500,
    image: "images/rafaello.svg",
    badge:  "" 
  },
    {
    id: "nutella-mochi",
    name: { hy: "Մաչայով մոչի", ru: "Моти матча", en: "Matcha Mochi" },
    category: "Mochi",
    description: { hy: "Կանաչ թեյի նուրբ կրեմ՝ փափուկ մոչիի մեջ։", ru: "Деликатный крем из зелёного чая в мягкой оболочке моти.", en: "Delicate green tea cream in a pillowy mochi shell." },
    price: 2000,
    image: "images/nutella.svg",
    badge:  "" 
  },
  {
    id: "raspberry-tart",
    name: { hy: "Ազնվամորիով տարտ", ru: "Тарт с малиной", en: "Raspberry Tart" },
    category: "Desserts",
    description: { hy: "Կարագային խմոր, վանիլային կրեմ և հյութեղ ազնվամորի։", ru: "Песочное тесто, ванильный крем и яркая малина.", en: "Buttery pastry, vanilla custard and bright raspberries." },
    price: 2400,
    image: "images/raspberry.jpg",
    badge: ""
  },
   
  {
    id: "caramel-dessert",
    name: { hy: "Աղի կարամելով դեսերտ", ru: "Десерт с солёной карамелью", en: "Salted Caramel Cup" },
    category: "Desserts",
    description: { hy: "Կրեմի, թխվածքաբլիթի փշրանքի և աղի կարամելի շերտեր։", ru: "Слои крема, бисквитной крошки и солёной карамели.", en: "Layers of cream, biscuit crumb and salted caramel." },
    price: 2200,
    image: "images/caramel.jpg",
    badge: ""
  }
];

/* ---------- WEBSITE TEXTS in 3 languages ---------- */

// "hy" = Armenian, "ru" = Russian, "en" = English
const defaultLanguage = "hy";

// Names of the categories in each language
const categoryNames = {
  All: { hy: "Բոլորը", ru: "Все", en: "All" },
  Cakes: { hy: "Տորթեր", ru: "Торты", en: "Cakes" },
  Mochi: { hy: "Մոչի", ru: "Моти", en: "Mochi" },
  Desserts: { hy: "Դեսերտներ", ru: "Десерты", en: "Desserts" }
};

const translations = {
  hy: {
    title: "MARY-BAKERY — Քաղցրության արվեստը",
    metaDescription: "MARY-BAKERY — տորթեր, մոչի և դեսերտներ։ Ընտրեք և պատվիրեք Instagram-ով։",
    skip: "Անցնել մենյուին",
    navHome: "Գլխավոր",
    navMenu: "Մենյու",
    navAbout: "Մեր մասին",
    navContact: "Կապ",
    navLabel: "Գլխավոր ընտրացանկ",
    language: "Լեզու",
    openMenu: "Բացել ընտրացանկը",
    closeMenu: "Փակել ընտրացանկը",
    tagline: "Քաղցրության արվեստը",
    heroText: "Տորթեր, մոչի և դեսերտներ այն պահերի համար, որոնք արժե վայելել առանց շտապելու։",
    shopNow: "Գնել հիմա",
    menuTitle: "Մեր մենյուն",
    menuText: "Ընտրեք ձեր սիրելի քաղցրավենիքը, ավելացրեք զամբյուղ և ուղարկեք պատվերը մեզ Instagram-ով։",
    filterLabel: "Ֆիլտրել ըստ տեսակի",
    noscript: "Մենյուն տեսնելու համար միացրեք JavaScript-ը։",
    addToCart: "Ավելացնել զամբյուղ",
    aboutTitle: "Քաղցրությունը՝ որպես արվեստ",
    aboutLead: "MARY-BAKERY-ն սկսվեց մի պարզ համոզմունքից․ դեսերտը պետք է նվերի զգացողություն տա, նույնիսկ երբ այն գնում եք ձեզ համար։",
    aboutText1: "Մեզ համար կարևոր է ամբողջ պահը՝ առաջին փափուկ պատառը, համերի հավասարակշռությունը և վերևի նուրբ դետալը։ Ոչ մի ավելորդ բան, ոչ մի շտապողականություն։",
    aboutText2: "Լինի դա տոնական տորթ, թե մոչիի փոքրիկ տուփ սովորական երեքշաբթի օրվա համար, ուզում ենք, որ այն ձեր օրը մի փոքր ավելի առանձնահատուկ դարձնի։",
    signature: "Սիրով՝ Mary-Bakery",
    aboutAlt: "MARY-BAKERY-ի խոհանոցում",
    contactTitle: "Գրեք մեզ",
    contactText: "Պատվերների և հարցերի համար գրեք մեզ Instagram Direct։",
    howTitle: "Ինչպես պատվիրել",
    howText: "Լցրեք զամբյուղը, պատճենեք պատվերը և տեղադրեք այն մեր Direct-ում։",
    detailsTitle: "Մանրամասներ",
    detailsText: "Առկայությունը, օրը, ստանալու կամ առաքման եղանակը և վճարումը հաստատում ենք նամակագրությամբ։",
    visit: "Այցելել Instagram",
    cartTitle: "Ձեր զամբյուղը",
    closeCart: "Փակել զամբյուղը",
    emptyTitle: "Զամբյուղը դատարկ է",
    emptyText: "Ավելացրեք որևէ քաղցր բան մեր մենյուից։",
    browse: "Դիտել մենյուն",
    subtotal: "Ենթագումար",
    total: "Ընդամենը",
    cartNote: "Առաքումը, եթե անհրաժեշտ է, պայմանավորվում ենք Direct-ում, և այն ներառված չէ գումարի մեջ։",
    checkout: "Պատվիրել Instagram-ով",
    modalTitle: "Մնաց վերջին քայլը",
    close: "Փակել",
    step1: "Բացեք մեր Instagram-ի էջը և սեղմեք <strong>Message</strong>։",
    step2: "<strong>Տեղադրեք</strong> (Paste) պատվերը նամակի դաշտում։",
    step3: "Սեղմեք <strong>Send</strong>։ Մինչ այդ պատվերն ուղարկված չէ։",
    yourOrder: "Ձեր պատվերը",
    copyOrder: "Պատճենել պատվերը",
    openInstagram: "Բացել Instagram-ը",
    copying: "Պատվերը պատճենվում է…",
    copied: "Պատվերը պատճենվել է։ Տեղադրեք այն Instagram Direct-ում։",
    copyFailed: "Ավտոմատ պատճենումը չստացվեց։ Սեղմած պահեք ներքևի տեքստը, ընտրեք ամբողջը և պատճենեք։",
    copiedToast: "Պատվերը պատճենվեց",
    added: "{name}՝ ավելացվեց զամբյուղ",
    addLabel: "Ավելացնել զամբյուղ՝ {name}",
    openCart: "Բացել զամբյուղը, ապրանքներ՝ {count}",
    each: "Հատը՝ {price}",
    decrease: "Պակասեցնել՝ {name}",
    increase: "Ավելացնել՝ {name}",
    remove: "Հեռացնել",
    removeLabel: "Հեռացնել՝ {name}",
    greeting: "Բարև MARY-BAKERY, ուզում եմ պատվիրել՝",
  },
  ru: {
    title: "MARY-BAKERY — Искусство сладости",
    metaDescription: "MARY-BAKERY — торты, моти и десерты. Выбирайте и заказывайте через Instagram.",
    skip: "Перейти к меню",
    navHome: "Главная",
    navMenu: "Меню",
    navAbout: "О нас",
    navContact: "Контакты",
    navLabel: "Основная навигация",
    language: "Язык",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    tagline: "Искусство сладости",
    heroText: "Торты, моти и десерты для мгновений, которыми хочется насладиться не спеша.",
    shopNow: "Заказать",
    menuTitle: "Наше меню",
    menuText: "Выберите любимые сладости, добавьте их в корзину и отправьте заказ нам в Instagram.",
    filterLabel: "Фильтр по категориям",
    noscript: "Чтобы увидеть меню, включите JavaScript.",
    addToCart: "В корзину",
    aboutTitle: "Сладость как искусство",
    aboutLead: "MARY-BAKERY началась с простого убеждения: десерт должен ощущаться как подарок, даже если вы покупаете его для себя.",
    aboutText1: "Нам важен весь момент: мягкий первый кусочек, баланс вкуса, тонкая деталь сверху. Ничего кричащего, никакой спешки.",
    aboutText2: "Будь то торт к празднику или маленькая коробочка моти в обычный вторник — мы хотим, чтобы день стал чуть особеннее.",
    signature: "С любовью, Mary-Bakery",
    aboutAlt: "На кухне MARY-BAKERY",
    contactTitle: "Напишите нам",
    contactText: "Заказы и вопросы — в Instagram Direct.",
    howTitle: "Как заказать",
    howText: "Соберите корзину, скопируйте заказ и вставьте его в наш Direct.",
    detailsTitle: "Детали",
    detailsText: "Наличие, дату, самовывоз или доставку и оплату подтверждаем в переписке.",
    visit: "Наш Instagram",
    cartTitle: "Ваша корзина",
    closeCart: "Закрыть корзину",
    emptyTitle: "Корзина пока пуста",
    emptyText: "Добавьте что-нибудь сладкое из меню.",
    browse: "Смотреть меню",
    subtotal: "Сумма",
    total: "Итого",
    cartNote: "Доставка, если нужна, обсуждается в Direct и не входит в сумму.",
    checkout: "Заказать в Instagram",
    modalTitle: "Остался последний шаг",
    close: "Закрыть",
    step1: "Откройте наш профиль Instagram и нажмите <strong>Message</strong>.",
    step2: "<strong>Вставьте</strong> заказ в чат.",
    step3: "Нажмите <strong>Send</strong>. Пока вы этого не сделаете, заказ не отправлен.",
    yourOrder: "Ваш заказ",
    copyOrder: "Скопировать заказ",
    openInstagram: "Открыть Instagram",
    copying: "Копируем заказ…",
    copied: "Заказ скопирован. Вставьте его в Instagram Direct.",
    copyFailed: "Не удалось скопировать автоматически. Удерживайте текст ниже, выделите всё и скопируйте.",
    copiedToast: "Заказ скопирован",
    added: "{name}: добавлено в корзину",
    addLabel: "Добавить в корзину: {name}",
    openCart: "Открыть корзину, товаров: {count}",
    each: "{price} за шт.",
    decrease: "Уменьшить: {name}",
    increase: "Увеличить: {name}",
    remove: "Удалить",
    removeLabel: "Удалить: {name}",
    greeting: "Здравствуйте, MARY-BAKERY! Хочу заказать:",
  },
  en: {
    title: "MARY-BAKERY — The Art of Sweetness",
    metaDescription: "MARY-BAKERY — cakes, mochi and desserts. Choose your sweets and order through Instagram.",
    skip: "Skip to menu",
    navHome: "Home",
    navMenu: "Menu",
    navAbout: "About",
    navContact: "Contact",
    navLabel: "Main",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    tagline: "The Art of Sweetness",
    heroText: "Cakes, mochi and desserts for the moments worth slowing down for.",
    shopNow: "Shop Now",
    menuTitle: "The Menu",
    menuText: "Choose your favourites, add them to your cart and send your order to us on Instagram.",
    filterLabel: "Filter by category",
    noscript: "Please enable JavaScript to see the menu.",
    addToCart: "Add to Cart",
    aboutTitle: "Sweetness, treated as an art",
    aboutLead: "MARY-BAKERY began with a simple belief: a dessert should feel like a gift, even when you buy it for yourself.",
    aboutText1: "We care about the whole moment — the soft first bite, the balance of flavour, the quiet detail on top. Nothing loud, nothing rushed.",
    aboutText2: "Whether it is a cake for a celebration or a little box of mochi for an ordinary Tuesday, we want it to make the day feel a bit more special.",
    signature: "With love, Mary-Bakery",
    aboutAlt: "Inside the MARY-BAKERY kitchen",
    contactTitle: "Say hello",
    contactText: "Orders and questions are welcome in Instagram Direct.",
    howTitle: "How to order",
    howText: "Fill your cart, copy the order and paste it into our Direct.",
    detailsTitle: "Details",
    detailsText: "We confirm availability, date, pickup or delivery and payment in chat.",
    visit: "Visit our Instagram",
    cartTitle: "Your Cart",
    closeCart: "Close cart",
    emptyTitle: "Your cart is waiting",
    emptyText: "Add something sweet from the menu.",
    browse: "Browse the menu",
    subtotal: "Subtotal",
    total: "Total",
    cartNote: "Delivery, if needed, is agreed in Direct and is not included.",
    checkout: "Order via Instagram",
    modalTitle: "One last step",
    close: "Close",
    step1: "Open our Instagram profile and tap <strong>Message</strong>.",
    step2: "<strong>Paste</strong> your order into the chat.",
    step3: "Press <strong>Send</strong>. Your order is not sent until you do.",
    yourOrder: "Your order",
    copyOrder: "Copy order",
    openInstagram: "Open Instagram",
    copying: "Copying your order…",
    copied: "Your order is copied. Paste it into Instagram Direct.",
    copyFailed: "Automatic copy did not work. Press and hold the order below, select all and copy it.",
    copiedToast: "Order copied",
    added: "{name} added to your cart",
    addLabel: "Add {name} to cart",
    openCart: "Open cart, {count} items",
    each: "{price} each",
    decrease: "Decrease {name}",
    increase: "Increase {name}",
    remove: "Remove",
    removeLabel: "Remove {name}",
    greeting: "Hello MARY-BAKERY! I would like to order:",
  }
};

/* ---------- PART 2: WEBSITE LOGIC (no need to edit) ---------- */

const STORAGE_KEY = "mary-bakery-cart";
const LANGUAGE_KEY = "mary-bakery-language";
const MAX_QTY = 99;

const $ = (selector) => document.querySelector(selector);

// Makes text safe to place inside HTML
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const formatPrice = (value) =>
  `${Number(value).toLocaleString(language === "en" ? "en-US" : "ru-RU")} ${currency}`;
const findProduct = (id) => products.find((product) => product.id === id);

/* --- Language --- */
function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (Object.prototype.hasOwnProperty.call(translations, saved)) return saved;
  } catch (error) {
    // Storage is blocked: use the default language
  }
  return defaultLanguage;
}

let language = loadLanguage();
let activeCategory = "All";

// Returns a website text and fills in {name}, {price}, {count}
function t(key, values = {}) {
  let text = translations[language][key];
  Object.entries(values).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, () => value);
  });
  return text;
}

// Picks the right language from { hy, ru, en }. Plain text is returned as it is
const local = (value) =>
  value && typeof value === "object" ? value[language] || value[defaultLanguage] : value;

const categoryName = (category) => local(categoryNames[category] || category);

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = t("title");
  $('meta[name="description"]').content = t("metaDescription");

  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  // data-i18n-html is only for our own texts above that contain <strong>
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });

  $("#burger").setAttribute("aria-label",
    t($("#nav").classList.contains("open") ? "closeMenu" : "openMenu"));

  renderFilters();
  renderProducts(activeCategory);
  renderCart();
}

function setLanguage(value) {
  language = value;
  try { localStorage.setItem(LANGUAGE_KEY, value); } catch (error) { /* not saved */ }
  applyLanguage();
}

/* --- Drawings shown when a photo is missing --- */
const artwork = {
  Cakes: '<svg viewBox="0 0 100 100"><path d="M18 82h64M24 82V52h52v30M24 62c6 7 11 7 17 0 6 7 12 7 18 0 6 7 11 7 17 0M36 52V38M50 52V34M64 52V38M50 30c-4-4-2-8 0-12 2 4 4 8 0 12Z"/></svg>',
  Mochi: '<svg viewBox="0 0 100 100"><path d="M14 74c0-20 12-30 26-30s26 10 26 30c-10 7-42 7-52 0ZM54 50c4-8 11-12 18-12 12 0 20 10 20 28-6 5-18 7-28 5"/><path d="M26 58c3-4 7-6 11-7"/></svg>',
  Desserts: '<svg viewBox="0 0 100 100"><path d="M26 42h48l-8 40H34l-8-40ZM24 42c0-10 10-12 14-10 1-10 23-10 24 0 5-2 14 0 14 10M50 24v-8M31 60h38"/></svg>'
};

/* --- Image fallback: a missing photo is removed so the drawing shows --- */
function setupImageFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    const remove = () => img.remove();
    if (img.complete && img.naturalWidth === 0) remove();
    else img.addEventListener("error", remove, { once: true });
  });
}

/* --- Cart data (only id and quantity are saved) --- */
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      item && findProduct(item.id) && Number.isInteger(item.qty) && item.qty > 0);
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    // Storage can be blocked (private mode). The cart still works until refresh.
  }
}

let cart = loadCart();

const cartTotal = () =>
  cart.reduce((sum, item) => sum + findProduct(item.id).price * item.qty, 0);

/* --- Menu and filters --- */
function renderFilters() {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  $("#filters").innerHTML = categories.map((category) => `
    <button type="button" class="filter" data-category="${escapeHtml(category)}"
      aria-pressed="${category === activeCategory}">${escapeHtml(categoryName(category))}</button>`).join("");
}

function renderProducts(category = "All") {
  const grid = $("#productGrid");
  const list = category === "All" ? products : products.filter((p) => p.category === category);

  grid.innerHTML = list.map((product, index) => `
    <article class="card" style="animation-delay:${index * 70}ms">
      <div class="card-media media">
        <div class="fallback" aria-hidden="true">
          ${artwork[product.category] || artwork.Desserts}
          <span>${escapeHtml(local(product.name))}</span>
        </div>
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(local(product.name))}" loading="lazy" data-fallback>
        ${product.badge ? `<span class="badge">${escapeHtml(local(product.badge))}</span>` : ""}
      </div>
      <div class="card-body">
        <p class="card-category">${escapeHtml(categoryName(product.category))}</p>
        <div class="card-title">
          <h3>${escapeHtml(local(product.name))}</h3>
          <span class="price">${formatPrice(product.price)}</span>
        </div>
        <p class="card-description">${escapeHtml(local(product.description))}</p>
        <button type="button" class="button button-outline button-full"
          data-add="${escapeHtml(product.id)}"
          aria-label="${escapeHtml(t("addLabel", { name: local(product.name) }))}">${t("addToCart")}</button>
      </div>
    </article>`).join("");

  setupImageFallbacks(grid);
}

/* --- Cart drawer content --- */
function renderCart() {
  const list = $("#cartItems");

  list.innerHTML = cart.map(({ id, qty }) => {
    const p = findProduct(id);
    const name = local(p.name);
    const label = (key) => escapeHtml(t(key, { name }));
    return `
      <li class="cart-item">
        <div class="thumb media">
          <div class="fallback" aria-hidden="true">${artwork[p.category] || artwork.Desserts}</div>
          <img src="${escapeHtml(p.image)}" alt="" data-fallback>
        </div>
        <div class="item-info">
          <h3>${escapeHtml(name)}</h3>
          <p>${t("each", { price: formatPrice(p.price) })}</p>
          <div class="qty">
            <button type="button" data-action="decrease" data-id="${escapeHtml(id)}" aria-label="${label("decrease")}">−</button>
            <span>${qty}</span>
            <button type="button" data-action="increase" data-id="${escapeHtml(id)}" aria-label="${label("increase")}">+</button>
          </div>
        </div>
        <div class="item-side">
          <strong>${formatPrice(p.price * qty)}</strong>
          <button type="button" class="remove" data-action="remove" data-id="${escapeHtml(id)}" aria-label="${label("removeLabel")}">${t("remove")}</button>
        </div>
      </li>`;
  }).join("");

  setupImageFallbacks(list);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartButton").setAttribute("aria-label", t("openCart", { count }));
  $("#subtotal").textContent = formatPrice(cartTotal());
  $("#total").textContent = formatPrice(cartTotal());
  $("#cartEmpty").hidden = count > 0;
  list.hidden = count === 0;
  $("#cartFoot").hidden = count === 0;
}

function changeCart(id, action) {
  let item = cart.find((entry) => entry.id === id);

  if (action === "add" || action === "increase") {
    if (!item) cart.push({ id, qty: 1 });
    else item.qty = Math.min(item.qty + 1, MAX_QTY);
  } else if (action === "decrease" && item) {
    item.qty -= 1;
  } else if (action === "remove" && item) {
    item.qty = 0;
  }

  cart = cart.filter((entry) => entry.qty > 0);
  saveCart();
  renderCart();
}

/* --- Opening and closing panels --- */
let lastFocus = null;

// While a panel is open, the page behind it cannot be clicked or tabbed into
function setPageInert(value) {
  ["#header", "main", ".footer"].forEach((s) => { $(s).inert = value; });
  document.body.classList.toggle("locked", value);
}

function openCart() {
  closeNav();
  lastFocus = document.activeElement;
  $("#cart").inert = false;
  $("#cart").classList.add("open");
  $("#overlay").classList.add("open");
  setPageInert(true);
  $("#cartClose").focus();
}

function closeCart() {
  if (!$("#cart").classList.contains("open")) return;
  $("#cart").classList.remove("open");
  $("#cart").inert = true;
  $("#overlay").classList.remove("open");
  setPageInert(false);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function closeNav() {
  $("#nav").classList.remove("open");
  $("#header").classList.remove("nav-open");
  $("#burger").setAttribute("aria-expanded", "false");
  $("#burger").setAttribute("aria-label", t("openMenu"));
  document.body.classList.remove("nav-locked");
}

function toggleNav() {
  const open = !$("#nav").classList.contains("open");
  if (!open) return closeNav();
  $("#nav").classList.add("open");
  $("#header").classList.add("nav-open");
  $("#burger").setAttribute("aria-expanded", "true");
  $("#burger").setAttribute("aria-label", t("closeMenu"));
  document.body.classList.add("nav-locked");
}

/* --- Instagram checkout --- */
function buildOrderText() {
  const lines = cart.map(({ id, qty }, index) => {
    const p = findProduct(id);
    return `${index + 1}. ${local(p.name)}\n   ${qty} × ${formatPrice(p.price)} = ${formatPrice(p.price * qty)}`;
  });
  return `${t("greeting")}\n\n${lines.join("\n")}\n\n${t("total")}: ${formatPrice(cartTotal())}`;
}

// Copies with a hidden text box. It works instantly, inside the click itself
function copyWithSelection(text) {
  const previous = document.activeElement;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(area);
  area.focus({ preventScroll: true });
  area.select();
  area.setSelectionRange(0, text.length);
  let success = false;
  try { success = document.execCommand("copy"); } catch (error) { success = false; }
  area.remove();
  if (previous) previous.focus({ preventScroll: true });
  return success;
}

// Try the instant method first (before Instagram takes the focus), then the modern one
function copyText(text) {
  if (copyWithSelection(text)) return Promise.resolve(true);
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text).then(() => true, () => false);
  }
  return Promise.resolve(false);
}

function showCopyResult(success) {
  $("#modalStatus").textContent = t(success ? "copied" : "copyFailed");
  $("#modalStatus").classList.toggle("error", !success);
}

function checkout() {
  if (!cart.length) return;
  const text = buildOrderText();
  $("#orderText").value = text;

  // Both calls happen directly inside the click, so the browser allows them
  const copying = copyText(text);
  window.open(instagramUrl, "_blank", "noopener,noreferrer");

  closeCart();
  lastFocus = $("#cartButton");
  setPageInert(true);
  $("#modalStatus").textContent = t("copying");
  $("#orderModal").hidden = false;
  $("#modalClose").focus();
  copying.then(showCopyResult);
}

function closeModal() {
  if ($("#orderModal").hidden) return;
  $("#orderModal").hidden = true;
  setPageInert(false);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

/* --- Small message at the bottom of the screen --- */
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* --- Gentle fade-in while scrolling --- */
function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("waiting");
    observer.observe(element);
  });
}

/* --- Start --- */
function init() {
  applyLanguage();
  setupImageFallbacks(document);
  setupReveal();

  $("#year").textContent = new Date().getFullYear();
  document.querySelectorAll(".instagram-link").forEach((link) => { link.href = instagramUrl; });

  $("#filters").addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter").forEach((f) =>
      f.setAttribute("aria-pressed", String(f === button)));
    renderProducts(activeCategory);
  });

  $("#productGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    changeCart(button.dataset.add, "add");
    showToast(t("added", { name: local(findProduct(button.dataset.add).name) }));
  });

  $("#cartItems").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { id, action } = button.dataset;
    changeCart(id, action);
    // Keep keyboard focus inside the cart after the list is redrawn
    const again = [...document.querySelectorAll("#cartItems [data-action]")]
      .find((b) => b.dataset.id === id && b.dataset.action === action);
    (again || $("#cartClose")).focus();
  });

  $("#languages").addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (button) setLanguage(button.dataset.lang);
  });

  $("#cartButton").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#browseButton").addEventListener("click", () => {
    closeCart();
    $("#menu").scrollIntoView();
  });

  $("#checkoutButton").addEventListener("click", checkout);
  $("#copyAgain").addEventListener("click", () => {
    copyText($("#orderText").value).then((success) => {
      showCopyResult(success);
      if (success) showToast(t("copiedToast"));
    });
  });
  $("#modalClose").addEventListener("click", closeModal);
  $("#orderModal").addEventListener("click", (event) => {
    if (event.target === $("#orderModal")) closeModal();
  });

  $("#burger").addEventListener("click", toggleNav);
  $("#nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeModal();
    closeCart();
    closeNav();
  });

  const onScroll = () => $("#header").classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.matchMedia("(min-width: 821px)").addEventListener("change", closeNav);

  // Keep the cart the same if the site is open in two tabs
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) { cart = loadCart(); renderCart(); }
    if (event.key === LANGUAGE_KEY) { language = loadLanguage(); applyLanguage(); }
  });
}

init();
