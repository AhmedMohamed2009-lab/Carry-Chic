/* ==========================================================================
   Carry Chic — storefront logic
   Everything the shop needs runs from this one file. Edit CONFIG first.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIG — the only place you need to edit
   -------------------------------------------------------------------------- */
const CONFIG = {
  // WhatsApp number that receives orders. Digits only, with country code.
  // Egypt example: "201001234567". Leave "" and the site will say ordering
  // is not switched on yet instead of pretending to send.
  whatsapp: "201224826752",

  // Shop email. Used as the fallback for the contact form and newsletter.
  email: "ahmedmoshah2009@gmail.com",

  // Public profiles. Leave "" to hide the link instead of pointing at a dead page.
  instagram: "https://www.instagram.com/_carry_chic/",
  founderInstagram: "",

  // Optional form endpoint (Formspree, Netlify Forms, Getform...).
  // Example: "https://formspree.io/f/abcdwxyz". When empty, the contact form
  // and newsletter hand off to WhatsApp or email instead of faking success.
  formEndpoint: "",

  // Prices in PRODUCTS are the numbers you set. The shop shows them in EGP.
  // rate multiplies each base price, so 120 -> 120 x 50 = EGP 6,000.
  currency: { code: "EGP", rate: 50 },

  // Delivery charge in EGP. freeOver: 0 turns free delivery off.
  shipping: { flat: 75, freeOver: 3000 },
};

/* --------------------------------------------------------------------------
   2. Catalogue — one entry per real bag. Prices are base numbers, not EGP.
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: "crystal-mini",
    name: "Crystal Top-Handle Mini",
    material: "Crystal",
    tags: ["crystal"],
    basePrice: 120,
    images: [
      {
        src: "images/bag-crystal.webp",
        w: 612,
        h: 765,
        alt: "Clear crystal-bead mini bag with a silver chain strap, held above a city skyline",
      },
    ],
    short: "Frosted crystal beads, an arched top handle and a fine silver chain.",
    description:
      "Threaded from clear crystal beads that catch the light, this is the one for evenings. An arched top handle sits above a fine silver chain, so it can be carried by hand or worn across the body. A compact size that holds the essentials and nothing you do not need.",
    details: [
      "Body threaded by hand from clear crystal beads",
      "Arched top handle with a detachable silver-tone chain",
      "Silver-tone rings at the sides",
      "Compact evening size",
    ],
  },
  {
    id: "pearl-ivory",
    name: "Ivory Pearl Box Bag",
    material: "Pearl",
    tags: ["pearl"],
    basePrice: 145,
    images: [
      {
        src: "images/bag-pearl-ivory.webp",
        w: 900,
        h: 1125,
        alt: "Ivory pearl-bead box bag with a beaded top handle, held up against the sky",
      },
    ],
    short: "Ivory pearl beads, a structured box body and a matching beaded handle.",
    description:
      "An ivory pearl-bead body with clean, structured lines and a top handle threaded from the same beads. Quiet enough for the daytime, bright enough for a wedding. It keeps its shape when you set it down, which is more than most evening bags manage.",
    details: [
      "Body and handle both threaded by hand from ivory pearl beads",
      "Structured box silhouette that holds its shape",
      "Top handle for carrying by hand",
      "Light enough to hold all evening",
    ],
  },
  {
    id: "pearl-champagne",
    name: "Champagne Pearl Clutch",
    material: "Pearl",
    tags: ["pearl"],
    basePrice: 130,
    images: [
      {
        src: "images/bag-pearl-champagne.webp",
        w: 900,
        h: 1125,
        alt: "Champagne pearl-bead clutch with a beaded strap, resting on grey satin",
      },
    ],
    short: "Champagne pearl beads on a slim body, with a beaded shoulder strap.",
    description:
      "Champagne pearl beads on a slim, structured body, with a strap threaded from the same beads. It reads as satin from across the room and as handwork up close. The shade sits between gold and cream, so it goes with almost everything already in the wardrobe.",
    details: [
      "Threaded by hand from champagne pearl beads",
      "Slim rectangular body",
      "Beaded shoulder strap, long enough to wear over the shoulder",
      "Warm neutral shade that works with gold and silver jewellery",
    ],
  },
  {
    id: "pearl-ring",
    name: "Pearl Ring Pouch",
    material: "Pearl",
    tags: ["pearl"],
    basePrice: 110,
    images: [
      {
        src: "images/bag-pearl-ring.webp",
        w: 900,
        h: 1125,
        alt: "Ivory pearl-bead pouch bag gathered by two silver rings, held in one hand",
      },
    ],
    short: "A soft pearl pouch gathered by two silver rings, with a short beaded strap.",
    description:
      "A softer shape than the box bags: ivory pearls gathered into a pouch and hung from two silver rings. The short beaded strap sits neatly in the hand or on the wrist. The easiest of the pearl pieces to wear on an ordinary day.",
    details: [
      "Ivory pearl beads threaded by hand",
      "Two silver-tone ring handles",
      "Soft pouch body with a short beaded strap",
      "Holds a phone, cardholder and keys",
    ],
  },
  {
    id: "onyx",
    name: "Onyx Bead Bag",
    material: "Onyx",
    tags: ["onyx"],
    basePrice: 160,
    images: [
      {
        src: "images/bag-onyx.webp",
        w: 900,
        h: 1125,
        alt: "Glossy black bead bag with a rigid top handle and a long beaded strap, on a cafe table",
      },
      {
        src: "images/bag-onyx-alt.webp",
        w: 900,
        h: 1125,
        alt: "The same black bead bag with its long beaded strap laid out, photographed against greenery",
      },
    ],
    short: "Glossy black beads, a rigid top handle and a long beaded shoulder strap.",
    description:
      "Glossy black beads on a rigid top handle, with a long strap threaded from the same beads. It carries from a coffee to the evening without changing anything else about what you are wearing. The black reads as polished rather than heavy.",
    details: [
      "Glossy black beads threaded by hand",
      "Rigid top handle plus a long beaded shoulder strap",
      "Structured body that stands on its own",
      "The strap can be worn on the shoulder or across the body",
    ],
  },
];

const STORE = {
  cart: "cc.cart.v1",
  wish: "cc.wishlist.v1",
  lastOrder: "cc.lastOrder.v1",
};

/* --------------------------------------------------------------------------
   3. Small helpers
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* private mode, or a browser that blocks storage: the page still works */
  }
}

