// ===== DEVISE =====
const CURRENCY = 'FCFA';
function formatPrice(price) {
  return price.toLocaleString('fr-FR') + ' ' + CURRENCY;
}

const products = [
  { id:1, name:"Parure AL MOUNA Tie-Dye Bleu & Rouge", category:"draps", price:5000, oldPrice:8000, badge:"bestseller", description:"Parure de lit AL MOUNA en coton 100% qualité supérieure. Motif tie-dye bleu royal et rouge vif avec détails blancs. Inclut drap plat 240×250cm + 2 taies d'oreiller 50×70cm.", images:["images/drap1.jpg","images/drap3.jpg"], colors:["#3B2DC4","#C4302B"], colorNames:["Bleu Royal","Rouge Vif"], sizes:["240×250cm"], stock:20, rating:4.8, reviews:42, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:2, name:"Parure AL MOUNA Tie-Dye Brun & Blanc", category:"draps", price:5000, badge:"new", description:"Parure de lit AL MOUNA en coton 100% qualité supérieure. Motif tie-dye tourbillons brun chocolat et blanc cassé. Drap 240×250cm + 2 taies 50×70cm.", images:["images/drap2.jpg"], colors:["#5C3317","#F5F0E8"], colorNames:["Brun Chocolat","Blanc Cassé"], sizes:["240×250cm"], stock:15, rating:4.7, reviews:28, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:3, name:"Parure AL MOUNA Vert Cercles", category:"draps", price:5000, badge:"new", description:"Magnifique parure AL MOUNA motif tie-dye vert émeraude avec grands cercles concentriques. Coton 100% qualité supérieure. Drap 240×250cm + 2 taies 50×70cm.", images:["images/drap4.jpg"], colors:["#1A7A3A"], colorNames:["Vert Émeraude"], sizes:["240×250cm"], stock:12, rating:4.9, reviews:19, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:4, name:"Parure AL MOUNA Bordeaux & Or", category:"draps", price:5000, oldPrice:8000, badge:"sale", description:"Superbe parure AL MOUNA couleurs bordeaux et or doré. Motif tie-dye africain traditionnel très élégant. Coton 100%. Drap 240×250cm + 2 taies.", images:["images/drap5.jpg","images/drap9.jpg"], colors:["#6B1020","#D4A017"], colorNames:["Bordeaux","Or Doré"], sizes:["240×250cm"], stock:18, rating:4.8, reviews:35, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:5, name:"Parure AL MOUNA Bleu Indigo Shibori", category:"draps", price:5000, badge:"bestseller", description:"Parure AL MOUNA motif shibori japonais en bleu indigo et blanc. Rayures verticales tie-dye raffinées. Coton 100%. Drap 240×250cm + 2 taies.", images:["images/drap6.jpg"], colors:["#1A2F7A","#FFFFFF"], colorNames:["Bleu Indigo","Blanc"], sizes:["240×250cm"], stock:22, rating:4.7, reviews:51, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:6, name:"Parure AL MOUNA Bleu Losanges", category:"draps", price:5000, badge:null, description:"Parure AL MOUNA motif losanges géométriques bleu et blanc. Style tie-dye africain moderne. Coton 100%. Drap 240×250cm + 2 taies.", images:["images/drap7.jpg"], colors:["#1E3A8A"], colorNames:["Bleu Géométrique"], sizes:["240×250cm"], stock:16, rating:4.6, reviews:23, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:7, name:"Parure AL MOUNA Fleurs Violettes", category:"draps", price:5000, badge:"new", description:"Parure AL MOUNA motif fleurs solaires violet, blanc et rouge. Design tie-dye graphique et original. Coton 100%. Drap 240×250cm + 2 taies.", images:["images/drap8.jpg"], colors:["#7B2D8B","#C0392B"], colorNames:["Violet","Rouge"], sizes:["240×250cm"], stock:10, rating:4.8, reviews:17, features:["Coton 100%","3 pièces","Taille draps 240×250cm"] },
  { id:8, name:"Maillot Fulham FC Third – Violet Camo", category:"maillots", price:4000, badge:"new", description:"Maillot third officiel du Fulham FC. Coloris violet camouflage avec logo Adidas. Tissu HEAT.RDY respirant haute performance.", images:["images/maillot1.jpg"], colors:["#6B21A8"], colorNames:["Violet Camo"], sizes:["S","M","L","XL","XXL"], stock:8, rating:4.6, reviews:14, features:["Tissu HEAT.RDY","Coupe Regular","100% Polyester"] },
  { id:9, name:"Maillot PSG Domicile 2024/25", category:"maillots", price:4000, oldPrice:8000, badge:"bestseller", description:"Maillot domicile officiel du Paris Saint-Germain. Bleu marine avec bande rouge centrale et motifs géométriques Nike. Sponsor Qatar Airways.", images:["images/maillot2.jpg"], colors:["#001F5B"], colorNames:["Bleu Marine PSG"], sizes:["S","M","L","XL","XXL"], stock:15, rating:4.9, reviews:87, features:["Nike Dri-FIT ADV","Coupe Slim","100% Polyester recyclé"] },
  { id:10, name:"Maillot Brésil Extérieur – Bleu 2024", category:"maillots", price:4000, badge:"new", description:"Maillot extérieur de la Seleção Brésilienne. Bleu royal avec détails vert lime. Nike Dri-FIT pour un confort maximum.", images:["images/maillot3.jpg"], colors:["#0038A8"], colorNames:["Bleu Brésil"], sizes:["S","M","L","XL","XXL"], stock:12, rating:4.8, reviews:56, features:["Nike Dri-FIT","Coupe Regular","Technologie respirante"] },
  { id:11, name:"Maillot Borussia Dortmund Extérieur", category:"maillots", price:4000, badge:null, description:"Maillot extérieur officiel du BVB Borussia Dortmund. Noir avec bande jaune. ULTRAWEAVE ultra-léger. Sponsor 1&1.", images:["images/maillot4.jpg"], colors:["#1A1A1A","#FFD700"], colorNames:["Noir","Jaune BVB"], sizes:["S","M","L","XL","XXL"], stock:9, rating:4.7, reviews:31, features:["Puma ULTRAWEAVE","Slim Fit","100% Polyester"] },
  { id:12, name:"Maillot Bayern Munich Domicile 2024", category:"maillots", price:4000, badge:"bestseller", description:"Maillot domicile officiel du FC Bayern München. Rouge Bavière avec détails noirs. Adidas AEROREADY. Sponsor T-Mobile.", images:["images/maillot5.jpg"], colors:["#DC143C"], colorNames:["Rouge Bayern"], sizes:["S","M","L","XL","XXL"], stock:14, rating:4.9, reviews:73, features:["Adidas AEROREADY","Coupe Regular","Tissu respirant"] },
  { id:13, name:"Maillot Palmeiras Domicile 2024", category:"maillots", price:4000, badge:"new", description:"Maillot domicile du SE Palmeiras. Vert palmeira avec motifs feuilles tropicales. Adidas qualité premium. Sponsor Crefisa.", images:["images/maillot6.jpg"], colors:["#006437"], colorNames:["Vert Palmeiras"], sizes:["S","M","L","XL","XXL"], stock:7, rating:4.7, reviews:22, features:["Adidas Premium","Motifs brodés","Coupe Regular"] },
  { id:14, name:"Maillot Angleterre Extérieur – Rouge", category:"maillots", price:4000, badge:null, description:"Maillot extérieur de l'Équipe Nationale d'Angleterre. Rouge vif avec col V et détails bleu marine. Nike Dri-FIT Three Lions.", images:["images/maillot7.jpg"], colors:["#CF0B25"], colorNames:["Rouge Angleterre"], sizes:["S","M","L","XL","XXL"], stock:11, rating:4.6, reviews:38, features:["Nike Dri-FIT","Col V","Broderie Three Lions"] },
  { id:15, name:"Maillot Real Madrid Extérieur 2024/25", category:"maillots", price:4000, oldPrice:8000, badge:"sale", description:"Maillot extérieur officiel du Real Madrid CF. Bleu nuit avec liseré vert lime lumineux. Adidas AEROREADY. Sponsor Emirates Fly Better.", images:["images/maillot8.jpg"], colors:["#0D1B3E"], colorNames:["Bleu Nuit Madrid"], sizes:["S","M","L","XL","XXL"], stock:18, rating:4.9, reviews:102, features:["Adidas AEROREADY","Coupe Slim","Liseré phosphorescent"] },
  { id:16, name:"Maillot FC Barcelone Domicile 2024/25", category:"maillots", price:4000, badge:"bestseller", description:"Maillot domicile iconique du FC Barcelona. Rayures bleu et grenat dégradées avec logo Spotify doré. Nike Dri-FIT ADV. Le plus vendu!", images:["images/maillot9.jpg"], colors:["#A50044","#004D98"], colorNames:["Grenat","Bleu Barça"], sizes:["S","M","L","XL","XXL"], stock:20, rating:5.0, reviews:134, features:["Nike Dri-FIT ADV","Rayures iconiques","Sponsor Spotify"] },
  { id:17, name:"Maillot Argentine Extérieur 2024", category:"maillots", price:4000, badge:"new", description:"Maillot extérieur de l'Albiceleste Argentina – Champions du Monde FIFA 2022. Bleu royal avec badge FIFA. Adidas AEROREADY.", images:["images/maillot10.jpg"], colors:["#1B4BC0"], colorNames:["Bleu Argentine"], sizes:["S","M","L","XL","XXL"], stock:16, rating:4.9, reviews:91, features:["Adidas AEROREADY","Badge Champion du Monde","3 étoiles"] },
  { id:18, name:"Chemise Oxford Slim Fit", category:"vetements", price:18000, badge:"new", description:"Chemise Oxford en coton 100%. Coupe slim fit élégante, col boutonné classique.", images:["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80"], colors:["#FAFAFA","#7EB8E8","#2D4A6E"], colorNames:["Blanc","Bleu Ciel","Marine"], sizes:["XS","S","M","L","XL","XXL"], stock:45, rating:4.6, reviews:89, features:["Coton Oxford 100%","Coupe Slim Fit","Col Boutonné"] },
  { id:19, name:"Pantalon Chino Premium", category:"pantalons", price:22000, oldPrice:27000, badge:"sale", description:"Pantalon chino en coton stretch de haute qualité. Coupe droite légèrement ajustée.", images:["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80"], colors:["#D4C5A9","#2D3A2D","#1A2A4A"], colorNames:["Khaki","Vert Olive","Marine"], sizes:["38","40","42","44","46","48"], stock:31, rating:4.7, reviews:203, features:["Coton Stretch","Coupe Droite","Double poche"] },
  { id:20, name:"Costume Laine Mérinos", category:"vetements", price:75000, badge:"bestseller", description:"Costume deux pièces en laine mérinos italienne. Coupe moderne légèrement ajustée.", images:["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80"], colors:["#1A1A2E","#2C3E50","#4A4A4A"], colorNames:["Marine","Ardoise","Charcoal"], sizes:["44","46","48","50","52","54"], stock:12, rating:4.9, reviews:56, features:["Laine Mérinos","Doublure Soie","Made in Italy"] }
];

