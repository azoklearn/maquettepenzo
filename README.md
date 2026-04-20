# Maison Penzo Automobiles

Site statique de dépôt-vente de véhicules de prestige, conçu dans l'esprit d'une maison horlogère suisse : sobre, élégant, intemporel.

## Stack

- HTML5, CSS3 (vanilla), JavaScript vanilla
- Google Fonts : Cormorant Garamond (titres), Inter (corps)
- Images : Unsplash (CDN direct)
- Aucune dépendance, aucun build

## Lancer en local

Ouvrez simplement `index.html` dans un navigateur, ou servez-le :

```bash
# avec Python
python3 -m http.server 8000

# ou avec npx
npx serve .
```

Puis rendez-vous sur `http://localhost:8000`.

## Structure

```
penzo2/
├── index.html   # Markup complet (Nav, Hero, Concept, Véhicules, Services, Contact, Footer)
├── style.css    # Styles, grille bento, animations, responsive
├── script.js    # Nav scroll, burger, filtre marques, reveal on scroll
└── README.md
```

## Personnalisation

### Couleurs
Éditez les variables CSS en haut de `style.css` :

```css
:root {
  --black: #0a0a0a;
  --anthracite: #1e1e1e;
  --cream: #f5f0eb;
  --gold: #c9a84c;
}
```

### Véhicules
Chaque carte de véhicule se trouve dans `index.html` à l'intérieur de `<div class="bento">`. Pour ajouter/modifier un modèle, dupliquez un bloc `<article class="card">` et ajustez :

- `data-brand="audi"` (doit correspondre à un filtre : `audi`, `bmw`, `porsche`, `mercedes`, `lamborghini`)
- L'URL dans `background-image` pour la photo
- Marque, modèle, année, kilométrage, prix

### Filtres de marques
Ajoutez un bouton dans `<div class="filters">` :

```html
<button class="chip" data-filter="ferrari">Ferrari</button>
```

Puis marquez vos cartes avec `data-brand="ferrari"`.

### Images
Les images utilisent Unsplash via leur CDN. Pour des photos de vos propres véhicules :

1. Placez vos images dans un dossier `/images/`
2. Remplacez `background-image:url('https://images.unsplash.com/...')` par `background-image:url('images/votre-photo.jpg')`

### Texte et slogan
- Hero : `<h1 class="hero__title">` et `<p class="hero__subtitle">`
- Citation : `<blockquote class="quote">`
- Tous les textes sont éditables directement dans `index.html`

### Contact
- Instagram : recherchez `@maisonpenzo.auto` dans `index.html`
- Le formulaire est un placeholder. Pour le rendre fonctionnel, connectez-le à un service comme Formspree, Netlify Forms, ou votre propre endpoint.

## Déploiement

Site 100% statique — déployable sur :

- Netlify (drag & drop du dossier)
- Vercel
- GitHub Pages
- Cloudflare Pages
- n'importe quel hébergement FTP

## Licence

© 2025 Maison Penzo Automobiles. Tous droits réservés.