/* Amounts already in the shop currency (delivery, totals) */
function fmt(amount) {
  return CONFIG.currency.code + " " + Math.round(amount).toLocaleString("en-US");
}

/* Amounts stored on a product as a base number */
function money(basePrice) {
  return fmt(basePrice * CONFIG.currency.rate);
}

function productById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function waLink(text) {
  if (!CONFIG.whatsapp) return "";
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
}

function mailLink(subject, body) {
  if (!CONFIG.email) return "";
  return (
    "mailto:" +
    CONFIG.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}

let toastTimer;
function toast(message) {
  let el = $("#toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.innerHTML = '<svg aria-hidden="true"><use href="#i-check"></use></svg><span>' + escapeHtml(message) + "</span>";
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 3600);
}

/* Focus trap + scroll lock, shared by the drawers and the checkout modal */
const openLayers = [];

function lockScroll() {
  document.body.classList.add("is-locked");
}
function unlockScroll() {
  if (openLayers.length === 0) document.body.classList.remove("is-locked");
}

function openLayer(el, focusTarget) {
  const opener = document.activeElement;
  el.classList.add("is-open");
  el.removeAttribute("aria-hidden");
  openLayers.push({ el, opener });
  lockScroll();
  const target = focusTarget || el.querySelector(FOCUSABLE);
  if (target) setTimeout(() => target.focus(), 60);
  const scrim = $("#scrim");
  if (scrim && el.dataset.layer !== "modal") scrim.classList.add("is-open");
}

function closeLayer(el) {
  const index = openLayers.findIndex((l) => l.el === el);
  const entry = index > -1 ? openLayers.splice(index, 1)[0] : null;
  el.classList.remove("is-open");
  el.setAttribute("aria-hidden", "true");
  unlockScroll();
  if (openLayers.length === 0) {
    const scrim = $("#scrim");
    if (scrim) scrim.classList.remove("is-open");
  }
  if (entry && entry.opener && typeof entry.opener.focus === "function") {
    entry.opener.focus();
  }
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

document.addEventListener("keydown", (e) => {
  if (openLayers.length === 0) return;
  const top = openLayers[openLayers.length - 1].el;
  if (e.key === "Escape") {
    e.preventDefault();
    closeLayer(top);
    return;
  }
  if (e.key !== "Tab") return;
  const items = $$(FOCUSABLE, top).filter((el) => el.offsetParent !== null);
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* --------------------------------------------------------------------------
   4. Cart + wishlist state
   -------------------------------------------------------------------------- */
let cart = readStore(STORE.cart, []).filter((line) => productById(line.id));
let wishlist = readStore(STORE.wish, []).filter((id) => productById(id));

function cartCount() {
  return cart.reduce((sum, line) => sum + line.qty, 0);
}

function cartLines() {
  return cart.map((line) => {
    const product = productById(line.id);
    return {
      id: line.id,
      qty: line.qty,
      product,
      name: product.name,
      unit: product.basePrice * CONFIG.currency.rate,
      image: product.images[0].src,
      total: product.basePrice * CONFIG.currency.rate * line.qty,
    };
  });
}

function totals() {
  const subtotal = cartLines().reduce((sum, line) => sum + line.total, 0);
  const freeOver = CONFIG.shipping.freeOver;
  const shipping = subtotal === 0 ? 0 : freeOver > 0 && subtotal >= freeOver ? 0 : CONFIG.shipping.flat;
  return { subtotal, shipping, total: subtotal + shipping, freeOver };
}

function addToCart(id, qty = 1) {
  const product = productById(id);
  if (!product) return;
  const line = cart.find((l) => l.id === id);
  if (line) line.qty += qty;
  else cart.push({ id, qty });
  writeStore(STORE.cart, cart);
  renderCart();
  toast(product.name + " added to your bag");
  openDrawer("cart");
}

function setQty(id, qty) {
  const line = cart.find((l) => l.id === id);
  if (!line) return;
  line.qty = qty;
  if (line.qty <= 0) cart = cart.filter((l) => l.id !== id);
  writeStore(STORE.cart, cart);
  renderCart();
}

function removeLine(id) {
  const product = productById(id);
  cart = cart.filter((l) => l.id !== id);
  writeStore(STORE.cart, cart);
  renderCart();
  if (product) toast(product.name + " removed from your bag");
}

function toggleWish(id) {
  const product = productById(id);
  if (!product) return;
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((w) => w !== id);
    toast(product.name + " removed from your wishlist");
  } else {
    wishlist.push(id);
    toast(product.name + " saved to your wishlist");
  }
  writeStore(STORE.wish, wishlist);
  syncWishButtons();
  renderWishlist();
}

/* --------------------------------------------------------------------------
   5. Rendering: badges, cart drawer, wishlist drawer
   -------------------------------------------------------------------------- */
function syncBadges() {
  $$("[data-cart-count]").forEach((el) => {
    const count = cartCount();
    el.textContent = count;
    el.hidden = count === 0;
  });
  $$("[data-wish-count]").forEach((el) => {
    el.textContent = wishlist.length;
    el.hidden = wishlist.length === 0;
  });
}

function syncWishButtons() {
  $$("[data-wish]").forEach((btn) => {
    const on = wishlist.includes(btn.dataset.wish);
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    const icon = btn.querySelector("use");
    if (icon) icon.setAttribute("href", on ? "#i-heart-solid" : "#i-heart");
    const label = btn.querySelector("[data-wish-label]");
    if (label) label.textContent = on ? "Saved to wishlist" : "Save to wishlist";
    if (!label) {
      btn.setAttribute(
        "aria-label",
        (on ? "Remove " : "Save ") + (productById(btn.dataset.wish)?.name || "item") + (on ? " from wishlist" : " to wishlist")
      );
    }
  });
}

function renderCart() {
  const body = $("#cart-body");
  const foot = $("#cart-foot");
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML =
      '<div class="empty"><svg aria-hidden="true"><use href="#i-bag"></use></svg>' +
      "<h3>Your bag is empty</h3><p>Hand-beaded pieces, made one at a time. Have a look at the collection.</p>" +
      '<a class="btn btn--outline" href="index.html#collection">See the collection</a></div>';
    if (foot) foot.hidden = true;
    syncBadges();
    return;
  }

  body.innerHTML = cartLines()
    .map(
      (line) =>
        '<article class="cart-item">' +
        '<img src="' + line.image + '" alt="' + escapeHtml(line.product.name) + '" width="74" height="92">' +
        "<div>" +
        '<div class="cart-item__top"><h3>' + escapeHtml(line.name) + "</h3></div>" +
        '<p class="cart-item__price">' + money(line.product.basePrice) + "</p>" +
        '<div class="cart-item__row">' +
        '<div class="qty">' +
        '<button type="button" data-qty="' + line.id + '" data-delta="-1" aria-label="Decrease quantity of ' + escapeHtml(line.name) + '"><svg aria-hidden="true"><use href="#i-minus"></use></svg></button>' +
        '<span aria-live="polite">' + line.qty + "</span>" +
        '<button type="button" data-qty="' + line.id + '" data-delta="1" aria-label="Increase quantity of ' + escapeHtml(line.name) + '"><svg aria-hidden="true"><use href="#i-plus"></use></svg></button>' +
        "</div>" +
        '<button type="button" class="remove-btn" data-remove="' + line.id + '"><svg aria-hidden="true"><use href="#i-trash"></use></svg> Remove</button>' +
        "</div></div></article>"
    )
    .join("");

  const t = totals();
  if (foot) {
    foot.hidden = false;
    const progress = $("#ship-progress");
    const bar = $("#ship-bar");
    if (progress && bar) {
      if (t.freeOver > 0) {
        progress.hidden = false;
        const pct = Math.min(100, Math.round((t.subtotal / t.freeOver) * 100));
        bar.style.width = pct + "%";
        progress.querySelector("span").innerHTML =
          t.subtotal >= t.freeOver
            ? "Delivery is on us for this order."
            : "Add <strong>" + fmt(t.freeOver - t.subtotal) + "</strong> for free delivery.";
      } else {
        progress.hidden = true;
      }
    }
    $("#cart-subtotal").textContent = fmt(t.subtotal);
    $("#cart-shipping").textContent = t.shipping === 0 ? "Free" : fmt(t.shipping);
    $("#cart-total").textContent = fmt(t.total);
  }
  syncBadges();
}

function renderWishlist() {
  const body = $("#wish-body");
  if (!body) return;
  if (wishlist.length === 0) {
    body.innerHTML =
      '<div class="empty"><svg aria-hidden="true"><use href="#i-heart"></use></svg>' +
      "<h3>No saved pieces yet</h3><p>Tap the heart on any bag to keep it here while you decide.</p>" +
      '<a class="btn btn--outline" href="index.html#collection">Browse the collection</a></div>';
    syncBadges();
    return;
  }
  body.innerHTML = wishlist
    .map((id) => productById(id))
    .filter(Boolean)
    .map(
      (p) =>
        '<article class="wish-item">' +
        '<img src="' + p.images[0].src + '" alt="' + escapeHtml(p.images[0].alt) + '" width="74" height="92">' +
        "<div><h3>" + escapeHtml(p.name) + "</h3>" +
        '<p class="cart-item__price">' + money(p.basePrice) + "</p>" +
        '<div class="wish-actions">' +
        '<button type="button" class="btn btn--primary" data-add="' + p.id + '">Add to bag</button>' +
        '<button type="button" class="remove-btn" data-wish="' + p.id + '" data-wish-remove="1">Remove</button>' +
        "</div></div></article>"
    )
    .join("");
  syncBadges();
}

function openDrawer(which) {
  const drawer = which === "cart" ? $("#cart-drawer") : $("#wish-drawer");
  if (!drawer) return;
  if (which === "cart") renderCart();
  else renderWishlist();
  openLayer(drawer);
}

function closeDrawer(which) {
  const drawer = which === "cart" ? $("#cart-drawer") : $("#wish-drawer");
  if (drawer) closeLayer(drawer);
}

/* --------------------------------------------------------------------------
   6. Checkout — gather details, hand off to WhatsApp, never fake a success
   -------------------------------------------------------------------------- */
function buildOrderText(details) {
  const t = totals();
  const items = cartLines()
    .map((l) => "• " + l.qty + " × " + l.name + " — " + fmt(l.total))
    .join("\n");
  const rows = [
    "Carry Chic — new order",
    "",
    "Name: " + details.name,
    "Phone: " + details.phone,
    "City: " + details.city,
    "Address: " + details.address,
    "Payment: " + details.payment,
    "",
    "Items:",
    items,
    "",
    "Subtotal: " + fmt(t.subtotal),
    "Delivery: " + (t.shipping === 0 ? "free" : fmt(t.shipping)),
    "Total: " + fmt(t.total),
  ];
  if (details.notes) rows.push("", "Notes: " + details.notes);
  return rows.join("\n");
}

function openCheckout() {
  if (cart.length === 0) return;
  renderCheckoutSummary();
  const modal = $("#checkout-modal");
  const panel = $("#checkout-panel");
  const state = $("#checkout-state");
  if (panel) panel.hidden = false;
  if (state) {
    state.hidden = true;
    state.innerHTML = "";
  }
  openLayer(modal, $("#checkout-form input"));
}

function renderCheckoutSummary() {
  const box = $("#checkout-summary");
  if (!box) return;
  const t = totals();
  box.innerHTML =
    '<h3>Your order</h3>' +
    cartLines()
      .map(
        (l) =>
          '<div class="order-line"><span>' + l.qty + " × " + escapeHtml(l.name) + "</span><b>" + fmt(l.total) + "</b></div>"
      )
      .join("") +
    '<div class="order-line"><span>Delivery</span><b>' + (t.shipping === 0 ? "Free" : fmt(t.shipping)) + "</b></div>" +
    '<div class="order-line order-line--total"><span>Total</span><b>' + fmt(t.total) + "</b></div>";
}

function submitCheckout(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const details = {
    name: form.elements.name.value.trim(),
    phone: form.elements.phone.value.trim(),
    city: form.elements.city.value.trim(),
    address: form.elements.address.value.trim(),
    payment: form.querySelector('input[name="payment"]:checked')?.value || "Cash on delivery",
    notes: form.elements.notes.value.trim(),
  };

  const text = buildOrderText(details);
  const link = waLink(text);
  writeStore(STORE.lastOrder, { text, at: Date.now() });

  const panel = $("#checkout-panel");
  const state = $("#checkout-state");
  if (panel) panel.hidden = true;
  if (!state) return;
  state.hidden = false;

  if (!link) {
    state.innerHTML =
      '<div class="modal__state">' +
      '<div class="tick"><svg aria-hidden="true"><use href="#i-info"></use></svg></div>' +
      "<h3>Ordering is not switched on yet</h3>" +
      "<p>The shop's WhatsApp number still has to be added, so this order cannot be sent from the site. Your bag is saved.</p>" +
      '<div class="order-recap"><pre style="margin:0;white-space:pre-wrap;font:inherit">' + escapeHtml(text) + "</pre></div>" +
      '<div class="modal__actions">' +
      '<button type="button" class="btn btn--outline" data-copy="1">Copy order details</button>' +
      (CONFIG.instagram
        ? '<a class="btn btn--primary" href="' + CONFIG.instagram + '" target="_blank" rel="noopener">Message us on Instagram</a>'
        : "") +
      '<button type="button" class="btn btn--outline" data-close-checkout="1">Back to my bag</button>' +
      "</div></div>";
    return;
  }

  state.innerHTML =
    '<div class="modal__state">' +
    '<div class="tick"><svg aria-hidden="true"><use href="#i-wa"></use></svg></div>' +
    "<h3>Your order is ready</h3>" +
    "<p>Tap below and WhatsApp opens with the whole order written out. Press send there and we will confirm your order and delivery in the chat.</p>" +
    '<div class="order-recap"><pre style="margin:0;white-space:pre-wrap;font:inherit">' + escapeHtml(text) + "</pre></div>" +
    '<div class="modal__actions">' +
    '<a class="btn btn--wa btn--block" id="send-order" href="' + link + '" target="_blank" rel="noopener">' +
    '<svg aria-hidden="true"><use href="#i-wa"></use></svg> Send order on WhatsApp</a>' +
    '<button type="button" class="btn btn--outline" data-copy="1">Copy order details</button>' +
    '<button type="button" class="btn btn--outline" data-close-checkout="1">Keep shopping</button>' +
    "</div></div>";

  const send = $("#send-order");
  if (send) {
    send.addEventListener("click", () => {
      cart = [];
      writeStore(STORE.cart, cart);
      renderCart();
      state.innerHTML =
        '<div class="modal__state">' +
        '<div class="tick"><svg aria-hidden="true"><use href="#i-check"></use></svg></div>' +
        "<h3>Sent to WhatsApp</h3>" +
        "<p>Your order is in the chat. If WhatsApp did not open, use the button below and it will try again.</p>" +
        '<div class="modal__actions">' +
        '<a class="btn btn--wa btn--block" href="' + link + '" target="_blank" rel="noopener">' +
        '<svg aria-hidden="true"><use href="#i-wa"></use></svg> Open WhatsApp again</a>' +
        '<button type="button" class="btn btn--outline" data-close-checkout="1">Continue shopping</button>' +
        "</div></div>";
    });
  }
}

function copyText(text) {
  const done = () => toast("Order details copied");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, fallback);
    return;
  }
  fallback();
  function fallback() {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      toast("Could not copy — select the text and copy it manually");
    }
    document.body.removeChild(area);
  }
}