let cart = JSON.parse(localStorage.getItem('cart_v2') || '[]');
let wishlist = JSON.parse(localStorage.getItem('wishlist_v2') || '[]');
let currentPage = 'home';
let selectedProduct = null;
let selectedColor = 0;
let selectedSize = null;
let filters = { category: 'all', maxPrice: 40000 };

function addToCart(productId, size, color) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId && item.size === size && item.color === color);
  if (existing) { existing.qty++; } else { cart.push({ id: productId, qty: 1, size: size || product.sizes?.[0] || null, color: color || 0 }); }
  saveCart(); updateCartBadge(); showToast('✓ ' + product.name + ' ajouté au panier');
}

function removeFromCart(index) { cart.splice(index, 1); saveCart(); updateCartBadge(); if (currentPage === 'cart') renderCart(); }

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) removeFromCart(index);
  else { saveCart(); if (currentPage === 'cart') renderCart(); }
}

function saveCart() { localStorage.setItem('cart_v2', JSON.stringify(cart)); }

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => { b.textContent = total; b.style.display = total > 0 ? 'flex' : 'none'; });
}

function getCartTotal() {
  return cart.reduce((sum, item) => { const p = products.find(pr => pr.id === item.id); return sum + (p ? p.price * item.qty : 0); }, 0);
}

