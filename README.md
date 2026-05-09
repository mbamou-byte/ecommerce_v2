# Maison Élégance – Site E-commerce

## 📦 Structure du projet

```
ecommerce/
├── index.html          # Page principale (toutes les pages en SPA)
├── css/
│   └── style.css       # Styles complets (design system + composants)
├── js/
│   └── main.js         # JavaScript : données produits + fonctionnalités
└── README.md           # Ce fichier
```

## 🛍️ Pages incluses

| Page | Description |
|------|-------------|
| **Accueil** | Hero + catégories + best-sellers + promo + avis + newsletter |
| **Catalogue** | Grille produits + filtres (catégorie, prix, taille, couleur) |
| **Fiche produit** | Galerie + variantes + avis + produits similaires |
| **Panier** | Articles + quantités + code promo + résumé |
| **Checkout** | Formulaire livraison + paiement sécurisé |
| **À propos** | Histoire + valeurs + statistiques |
| **Contact** | Formulaire + infos pratiques |

## 🎨 Design

- **Typographie** : Cormorant Garamond (titres élégants) + DM Sans (corps)
- **Palette** : Blanc crème, Noir, Gris chaud, Bleu marine, Beige lin, Or
- **Style** : Minimaliste luxe · Inspiré de maisons comme Sézane, A.P.C., Jacquemus

## 📦 Produits (12 articles)

### Draps & Literie (4)
- Parure de Lit Premium Sateen – 189€
- Housse de Couette Lin Lavé – 145€
- Taies d'Oreiller Percale – 45€
- Protège Matelas Molleton – 79€

### Vêtements Homme (4)
- Chemise Oxford Slim Fit – 89€
- Costume Laine Mérinos – 449€
- Pull Col V Mérinos – 145€
- Veste Blazer Structuré – 289€

### Pantalons (4)
- Pantalon Chino Premium – 129€
- Pantalon Jogger Élégant – 95€
- Pantalon de Costume Slim – 159€
- Pantalon Cargo Moderne – 115€

## ⚙️ Fonctionnalités

- ✅ Navigation SPA (Single Page Application)
- ✅ Barre de recherche dynamique
- ✅ Filtres produits (catégorie + prix)
- ✅ Ajout au panier rapide (hover)
- ✅ Panier persistant (localStorage)
- ✅ Sélection couleur & taille
- ✅ Wishlist (favoris)
- ✅ Galerie produit avec miniatures
- ✅ Code promo (ELEGANT10 = -10%)
- ✅ Formulaire de commande avec confirmation
- ✅ Système d'avis clients
- ✅ Modal connexion / inscription
- ✅ Guide des tailles
- ✅ Toast notifications
- ✅ Animations scroll reveal
- ✅ Menu mobile hamburger
- ✅ 100% Responsive (mobile, tablette, desktop)

## 🚀 Lancement

1. Ouvrir `index.html` dans un navigateur moderne
2. Ou servir avec un serveur local :
   ```bash
   # Python
   python3 -m http.server 8000
   
   # Node.js
   npx serve .
   
   # VS Code
   Extension "Live Server" → clic droit → Open with Live Server
   ```

## 💡 Personnalisation

### Modifier les produits
Éditer le tableau `products` dans `js/main.js`

### Changer les couleurs
Modifier les variables CSS dans `:root {}` dans `css/style.css`

### Ajouter une page
1. Créer un `<div class="page" id="page-NOM">` dans `index.html`
2. Appeler `navigate('NOM')` depuis n'importe quel bouton

## 📱 Compatibilité

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile iOS/Android ✅