/* --------------------------------------------------------------------------
   7. Contact form + newsletter — real endpoint, or an honest handoff
   -------------------------------------------------------------------------- */
function postForm(data) {
  return fetch(CONFIG.formEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) throw new Error("Form endpoint returned " + res.status);
    return res;
  });
}

function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      topic: form.elements.topic.value,
      message: form.elements.message.value.trim(),
      _subject: "Carry Chic website — " + form.elements.topic.value,
    };
    const note = $("#contact-note");

    if (CONFIG.formEndpoint) {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      postForm(data)
        .then(() => {
          toast("Message sent — we will reply soon");
          form.reset();
        })
        .catch(() => {
          toast("The form could not send. Please use WhatsApp or Instagram.");
          if (note) {
            note.hidden = false;
            note.textContent = "The form endpoint did not accept the message. Try again, or reach us on WhatsApp or Instagram.";
          }
        })
        .finally(() => {
          if (btn) btn.disabled = false;
        });
      return;
    }

    const body =
      "Name: " + data.name + "\nPhone: " + data.phone + "\nEmail: " + data.email + "\nTopic: " + data.topic + "\n\n" + data.message;
    const wa = waLink("Hello Carry Chic,\n\n" + body);
    const mail = mailLink("Carry Chic — " + data.topic, body);
    const link = wa || mail;

    if (!link) {
      toast("Messaging is not set up yet");
      if (note) {
        note.hidden = false;
        note.textContent =
          "The shop's WhatsApp number and email still need to be added, so this form cannot send yet. Nothing has been sent.";
      }
      return;
    }
    window.open(link, "_blank", "noopener");
    if (note) {
      note.hidden = false;
      note.textContent = wa
        ? "Your message is written out in WhatsApp — press send there and we will reply."
        : "Your message is written out in your email app — press send there and we will reply.";
    }
    toast(wa ? "Message ready in WhatsApp" : "Message ready in your email app");
  });
}