function showToast(msg) {
  const toast = document.getElementById('toast'); toast.textContent = msg; toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function navigate(page, data = null) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) { pageEl.classList.add('active'); currentPage = page; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  document.querySelectorAll('.navbar__nav a').forEach(a => { a.classList.remove('active'); if (a.dataset.page === page) a.classList.add('active'); });
  if (page === 'catalog') renderCatalog(data);
  if (page === 'product' && data) renderProductDetail(data);
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
  setTimeout(initReveal, 100);
}

function renderHome() {
  const g = document.getElementById('featured-products');
  if (g) g.innerHTML = products.slice(0, 8).map(p => productCardHTML(p)).join('');
}

function productCardHTML(p) {
  const badgeHTML = p.badge ? '<span class="product-card__badge badge-' + p.badge + '">' + badgeLabel(p.badge) + '</span>' : '';
  const colorDots = p.colors.map((c, i) => '<span class="color-dot ' + (i===0?'active':'') + '" style="background:' + c + '" title="' + p.colorNames[i] + '"></span>').join('');
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const priceHTML = p.oldPrice ? '<span class="price-current">' + formatPrice(p.price) + '</span><span class="price-old">' + formatPrice(p.oldPrice) + '</span>' : '<span class="price-current">' + formatPrice(p.price) + '</span>';
  return '<div class="product-card reveal" onclick="navigate(\'product\',' + p.id + ')">' +
    '<div class="product-card__image"><img src="' + p.images[0] + '" alt="' + p.name + '" loading="lazy">' + badgeHTML +
    '<button class="product-card__wishlist" onclick="event.stopPropagation();toggleWishlist(' + p.id + ')"><svg width="16" height="16" viewBox="0 0 24 24" fill="' + (wishlist.includes(p.id)?'red':'none') + '" stroke="' + (wishlist.includes(p.id)?'red':'currentColor') + '" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>' +
    '<div class="product-card__actions"><button class="btn btn-primary btn-sm" onclick="event.stopPropagation();quickAdd(' + p.id + ')">Ajouter</button><button class="btn btn-outline btn-sm" style="background:white" onclick="navigate(\'product\',' + p.id + ')">Détails</button></div></div>' +
    '<div class="product-card__info"><div class="product-card__category">' + categoryLabel(p.category) + '</div><div class="product-card__name">' + p.name + '</div>' +
    '<div class="product-card__price">' + priceHTML + '</div><div class="product-card__colors">' + colorDots + '</div>' +
    '<div class="product-card__rating"><span class="stars">' + stars + '</span><span class="rating-count">(' + p.reviews + ')</span></div></div></div>';
}

