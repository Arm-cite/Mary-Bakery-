
/* =========================================================
   MARY-BAKERY — COMPLETE SCRIPT.JS
   MOBILE CATEGORY CAROUSELS
   ========================================================= */

/* ---------- SETTINGS ---------- */

const instagramUrl = "https://www.instagram.com/mary_.bakery_/";
const currency = "֏";
const defaultLanguage = "hy";

/* ---------- PRODUCTS ---------- */

const cakes = [
   {
  id: "christmas-mochi-cake",
  name: {
    hy: "Ամանորյա մոչի տորթ Ասորտի",
    ru: "Новогодний моти-торт",
    en: "Christmas Mochi Cake"
  },
  category: "Cakes",
  description: {
    hy: "Տոնական տորթ-ասորտի՝ կազմված նուրբ ու ձգվող մոչիի ամանորյա կտորներից՝ զարդարված տոնածառիկներով, փաթիլներով և հատապտուղներով։ Նախատեսված է 8–10 անձի համար։",
    ru: "Праздничный торт-ассорти из нежных порционных кусочков моти в новогоднем стиле: с ёлочками, снежинками и ягодами. Рассчитан на 8–10 человек.",
    en: "A festive assorti cake made of soft and chewy Christmas-themed mochi slices decorated with mini trees, snowflakes, and holiday toppings. Serves 8–10 people."
  },
  price: 12000,
  image: "images/mochi-christmas.jpg",
  badge: {
    hy: "Ամանորյա հավաքածու",
    ru: "Новогодняя коллекция",
    en: "Christmas Collection"
  }
},
  {
    id: "christmas-tree-cake",
    name: {
      hy: "Ամանորյա տոնածառ տորթ",
      ru: "Новогодний торт «Ёлочка»",
      en: "Christmas Tree Cake"
    },
    category: "Cakes",
    description: {
      hy: "Տոնական կարմիր տոնածառի ձևավորմամբ նրբաճաշակ տորթ՝  Նախատեսված է 8–10 անձի համար։",
      ru: "Изысканный праздничный торт в форме красной ёлочки с жемчужными деталями. Рассчитан на 8–10 человек.",
      en: "An elegant festive red Christmas tree cake decorated with pearl details. Serves 8–10 people."
    },
    price: 8000,
    image: "images/tonacar.jpg",
    badge: {
      hy: "Ամանորյա հավաքածու",
      ru: "Новогодняя коллекция",
      en: "Christmas Collection"
    }
  },
  {
    id: "candy-cane-cake",
    name: {
      hy: "Ամանորյա Կոնֆետ տորթ",
      ru: "Новогодний Конфет торт «Карамельная трость»",
      en: "Candy Cane Cake"
    },
    category: "Cakes",
    description: {
      hy: "Տոնական սպիտակ ու կարմիր շերտերով  նրբաճաշակ ձևավորմամբ   Նախատեսված է 8–10 անձի համար։",
      ru: "Изысканный праздничный торт в форме полосатого леденца-трости с красным бантом, снежинками и ягодными деталями. Рассчитан на 8–10 человек.",
      en: "An elegant festive red-and-white striped candy cane cake decorated with a red bow, snowflakes, and berry details. Serves 8–10 people."
    },
    price: 9000,
    image: "images/palka.jpg",
    badge: {
      hy: "Ամանորյա հավաքածու",
      ru: "Новогодняя коллекция",
      en: "Christmas Collection"
    }
  },
  {
    id: "mini-bento",
    name: { hy: "Մուսային տորթ", ru: "Муссовый торт", en: "Mousse Cake" },
    category: "Cakes",
    description: {
      hy: "Փոքրիկ, նրբաճաշակ տորթ՝ պատրաստված սիրով։",
      ru: "Небольшой изысканный торт, приготовленный с любовью.",
      en: "A small, elegant cake made with love."
    },
    price: 5000,
    image: "images/moos.png",
    badge: { hy: "Նորույթ", ru: "Новинка", en: "New" }
  },
  {
    id: "mochi-cake",
    name: { hy: "Mochi Cake", ru: "Mochi Cake", en: "Mochi Cake" },
    category: "Cakes",
    description: {
      hy: "8 կտորից բաղկացած նուրբ և յուրահատուկ Mochi Cake։",
      ru: "Нежный и необычный Mochi Cake из 8 кусочков.",
      en: "A delicate and unique Mochi Cake with 8 pieces."
    },
    price: 15000,
    image: "images/mochi-cake.jpg",
    badge: { hy: "Հատուկ առաջարկ", ru: "Особое предложение", en: "Special" }
  },
  {
    id: "frambini",
    name: { hy: "Ֆրամբինի", ru: "Фрамбини", en: "Frambini" },
    category: "Cakes",
    description: {
      hy: "Ընտրեք ձեր նախընտրած չափը։ 5–7 անձ՝ 6,000 դրամ։ 10–13 անձ՝ 12,000 դրամ։ 18–20 անձ՝ 19,000 դրամ։",
      ru: "Выберите подходящий размер. На 5–7 человек — 6 000 драм. На 10–13 человек — 12 000 драм. На 18–20 человек — 19 000 драм.",
      en: "Choose your preferred size. Serves 5–7: 6,000 AMD. Serves 10–13: 12,000 AMD. Serves 18–20: 19,000 AMD."
    },
    price: 6000,
    image: "images/frambinii.jpg",
    badge: { hy: "Ընտրեք չափը", ru: "Выберите размер", en: "Choose size" }
  },
  {
    id: "bento",
    name: { hy: "Bento", ru: "Бенто", en: "Bento" },
    category: "Cakes",
    description: {
      hy: "Անհատական ձևավորմամբ փոքրիկ բենտո տորթ։ Գինը՝ 3,000–4,000 դրամ։",
      ru: "Небольшой бенто-торт с индивидуальным оформлением. Цена — 3 000–4 000 драм.",
      en: "A small bento cake with custom decoration. Price: 3,000–4,000 AMD."
    },
    price: 3000,
    image: "images/bento.png",
    badge: ""
  }
];