function initNewsletter() {
  const form = $("#newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const email = form.elements.email.value.trim();
    const note = $("#newsletter-note");

    if (CONFIG.formEndpoint) {
      postForm({ email, _subject: "Carry Chic newsletter signup" })
        .then(() => {
          toast("You are on the list");
          form.reset();
        })
        .catch(() => toast("Could not sign you up just now. Please try again later."));
      return;
    }

    const mail = mailLink("Carry Chic — newsletter signup", "Please add me to the Carry Chic list: " + email);
    if (!mail) {
      toast("Newsletter is not connected yet");
      if (note) {
        note.hidden = false;
        note.textContent = "The newsletter is not connected yet. Follow @_carry_chic for new pieces in the meantime.";
      }
      return;
    }
    window.open(mail, "_blank", "noopener");
    if (note) {
      note.hidden = false;
      note.textContent = "Your email app is open — press send and we will add you to the list.";
    }
  });
}

/* --------------------------------------------------------------------------
   8. Page chrome: header, mobile nav, filters, prices, config notices
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = $("#header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const toggle = $("#menu-toggle");
  const panel = $("#mobile-nav");
  if (toggle && panel) {
    const setOpen = (open) => {
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", () => setOpen(!panel.classList.contains("is-open")));
    panel.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }
}

function initTabs() {
  const tabs = $$("[data-tab]");
  if (tabs.length === 0) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      $$(".tabpanel").forEach((panel) => panel.classList.toggle("is-active", panel.id === tab.dataset.tab));
    });
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const index = tabs.indexOf(tab);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      next.click();
    });
  });
}

function initFilters() {
  const buttons = $$(".filter");
  const cards = $$("[data-tag]");
  if (buttons.length === 0 || cards.length === 0) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      const filter = btn.dataset.filter;
      let shown = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.tag === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      const empty = $("#grid-empty");
      if (empty) empty.hidden = shown > 0;
    });
  });
}

function initPrices() {
  $$("[data-price]").forEach((el) => {
    const base = parseFloat(el.dataset.price);
    if (!Number.isNaN(base)) el.textContent = money(base);
  });
}

function initConfig() {
  const bar = $("#config-bar");
  if (bar) bar.hidden = Boolean(CONFIG.whatsapp);

  $$('[data-needs="whatsapp"]').forEach((el) => {
    el.hidden = !CONFIG.whatsapp;
  });
  $$('[data-needs="email"]').forEach((el) => {
    el.hidden = !CONFIG.email;
  });
  $$('[data-needs="instagram"]').forEach((el) => {
    el.hidden = !CONFIG.instagram;
  });
  $$('[data-needs="founder"]').forEach((el) => {
    el.hidden = !CONFIG.founderInstagram;
  });

  $$("[data-wa-href]").forEach((el) => {
    const link = waLink(el.dataset.waHref || "Hello Carry Chic, I have a question about a bag.");
    if (link) el.href = link;
  });
  $$("[data-mail-href]").forEach((el) => {
    const mail = mailLink("Carry Chic — hello", "Hello Carry Chic,");
    if (mail) {
      el.href = mail;
      const label = el.querySelector("[data-mail-label]");
      if (label) label.textContent = CONFIG.email;
    }
  });
  $$("[data-ig-href]").forEach((el) => {
    if (CONFIG.instagram) el.href = CONFIG.instagram;
  });
  $$("[data-founder-href]").forEach((el) => {
    if (CONFIG.founderInstagram) el.href = CONFIG.founderInstagram;
  });

  if (!CONFIG.whatsapp) {
    console.warn(
      "Carry Chic: CONFIG.whatsapp is empty in js/main.js, so orders cannot be sent. Add the shop's WhatsApp number (digits only, with country code)."
    );
  }
}

/* --------------------------------------------------------------------------
   9. Product page
   -------------------------------------------------------------------------- */