function badgeLabel(b) { return { new: 'Nouveau', sale: 'Promo', bestseller: 'Best Seller' }[b] || b; }
function categoryLabel(c) { return { draps: 'Linge de lit', vetements: 'Vêtements homme', pantalons: 'Pantalons', maillots: 'Maillots de foot' }[c] || c; }
function quickAdd(id) { addToCart(id, null, 0); }

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) { wishlist = wishlist.filter(id => id !== productId); showToast('Retiré des favoris'); }
  else { wishlist.push(productId); showToast('♥ Ajouté aux favoris'); }
  localStorage.setItem('wishlist_v2', JSON.stringify(wishlist));
}

function renderCatalog(category = null) {
  if (category) filters.category = category;
  const container = document.getElementById('catalog-grid');
  const countEl = document.getElementById('product-count');
  if (!container) return;
  let filtered = products.filter(p => {
    if (filters.category !== 'all' && p.category !== filters.category) return false;
    if (p.price > filters.maxPrice) return false;
    return true;
  });
  if (countEl) countEl.textContent = filtered.length + ' produit' + (filtered.length > 1 ? 's' : '');
  container.innerHTML = filtered.map(p => productCardHTML(p)).join('');
  document.querySelectorAll('[data-cat]').forEach(btn => btn.classList.toggle('active', btn.dataset.cat === filters.category));
  setTimeout(initReveal, 100);
}

