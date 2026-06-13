/* ====== CONFIG GLOBALE ====== */
// Remplace par TON numéro WhatsApp (sans +, sans espaces)
const WHATSAPP_NUMBER = "24162915709";

/* Produits & variantes
   - Tu peux changer noms, prix, images, catégories
   - Pour un produit SANS variantes, laisse un seul item dans "variants"
*/
const PRODUCTS = [
  
  // PUBG
  {
    id: "pubg",
    name: "UC PUBG Mobile",
    category: "Jeux",
    image: "https://cdn.xsolla.net/image-proxy/rs:fit:3840:0/f:webp/storage/merchant-bucket-prod/files/uploaded/sitebuilder/395665/291daeddb168fd8e2eba0e2890d4542d.png@webp",
    variants: [
      { label: "60 UC", price: 1000 },
      { label: "325 UC", price: 3800 },
      { label: "660 UC", price: 7200 },
      { label: "1800 UC", price: 16500 },
    ]
  },
  // ROBLOX
  {
    id: "roblox",
    name: "Robux Roblox",
    category: "Jeux",
    image: "https://images.rbxcdn.com/d572cc8714e0ec771ad8268977880ddf.png",
    variants: [
      { label: "400 Robux", price: 2500 },
      { label: "800 Robux", price: 4500 },
      { label: "1700 Robux", price: 9000 },
    ]
  },
  // FORTNITE
  {
    id: "fortnite",
    name: "V-Bucks Fortnite",
    category: "Jeux",
    image: "https://www.pngitem.com/pimgs/m/362-3621248_fortnite-1000-v-bucks-hd-png-download.png",
    variants: [
      { label: "1000 V-Bucks", price: 2500 },
      { label: "2800 V-Bucks", price: 6200 },
      { label: "5000 V-Bucks", price: 9800 },
    ]
  },
  // FREE FIRE (prix fournis par toi)
  {
    id: "ff",
    name: "Diamants Free Fire",
    category: "Jeux",
    image: "https://assets.ifgameshop.com/2023/12/ce5de7966bfd83db263122631bc844e4.png?auto_optimize=medium",
    variants: [
      { label: "110", price: 800 },
      { label: "231", price: 1700 },
      { label: "583", price: 3700 },
      { label: "1080", price: 6800 },
    ]
  },
  // NETFLIX
  {
    id: "netflix",
    name: "Abonnement Netflix",
    category: "Abonnements",
    image: "https://www.programme-tv.net/imgre/fit/~1~tel~2024~09~25~9ecc4940-e3c8-4064-a012-a5c6c53b621a.jpeg/720x405/crop-from/top/quality/80/focus-point/1344,645/la-nouvelle-bande-annonce-de-la-saison-4-d-outer-banks-netflix.jpg",
    variants: [
      { label: "1 écran — 1 mois", price: 3000 },
      { label: "2 écrans — 1 mois", price: 5000 },
      { label: "4 écrans — 1 mois", price: 8000 },
    ]
  },
  // APPLE / iTunes
  {
    id: "itunes",
    name: "Cartes Apple / iTunes",
    category: "Cartes cadeaux",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    variants: [
      { label: "10€", price: 7800 },
      { label: "25€", price: 18900 },
      { label: "50€", price: 36000 },
    ]
  },
  // GOOGLE PLAY
  {
    id: "gplay",
    name: "Cartes Google Play",
    category: "Cartes cadeaux",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg",
    variants: [
      { label: "$10", price: 7000 },
      { label: "$25", price: 17000 },
      { label: "$50", price: 34000 },
    ]
  },
  // PLAYSTATION
  {
    id: "psn",
    name: "Cartes PlayStation",
    category: "Cartes cadeaux",
    image: "https://www.logo.wine/a/logo/PlayStation/PlayStation-Icon-Logo.wine.svg",
    variants: [
      { label: "10€", price: 8000 },
      { label: "30€", price: 22000 },
      { label: "50€", price: 36500 },
    ]
  },
  // XBOX
  {
    id: "xbox",
    name: "Cartes Xbox",
    category: "Cartes cadeaux",
    image: "https://www.logo.wine/a/logo/Xbox/Xbox-Logo.wine.svg",
    variants: [
      { label: "10€", price: 7600 },
      { label: "25€", price: 18800 },
      { label: "50€", price: 36000 },
    ]
  },
  // SPOTIFY
  {
    id: "spotify",
    name: "Abonnement Spotify",
    category: "Abonnements",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
    variants: [
      { label: "1 mois", price: 3000 },
      { label: "3 mois", price: 8000 },
    ]
  },
  // AMAZON
  {
    id: "amazon",
    name: "Cartes Amazon",
    category: "Cartes cadeaux",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    variants: [
      { label: "10€", price: 7500 },
      { label: "25€", price: 18500 },
      { label: "50€", price: 38000 },
    ]
  },
];

/* ====== ÉTAT ====== */
let cart = [];
let filtered = PRODUCTS.slice();

/* ====== UTILS ====== */
const formatPrice = v => `${v.toLocaleString("fr-FR")} FCFA`;