function cardHtml(p) {
  const on = wishlist.includes(p.id);
  return (
    '<article class="card" data-tag="' + p.tags[0] + '">' +
    '<a class="card__media" href="product.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' +
    '<img src="' + p.images[0].src + '" alt="" width="' + p.images[0].w + '" height="' + p.images[0].h + '" loading="lazy" decoding="async">' +
    '<span class="card__badge">' + p.material + "</span>" +
    "</a>" +
    '<button class="card__wish' + (on ? " is-on" : "") + '" type="button" data-wish="' + p.id + '" aria-pressed="' + on + '" aria-label="Save ' + escapeHtml(p.name) + ' to wishlist">' +
    '<svg aria-hidden="true"><use href="' + (on ? "#i-heart-solid" : "#i-heart") + '"></use></svg></button>' +
    '<div class="card__body">' +
    '<h3 class="card__title"><a href="product.html?id=' + p.id + '">' + escapeHtml(p.name) + "</a></h3>" +
    '<p class="card__desc">' + escapeHtml(p.short) + "</p>" +
    '<p class="card__price">' + money(p.basePrice) + "</p>" +
    '<button class="card__add" type="button" data-add="' + p.id + '">' +
    '<svg aria-hidden="true"><use href="#i-bag"></use></svg> Add to bag</button>' +
    "</div></article>"
  );
}