function renderProductDetail(productId) {
  const p = products.find(pr => pr.id === productId);
  if (!p) return;
  selectedProduct = p; selectedColor = 0; selectedSize = p.sizes?.[0] || null;
  const container = document.getElementById('product-detail-content');
  if (!container) return;
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const thumbs = p.images.map((img, i) => '<div class="gallery-thumb ' + (i===0?'active':'') + '" onclick="switchImage(' + i + ',this)"><img src="' + img + '" alt=""></div>').join('');
  const colors = p.colors.map((c, i) => '<button class="color-filter-btn ' + (i===0?'active':'') + '" style="background:' + c + '" title="' + p.colorNames[i] + '" onclick="selectColor(' + i + ',this)"></button>').join('');
  const sizes = p.sizes ? p.sizes.map((s, i) => '<button class="size-btn ' + (i===0?'active':'') + '" onclick="selectSize(\'' + s + '\',this)">' + s + '</button>').join('') : '';
  const priceHTML = p.oldPrice ? '<span class="price-main">' + formatPrice(p.price) + '</span><span class="price-old" style="font-size:1.1rem">' + formatPrice(p.oldPrice) + '</span>' : '<span class="price-main">' + formatPrice(p.price) + '</span>';
  const features = p.features.map(f => '<div class="feature-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>' + f + '</div>').join('');

  container.innerHTML = '<div class="product-gallery"><div class="gallery-thumbs">' + thumbs + '</div><div class="gallery-main"><img id="gallery-main-img" src="' + p.images[0] + '" alt="' + p.name + '"></div></div>' +
    '<div class="product-info"><div class="product-info__brand">MAISON ÉLÉGANCE</div><h1 class="product-info__title">' + p.name + '</h1>' +
    '<div class="product-info__rating"><span class="stars">' + stars + '</span><span class="rating-count">' + p.rating + '/5 · ' + p.reviews + ' avis</span></div>' +
    '<div class="product-info__price">' + priceHTML + '</div>' +
    '<div class="variant-section"><div class="variant-label">Couleur : <strong>' + p.colorNames[0] + '</strong></div><div class="color-options">' + colors + '</div></div>' +
    (p.sizes ? '<div class="variant-section"><div class="variant-label">Taille : <strong>' + p.sizes[0] + '</strong> <a onclick="showSizeGuide()">Guide des tailles</a></div><div class="size-options">' + sizes + '</div></div>' : '') +
    '<div class="product-info__desc">' + p.description + '</div>' +
    '<div class="product-info__actions"><button class="btn btn-primary btn-lg" onclick="addProductToCart()" style="flex:2"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>Ajouter au panier</button>' +
    '<button class="btn btn-outline" onclick="toggleWishlist(' + p.id + ')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button></div>' +
    '<div class="product-features"><div style="font-size:13px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:16px;color:var(--gray-500)">Caractéristiques</div>' + features +
    '<div class="feature-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>Livraison rapide disponible</div>' +
    '<div class="feature-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>Retour gratuit 30 jours</div></div></div>';

  const reviewsEl = document.getElementById('product-reviews');
  if (reviewsEl) reviewsEl.innerHTML = [
    { name:"Moussa D.", date:"10 mars 2025", rating:5, text:"Qualité vraiment supérieure, le tissu est très doux. Je suis très satisfait !" },
    { name:"Aminata K.", date:"2 fév. 2025", rating:4, text:"Belle qualité, couleurs vives et solides au lavage. Livraison rapide." },
    { name:"Ibrahim S.", date:"20 jan. 2025", rating:5, text:"Excellent produit ! Je recommande à tous mes proches." }
  ].map(r => '<div class="testimonial-card" style="margin-bottom:16px"><div class="testimonial-card__stars">' + '★'.repeat(r.rating) + '☆'.repeat(5-r.rating) + '</div><div class="testimonial-card__text">"' + r.text + '"</div><div class="testimonial-card__author"><div class="testimonial-card__avatar" style="background:var(--blue-pale);display:flex;align-items:center;justify-content:center;font-weight:600;color:var(--blue)">' + r.name[0] + '</div><div><div class="testimonial-card__name">' + r.name + '</div><div class="testimonial-card__date">' + r.date + ' · Achat vérifié</div></div></div></div>').join('');

  const relatedEl = document.getElementById('related-products');
  if (relatedEl) relatedEl.innerHTML = products.filter(pr => pr.category === p.category && pr.id !== p.id).slice(0,4).map(pr => productCardHTML(pr)).join('');
}

