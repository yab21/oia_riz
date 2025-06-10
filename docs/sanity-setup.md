# Configuration Sanity.io - OIA RIZ

## Vue d'ensemble

Ce document décrit la configuration complète de Sanity.io comme CMS headless pour le site web OIA RIZ.

## Configuration du projet

### Informations du projet

- **Project ID**: `mm3swyd6`
- **Dataset**: `production`
- **API Version**: `2024-01-01`
- **Studio URL**: `/studio`

### Variables d'environnement requises

Créez un fichier `.env.local` avec les variables suivantes :

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=mm3swyd6
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_READ_TOKEN=your-read-token
SANITY_REVALIDATE_SECRET=your-random-secret-string
```

### Obtenir le token API

1. Allez sur [sanity.io/manage](https://sanity.io/manage)
2. Sélectionnez le projet `oia_riz (mm3swyd6)`
3. Naviguez vers "API" → "Tokens"
4. Créez un nouveau token avec les permissions "Viewer"
5. Copiez le token dans `SANITY_API_READ_TOKEN`

## Schémas de contenu

### 1. Organization (`organization`)

Informations sur l'organisation OIA RIZ :

- Nom, description, mission, vision, valeurs
- Siège social avec adresse complète
- Date de fondation

### 2. Product (`product`)

Catalogue des produits de riz :

- Informations de base (nom, description, catégorie)
- Formats disponibles (poids, emballage, prix)
- Certifications (bio, qualité, etc.)
- Informations nutritionnelles
- Galerie d'images
- Statut actif/inactif

### 3. OrgMember (`orgMember`)

Membres de l'organisation :

- Informations personnelles (nom, prénom, position)
- Niveau hiérarchique (président CA, bureau exécutif, etc.)
- Région d'activité
- Photo et biographie
- Coordonnées de contact
- Statut actif/inactif

### 4. NewsArticle (`newsArticle`)

Articles d'actualités :

- Titre, slug, extrait, contenu complet
- Image mise en avant
- Auteur avec informations
- Catégorie et tags
- Métadonnées SEO
- Statut publié/brouillon

## Structure des fichiers

```
src/sanity/
├── env.ts                 # Variables d'environnement
├── lib/
│   ├── client.ts         # Client Sanity et utilitaires
│   ├── image.ts          # Utilitaires pour les images
│   └── queries.ts        # Requêtes GROQ
└── schemas/
    ├── index.ts          # Export de tous les schémas
    ├── organization.ts   # Schéma organisation
    ├── product.ts        # Schéma produits
    ├── orgMember.ts      # Schéma membres
    └── newsArticle.ts    # Schéma actualités
```

## Requêtes GROQ disponibles

### Requêtes principales

- `ORGANIZATION_QUERY` - Informations de l'organisation
- `PRODUCTS_QUERY` - Tous les produits actifs
- `PRODUCT_BY_ID_QUERY` - Produit spécifique par ID
- `ORG_MEMBERS_QUERY` - Tous les membres actifs
- `ORG_MEMBERS_BY_LEVEL_QUERY` - Membres par niveau hiérarchique
- `NEWS_ARTICLES_QUERY` - Tous les articles publiés
- `NEWS_ARTICLE_BY_SLUG_QUERY` - Article spécifique par slug
- `RECENT_NEWS_QUERY` - Articles récents (3 derniers)
- `NEWS_BY_CATEGORY_QUERY` - Articles par catégorie

## Utilisation

### Récupération de données

```typescript
import { client } from "@/sanity/lib/client";
import { PRODUCTS_QUERY } from "@/sanity/lib/queries";

// Dans un composant Server
const products = await client.fetch(PRODUCTS_QUERY);

// Avec cache et revalidation
const products = await sanityFetch({
  query: PRODUCTS_QUERY,
  revalidate: 3600, // 1 heure
  tags: ["products"],
});
```

### Test de connexion

Une route API de test est disponible : `/api/test-sanity`

Elle retourne :

- Statut de la connexion
- Informations du projet
- Statistiques du contenu
- Configuration de l'environnement

## Studio Sanity

### Accès au Studio

- URL locale : `http://localhost:3000/studio`
- URL de production : `https://votre-domaine.com/studio`

### Structure du Studio

Le Studio est organisé en sections :

1. **Organisation** - Singleton pour les infos de l'organisation
2. **Produits** - Catalogue des produits de riz
3. **Membres** - Équipe et membres de l'organisation
4. **Actualités** - Articles et nouvelles

### Permissions

- **Administrateur** : Accès complet
- **Éditeur** : Création et modification de contenu
- **Contributeur** : Création de brouillons uniquement

## Déploiement

### Variables d'environnement de production

Assurez-vous de configurer toutes les variables d'environnement sur votre plateforme de déploiement :

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=mm3swyd6
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_READ_TOKEN=your-production-token
SANITY_REVALIDATE_SECRET=your-production-secret
```

### Webhooks (optionnel)

Pour la revalidation automatique, configurez un webhook Sanity pointant vers :
`https://votre-domaine.com/api/revalidate`

## Maintenance

### Mise à jour des schémas

1. Modifiez les schémas dans `src/sanity/schemas/`
2. Testez localement
3. Déployez les changements
4. Migrez les données si nécessaire

### Sauvegarde

- Les données sont automatiquement sauvegardées par Sanity
- Exportez régulièrement via `sanity dataset export`

### Monitoring

- Surveillez les logs d'erreur dans la console Sanity
- Utilisez la route `/api/test-sanity` pour vérifier la santé du système

## Support

- Documentation Sanity : [sanity.io/docs](https://sanity.io/docs)
- Documentation next-sanity : [github.com/sanity-io/next-sanity](https://github.com/sanity-io/next-sanity)
- Support OIA RIZ : Contactez l'équipe de développement
