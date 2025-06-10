# Script PowerShell pour déployer le projet OIA RIZ vers GitHub
# Utilisation: .\scripts\deploy-to-github.ps1

Write-Host "🌾 Déploiement du projet OIA RIZ vers GitHub" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Vérifier si on est dans le bon répertoire
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Erreur: Ce script doit être exécuté depuis la racine du projet" -ForegroundColor Red
    exit 1
}

# Vérifier si git est initialisé
if (-not (Test-Path ".git")) {
    Write-Host "📦 Initialisation du repository Git..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Vérifier le statut git
Write-Host "📋 Vérification du statut Git..." -ForegroundColor Yellow
git status

# Ajouter tous les fichiers
Write-Host "📁 Ajout des fichiers..." -ForegroundColor Yellow
git add .

# Créer le commit initial
Write-Host "💾 Création du commit..." -ForegroundColor Yellow
$commitMessage = @"
feat: initial commit - OIA RIZ website

🌾 Site web officiel de l'Organisation Interprofessionnelle Agricole du Riz

Features:
- Next.js 15 application with TypeScript
- Sanity CMS integration for content management
- Tailwind CSS + shadcn/ui for styling
- Authentication with NextAuth.js
- Email functionality with Resend
- Product catalog and news system
- Organization structure management
- Contact forms and newsletter
- SEO optimization and performance monitoring
- Responsive design and accessibility
- Google Maps integration
- File upload and image gallery
- Multi-language support ready

Tech Stack:
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS + shadcn/ui
- CMS: Sanity
- Auth: NextAuth.js
- Email: Resend + React Email
- Analytics: Vercel Analytics
- Package Manager: pnpm
"@

git commit -m $commitMessage

# Demander l'URL du repository
$repoUrl = Read-Host "🔗 Entrez l'URL de votre repository GitHub (ex: https://github.com/James10192/OIA-RIZ.git)"

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "❌ URL du repository requise" -ForegroundColor Red
    exit 1
}

# Ajouter l'origine remote
Write-Host "🔗 Configuration du remote origin..." -ForegroundColor Yellow
try {
    git remote add origin $repoUrl
} catch {
    Write-Host "⚠️  Remote origin existe déjà, mise à jour..." -ForegroundColor Yellow
    git remote set-url origin $repoUrl
}

# Pousser vers GitHub
Write-Host "🚀 Push vers GitHub..." -ForegroundColor Yellow
try {
    git push -u origin main
    Write-Host "✅ Projet déployé avec succès sur GitHub!" -ForegroundColor Green
    Write-Host "🌐 Votre repository: $repoUrl" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Erreur lors du push. Vérifiez vos permissions GitHub." -ForegroundColor Red
    Write-Host "💡 Assurez-vous d'avoir créé le repository sur GitHub.com" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "🎉 Déploiement terminé!" -ForegroundColor Green
Write-Host "📝 Prochaines étapes:" -ForegroundColor Yellow
Write-Host "   1. Configurer les variables d'environnement (.env.local)" -ForegroundColor White
Write-Host "   2. Configurer Sanity CMS" -ForegroundColor White
Write-Host "   3. Déployer sur Vercel ou votre plateforme préférée" -ForegroundColor White
Write-Host ""
Write-Host "🌾 Merci de contribuer au développement du riz ivoirien!" -ForegroundColor Green 