function switchImage(index, btn) {
  const img = document.getElementById('gallery-main-img');
  if (img && selectedProduct) img.src = selectedProduct.images[index];
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.classList.toggle('active', i === index));
}
function selectColor(index, btn) {
  selectedColor = index;
  document.querySelectorAll('.color-filter-btn').forEach((b, i) => b.classList.toggle('active', i === index));
  const label = btn.closest('.product-info').querySelector('.variant-label strong');
  if (label && selectedProduct) label.textContent = selectedProduct.colorNames[index];
}
function selectSize(size, btn) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b.textContent === size));
  const label = btn.closest('.variant-section').querySelector('.variant-label strong');
  if (label) label.textContent = size;
}
function addProductToCart() { if (selectedProduct) addToCart(selectedProduct.id, selectedSize, selectedColor); }
function showSizeGuide() { document.getElementById('size-guide-modal').classList.add('active'); }

function renderCart() {
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary-content');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:80px 20px;color:var(--gray-400)"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 20px"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg><div style="font-family:var(--font-display);font-size:1.5rem;color:var(--gray-500);margin-bottom:8px">Votre panier est vide</div><p style="margin-bottom:24px">Découvrez nos collections</p><button class="btn btn-primary" onclick="navigate(\'catalog\')">Voir le catalogue</button></div>';
    return;
  }
  container.innerHTML = cart.map((item, i) => {
    const p = products.find(pr => pr.id === item.id); if (!p) return '';
    const color = p.colors[item.color] || p.colors[0]; const colorName = p.colorNames[item.color] || p.colorNames[0];
    return '<div class="cart-item"><div class="cart-item__image"><img src="' + p.images[0] + '" alt="' + p.name + '"></div><div><div class="cart-item__name">' + p.name + '</div><div class="cart-item__variant"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + color + ';margin-right:6px;vertical-align:middle"></span>' + colorName + (item.size ? ' · ' + item.size : '') + '</div><div class="cart-item__qty"><button class="qty-btn" onclick="updateQty(' + i + ',-1)">−</button><span class="qty-num">' + item.qty + '</span><button class="qty-btn" onclick="updateQty(' + i + ',1)">+</button></div><span class="cart-item__remove" onclick="removeFromCart(' + i + ')">Supprimer</span></div><div class="cart-item__price">' + formatPrice(p.price * item.qty) + '</div></div>';
  }).join('');
  const subtotal = getCartTotal(); const shipping = subtotal >= 25000 ? 0 : 2000; const total = subtotal + shipping;
  if (summary) summary.innerHTML = '<div class="summary-row"><span>Sous-total</span><span>' + formatPrice(subtotal) + '</span></div><div class="summary-row"><span>Livraison</span><span>' + (shipping === 0 ? '<span style="color:#2D9B4C">Gratuite</span>' : formatPrice(shipping)) + '</span></div>' + (shipping > 0 ? '<div style="font-size:12px;color:var(--gray-500);margin-bottom:12px">Plus que ' + formatPrice(25000-subtotal) + ' pour la livraison gratuite</div>' : '') + '<div class="summary-row total"><span>Total</span><span>' + formatPrice(total) + '</span></div><div class="promo-input"><input type="text" placeholder="Code promo" id="promo-code"><button class="btn btn-outline btn-sm" onclick="applyPromo()">Appliquer</button></div><button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px;padding:16px" onclick="navigate(\'checkout\')">Passer la commande →</button><div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:16px;font-size:12px;color:var(--gray-500)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Paiement 100% sécurisé</div>';
}