/* ====== RENDU DES CARTES ====== */
const productsGrid = document.getElementById("productsGrid");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const whatsappBtn = document.getElementById("whatsappBtn");
const userIdInput = document.getElementById("userId");
const noteInput = document.getElementById("note");

/* Remplir catégories */
(function initCategories(){
  const cats = Array.from(new Set(PRODUCTS.map(p => p.category))).sort();
  cats.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c; opt.textContent = c;
    categoryFilter.appendChild(opt);
  });
})();

/* Rendu */
function renderProducts(list){
  productsGrid.innerHTML = "";
  list.forEach(p => {
    const minPrice = Math.min(...p.variants.map(v=>v.price));

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="card-body">
        <div class="title">${p.name}</div>
        <div class="category">${p.category}</div>
        <div class="row">
          <select class="variant">
            ${p.variants.map(v => `<option value="${v.label}|${v.price}">${v.label} — ${formatPrice(v.price)}</option>`).join("")}
          </select>
        </div>
        <div class="row inline">
          <input class="qty" type="number" min="1" value="1" />
          <button class="btn primary add">Ajouter</button>
        </div>
        <div class="price">Dès ${formatPrice(minPrice)}</div>
      </div>
    `;

    // Actions
    const addBtn = card.querySelector(".add");
    addBtn.addEventListener("click", ()=>{
      const [label, priceStr] = card.querySelector(".variant").value.split("|");
      const qty = Math.max(1, parseInt(card.querySelector(".qty").value || "1", 10));
      addToCart({ id: p.id, name: p.name, variant: label, unitPrice: parseInt(priceStr,10), qty });
    });

    productsGrid.appendChild(card);
  });
}

/* Filtres */
function applyFilters(){
  const q = (searchInput.value || "").toLowerCase();
  const cat = categoryFilter.value;
  filtered = PRODUCTS.filter(p=>{
    const okCat = cat==="all" ? true : p.category===cat;
    const okQ = [p.name, p.category, ...p.variants.map(v=>v.label)]
      .join(" ").toLowerCase().includes(q);
    return okCat && okQ;
  });
  renderProducts(filtered);
}

/* Panier */
function addToCart(item){
  const key = `${item.id}-${item.variant}`;
  const existing = cart.find(i => `${i.id}-${i.variant}`===key);
  if(existing){ existing.qty += item.qty; }
  else { cart.push(item); }
  renderCart();
}

function removeFromCart(index){
  cart.splice(index,1);
  renderCart();
}

function updateQty(index, newQty){
  cart[index].qty = Math.max(1, parseInt(newQty||"1",10));
  renderCart();
}

function cartTotal(){
  return cart.reduce((s,i)=> s + i.unitPrice*i.qty, 0);
}

function renderCart(){
  cartItemsEl.innerHTML = "";
  cart.forEach((i, idx)=>{
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="line">
        <strong>${i.name}</strong>
        <button class="icon-btn" aria-label="Supprimer">🗑️</button>
      </div>
      <div class="line muted">
        <span>${i.variant}</span>
        <span>${formatPrice(i.unitPrice)}</span>
      </div>
      <div class="line">
        <label class="muted">Quantité</label>
        <input class="qty-input" type="number" min="1" value="${i.qty}">
      </div>
      <div class="line">
        <span class="muted">Sous-total</span>
        <strong>${formatPrice(i.unitPrice*i.qty)}</strong>
      </div>
    `;
    row.querySelector(".icon-btn").addEventListener("click", ()=>removeFromCart(idx));
    row.querySelector(".qty-input").addEventListener("input", (e)=>updateQty(idx, e.target.value));
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = formatPrice(cartTotal());
  cartCountEl.textContent = String(cart.reduce((n,i)=>n+i.qty,0));
}

/* WhatsApp Checkout */
function openWhatsApp(){
  if(cart.length===0){
    alert("Votre panier est vide.");
    return;
  }
  const userRef = (userIdInput.value||"").trim();
  if(!userRef){
    alert("Veuillez renseigner votre ID / Email de livraison.");
    return;
  }

  let msg = `Bonjour AFELI-STORE,%0AJe souhaite commander :%0A`;
  cart.forEach(i=>{
    msg += `- ${i.qty} × ${i.name} (${i.variant}) — ${formatPrice(i.unitPrice)}%0A`;
  });
  msg += `%0ATotal : ${formatPrice(cartTotal())}%0A`;
  msg += `Référence (ID/Email) : ${encodeURIComponent(userRef)}%0A`;
  const note = (noteInput.value||"").trim();
  if(note){ msg += `Note : ${encodeURIComponent(note)}%0A`; }
  msg += `%0AJe vais envoyer la capture d'écran du paiement.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  window.open(url, "_blank");
}

/* UI Cart drawer */
cartToggle?.addEventListener("click", ()=> cartDrawer.classList.add("open"));
cartClose?.addEventListener("click", ()=> cartDrawer.classList.remove("open"));
whatsappBtn?.addEventListener("click", openWhatsApp);

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

/* INIT */
renderProducts(PRODUCTS);
applyFilters();
renderCart();
