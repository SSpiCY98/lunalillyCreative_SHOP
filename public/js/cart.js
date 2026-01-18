// ===== CONFIG =====
const INSTAGRAM_USERNAME = "_lunalilly_creative_"; 
const SHOP_EMAIL = "lunalillycreative@gmail.com"; 

// ===== STORAGE =====
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

// ===== BADGE =====
function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (!badge) return;

  let total = 0;
  Object.values(getCart()).forEach(i => total += i.qty);

  badge.textContent = total;
  badge.style.display = total > 0 ? "flex" : "none";
}

// ===== ICON ANIMATION =====
function animateCartIcon() {
  const icon = document.querySelector(".cart-icon");
  if (!icon) return;

  icon.classList.add("cart-bounce");
  setTimeout(() => icon.classList.remove("cart-bounce"), 300);
}

// ===== ADD TO CART 
function addToCart(name, price) {
  const cart = getCart();

  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = {
      name: name,
      price: price,
      qty: 1
    };
  }

  saveCart(cart);
  animateCartIcon();
}

// ===== CHANGE / REMOVE =====
function changeQty(name, delta) {
  const cart = getCart();
  if (!cart[name]) return;

  cart[name].qty += delta;
  if (cart[name].qty <= 0) delete cart[name];

  saveCart(cart);
  renderCart();
}

function removeItem(name) {
  const cart = getCart();
  delete cart[name];
  saveCart(cart);
  renderCart();
}

// ===== ORDER MESSAGE =====
function generateOrderText() {
  const cart = getCart();
  let text = [];
  let total = 0;

  Object.values(cart).forEach(item => {
    const sub = item.price * item.qty;
    total += sub;
    text.push(`• ${item.name} x${item.qty} — €${sub.toFixed(2)}`);
  });

  return `Ciao LunaLilly ✨
vorrei ordinare i seguenti sticker:

${text.join("\n")}

Totale indicativo: €${total.toFixed(2)}

Grazie!`;
}

// ===== SEND =====
/*function sendInstagramDM() {
  const msg = encodeURIComponent(generateOrderText());
  const url = `https://ig.me/m/${INSTAGRAM_USERNAME}?text=${msg}`;
  window.open(url, "_blank");
}   */

/*  function sendInstagramDM() {
  const orderText = generateOrderText(); // testo identico alla mail

  // Copia negli appunti
  navigator.clipboard.writeText(orderText).then(() => {
    // Mostra messaggio sotto il pulsante
    const infoBoxId = "instagramInfoBox";
    let infoBox = document.getElementById(infoBoxId);

    if (!infoBox) {
      infoBox = document.createElement("p");
      infoBox.id = infoBoxId;
      infoBox.style.marginTop = "10px";
      infoBox.style.fontSize = "0.9rem";
      infoBox.style.color = "#8b004e";
      infoBox.style.opacity = "1";
      infoBox.style.transition = "opacity 1s ease";
      document.querySelector(".cart-actions").appendChild(infoBox);
    }

    infoBox.textContent = "Per policy di Instagram, il testo con il tuo ordine e tutti gli item è stato copiato negli appunti. Apri Instagram, vai nei miei messaggi e clicca 'incolla' dal tuo dispositivo per inviarlo.";
    infoBox.style.opacity = "1";

    // Fade-out dopo 5 secondi
    setTimeout(() => {
      infoBox.style.opacity = "0";
      // opzionale: rimuovi completamente dopo la transizione
      setTimeout(() => infoBox.remove(), 1000);
    }, 5000);

    // Apri link DM Instagram con testo precompilato
    const msgEncoded = encodeURIComponent(orderText);
    const url = `https://ig.me/m/${INSTAGRAM_USERNAME}?text=${msgEncoded}`;
    window.open(url, "_blank");

  }).catch(err => {
    alert("Non è stato possibile copiare il testo negli appunti. Usa copia manuale.");

    // Apri comunque il DM
    const msgEncoded = encodeURIComponent(orderText);
    const url = `https://ig.me/m/${INSTAGRAM_USERNAME}?text=${msgEncoded}`;
    window.open(url, "_blank");
  });
}  */

/* function sendInstagramDM() {
  const orderText = generateOrderText();

  // Copia negli appunti
  navigator.clipboard.writeText(orderText).catch(() => {
    // fallback silenzioso: niente alert
  });

  // Apri link DM Instagram con testo precompilato
  const msgEncoded = encodeURIComponent(orderText);
  const url = `https://ig.me/m/${INSTAGRAM_USERNAME}?text=${msgEncoded}`;
  window.open(url, "_blank");
} */

function sendInstagramDM() {
  const orderText = generateOrderText();

  // copia negli appunti (best practice obbligata)
  try {
    navigator.clipboard.writeText(orderText);
  } catch (e) {}

  const igWeb = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
  const igApp = `instagram://user?username=${INSTAGRAM_USERNAME}`;

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    // tenta apertura app
    window.location.href = igApp;

    // fallback a web dopo 1 secondo
    setTimeout(() => {
      window.location.href = igWeb;
    }, 1000);
  } else {
    // desktop
    window.open(igWeb, "_blank");
  }
}




function sendMail() {
  const subject = "Ordine stickers LunaLilly";
  const body = generateOrderText();

  // copia sempre negli appunti
  try {
    navigator.clipboard.writeText(
      `Oggetto: ${subject}\n\n${body}`
    );
  } catch (e) {}

  const mailtoLink =
    `mailto:${SHOP_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  // tenta apertura client di sistema
  window.location.href = mailtoLink;

  // fallback per utenti senza client mail (PC tipico)
  setTimeout(() => {
    const gmailWeb =
      `https://mail.google.com/mail/?view=cm` +
      `&to=${SHOP_EMAIL}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailWeb, "_blank");
  }, 1200);
}


// ===== RENDER CART =====
function renderCart() {
  const box = document.querySelector(".cart-items");
  const totalBox = document.getElementById("cartTotal");
  if (!box) return;

  const cart = getCart();
  box.innerHTML = "";

  let total = 0;

  if (Object.keys(cart).length === 0) {
    box.innerHTML = "<p class='text-center'>Carrello vuoto</p>";
    if (totalBox) totalBox.textContent = "€0,00";
    return;
  }

  Object.values(cart).forEach(item => {
    const sub = item.price * item.qty;
    total += sub;

    box.innerHTML += `
      <div class="cart-row d-flex justify-content-between align-items-center mb-2">
        <span>${item.name}</span>

        <div>
          <button class="btn-minus" onclick="changeQty('${item.name}', -1)">−</button>
          <span class="mx-2">${item.qty}</span>
          <button class="btn-plus" onclick="changeQty('${item.name}', 1)">+</button>
        </div>

        <span>€${sub.toFixed(2)}</span>

        <button class="btn-remove" onclick="removeItem('${item.name}')">✕</button>
      </div>
    `;
  });

  if (totalBox) totalBox.textContent = `€${total.toFixed(2)}`;
}


// === ZOOM STICKERS ===
document.addEventListener("click", e => {
  const img = e.target.closest(".zoomable");
  if (!img) return;

  document.getElementById("zoomedImage").src = img.dataset.full;
  new bootstrap.Modal(document.getElementById("zoomModal")).show();
});


// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCart();
});
 