function applyPromo() {
  const code = document.getElementById('promo-code').value.toUpperCase();
  showToast(code === 'ELEGANT10' ? '✓ Code promo appliqué : -10%' : 'Code promo invalide');
}

function renderCheckout() {
  const orderEl = document.getElementById('checkout-order-items'); if (!orderEl) return;
  const subtotal = getCartTotal(); const shipping = subtotal >= 25000 ? 0 : 2000; const total = subtotal + shipping;
  orderEl.innerHTML = cart.map(item => { const p = products.find(pr => pr.id === item.id); if (!p) return ''; return '<div class="checkout-order-item"><img src="' + p.images[0] + '" alt="' + p.name + '"><div class="checkout-order-item__info"><div class="checkout-order-item__name">' + p.name + '</div><div class="checkout-order-item__variant">Qté ' + item.qty + (item.size ? ' · ' + item.size : '') + '</div></div><div class="checkout-order-item__price">' + formatPrice(p.price * item.qty) + '</div></div>'; }).join('') + '<div style="border-top:1px solid var(--gray-200);padding-top:16px;margin-top:8px"><div class="summary-row"><span>Sous-total</span><span>' + formatPrice(subtotal) + '</span></div><div class="summary-row"><span>Livraison</span><span>' + (shipping === 0 ? 'Gratuite' : formatPrice(shipping)) + '</span></div><div class="summary-row total"><span>Total</span><span>' + formatPrice(total) + '</span></div></div>';
}

function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim(); if (query.length < 2) return;
  const results = products.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || categoryLabel(p.category).toLowerCase().includes(query));
  if (results.length > 0) {
    filters.category = 'all'; navigate('catalog');
    const container = document.getElementById('catalog-grid');
    if (container) container.innerHTML = results.map(p => productCardHTML(p)).join('');
    const countEl = document.getElementById('product-count');
    if (countEl) countEl.textContent = results.length + ' résultat' + (results.length > 1 ? 's' : '') + ' pour "' + query + '"';
    setTimeout(initReveal, 100);
  }
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }); }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

function switchTab(tabName, btn) {
  const parent = btn.closest('[data-tabs]');
  parent.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  parent.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.dataset.tab === tabName));
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('active');
  document.getElementById('mobile-menu-overlay').classList.toggle('active');
}

function setCategory(cat) { filters.category = cat; renderCatalog(); }

function setPriceMax(val) {
  filters.maxPrice = parseInt(val);
  document.getElementById('price-label').textContent = formatPrice(parseInt(val));
  renderCatalog();
}

