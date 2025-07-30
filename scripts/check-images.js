#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Images référencées dans le code
const expectedImages = [
  'images/riz-varietes/riz-local.png',
  'images/riz-varietes/riz-paddy.png', 
  'images/riz-varietes/riz-blanc.png',
  'images/riz-varietes/riz-etuve.png',
  'images/OIA_RIZ_LOGO.jpg',
  'images/apropos.jpeg',
  'images/champs-riz.jpg'
];

console.log('🔍 Vérification des images...\n');

const publicDir = path.join(__dirname, '..', 'public');
let allImagesPresent = true;

expectedImages.forEach(imagePath => {
  const fullPath = path.join(publicDir, imagePath);
  const exists = fs.existsSync(fullPath);
  
  if (exists) {
    const stats = fs.statSync(fullPath);
    console.log(`✅ ${imagePath} (${Math.round(stats.size / 1024)} KB)`);
  } else {
    console.log(`❌ ${imagePath} - MANQUANT`);
    allImagesPresent = false;
  }
});

console.log('\n📁 Structure du dossier images :');
const imagesDir = path.join(publicDir, 'images');
if (fs.existsSync(imagesDir)) {
  const listDirectory = (dir, indent = '') => {
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const itemPath = path.join(dir, item);
      const stats = fs.statSync(itemPath);
      const relativePath = path.relative(publicDir, itemPath);
      
      if (stats.isDirectory()) {
        console.log(`${indent}📂 ${item}/`);
        listDirectory(itemPath, indent + '  ');
      } else {
        const sizeKB = Math.round(stats.size / 1024);
        console.log(`${indent}🖼️  ${item} (${sizeKB} KB)`);
      }
    });
  };
  
  listDirectory(imagesDir);
} else {
  console.log('❌ Le dossier images n\'existe pas !');
  allImagesPresent = false;
}

console.log('\n📊 Résumé :');
if (allImagesPresent) {
  console.log('✅ Toutes les images requises sont présentes');
} else {
  console.log('❌ Certaines images sont manquantes');
  console.log('\n💡 Solutions possibles :');
  console.log('1. Vérifiez que les images sont dans le bon dossier');
  console.log('2. Vérifiez la casse des noms de fichiers');
  console.log('3. Assurez-vous que les images ont été téléchargées lors du déploiement');
}

process.exit(allImagesPresent ? 0 : 1);