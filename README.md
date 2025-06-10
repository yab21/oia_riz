# 🌾 OIA RIZ - Site Web Officiel

Site web officiel de l'**Organisation Interprofessionnelle Agricole du Riz (OIA RIZ)** en Côte d'Ivoire. Une plateforme moderne pour promouvoir le riz 100% ivoirien de qualité.

## 🚀 Technologies

- **Framework :** Next.js 15 avec App Router
- **Language :** TypeScript
- **Styling :** Tailwind CSS + shadcn/ui
- **CMS :** Sanity
- **Authentication :** NextAuth.js
- **Email :** Resend + React Email
- **Analytics :** Vercel Analytics & Speed Insights
- **Package Manager :** pnpm

## 📋 Fonctionnalités

### 🏢 Organisation

- Présentation de l'OIA RIZ (mission, vision, valeurs)
- Organigramme interactif
- Équipe dirigeante et membres régionaux

### 🌾 Produits

- Catalogue des variétés de riz
- Formats et conditionnements
- Certifications et informations nutritionnelles
- Galerie d'images

### 📰 Actualités

- Système de news et événements
- Catégorisation (actualités, événements, partenariats, innovations)
- SEO optimisé pour chaque article

### 📞 Contact

- Formulaires de contact multi-sujets
- Gestion des pièces jointes
- Newsletter
- Intégration Google Maps

### 🔐 Administration

- Interface d'administration Sanity
- Gestion de contenu en temps réel
- Système de rôles et permissions

## 🛠️ Installation

```bash
# Cloner le repository
git clone https://github.com/James10192/OIA-RIZ.git
cd OIA-RIZ

# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos clés API

# Lancer le serveur de développement
pnpm dev
```

## 🔧 Configuration

### Variables d'environnement requises

```env
# Next.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your-api-token

# Email (Resend)
RESEND_API_KEY=your-resend-key
CONTACT_EMAIL=contact@oiariz.ci

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-maps-key

# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your-analytics-id
```

### Configuration Sanity

1. Créer un projet sur [sanity.io](https://sanity.io)
2. Configurer les schémas dans `src/sanity/schemas/`
3. Déployer le studio : `pnpm sanity deploy`

## 📁 Structure du Projet

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── (marketing)/       # Groupe de routes marketing
│   │   ├── page.tsx       # Page d'accueil
│   │   ├── organisation/  # Pages organisation
│   │   ├── produits/      # Catalogue produits
│   │   └── actualites/    # News & actualités
│   ├── contact/           # Formulaires de contact
│   ├── api/              # API Routes
│   └── layout.tsx        # Layout principal
├── components/           # Composants réutilisables
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Header, Footer, Navigation
│   ├── sections/        # Sections de pages
│   └── features/        # Fonctionnalités métier
├── lib/                 # Utilitaires et configurations
├── hooks/               # Custom React hooks
├── types/               # Types TypeScript
├── constants/           # Constantes du projet
├── sanity/             # Configuration Sanity
└── utils/              # Fonctions utilitaires
```

## 🎨 Design System

Le projet utilise un design system cohérent basé sur :

- **Couleurs :** Palette verte inspirée du riz et de l'agriculture
- **Typographie :** Geist (Vercel) pour une lisibilité optimale
- **Composants :** shadcn/ui pour la cohérence et l'accessibilité
- **Animations :** Framer Motion pour les interactions fluides

## 📱 Responsive Design

- **Mobile First :** Optimisé pour tous les écrans
- **Performance :** Core Web Vitals optimisés
- **Accessibilité :** Conforme aux standards WCAG

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel --prod
```

### Autres plateformes

Le projet est compatible avec :

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

**OIA RIZ** - Organisation Interprofessionnelle Agricole du Riz

- Email : contact@oiariz.ci
- Site web : [www.oiariz.ci](https://www.oiariz.ci)

---

_Développé avec ❤️ pour promouvoir le riz ivoirien de qualité_
