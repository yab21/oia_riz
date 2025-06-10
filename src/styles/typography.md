# Système de Typographie Moderne - OIA RIZ

## 🎯 Vue d'ensemble

Le projet OIA RIZ utilise maintenant **Geist**, la font moderne de Vercel, pour créer une expérience typographique optimale. Geist a été choisie pour ses qualités exceptionnelles :

- ✅ **Optimisée pour les écrans** - Conçue spécifiquement pour les interfaces numériques
- ✅ **Lisibilité exceptionnelle** - Parfaite pour tous les types de contenu
- ✅ **Moderne et professionnelle** - Reflète l'innovation d'OIA RIZ
- ✅ **Gratuite et open-source** - Aucune contrainte de licence

## 📚 Hiérarchie Typographique

### Fonts Disponibles

```css
/* Font principale - Geist Sans */
font-family: 'var(--font-geist-sans)'

/* Font monospace - Geist Mono */
font-family: 'var(--font-geist-mono)'
```

### Classes Tailwind

```css
/* Fonts par usage */
.font-display    /* Pour les très gros titres (H1 hero) */
.font-heading    /* Pour les titres (H1-H6) */
.font-body       /* Pour le texte courant */
.font-mono       /* Pour le code et données */

/* Tailles modernes */
.text-xs    /* 12px - Labels, metadata */
.text-sm    /* 14px - Texte secondaire */
.text-base  /* 16px - Texte principal */
.text-lg    /* 18px - Texte important */
.text-xl    /* 20px - Sous-titres */
.text-2xl   /* 24px - Titres H4 */
.text-3xl   /* 30px - Titres H3 */
.text-4xl   /* 36px - Titres H2 */
.text-5xl   /* 48px - Titres H1 */
.text-6xl   /* 60px - Hero titles */
.text-7xl   /* 72px - Display titles */
.text-8xl   /* 96px - Extra large */
.text-9xl   /* 128px - Maximum */
```

## 🎨 Exemples d'Usage

### Titres Principaux (Hero)

```jsx
<h1 className="font-display text-primary-600 text-6xl font-bold tracking-tight">
  Cultiver le riz, c'est cultiver la dignité
</h1>
```

### Titres de Section

```jsx
<h2 className="font-heading text-4xl font-semibold text-gray-900">
  Notre Mission
</h2>
```

### Sous-titres

```jsx
<h3 className="font-heading text-2xl font-medium text-gray-800">
  Nos Produits
</h3>
```

### Texte Courant

```jsx
<p className="font-body text-base leading-relaxed text-gray-600">
  OIA RIZ s'engage pour une agriculture durable...
</p>
```

### Code et Données

```jsx
<code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm">
  npm install geist
</code>
```

## 📏 Espacement des Lettres

```css
.tracking-tighter  /* -0.05em - Titres très serrés */
.tracking-tight    /* -0.025em - Titres serrés */
.tracking-normal   /* 0em - Normal */
.tracking-wide     /* 0.025em - Légèrement espacé */
.tracking-wider    /* 0.05em - Bien espacé */
.tracking-widest   /* 0.1em - Très espacé */
```

## 🎯 Bonnes Pratiques

### 1. Hiérarchie Claire

- **H1** : `text-5xl` ou `text-6xl` pour les pages principales
- **H2** : `text-4xl` pour les sections importantes
- **H3** : `text-2xl` ou `text-3xl` pour les sous-sections
- **Body** : `text-base` (16px) pour une lisibilité optimale

### 2. Contraste et Lisibilité

```jsx
// ✅ Bon contraste
<h1 className="text-gray-900">Titre Principal</h1>
<p className="text-gray-600">Texte courant</p>

// ❌ Éviter
<p className="text-gray-400">Texte trop clair</p>
```

### 3. Responsive Design

```jsx
<h1 className="text-4xl md:text-5xl lg:text-6xl">Titre Responsive</h1>
```

### 4. Espacement Vertical

```jsx
<div className="space-y-6">
  <h2 className="text-4xl font-bold">Titre</h2>
  <p className="text-lg leading-relaxed">Paragraphe...</p>
</div>
```

## 🔧 Configuration Technique

### Next.js Layout (layout.tsx)

```tsx
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

export default function RootLayout({ children }) {
  return (
    <html className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
```

### Tailwind Config

```js
fontFamily: {
  sans: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"],
  mono: ["var(--font-geist-mono)", "Geist Mono", "Consolas", "Monaco", "monospace"],
  display: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"],
  heading: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"],
  body: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"],
}
```

## 🚀 Migration depuis Inter

Si vous migrez du code existant utilisant Inter :

```jsx
// Ancien (Inter)
<h1 className="font-inter text-5xl">Titre</h1>

// Nouveau (Geist)
<h1 className="font-heading text-5xl">Titre</h1>
// ou simplement
<h1 className="text-5xl">Titre</h1>
```

## 📱 Optimisation Mobile

```jsx
// Titres adaptatifs
<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
  Titre Hero Responsive
</h1>

// Texte adaptatif
<p className="text-sm sm:text-base md:text-lg">
  Texte qui s'adapte à l'écran
</p>
```

## 🎨 Couleurs Recommandées

```jsx
// Titres principaux
className = "text-primary-600"; // Vert OIA
className = "text-secondary-500"; // Orange Côte d'Ivoire
className = "text-accent-500"; // Gold accent

// Texte courant
className = "text-gray-900"; // Noir principal
className = "text-gray-600"; // Gris moyen
className = "text-gray-500"; // Gris clair
```

---

**Note** : Cette configuration moderne améliore significativement la lisibilité et l'esthétique du site OIA RIZ tout en respectant les standards actuels du web design.
