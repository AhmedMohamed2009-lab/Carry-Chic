# Carry Chic

A small, static boutique site for hand-beaded bags. No build step, no framework, no
dependencies beyond the Google fonts. Open `index.html` and it runs.

---

## 1. Before you show it to anyone: set your details

Everything you need to edit lives at the top of **`js/main.js`**, in the `CONFIG` block.
Nothing else needs touching.

```js
const CONFIG = {
  whatsapp: "",          // <- your number, digits only, with country code
  email: "",             // <- your shop email
  instagram: "https://www.instagram.com/_carry_chic/",
  founderInstagram: "",
  formEndpoint: "",
  currency: { code: "EGP", rate: 50 },
  shipping: { flat: 75, freeOver: 3000 },
};
```

| Setting | What it does | What happens while it is empty |
| --- | --- | --- |
| `whatsapp` | Where orders are sent. Digits only, with country code. An Egyptian number looks like `201001234567` (drop the leading 0). | Ordering stays switched off. The checkout says so plainly instead of pretending to send, and a small setup bar appears at the top of the page. |
| `email` | Shop email, used by the contact form and newsletter fallback. | Those items are hidden, and the forms fall back to WhatsApp. |
| `instagram` | Your profile link. | Instagram links are hidden. |
| `founderInstagram` | Farah's profile. Left empty on purpose: the old link pointed at a profile that does not exist. Add the real handle and the item appears. | Hidden. |
| `formEndpoint` | Optional. A Formspree / Netlify Forms / Getform URL. | The contact form and newsletter hand the message to WhatsApp or email instead of faking a success message. |
| `currency.rate` | Multiplies every base price. `120 × 50 = EGP 6,000`. | — |
| `shipping` | Delivery charge in EGP, and the order value that makes delivery free. Set `freeOver: 0` to switch free delivery off. | — |

**Set `whatsapp` first.** Until it is set, nobody can place an order.

### Prices

The numbers in `PRODUCTS` (`basePrice`) are the numbers you originally had: 120, 145, 130,
110, 160. The shop multiplies them by `currency.rate` (50) and shows EGP:

| Piece | Base | Shown as |
| --- | --- | --- |
| Crystal Top-Handle Mini | 120 | EGP 6,000 |
| Ivory Pearl Box Bag | 145 | EGP 7,250 |
| Champagne Pearl Clutch | 130 | EGP 6,500 |
| Pearl Ring Pouch | 110 | EGP 5,500 |
| Onyx Bead Bag | 160 | EGP 8,000 |

Those are placeholder conversions. Set your real prices: either change `rate`, or replace
`basePrice` with the exact number you want and set `rate: 1`.

---

## 2. How ordering works

1. Customer adds pieces to the bag.
2. Checkout asks for name, phone, city, address, notes and payment (cash on delivery or InstaPay).
3. The site writes the whole order out and opens WhatsApp with it prefilled.
4. The customer presses send. **Only then** is the bag emptied.
5. You reply in the chat to confirm the piece, the delivery cost and the timing.

Nothing is charged on the site, and the site never claims an order was received. If you set
`formEndpoint`, the contact form and newsletter post there; otherwise they open WhatsApp or
the customer's email app with the message written out.

---

## 3. Files

```
index.html          Home page
product.html        One template for every piece: product.html?id=onyx
404.html            Not-found page
css/style.css       All styling
js/main.js          CONFIG, product list, cart, wishlist, checkout, forms
images/             WebP photos, share image, favicon, logo mark
robots.txt          Crawler rules
sitemap.xml         Page list for Google
favicon.ico         Tab icon
```

Product ids: `crystal-mini`, `pearl-ivory`, `pearl-champagne`, `pearl-ring`, `onyx`.

To add a piece: add an entry to `PRODUCTS` in `js/main.js`, drop its photo in `images/`,
add a card to the collection grid in `index.html`, and add the URL to `sitemap.xml`.

---

## 4. Publishing

The site is plain files, so GitHub Pages works as is: push the folder, then Settings → Pages →
deploy from the `main` branch root. Every page is relative, so it also works opened straight
from disk or hosted anywhere else.

If you move to your own domain, update the `https://ahmedmohamed2009-lab.github.io/Carry-Chic/`
URLs in the `<head>` of `index.html` and `product.html`, plus `robots.txt` and `sitemap.xml`.

---

## 5. Notes

- Photos are the real ones. The AI still-life images and the invented leather/floral product
  copy are gone.
- Photos 5 and 6 in the old upload were the same black bag shot twice, so they are one product
  with a two-photo gallery.
- Reviews and star ratings were removed rather than filled with made-up names. The section can
  come back when there are real reviews.
- Prices, the delivery charge and the free-delivery threshold are the only commercial numbers
  on the site. Confirm them before launch.

---

## 6. When you copy this into the repo

Delete the files this version replaces, or GitHub Pages will keep serving them:

```
carrychic.html (replaced by a redirect to index.html)
product2.html product3.html product4.html product5.html product6.html
product.css product2.css product3.css product4.css
product.js
images/Bag1.png images/Bag2.jpg … images/Bag6.jpg
images/wallpaper1.jpg images/wallpaper2.jpg images/333.jpg
```

The new images are the WebP files with descriptive names. Keep `images/logo.png` only if you
want the full wordmark anywhere; the header now uses `images/mark.png`.