function initProductPage() {
  if (document.body.dataset.page !== "product") return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product = productById(id);
  const wrap = $("#pdp");

  if (!product) {
    if (wrap) {
      wrap.innerHTML =
        '<div class="nf"><div class="nf__card glass">' +
        '<div class="nf__code">404</div>' +
        "<h1>We could not find that piece</h1>" +
        '<p>The link may be old, or the bag may no longer be in the collection.</p>' +
        '<div class="nf__actions"><a class="btn btn--primary" href="index.html#collection">See the collection</a>' +
        '<a class="btn btn--outline" href="index.html">Back home</a></div></div></div>';
    }
    document.title = "Piece not found — Carry Chic";
    return;
  }

  document.title = product.name + " — Carry Chic";
  const desc = product.short;
  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  setMeta('meta[name="description"]', "content", desc);
  setMeta('meta[property="og:title"]', "content", product.name + " — Carry Chic");
  setMeta('meta[property="og:description"]', "content", desc);
  setMeta('meta[property="og:image"]', "content", absoluteUrl(product.images[0].src));
  setMeta('meta[property="og:url"]', "content", window.location.href);
  setMeta('meta[name="twitter:title"]', "content", product.name + " — Carry Chic");
  setMeta('meta[name="twitter:description"]', "content", desc);
  setMeta('meta[name="twitter:image"]', "content", absoluteUrl(product.images[0].src));
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = window.location.href;

  $("#pdp-title").textContent = product.name;
  $("#pdp-material").textContent = product.material + " beads";
  $("#pdp-price").textContent = money(product.basePrice);
  $("#pdp-lead").textContent = product.description;
  $("#pdp-desc").textContent = product.description;
  $("#pdp-details").innerHTML = product.details.map((d) => "<li>" + escapeHtml(d) + "</li>").join("");
  $("#pdp-crumb").textContent = product.name;

  const main = $("#pdp-main-img");
  main.src = product.images[0].src;
  main.alt = product.images[0].alt;
  main.width = product.images[0].w;
  main.height = product.images[0].h;

  const thumbs = $("#pdp-thumbs");
  if (product.images.length > 1) {
    thumbs.innerHTML = product.images
      .map(
        (img, i) =>
          '<button class="pdp__thumb' + (i === 0 ? " is-active" : "") + '" type="button" data-thumb="' + i + '" aria-label="View photo ' + (i + 1) + '">' +
          '<img src="' + img.src + '" alt="" width="' + img.w + '" height="' + img.h + '" loading="lazy"></button>'
      )
      .join("");
    thumbs.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-thumb]");
      if (!btn) return;
      const img = product.images[Number(btn.dataset.thumb)];
      main.src = img.src;
      main.alt = img.alt;
      $$(".pdp__thumb", thumbs).forEach((t) => t.classList.toggle("is-active", t === btn));
    });
  } else {
    thumbs.hidden = true;
  }

  const wishBtn = $("#pdp-wish");
  if (wishBtn) wishBtn.dataset.wish = product.id;

  let qty = 1;
  const qtyEl = $("#pdp-qty");
  const paintQty = () => {
    if (qtyEl) qtyEl.textContent = qty;
  };
  $$("[data-pdp-qty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      qty = Math.max(1, qty + Number(btn.dataset.pdpQty));
      paintQty();
    });
  });
  const addBtn = $("#pdp-add");
  if (addBtn) {
    addBtn.addEventListener("click", () => addToCart(product.id, qty));
  }

  const related = $("#related-grid");
  if (related) {
    related.innerHTML = PRODUCTS.filter((p) => p.id !== product.id)
      .slice(0, 3)
      .map(cardHtml)
      .join("");
  }

  injectProductSchema(product);
  syncWishButtons();
}