const mochiProducts = [
  {
    id: "mars-mochi",
    name: { hy: "Mars Մոչի Տորթ", ru: "Моти Mars", en: "Mars Mochi" },
    category: "Mochi",
    description: {
      hy: "Փափուկ մոչի՝ Mars-ի շոկոլադի և կարամելի համադրությամբ։",
      ru: "Нежное моти с шоколадом и карамелью в стиле Mars.",
      en: "Soft mochi with a delicious Mars-inspired chocolate and caramel filling."
    },
    price: 1800,
    image: "images/mars.jpg"
  },
  {
    id: "snickers-mochi",
    name: { hy: "Snickers Մոչի Տորթ", ru: "Моти Snickers", en: "Snickers Mochi" },
    category: "Mochi",
    description: {
      hy: "Շոկոլադի, կարամելի և գետնանուշի համեղ համադրություն։",
      ru: "Вкусное сочетание шоколада, карамели и арахиса.",
      en: "A delicious combination of chocolate, caramel and peanuts."
    },
    price: 1800,
    image: "images/snickers.jpg"
  },
  {
    id: "bounty-mochi",
    name: { hy: "Bounty Մոչի Տորթ", ru: "Моти Bounty", en: "Bounty Mochi" },
    category: "Mochi",
    description: {
      hy: "Նուրբ կոկոսային միջուկ՝ փափուկ մոչիի մեջ։",
      ru: "Нежная кокосовая начинка в мягком тесте моти.",
      en: "A creamy coconut filling wrapped in soft mochi."
    },
    price: 1800,
    image: "images/bounty.jpg"
  },
  {
    id: "kitkat-mochi",
    name: { hy: "KitKat Մոչի Տորթ", ru: "Моти KitKat", en: "KitKat Mochi" },
    category: "Mochi",
    description: {
      hy: "Շոկոլադի և վաֆլիի համադրություն՝ մոչիի նուրբ հյուսվածքով։",
      ru: "Сочетание шоколада и вафель в нежной текстуре моти.",
      en: "A delightful chocolate and wafer combination in soft mochi."
    },
    price: 1800,
    image: "images/kitkat.jpg"
  },
  {
    id: "twix-mochi",
    name: { hy: "Twix Մոչի Տորթ", ru: "Моти Twix", en: "Twix Mochi" },
    category: "Mochi",
    description: {
      hy: "Կարամելային և շոկոլադային միջուկ՝ վաֆլիի նուրբ համով։",
      ru: "Карамельно-шоколадная начинка с нежными вафельными нотками.",
      en: "Caramel and chocolate filling with delicate wafer notes."
    },
    price: 1800,
    image: "images/twix.jpg"
  },
  {
    id: "babyfox-mochi",
    name: { hy: "Baby Fox Մոչի Տորթ", ru: "Моти Baby Fox", en: "Baby Fox Mochi" },
    category: "Mochi",
    description: {
      hy: "Շոկոլադային քաղցր միջուկով փափուկ և նուրբ մոչի։",
      ru: "Мягкое моти со сладкой шоколадной начинкой.",
      en: "Soft and delicate mochi with a sweet chocolate filling."
    },
    price: 1800,
    image: "images/babyfox.jpg"
  },
  {
    id: "milky-way-mochi",
    name: { hy: "Milky Way Մոչի Տորթ", ru: "Моти Milky Way", en: "Milky Way Mochi" },
    category: "Mochi",
    description: {
      hy: "Կաթնային և շոկոլադային նուրբ համ՝ քնքուշ միջուկով։",
      ru: "Нежный молочно-шоколадный вкус с мягкой начинкой.",
      en: "A smooth milk chocolate flavor with a delicate filling."
    },
    price: 1800,
    image: "images/milkyway.jpg"
  },
  {
    id: "m-and-ms-mochi",
    name: { hy: "M&M's Մոչի Տորթ", ru: "Моти M&M's", en: "M&M's Mochi" },
    category: "Mochi",
    description: {
      hy: "Շոկոլադային մոչի՝ գունավոր M&M's կոնֆետների ոգեշնչմամբ։",
      ru: "Шоколадное моти, вдохновлённое яркими конфетами M&M's.",
      en: "Chocolate mochi inspired by colorful M&M's candies."
    },
    price: 1800,
    image: "images/mms.jpg"
  },
  {
    id: "blueberry-mochi",
    name: { hy: "Հապալաս Մոչի Տորթ", ru: "Черничное моти", en: "Blueberry Mochi" },
    category: "Mochi",
    description: {
      hy: "Նուրբ հապալասային միջուկ՝ հաճելի մրգային քաղցրությամբ։",
      ru: "Нежная черничная начинка с приятной фруктовой сладостью.",
      en: "Delicate blueberry filling with a light fruity sweetness."
    },
    price: 2300,
    oldPrice: 3000,
    image: "images/blueberry.jpg"
  },
  {
    id: "orange-mochi",
    name: { hy: "Նարինջ Մոչի Տորթ", ru: "Апельсиновое моти", en: "Orange Mochi" },
    category: "Mochi",
    description: {
      hy: "Թարմացնող նարնջային միջուկ՝ թեթև ցիտրուսային համով։",
      ru: "Освежающая апельсиновая начинка с цитрусовым вкусом.",
      en: "Refreshing orange filling with a delicate citrus taste."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/orange.jpg"
  },
  {
    id: "caramel-mochi",
    name: { hy: "Կարամել Մոչի Տորթ", ru: "Карамельное моти", en: "Caramel Mochi" },
    category: "Mochi",
    description: {
      hy: "Հարուստ կարամելային միջուկ՝ մեղմ և քաղցր համով։",
      ru: "Насыщенная карамельная начинка с мягким сладким вкусом.",
      en: "Rich caramel filling with a smooth and sweet flavor."
    },
    price: 1900,
    oldPrice: 2500,
    image: "images/caramel.jpg"
  },
  {
    id: "frambini-mochi",
    name: { hy: "Ֆրամբինի Մոչի Տորթ", ru: "Моти Фрамбини", en: "Frambini Mochi" },
    category: "Mochi",
    description: {
      hy: "Հատապտղային նուրբ միջուկ՝ հաճելի քաղցրաթթվային համով։",
      ru: "Нежная ягодная начинка с приятным кисло-сладким вкусом.",
      en: "Delicate berry filling with a lovely sweet and tangy taste."
    },
    price: 2300,
    oldPrice: 3000,
    image: "images/frambini.jpg"
  },
  {
    id: "oreo-mochi",
    name: { hy: "Oreo Մոչի Տորթ", ru: "Моти Oreo", en: "Oreo Mochi" },
    category: "Mochi",
    description: {
      hy: "Oreo թխվածքաբլիթի շոկոլադային և կրեմային համադրություն։",
      ru: "Сочетание шоколадного печенья Oreo и нежного крема.",
      en: "A favorite combination of Oreo chocolate cookies and creamy filling."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/oreo.jpg"
  },
  {
    id: "mango-maracuya-mochi",
    name: { hy: "Մանգո Մարակույա Մոչի Տորթ", ru: "Моти Манго-Маракуйя", en: "Mango Maracuya Mochi" },
    category: "Mochi",
    description: {
      hy: "Արևադարձային մանգոյի և մարակույայի մրգային համադրություն։",
      ru: "Тропическое сочетание сочного манго и маракуйи.",
      en: "A tropical combination of juicy mango and maracuya."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/mango-maracuya.jpg"
  },
  {
    id: "nutella-mochi",
    name: { hy: "Nutella Մոչի Տորթ", ru: "Моти Nutella", en: "Nutella Mochi" },
    category: "Mochi",
    description: {
      hy: "Շոկոլադա-պնդուկային Nutella միջուկ՝ փափուկ մոչիի մեջ։",
      ru: "Шоколадно-ореховая начинка Nutella в мягком тесте моти.",
      en: "Rich chocolate hazelnut Nutella filling wrapped in soft mochi."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/nutella.jpg"
  },
  {
    id: "strawberry-mochi",
    name: { hy: "Ելակ Մոչի Տորթ", ru: "Клубничное моти", en: "Strawberry Mochi" },
    category: "Mochi",
    description: {
      hy: "Քաղցր ելակային միջուկ՝ հաճելի մրգային բույրով։",
      ru: "Сладкая клубничная начинка с приятным фруктовым ароматом.",
      en: "Sweet strawberry filling with a lovely fruity aroma."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/strawbery.jpg"
  },
  {
    id: "raspberry-mochi",
    name: { hy: "Ազնվամորի Մոչի Տորթ", ru: "Малиновое моти", en: "Raspberry Mochi" },
    category: "Mochi",
    description: {
      hy: "Ազնվամորու արտահայտիչ համ՝ նուրբ հատապտղային միջուկով։",
      ru: "Яркий малиновый вкус с нежной ягодной начинкой.",
      en: "A vibrant raspberry flavor with a soft berry filling."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/aznvamori.jpg"
  },
  {
    id: "kinder-mochi",
    name: { hy: "Kinder Մոչի Տորթ", ru: "Моти Kinder", en: "Kinder Mochi" },
    category: "Mochi",
    description: {
      hy: "Կաթնային կրեմի և շոկոլադի նուրբ համադրություն։",
      ru: "Нежное сочетание молочного крема и шоколада.",
      en: "A delicious combination of smooth milk cream and chocolate."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/kinder.jpg"
  },
  {
    id: "peanut-mochi",
    name: { hy: "Գետնանուշ Մոչի Տորթ", ru: "Моти с арахисом", en: "Peanut Mochi" },
    category: "Mochi",
    description: {
      hy: "Գետնանուշային միջուկ՝ հարուստ ընկուզային համով։",
      ru: "Арахисовая начинка с насыщенным ореховым вкусом.",
      en: "A rich peanut filling with a delicious nutty flavor."
    },
    price: 1900,
    oldPrice: 2500,
    image: "images/getnanush.jpg"
  },
  {
    id: "pistachio-mochi",
    name: { hy: "Պիստակ Մոչի Տորթ", ru: "Фисташковое моти", en: "Pistachio Mochi" },
    category: "Mochi",
    description: {
      hy: "Նուրբ պիստակային կրեմ՝ յուրահատուկ ընկուզային համով։",
      ru: "Нежный фисташковый крем с особенным ореховым вкусом.",
      en: "Delicate pistachio cream with a distinctive nutty flavor."
    },
    price: 2300,
    oldPrice: 3000,
    image: "images/pistachio.jpg"
  },
  {
    id: "hazelnut-mochi",
    name: { hy: "Պնդուկ Մոչի Տորթ", ru: "Моти с фундуком", en: "Hazelnut Mochi" },
    category: "Mochi",
    description: {
      hy: "Պնդուկային նուրբ միջուկ՝ մեղմ քաղցրությամբ։",
      ru: "Нежная начинка с фундуком и мягкой сладостью.",
      en: "Delicate hazelnut filling with a gentle sweetness."
    },
    price: 1900,
    oldPrice: 2500,
    image: "images/pnduk.jpg"
  },
  {
    id: "rafaello-mochi",
    name: { hy: "Raffaello Մոչի Տորթ", ru: "Моти Raffaello", en: "Raffaello Mochi" },
    category: "Mochi",
    description: {
      hy: "Կոկոսի և նուրբ կրեմի համադրություն՝ Raffaello-ի ոգեշնչմամբ։",
      ru: "Сочетание кокоса и нежного крема в стиле Raffaello.",
      en: "A coconut and creamy filling inspired by the classic Raffaello taste."
    },
    price: 1900,
    oldPrice: 2500,
    image: "images/rafaello.jpg"
  },
  {
    id: "coffee-mochi",
    name: { hy: "Սուրճ Մոչի Տորթ", ru: "Кофейное моти", en: "Coffee Mochi" },
    category: "Mochi",
    description: {
      hy: "Սուրճի հարուստ բույրով և նուրբ կրեմային միջուկով։",
      ru: "Насыщенный кофейный аромат и нежная кремовая начинка.",
      en: "Rich coffee aroma with a delicate creamy filling."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/coffee.jpg"
  },
  {
    id: "lemon-mochi",
    name: { hy: "Կիտրոն Մոչի Տորթ", ru: "Лимонное моти", en: "Lemon Mochi" },
    category: "Mochi",
    description: {
      hy: "Թարմացնող կիտրոնային միջուկ՝ հաճելի ցիտրուսային համով։",
      ru: "Освежающая лимонная начинка с приятным цитрусовым вкусом.",
      en: "Refreshing lemon filling with a pleasant citrus taste."
    },
    price: 1500,
    oldPrice: 2000,
    image: "images/lemon.jpg"
  },
  {
    id: "mochi-box",
    name: { hy: "Mochi Box · 12 հատ", ru: "Набор Mochi · 12 шт.", en: "Mochi Box · 12 Pieces" },
    category: "Mochi",
    description: {
      hy: "12 հատ նուրբ մոչի՝ տարբեր համերով։ Հիանալի տարբերակ՝ նվիրելու կամ կիսվելու համար։",
      ru: "12 нежных моти с разными вкусами. Отличный вариант для подарка или угощения.",
      en: "12 soft mochi in assorted flavors. Perfect for gifting or sharing."
    },
    price: 9500,
    image: "images/mochi-box.jpg"
  }
];

const desserts = [

  {
    id: "raspberry-chocolate-trifle",
    name: {
      hy: "Տրայֆլ «Մալինա շոկոլադում»",
      ru: "Трайфл «Малина в шоколаде»",
      en: "Raspberry Chocolate Trifle"
    },
    category: "Desserts",
    description: {
      hy: "Նրբահամ տրայֆլ շերտավորված շոկոլադե բիսկվիթով, նուրբ սերուցքային կրեմով, թարմ մալինայի միջուկով և թավշյա շոկոլադե մուսով՝ զարդարված սառեցրած-չորացրած մալինայի հատիկներով։",
      ru: "Нежный порционный трайфл со слоями шоколадного бисквита, сливочного крема, малинового конфи и бархатистого шоколадного мусса с сублимированной малиной.",
      en: "A delicate layered dessert featuring chocolate sponge, rich cream cheese, luscious raspberry compote, and smooth chocolate mousse topped with freeze-dried raspberries."
    },
    price: 1900,
    image: "images/mini-frambini.jpg",
    badge: {
      hy: "Հանրաճանաչ",
      ru: "Популярное",
      en: "Popular"
    }
  },

  {
    id: "cloud-cake",
    name: {
      hy: "Քլաուդ Քեյք",
      ru: "Клауд Кейк",
      en: "Cloud Cake"
    },
    category: "Desserts",
    description: {
      hy: "Նուրբ և թեթև Cloud Cake՝ փափուկ կառուցվածքով և հաճելի համով։",
      ru: "Нежный и воздушный Cloud Cake с мягкой текстурой и приятным вкусом.",
      en: "A delicate and airy Cloud Cake with a soft texture and delightful taste."
    },
    price: 2500,
    image: "images/cloud-elak.jpg"
  },

  {
    id: "chocolate-cloud-cake",
    name: {
      hy: "Շոկոլադե Քլաուդ Քեյք",
      ru: "Шоколадный Клауд Кейк",
      en: "Chocolate Cloud Cake"
    },
    category: "Desserts",
    description: {
      hy: "Նուրբ, թեթև և օդային շոկոլադե քլաուդ քեյք՝ հարուստ շոկոլադային համով և թավշյա կառուցվածքով։",
      ru: "Нежный, лёгкий и воздушный шоколадный клауд кейк с насыщенным шоколадным вкусом и бархатистой текстурой.",
      en: "A delicate, light and airy chocolate cloud cake with a rich chocolate flavor and velvety texture."
    },
    price: 2200,
    image: "images/chocolate-cloud.jpg"
  },

  {
    id: "mango-maracuya",
    name: {
      hy: "Մանգո Մարակույա",
      ru: "Манго Маракуйя",
      en: "Mango Maracuya"
    },
    category: "Desserts",
    description: {
      hy: "Նուրբ և թեթև մանգո-մարակույա դեսերտ՝ արևադարձային մրգերի արտահայտիչ համով և թարմացնող նրբությամբ։",
      ru: "Нежный и лёгкий десерт с манго и маракуйей, с ярким вкусом тропических фруктов и освежающими нотками.",
      en: "A delicate and light mango and passion fruit dessert with vibrant tropical flavors and refreshing notes."
    },
    price: 2500,
    image: "images/mango-maracuya-cloud.jpg"
  },


{
  id: "raspberry-cloud-cake",
  name: {
    hy: "Ազնվամորիով Քլաուդ Քեյք",
    ru: "Клауд Кейк с малиной",
    en: "Raspberry Cloud Cake"
  },
  category: "Desserts",
  description: {
    hy: "Նուրբ, թեթև և օդային Քլաուդ Քեյք՝ ազնվամորու հաճելի քաղցրաթթվային համով։",
    ru: "Нежный, лёгкий и воздушный клауд кейк с приятным кисло-сладким вкусом малины.",
    en: "A delicate, light and airy cloud cake with a delicious sweet and tangy raspberry flavor."
  },
  price: 2500,
  image: "images/raspberry-cloud-cake.jpg"
},
   {
  id: "amanorya-cloud-cake",
  name: {
    hy: "Ամանորյա Քլաուդ Քեյք",
    ru: "Новогодний Клауд Кейк",
    en: "Christmas Cloud Cake"
  },
  category: "Desserts",
  description: {
    hy: "Նուրբ և օդային ամանորյա Քլաուդ Քեյք՝ հարուստ ու նրբահամ միջուկով, տոնական ձևավորմամբ և թեթև, թավշյա կառուցվածքով։",
    ru: "Нежный и воздушный новогодний Клауд Кейк с насыщенной и изысканной начинкой, праздничным оформлением и лёгкой бархатистой текстурой.",
    en: "A delicate and airy Christmas Cloud Cake with a rich, delicious filling, festive decoration, and a light velvety texture."
  },
  price: 2700,
  image: "images/amanor-cloud-cake.jpg",
  badge: {
    hy: "Ամանորյա հավաքածու",
    ru: "Новогодняя коллекция",
    en: "Christmas Collection"
  }
}



];

const products = [...cakes, ...mochiProducts, ...desserts];

/* ---------- CATEGORY NAMES ---------- */

const categoryNames = {
  All: { hy: "Բոլորը", ru: "Все", en: "All" },
  Cakes: { hy: "Տորթեր", ru: "Торты", en: "Cakes" },
  Mochi: { hy: "Մոչի", ru: "Моти", en: "Mochi" },
  Desserts: { hy: "Դեսերտներ", ru: "Десерты", en: "Desserts" }
};

/* ---------- WEBSITE TRANSLATIONS ---------- */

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
    aboutTitle: "Մեր պատմությունը ❤️",
    aboutLead: "Մանկուց շատ եմ սիրել խոհանոցում նոր բաներ ստեղծել, հատկապես՝ տորթեր ու քաղցրավենիք պատրաստել։ Դա միշտ եղել է իմ ամենասիրելի զբաղմունքներից մեկը։ Երբ մտքումս ծնվեց սեփական փոքրիկ գործը ստեղծելու գաղափարը, մտքերս անընդհատ պտտվում էին տորթերի ու քաղցր աշխարհի շուրջ։",
    aboutText1: "Սկզբում մտածում էի՝ արդյո՞ք կկարողանամ համատեղել այս ամենը երեխաներիս խնամքի և առօրյա պարտականությունների հետ։ Այսօր ես այստեղ եմ՝ պատրաստելով պատվերները երբեմն ուշ գիշերներին, երբեմն էլ՝ փոքրիկիս գրկում։ Որովհետև այս գործն ինձ համար պարզապես աշխատանք չէ։ Այն մի բան է, որն իսկապես սիրում եմ և որի մեջ դնում եմ իմ սիրտն ու հոգին։",
    aboutText2: "Հավատում եմ, որ դժվարություններից չվախենալն ու չհանձնվելն են մեզ հասցնում մեր երազանքների իրականացմանը։ Mary Sweet House-ը պարզապես տորթերի մասին չէ։ Այն իմ սիրո, աշխատասիրության, համառության և մի փոքրիկ երազանքի պատմությունն է։ Ես ուզում եմ, որ մի օր երեխաներս հպարտությամբ ասեն՝ մայրիկը երազանք ուներ և ամեն ինչ արեց այն իրականություն դարձնելու համար։",
    signature: "Իմ պատրաստած յուրաքանչյուր տորթի մեջ իմ մի փոքրիկ մասնիկն է՝ իմ սերը, իմ ժամանակը, իմ ջանքերն ու իմ մեծ երազանքը։ Շնորհակալ եմ բոլոր նրանց, ովքեր վստահում են ինձ և իրենց գեղեցիկ առիթների մի փոքրիկ մասնիկը դարձնում իմը։ Սա դեռ միայն սկիզբն է… ❤️",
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
    copyFailed: "Ավտոմատ պատճենումը չստացվեց։ Սեղմած պահեք ներքևի տեքստը և պատճենեք։",
    copiedToast: "Պատվերը պատճենվեց",
    added: "{name}՝ ավելացվեց զամբյուղ",
    addLabel: "Ավելացնել զամբյուղ՝ {name}",
    openCart: "Բացել զամբյուղը, ապրանքներ՝ {count}",
    each: "Հատը՝ {price}",
    decrease: "Պակասեցնել՝ {name}",
    increase: "Ավելացնել՝ {name}",
    remove: "Հեռացնել",
    removeLabel: "Հեռացնել՝ {name}",
    greeting: "Բարև MARY-BAKERY, ուզում եմ պատվիրել:"
  },

  ru: {
    title: "MARY-BAKERY — Искусство сладости",
    metaDescription: "MARY-BAKERY — торты, моти и десерты. Заказывайте через Instagram.",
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
    aboutTitle: "Наша история ❤️",
    aboutLead: "С самого детства я любила создавать что-то новое на кухне, особенно готовить торты и сладости. Это всегда было одним из моих любимых занятий. Когда у меня появилась мечта создать своё маленькое дело, мои мысли постоянно возвращались к тортам и сладкому миру.",
    aboutText1: "Сначала я сомневалась, смогу ли совмещать любимое дело с заботой о детях и повседневными обязанностями. Сегодня я здесь: готовлю заказы иногда поздними ночами, а иногда — с малышом на руках. Потому что для меня это не просто работа. Это дело, которое я искренне люблю и в которое вкладываю своё сердце и душу.",
    aboutText2: "Я верю, что именно смелость перед трудностями и умение не сдаваться помогают нам осуществлять мечты. Mary Sweet House — это не просто торты. Это история моей любви, трудолюбия, настойчивости и одной маленькой мечты. Я хочу, чтобы однажды мои дети с гордостью сказали: мама мечтала и сделала всё, чтобы воплотить свою мечту в жизнь.",
    signature: "В каждом приготовленном мной торте есть частичка меня — моя любовь, моё время, мои старания и моя большая мечта. Спасибо всем, кто доверяет мне и становится частью моей истории. Это только начало… ❤️",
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
    copyFailed: "Не удалось скопировать автоматически. Выделите текст ниже и скопируйте его.",
    copiedToast: "Заказ скопирован",
    added: "{name}: добавлено в корзину",
    addLabel: "Добавить в корзину: {name}",
    openCart: "Открыть корзину, товаров: {count}",
    each: "{price} за шт.",
    decrease: "Уменьшить: {name}",
    increase: "Увеличить: {name}",
    remove: "Удалить",
    removeLabel: "Удалить: {name}",
    greeting: "Здравствуйте, MARY-BAKERY! Хочу заказать:"
  },

  en: {
    title: "MARY-BAKERY — The Art of Sweetness",
    metaDescription: "MARY-BAKERY — cakes, mochi and desserts. Order through Instagram.",
    skip: "Skip to menu",
    navHome: "Home",
    navMenu: "Menu",
    navAbout: "About",
    navContact: "Contact",
    navLabel: "Main navigation",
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
    aboutTitle: "Our Story ❤️",
    aboutLead: "Since childhood, I have loved creating something new in the kitchen, especially making cakes and sweets. It has always been one of my favourite things to do. When the idea of starting my own little business came to life, my thoughts kept returning to cakes and the wonderful world of sweets.",
    aboutText1: "At first, I wondered whether I could balance this dream with raising my children and managing everyday responsibilities. Today, I am here, preparing orders sometimes late at night and sometimes with my little one in my arms. Because this is more than just a job to me. It is something I truly love, something I put my heart and soul into.",
    aboutText2: "I believe that facing difficulties with courage and never giving up are what bring us closer to our dreams. Mary Sweet House is not simply about cakes. It is a story of love, hard work, determination and one little dream. I hope that one day my children will proudly say: Mom had a dream, and she did everything she could to make it come true.",
    signature: "Every cake I make carries a little piece of me — my love, my time, my effort and my biggest dream. Thank you to everyone who trusts me and becomes part of my story. This is only the beginning… ❤️",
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
    copyFailed: "Automatic copy did not work. Select and copy the order below.",
    copiedToast: "Order copied",
    added: "{name} added to your cart",
    addLabel: "Add {name} to cart",
    openCart: "Open cart, {count} items",
    each: "{price} each",
    decrease: "Decrease {name}",
    increase: "Increase {name}",
    remove: "Remove",
    removeLabel: "Remove {name}",
    greeting: "Hello MARY-BAKERY! I would like to order:"
  }
};

/* ---------- MAIN SETTINGS ---------- */

const STORAGE_KEY = "mary-bakery-cart";
const LANGUAGE_KEY = "mary-bakery-language";
const MAX_QTY = 99;

const $ = (selector) => document.querySelector(selector);

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

let language = defaultLanguage;
let activeCategory = "All";

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (Object.prototype.hasOwnProperty.call(translations, saved)) return saved;
  } catch (error) {}
  return defaultLanguage;
}

language = loadLanguage();

const local = (value) =>
  value && typeof value === "object"
    ? value[language] || value[defaultLanguage]
    : value;

const categoryName = (category) =>
  local(categoryNames[category] || category);

const formatPrice = (value) =>
  `${Number(value).toLocaleString(language === "en" ? "en-US" : "ru-RU")} ${currency}`;

const findProduct = (id) =>
  products.find((product) => product.id === id);

function t(key, values = {}) {
  let text = translations[language][key] || "";
  Object.entries(values).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, () => value);
  });
  return text;
}

/* ---------- LANGUAGE ---------- */

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = t("title");

  const meta = $('meta[name="description"]');
  if (meta) meta.content = t("metaDescription");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nLabel));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });

  const burger = $("#burger");
  const nav = $("#nav");

  if (burger && nav) {
    burger.setAttribute(
      "aria-label",
      t(nav.classList.contains("open") ? "closeMenu" : "openMenu")
    );
  }

  renderFilters();
  renderProducts(activeCategory);
  renderCart();
}

