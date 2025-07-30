# 🚀 Déploiement OIA RIZ sur Hostinger - CORRECTION IMAGES

## 🔍 Problème Identifié
Les images de la page `/produits/` ne s'affichent pas en production sur Hostinger alors qu'elles fonctionnent en développement.

## ✅ Solutions Mises en Place

### 1. 🛠️ Composant d'Image Robuste
- Gestion d'erreurs améliorée avec fallbacks multiples
- Loading states avec indicateurs visuels
- Logs de debug pour identifier les problèmes
- Désactivation de l'optimisation d'images Next.js en production

### 2. 🔧 Configuration Next.js Optimisée  
- `unoptimized: true` pour éviter les problèmes d'optimisation
- Suppression des références Sanity
- Configuration adaptée à l'export statique

### 3. 🧪 Outils de Diagnostic
- Script de vérification des images (`npm run check-images`)
- Page de test HTML (`/test-images.html`) accessible en production
- Logs détaillés pour identifier les images manquantes

## 🚀 Instructions de Redéploiement

### Étape 1 : Build local
```bash
# Installer les dépendances (si nécessaire)
npm install

# Vérifier que toutes les images sont présentes
npm run check-images

# Build du projet avec les corrections
npm run build
```

### Étape 2 : Vérification avant upload
Vérifiez que le dossier `out/images/` contient bien tous les fichiers :
- ✅ `riz-varietes/riz-local.png`
- ✅ `riz-varietes/riz-paddy.png` 
- ✅ `riz-varietes/riz-blanc.png`
- ✅ `riz-varietes/riz-etuve.png`
- ✅ `OIA_RIZ_LOGO.jpg`
- ✅ `apropos.jpeg`
- ✅ `test-images.html` (page de diagnostic)

### 2. Configuration Hostinger

1. **Connectez-vous à votre panneau de contrôle Hostinger**
2. **Accédez au gestionnaire de fichiers** ou utilisez FTP
3. **Naviguez vers le dossier `public_html`** de votre domaine

### 3. Upload des Fichiers

#### Option A: Via le Gestionnaire de Fichiers Hostinger

1. **Supprimez tous les fichiers** dans `public_html` (sauf si vous avez d'autres sites)
2. **Uploadez tous les fichiers** du dossier `out/` généré par Next.js
3. **Copiez le fichier `.htaccess`** dans `public_html`

#### Option B: Via FTP

```bash
# Utilisez un client FTP (FileZilla, WinSCP, etc.)
# Connectez-vous à votre serveur Hostinger
# Uploadez le contenu du dossier `out/` vers `public_html`
```

### 4. Structure des Fichiers

Votre `public_html` devrait contenir :

```
public_html/
├── .htaccess
├── index.html
├── _next/
├── images/
├── actualites/
├── a-propos/
├── contact/
├── produits/
└── ... (autres fichiers)
```

### 5. Configuration SSL (Recommandé)

1. **Activez SSL** dans votre panneau Hostinger
2. **Décommentez les lignes HTTPS** dans `.htaccess` si nécessaire

### 6. Test du Site

1. **Visitez votre domaine** pour vérifier que tout fonctionne
2. **Testez la navigation** entre les pages
3. **Vérifiez les images** et les liens

## Configuration des Variables d'Environnement

Si vous utilisez des variables d'environnement, créez un fichier `.env.local` :

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=votre_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=votre_token

# Email (si utilisé)
RESEND_API_KEY=votre_resend_key

# Analytics (si utilisé)
NEXT_PUBLIC_GA_ID=votre_ga_id
```

## Optimisations Recommandées

### 1. Cache et Performance

Le fichier `.htaccess` inclut déjà :

- Cache pour les assets statiques
- Compression Gzip
- Headers de sécurité

### 2. Images

- Utilisez des formats optimisés (WebP, AVIF)
- Compressez les images avant upload
- Utilisez des tailles appropriées

### 3. Monitoring

- Configurez Google Analytics
- Surveillez les performances avec Google PageSpeed Insights
- Configurez les alertes d'erreur

## Dépannage

### Problèmes Courants

1. **Pages 404** : Vérifiez que `.htaccess` est bien uploadé
2. **Images manquantes** : Vérifiez les chemins dans `public/images/`
3. **Erreurs 500** : Vérifiez les logs d'erreur dans Hostinger

### Logs d'Erreur

Pour voir les logs d'erreur :

1. **Panneau Hostinger** → **Logs** → **Error Logs**
2. **Vérifiez les erreurs** et corrigez-les

## Mise à Jour du Site

Pour mettre à jour votre site :

1. **Faites les modifications** en local
2. **Testez en local** : `npm run dev`
3. **Rebuild** : `npm run build:static`
4. **Uploadez les nouveaux fichiers** vers `public_html`

## Support

- **Documentation Hostinger** : https://www.hostinger.com/help
- **Support technique** : Via le chat ou tickets dans votre panneau Hostinger

## Notes Importantes

- Le site est maintenant en **export statique**, certaines fonctionnalités dynamiques peuvent ne pas fonctionner
- Les API routes ne fonctionneront pas (utilisez des services externes si nécessaire)
- Les images sont optimisées pour l'export statique
- Le site est optimisé pour les performances et le SEO
