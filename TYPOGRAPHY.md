# Système de Typographie OIA RIZ - Geist Font

## Vue d'ensemble

Le projet OIA RIZ utilise **Geist**, une font moderne et optimisée créée par Vercel spécialement pour les développeurs et designers. Geist offre une excellente lisibilité sur écran et un design contemporain parfait pour notre identité de marque agricole ivoirienne.

## Pourquoi Geist ?

- **Optimisée pour les écrans** : Conçue spécifiquement pour l'affichage numérique
- **Lisibilité exceptionnelle** : Excellente à toutes les tailles
- **Moderne et professionnelle** : Design contemporain et épuré
- **Gratuite et open-source** : Pas de coûts de licence
- **Créée par Vercel** : Développée par des experts pour les développeurs

## Familles de Fonts Disponibles

### 1. GeistSans (Principal)

```css
font-family: var(--font-geist-sans);
```

- **Usage** : Titres, sous-titres, texte de corps, interface utilisateur
- **Caractéristiques** : Clean, moderne, très lisible

### 2. GeistMono (Code et données)

```css
font-family: var(--font-geist-mono);
```

- **Usage** : Code, données tabulaires, numéros
- **Caractéristiques** : Espacement fixe, optimisé pour le code

## Classes Tailwind Sémantiques

### Familles de Fonts

```css
font-display    /* Pour les grands titres (H1) */
font-heading    /* Pour les titres (H2-H6) */
font-body       /* Pour le texte de corps */
font-mono       /* Pour le code et données */
```

## Échelle de Tailles

### Tailles Disponibles

```css
text-xs     /* 12px - Labels, annotations */
text-sm     /* 14px - Texte secondaire */
text-base   /* 16px - Texte de corps standard */
text-lg     /* 18px - Texte de corps large */
text-xl     /* 20px - Sous-titres */
text-2xl    /* 24px - Titres de section */
text-3xl    /* 30px - Titres de page */
text-4xl    /* 36px - Grands titres */
text-5xl    /* 48px - Titres héros */
text-6xl    /* 60px - Titres très grands */
text-7xl    /* 72px - Titres display */
text-8xl    /* 96px - Titres géants */
text-9xl    /* 128px - Titres exceptionnels */
```

## Espacement des Lettres

```css
tracking-tighter  /* -0.05em - Pour les grands titres */
tracking-tight    /* -0.025em - Pour les titres */
tracking-normal   /* 0em - Standard */
tracking-wide     /* 0.025em - Pour l'aération */
tracking-wider    /* 0.05em - Pour plus d'espace */
tracking-widest   /* 0.1em - Pour l'emphase */
```

## Exemples d'Usage

### Titres Héros

```jsx
<h1 className="font-display text-primary text-5xl font-bold tracking-tight md:text-7xl">
  OIA RIZ - Riz 100% Ivoirien
</h1>
```

### Titres de Section

```jsx
<h2 className="font-heading text-foreground text-3xl font-semibold md:text-4xl">
  Nos Produits de Qualité
</h2>
```

### Sous-titres

```jsx
<h3 className="font-heading text-muted-foreground text-xl font-medium md:text-2xl">
  Riz Parfumé Premium
</h3>
```

### Texte de Corps

```jsx
<p className="font-body text-foreground text-base leading-relaxed md:text-lg">
  Découvrez notre gamme de riz 100% ivoirien, cultivé avec passion et certifié
  selon les plus hauts standards de qualité.
</p>
```

### Texte de Code/Données

```jsx
<code className="bg-muted rounded px-2 py-1 font-mono text-sm">
  pnpm add geist
</code>
```

## Responsive Design

### Approche Mobile-First

```jsx
{
  /* Petit écran -> Grand écran */
}
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
  Titre Responsive
</h1>;
```

### Breakpoints

- `xs`: 475px+ (Petits mobiles)
- `sm`: 640px+ (Mobiles larges)
- `md`: 768px+ (Tablettes)
- `lg`: 1024px+ (Desktop)
- `xl`: 1280px+ (Large desktop)
- `2xl`: 1536px+ (Extra large)

## Couleurs Recommandées

### Avec les Couleurs OIA RIZ

```jsx
{
  /* Titre principal avec vert OIA */
}
<h1 className="text-primary font-display text-5xl">OIA RIZ</h1>;

{
  /* Accent avec orange Côte d'Ivoire */
}
<span className="text-secondary font-semibold">100% Ivoirien</span>;

{
  /* Highlight avec gold */
}
<mark className="bg-accent text-accent-foreground rounded px-2 py-1">
  Qualité Premium
</mark>;
```

## Bonnes Pratiques

### 1. Hiérarchie Visuelle

- Utilisez des tailles décroissantes pour créer une hiérarchie claire
- Limitez-vous à 3-4 tailles différentes par page

### 2. Contraste et Lisibilité

- Assurez-vous d'un contraste suffisant (minimum 4.5:1)
- Testez sur différents appareils et tailles d'écran

### 3. Performance

- Geist est optimisée pour le web avec Next.js
- Les fonts sont préchargées automatiquement

### 4. Cohérence

- Utilisez les classes sémantiques (`font-display`, `font-heading`, etc.)
- Respectez l'échelle de tailles définie

## Migration depuis Inter

Si vous migrez depuis Inter, remplacez simplement :

```jsx
// Ancien (Inter)
<h1 className="font-sans text-4xl">Titre</h1>

// Nouveau (Geist)
<h1 className="font-display text-4xl">Titre</h1>
```

## Configuration Technique

### Layout.tsx

```tsx
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'

// Variables CSS appliquées
className={`${GeistSans.variable} ${GeistMono.variable}`}
```

### Tailwind Config

```ts
fontFamily: {
  sans: ['var(--font-geist-sans)', 'Geist', 'system-ui', 'sans-serif'],
  mono: ['var(--font-geist-mono)', 'Geist Mono', 'Consolas', 'monospace'],
  display: ['var(--font-geist-sans)', 'Geist', 'system-ui', 'sans-serif'],
  heading: ['var(--font-geist-sans)', 'Geist', 'system-ui', 'sans-serif'],
  body: ['var(--font-geist-sans)', 'Geist', 'system-ui', 'sans-serif'],
}
```

## Ressources

- [Documentation Geist](https://vercel.com/font)
- [Geist sur GitHub](https://github.com/vercel/geist-font)
- [Guide Typographie Vercel](https://vercel.com/design/typography)

---

**Note** : Ce système de typographie est optimisé pour l'identité visuelle d'OIA RIZ tout en maintenant une excellente expérience utilisateur sur tous les appareils.