function setLanguage(value) {
  if (!translations[value]) return;
  language = value;

  try {
    localStorage.setItem(LANGUAGE_KEY, value);
  } catch (error) {}

  applyLanguage();
}

/* ---------- IMAGE FALLBACKS ---------- */

const artwork = {
  Cakes: '<svg viewBox="0 0 100 100"><path d="M18 82h64M24 82V52h52v30M24 62c6 7 11 7 17 0 6 7 12 7 18 0 6 7 11 7 17 0M36 52V38M50 52V34M64 52V38M50 30c-4-4-2-8 0-12 2 4 4 8 0 12Z"/></svg>',
  Mochi: '<svg viewBox="0 0 100 100"><path d="M14 74c0-20 12-30 26-30s26 10 26 30c-10 7-42 7-52 0ZM54 50c4-8 11-12 18-12 12 0 20 10 20 28-6 5-18 7-28 5"/><path d="M26 58c3-4 7-6 11-7"/></svg>',
  Desserts: '<svg viewBox="0 0 100 100"><path d="M26 42h48l-8 40H34l-8-40ZM24 42c0-10 10-12 14-10 1-10 23-10 24 0 5-2 14 0 14 10M50 24v-8M31 60h38"/></svg>'
};

function setupImageFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    const remove = () => img.remove();

    if (img.complete && img.naturalWidth === 0) {
      remove();
    } else {
      img.addEventListener("error", remove, { once: true });
    }
  });
}