function absoluteUrl(path) {
  if (/^https?:/.test(path)) return path;
  return new URL(path, window.location.href).href;
}

function injectProductSchema(product) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [absoluteUrl(product.images[0].src)],
    brand: { "@type": "Brand", name: "Carry Chic" },
    material: product.material,
    offers: {
      "@type": "Offer",
      priceCurrency: CONFIG.currency.code,
      price: Math.round(product.basePrice * CONFIG.currency.rate),
      availability: "https://schema.org/InStock",
      url: window.location.href,
    },
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

/* --------------------------------------------------------------------------
   10. Boot
   -------------------------------------------------------------------------- */
function initGlobalClicks() {
  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      event.preventDefault();
      addToCart(add.dataset.add, Number(add.dataset.addQty) || 1);
      return;
    }

    const wish = event.target.closest("[data-wish]");
    if (wish) {
      event.preventDefault();
      toggleWish(wish.dataset.wish);
      return;
    }

    const qtyBtn = event.target.closest("[data-qty]");
    if (qtyBtn) {
      const line = cart.find((l) => l.id === qtyBtn.dataset.qty);
      if (line) setQty(line.id, line.qty + Number(qtyBtn.dataset.delta));
      return;
    }

    const remove = event.target.closest("[data-remove]");
    if (remove) {
      removeLine(remove.dataset.remove);
      return;
    }

    const openCartBtn = event.target.closest('[data-open="cart"]');
    if (openCartBtn) {
      event.preventDefault();
      openDrawer("cart");
      return;
    }

    const openWishBtn = event.target.closest('[data-open="wish"]');
    if (openWishBtn) {
      event.preventDefault();
      openDrawer("wish");
      return;
    }

    const closeBtn = event.target.closest("[data-close]");
    if (closeBtn) {
      event.preventDefault();
      closeLayer(closeBtn.closest(".drawer, .modal"));
      return;
    }

    const checkoutBtn = event.target.closest("[data-checkout]");
    if (checkoutBtn) {
      event.preventDefault();
      closeLayer($("#cart-drawer"));
      openCheckout();
      return;
    }

    if (event.target.closest("[data-close-checkout]")) {
      closeLayer($("#checkout-modal"));
      return;
    }

    if (event.target.closest("[data-copy]")) {
      const stored = readStore(STORE.lastOrder, null);
      if (stored && stored.text) copyText(stored.text);
      return;
    }
  });

  const scrim = $("#scrim");
  if (scrim) {
    scrim.addEventListener("click", () => {
      const top = openLayers[openLayers.length - 1];
      if (top) closeLayer(top.el);
    });
  }

  const modal = $("#checkout-modal");
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeLayer(modal);
    });
  }

  const form = $("#checkout-form");
  if (form) form.addEventListener("submit", submitCheckout);
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initConfig();
  initPrices();
  initFilters();
  initTabs();
  initGlobalClicks();
  initContactForm();
  initNewsletter();
  initProductPage();
  renderCart();
  renderWishlist();
  syncWishButtons();
  syncBadges();
});
