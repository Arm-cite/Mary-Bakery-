# MARY-BAKERY — The Art of Sweetness

Static online shop: HTML, CSS and JavaScript only. No installation and no server.

## Folder structure

```
mary-bakery/
├── index.html        the page
├── css/
│   └── style.css     the design
├── js/
│   └── script.js     products, cart, Instagram checkout
├── images/
│   └── PUT-PHOTOS-HERE.txt
└── README.md         this guide
```

## 1. Add your photos

Put your photos in the `images` folder with exactly these names:

| File | Used for |
|---|---|
| `hero.jpg` | Large top background (landscape, about 2400 × 1500) |
| `about.jpg` | About section (portrait, about 1200 × 1500) |
| `chocolate.jpg` | Velvet Chocolate Cake |
| `cherry.jpg` | Dark Cherry Cake |
| `vanilla.jpg` | Vanilla Cloud Cake |
| `mochi.jpg` | Mochi Selection Box |
| `strawberry.jpg` | Strawberry Mochi |
| `matcha.jpg` | Matcha Mochi |
| `raspberry.jpg` | Raspberry Tart |
| `caramel.jpg` | Salted Caramel Cup |

Product photos look best in portrait, about 1000 × 1250. Keep each file under about 400 KB.

Names are case sensitive on GitHub: `Cherry.JPG` will **not** work, use `cherry.jpg`.
Until a photo is added, an elegant drawing is shown instead.

## 2. Check before publishing

The products, **prices**, descriptions and About story are samples. Replace them with your real ones.

## 3. Edit products and texts

The site has three languages: **Armenian (main)**, Russian and English.

Open `js/script.js`. At the top you will find:

```js
const instagramUrl = "https://www.instagram.com/mary_.bakery_/";
const currency = "֏";
const products = [ ... ];
```

Each product has its texts in three languages:

```js
name: { hy: "Ելակով մոչի", ru: "Моти с клубникой", en: "Strawberry Mochi" },
```

- Change `hy`, `ru` and `en` between the quotes. `price` is a plain number: `18000`.
- To add a product, copy one whole `{ ... },` block and give it a new `id`.
- A new category also needs a line in `categoryNames`.
- All other website texts are in `translations` (`hy`, `ru`, `en`) in the same file. Edit them there; the Armenian text in `index.html` is replaced by it.
- To make another language the main one, change `defaultLanguage`.
- Keep all quotes and commas. If the menu disappears, one is usually missing.

The order message is written in the language the customer is using.

## 4. Test on your computer

Unzip the folder and double-click `index.html`.

## 5. Publish with GitHub Pages

1. Create a free account at https://github.com and sign in.
2. Click **+** (top right) → **New repository**.
3. Name it `mary-bakery`, choose **Public**, click **Create repository**.
4. Click **uploading an existing file**.
5. Open the unzipped `mary-bakery` folder. Select everything **inside** it (`index.html`, `css`, `js`, `images`, `README.md`) and drag it into the page. Use a computer, so the folders upload correctly.
6. Click **Commit changes**.
7. Go to **Settings** → **Pages**.
8. Under **Source** choose **Deploy from a branch**. Choose branch **main**, folder **/ (root)**, then **Save**.
9. Wait a few minutes and refresh. Your address will be:
   `https://YOUR-USERNAME.github.io/mary-bakery/`

To change something later: upload the changed file to the same place (**Add file** → **Upload files**) and commit.

## How ordering works

**Order via Instagram** copies the order, opens your Instagram profile and shows instructions.
The customer must tap **Message**, paste and send. Instagram does not allow a website to send the message for them.
Always check the prices in a received order, because a customer can edit the text before sending.