/* ---------- FILTERS ---------- */

function renderFilters() {
  const filters = $("#filters");
  if (!filters) return;

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  filters.innerHTML = categories.map((category) => `
    <button type="button" class="filter"
      data-category="${escapeHtml(category)}"
      aria-pressed="${category === activeCategory}">
      ${escapeHtml(categoryName(category))}
    </button>
  `).join("");
}

/* ---------- PRODUCT CARDS — CATEGORY CAROUSELS ---------- */

function renderProducts(category = "All") {
  const grid = $("#productGrid");
  if (!grid) return;

  const categories = ["Cakes", "Mochi", "Desserts"];

  const visibleCategories = category === "All"
    ? categories
    : categories.filter((item) => item === category);

  grid.innerHTML = visibleCategories.map((cat) => {
    const list = products.filter((product) => product.category === cat);

    if (!list.length) return "";

    const itemLabel =
      language === "hy" ? "ապրանք" :
      language === "ru" ? "товаров" : "items";

    return `
      <section class="product-group" data-group="${cat}">

        <div class="product-group-heading">
          <h2>${escapeHtml(categoryName(cat))}</h2>
          <span>${list.length} ${itemLabel}</span>
        </div>

        <div class="product-track">
          ${list.map((product, index) => `
            <article class="card" style="animation-delay:${index * 70}ms">

              <div class="card-media media">
                <div class="fallback" aria-hidden="true">
                  ${artwork[product.category] || artwork.Desserts}
                  <span>${escapeHtml(local(product.name))}</span>
                </div>

                <img
                  src="${escapeHtml(product.image)}"
                  alt="${escapeHtml(local(product.name))}"
                  loading="lazy"
                  data-fallback
                >

                ${product.badge
                  ? `<span class="badge">${escapeHtml(local(product.badge))}</span>`
                  : ""}
              </div>

              <div class="card-body">
                <p class="card-category">
                  ${escapeHtml(categoryName(product.category))}
                </p>

                <div class="card-title">
                  <h3>${escapeHtml(local(product.name))}</h3>

                  <span class="price">
                    ${product.oldPrice
                      ? `<del class="old-price">${formatPrice(product.oldPrice)}</del>`
                      : ""}
                    <strong>${formatPrice(product.price)}</strong>
                  </span>
                </div>

                <p class="card-description">
                  ${escapeHtml(local(product.description))}
                </p>

                <button type="button"
                  class="button button-outline button-full"
                  data-add="${escapeHtml(product.id)}"
                  aria-label="${escapeHtml(t("addLabel", {
                    name: local(product.name)
                  }))}">
                  ${t("addToCart")}
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }).join("");

  setupImageFallbacks(grid);
}