function placeOrder(e) {
  e.preventDefault();

  // Récupérer les infos du client
  var prenom  = document.getElementById('order-prenom')?.value.trim();
  var nom     = document.getElementById('order-nom')?.value.trim();
  var email   = document.getElementById('order-email')?.value.trim();
  var tel     = document.getElementById('order-tel')?.value.trim() || 'Non renseigné';
  var adresse = document.getElementById('order-adresse')?.value.trim();
  var cp      = document.getElementById('order-cp')?.value.trim();
  var ville   = document.getElementById('order-ville')?.value.trim();
  var pays    = document.getElementById('order-pays')?.value;

  // Construire le récapitulatif des articles
  var subtotal = getSubtotal();
  var shipping = subtotal >= 25000 ? 0 : 2500;
  var total    = subtotal + shipping;

  var lignesArticles = cart.map(function(item) {
    var p = products.find(function(pr) { return pr.id === item.id; });
    if (!p) return '';
    var colorName = p.colors && p.colors[item.color] ? p.colors[item.color].name : '';
    return '• ' + p.name + (item.size ? ' (' + item.size + ')' : '') + (colorName ? ' – ' + colorName : '') + ' × ' + item.qty + '  →  ' + formatPrice(p.price * item.qty);
  }).join('\n');

  var messageCommande =
    '═══════════════════════════════\n' +
    '       NOUVELLE COMMANDE\n' +
    '═══════════════════════════════\n\n' +
    '👤 CLIENT\n' +
    'Nom : ' + prenom + ' ' + nom + '\n' +
    'Email : ' + email + '\n' +
    'Téléphone : ' + tel + '\n\n' +
    '📦 LIVRAISON\n' +
    adresse + '\n' +
    cp + ' ' + ville + '\n' +
    pays + '\n\n' +
    '🛍️ ARTICLES COMMANDÉS\n' +
    lignesArticles + '\n\n' +
    '💰 RÉCAPITULATIF\n' +
    'Sous-total : ' + formatPrice(subtotal) + '\n' +
    'Livraison  : ' + (shipping === 0 ? 'Gratuite' : formatPrice(shipping)) + '\n' +
    'TOTAL      : ' + formatPrice(total) + '\n\n' +
    '═══════════════════════════════';

  // Envoyer via Web3Forms
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: '5b637adc-ee30-4a9e-a44e-be6c43bffce5',
      to:         DESTINATAIRE,
      subject:    '🛒 [Maison Élégance] Nouvelle commande – ' + prenom + ' ' + nom + ' (' + formatPrice(total) + ')',
      from_name:  prenom + ' ' + nom,
      reply_to:   email,
      message:    messageCommande
    })
  });

  // Vider le panier et afficher la confirmation
  cart = []; saveCart(); updateCartBadge();
  document.getElementById('order-success-modal').classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  navigate('home'); renderHome(); updateCartBadge(); initReveal();
  document.querySelectorAll('.search-input').forEach(input => {
    let debounce;
    input.addEventListener('input', (e) => { clearTimeout(debounce); debounce = setTimeout(() => handleSearch(e), 300); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSearch(e); });
  });
  window.addEventListener('scroll', initReveal, { passive: true });
  window.addEventListener('resize', () => { if (window.innerWidth > 768) { document.getElementById('mobile-menu')?.classList.remove('active'); document.getElementById('mobile-menu-overlay')?.classList.remove('active'); } });
});

// ===== FORMULAIRE DE CONTACT =====
function sendContactForm() {
  const prenom  = document.getElementById('contact-prenom')?.value.trim();
  const nom     = document.getElementById('contact-nom')?.value.trim();
  const email   = document.getElementById('contact-email')?.value.trim();
  const sujet   = document.getElementById('contact-sujet')?.value;
  const message = document.getElementById('contact-message')?.value.trim();
  const btn     = document.getElementById('contact-submit-btn');

  // Validation basique
  if (!prenom || !nom || !email || !message) {
    showToast('⚠️ Veuillez remplir tous les champs obligatoires.');
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('⚠️ Adresse email invalide.');
    return;
  }

  // Désactiver le bouton pendant l'envoi
  if (btn) { btn.disabled = true; btn.textContent = 'Envoi en cours…'; }

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: '9f428f38-80a2-4226-8452-fe0f8acef1f9',
      to:         DESTINATAIRE,
      subject:    '[Maison Élégance] ' + sujet + ' – ' + prenom + ' ' + nom,
      from_name:  prenom + ' ' + nom,
      reply_to:   email,
      message:    'De : ' + prenom + ' ' + nom + '\nEmail : ' + email + '\nSujet : ' + sujet + '\n\n' + message
    })
  })
  .then(function(res) { return res.json(); })
  .then(function(data) {
    if (data.success) {
      showToast('✓ Message envoyé ! Nous vous répondrons sous 24h.');
      document.getElementById('contact-prenom').value  = '';
      document.getElementById('contact-nom').value     = '';
      document.getElementById('contact-email').value   = '';
      document.getElementById('contact-sujet').selectedIndex = 0;
      document.getElementById('contact-message').value = '';
    } else {
      showToast('❌ Erreur lors de l\'envoi. Veuillez réessayer.');
    }
  })
  .catch(function() {
    showToast('❌ Erreur réseau. Vérifiez votre connexion.');
  })
  .finally(function() {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = 'Envoyer le message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';
    }
  });
}