/* ---------- CART ---------- */

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!Array.isArray(saved)) return [];

    return saved.filter((item) =>
      item &&
      findProduct(item.id) &&
      Number.isInteger(item.qty) &&
      item.qty > 0
    );
  } catch (error) {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {}
}

const cartTotal = () =>
  cart.reduce((sum, item) =>
    sum + findProduct(item.id).price * item.qty, 0
  );

function renderCart() {
  const list = $("#cartItems");
  if (!list) return;

  list.innerHTML = cart.map(({ id, qty }) => {
    const p = findProduct(id);
    const name = local(p.name);
    const label = (key) => escapeHtml(t(key, { name }));

    return `
      <li class="cart-item">
        <div class="thumb media">
          <div class="fallback" aria-hidden="true">
            ${artwork[p.category] || artwork.Desserts}
          </div>
          <img src="${escapeHtml(p.image)}" alt="" data-fallback>
        </div>

        <div class="item-info">
          <h3>${escapeHtml(name)}</h3>
          <p>${t("each", { price: formatPrice(p.price) })}</p>

          <div class="qty">
            <button type="button" data-action="decrease"
              data-id="${escapeHtml(id)}"
              aria-label="${label("decrease")}">−</button>

            <span>${qty}</span>

            <button type="button" data-action="increase"
              data-id="${escapeHtml(id)}"
              aria-label="${label("increase")}">+</button>
          </div>
        </div>

        <div class="item-side">
          <strong>${formatPrice(p.price * qty)}</strong>
          <button type="button" class="remove"
            data-action="remove"
            data-id="${escapeHtml(id)}"
            aria-label="${label("removeLabel")}">
            ${t("remove")}
          </button>
        </div>
      </li>
    `;
  }).join("");

  setupImageFallbacks(list);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const cartCount = $("#cartCount");
  const cartButton = $("#cartButton");
  const subtotal = $("#subtotal");
  const total = $("#total");
  const cartEmpty = $("#cartEmpty");
  const cartFoot = $("#cartFoot");

  if (cartCount) cartCount.textContent = count;
  if (cartButton) cartButton.setAttribute("aria-label", t("openCart", { count }));
  if (subtotal) subtotal.textContent = formatPrice(cartTotal());
  if (total) total.textContent = formatPrice(cartTotal());

  if (cartEmpty) cartEmpty.hidden = count > 0;
  list.hidden = count === 0;
  if (cartFoot) cartFoot.hidden = count === 0;
}

function changeCart(id, action) {
  const product = findProduct(id);
  if (!product) return;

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

/* ---------- PANELS ---------- */

let lastFocus = null;

function setPageInert(value) {
  ["#header", "main", ".footer"].forEach((selector) => {
    const element = $(selector);
    if (element) element.inert = value;
  });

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

  if (lastFocus) {
    lastFocus.focus({ preventScroll: true });
  }
}

function closeNav() {
  const nav = $("#nav");
  const header = $("#header");
  const burger = $("#burger");

  if (!nav || !header || !burger) return;

  nav.classList.remove("open");
  header.classList.remove("nav-open");

  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", t("openMenu"));

  document.body.classList.remove("nav-locked");
}

function toggleNav() {
  const nav = $("#nav");
  const header = $("#header");
  const burger = $("#burger");

  if (!nav || !header || !burger) return;

  const open = !nav.classList.contains("open");

  if (!open) return closeNav();

  nav.classList.add("open");
  header.classList.add("nav-open");

  burger.setAttribute("aria-expanded", "true");
  burger.setAttribute("aria-label", t("closeMenu"));

  document.body.classList.add("nav-locked");
}

/* ---------- INSTAGRAM ORDER ---------- */

function buildOrderText() {
  const lines = cart.map(({ id, qty }, index) => {
    const p = findProduct(id);

    return `${index + 1}. ${local(p.name)}\n   ${qty} × ${formatPrice(p.price)} = ${formatPrice(p.price * qty)}`;
  });

  return `${t("greeting")}\n\n${lines.join("\n")}\n\n${t("total")}: ${formatPrice(cartTotal())}`;
}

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

  try {
    success = document.execCommand("copy");
  } catch (error) {
    success = false;
  }

  area.remove();

  if (previous) previous.focus({ preventScroll: true });

  return success;
}

function copyText(text) {
  if (copyWithSelection(text)) return Promise.resolve(true);

  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text)
      .then(() => true, () => false);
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

  if (lastFocus) {
    lastFocus.focus({ preventScroll: true });
  }
}

/* ---------- TOAST ---------- */

let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* ---------- REVEAL ANIMATION ---------- */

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

/* ---------- START WEBSITE ---------- */

function init() {
  applyLanguage();
  setupImageFallbacks(document);
  setupReveal();

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".instagram-link").forEach((link) => {
    link.href = instagramUrl;
  });

  const filters = $("#filters");
  if (filters) {
    filters.addEventListener("click", (event) => {
      const button = event.target.closest(".filter");
      if (!button) return;

      activeCategory = button.dataset.category;

      document.querySelectorAll(".filter").forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });

      renderProducts(activeCategory);
    });
  }

  const productGrid = $("#productGrid");
  if (productGrid) {
    productGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add]");
      if (!button) return;

      const id = button.dataset.add;
      changeCart(id, "add");

      const product = findProduct(id);
      if (product) {
        showToast(t("added", { name: local(product.name) }));
      }
    });
  }

  const cartItems = $("#cartItems");
  if (cartItems) {
    cartItems.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;

      const { id, action } = button.dataset;

      changeCart(id, action);

      const again = [...document.querySelectorAll("#cartItems [data-action]")]
        .find((b) => b.dataset.id === id && b.dataset.action === action);

      (again || $("#cartClose"))?.focus();
    });
  }

  const languages = $("#languages");
  if (languages) {
    languages.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (button) setLanguage(button.dataset.lang);
    });
  }

  $("#cartButton")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", closeCart);
  $("#overlay")?.addEventListener("click", closeCart);

  $("#browseButton")?.addEventListener("click", () => {
    closeCart();
    $("#menu")?.scrollIntoView();
  });

  $("#checkoutButton")?.addEventListener("click", checkout);

  $("#copyAgain")?.addEventListener("click", () => {
    copyText($("#orderText").value).then((success) => {
      showCopyResult(success);
      if (success) showToast(t("copiedToast"));
    });
  });

  $("#modalClose")?.addEventListener("click", closeModal);

  $("#orderModal")?.addEventListener("click", (event) => {
    if (event.target === $("#orderModal")) closeModal();
  });

  $("#burger")?.addEventListener("click", toggleNav);

  $("#nav")?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    closeModal();
    closeCart();
    closeNav();
  });

  const header = $("#header");

  const onScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.matchMedia("(min-width: 821px)")
    .addEventListener("change", closeNav);

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      cart = loadCart();
      renderCart();
    }

    if (event.key === LANGUAGE_KEY) {
      language = loadLanguage();
      applyLanguage();
    }
  });
}

init();
