import { Product } from '@/types/oia';

export const STATIC_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Riz local',
    slug: 'riz-local',
    description: 'OIA-RIZ encourage la production, la transformation et la commercialisation du riz local ivoirien. Nous proposons une diversité de variétés adaptées aux besoins des consommateurs et aux réalités agro-climatiques.',
    longDescription: 'Le riz local ivoirien est au cœur de notre mission. OIA-RIZ s\'engage à promouvoir ce produit de qualité, cultivé par nos producteurs membres selon des pratiques durables et respectueuses de l\'environnement. Nous offrons une gamme diversifiée de variétés adaptées aux différentes zones agro-climatiques de la Côte d\'Ivoire.',
    category: 'riz-complet',
    images: [
      {
        id: 'img1',
        url: '/images/riz-varietes/riz-local.png',
        alt: 'Riz local ivoirien',
        isPrimary: true,
        order: 0,
      }
    ],
    formats: [
      {
        id: 'format1',
        weight: 25,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 30000,
        currency: 'XOF',
      },
      {
        id: 'format2',
        weight: 50,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 58000,
        currency: 'XOF',
      }
    ],
    certifications: [
      {
        id: 'cert1',
        name: 'Agriculture Locale',
        description: 'Produit certifié issu de l\'agriculture locale ivoirienne',
        logo: '/images/certifications/agriculture-locale.png',
        issuer: 'OIA RIZ',
        validUntil: new Date('2024-12-31'),
      }
    ],
    nutritionalInfo: {
      caloriesPer100g: 365,
      protein: 7.5,
      carbohydrates: 78,
      fat: 0.7,
      fiber: 1.3,
      vitamins: ['B1', 'B3', 'B6'],
      minerals: ['Fer', 'Magnésium', 'Phosphore'],
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Riz paddy (non décortiqué)',
    slug: 'riz-paddy-non-decortiquer',
    description: 'Le riz paddy est la forme brute du riz avant transformation, provenant directement des rizières. Il est principalement cultivé par les producteurs membres d\'OIA-RIZ.',
    longDescription: 'Le riz paddy représente la matière première de base de notre filière. Cultivé par nos producteurs partenaires dans les différentes régions de la Côte d\'Ivoire, il constitue le point de départ de toute notre chaîne de valeur. Nous proposons plusieurs variétés performantes adaptées aux conditions locales.',
    category: 'riz-blanc',
    images: [
      {
        id: 'img2',
        url: '/images/riz-varietes/riz-paddy.png',
        alt: 'Riz paddy non décortiqué',
        isPrimary: true,
        order: 0,
      }
    ],
    formats: [
      {
        id: 'format3',
        weight: 50,
        unit: 'kg',
        packaging: 'Sac jute',
        price: 25000,
        currency: 'XOF',
      },
      {
        id: 'format4',
        weight: 100,
        unit: 'kg',
        packaging: 'Sac jute',
        price: 48000,
        currency: 'XOF',
      }
    ],
    certifications: [
      {
        id: 'cert2',
        name: 'Variétés Certifiées',
        description: 'Semences certifiées haute performance',
        logo: '/images/certifications/varietes-certifiees.png',
        issuer: 'OIA RIZ',
        validUntil: new Date('2024-12-31'),
      }
    ],
    nutritionalInfo: {
      caloriesPer100g: 380,
      protein: 8.0,
      carbohydrates: 77,
      fat: 2.2,
      fiber: 3.5,
      vitamins: ['B1', 'B3', 'B6', 'E'],
      minerals: ['Fer', 'Magnésium', 'Phosphore', 'Zinc'],
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Riz blanc usiné (décortiqué)',
    slug: 'riz-blanc-usine-decortiquer',
    description: 'Le riz blanc usiné est transformé localement par les unités de décorticage de l\'organisation. Il est prêt à la consommation et répond aux standards de qualité croissants.',
    longDescription: 'Notre riz blanc usiné est le résultat d\'un processus de transformation maîtrisé dans nos unités de décorticage partenaires. Prêt à la consommation, il répond aux standards de qualité les plus exigeants et aux attentes des consommateurs ivoiriens modernes.',
    category: 'riz-blanc',
    images: [
      {
        id: 'img3',
        url: '/images/riz-varietes/riz-blanc.png',
        alt: 'Riz blanc usiné décortiqué',
        isPrimary: true,
        order: 0,
      }
    ],
    formats: [
      {
        id: 'format5',
        weight: 1,
        unit: 'kg',
        packaging: 'Sac plastique',
        price: 1200,
        currency: 'XOF',
      },
      {
        id: 'format6',
        weight: 5,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 5800,
        currency: 'XOF',
      },
      {
        id: 'format7',
        weight: 25,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 28000,
        currency: 'XOF',
      }
    ],
    certifications: [
      {
        id: 'cert3',
        name: 'Qualité Premium',
        description: 'Certification qualité pour les produits premium',
        logo: '/images/certifications/qualite-premium.png',
        issuer: 'Standards CI',
        validUntil: new Date('2024-12-31'),
      }
    ],
    nutritionalInfo: {
      caloriesPer100g: 365,
      protein: 7.5,
      carbohydrates: 78,
      fat: 0.7,
      fiber: 1.3,
      vitamins: ['B1', 'B3', 'B6'],
      minerals: ['Fer', 'Magnésium', 'Phosphore'],
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '4',
    name: 'Riz étuvé (parboiled)',
    slug: 'riz-etuve-parboiled',
    description: 'Le riz étuvé est traité à la vapeur avant le décorticage. Ce processus permet de mieux préserver les nutriments. Il est plus résistant à la cuisson et très apprécié.',
    longDescription: 'Le riz étuvé bénéficie d\'un processus de traitement à la vapeur avant décorticage qui lui confère des qualités nutritionnelles et culinaires exceptionnelles. Cette méthode traditionnelle permet de préserver les nutriments tout en donnant au riz une texture unique et une résistance à la cuisson très appréciée.',
    category: 'riz-etuve',
    images: [
      {
        id: 'img4',
        url: '/images/riz-varietes/riz-etuve.png',
        alt: 'Riz étuvé parboiled',
        isPrimary: true,
        order: 0,
      }
    ],
    formats: [
      {
        id: 'format8',
        weight: 1,
        unit: 'kg',
        packaging: 'Sac plastique',
        price: 1400,
        currency: 'XOF',
      },
      {
        id: 'format9',
        weight: 5,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 6800,
        currency: 'XOF',
      },
      {
        id: 'format10',
        weight: 25,
        unit: 'kg',
        packaging: 'Sac tissé',
        price: 33000,
        currency: 'XOF',
      }
    ],
    certifications: [
      {
        id: 'cert4',
        name: 'Méthode Traditionnelle',
        description: 'Étuvé selon les méthodes traditionnelles ivoiriennes',
        logo: '/images/certifications/methode-traditionnelle.png',
        issuer: 'OIA RIZ',
        validUntil: new Date('2024-12-31'),
      },
      {
        id: 'cert5',
        name: 'Nutrition Préservée',
        description: 'Processus préservant les nutriments naturels',
        logo: '/images/certifications/nutrition-preservee.png',
        issuer: 'Labo Nutrition CI',
        validUntil: new Date('2024-12-31'),
      }
    ],
    nutritionalInfo: {
      caloriesPer100g: 360,
      protein: 8.2,
      carbohydrates: 77,
      fat: 0.9,
      fiber: 2.1,
      vitamins: ['B1', 'B3', 'B6', 'B9'],
      minerals: ['Fer', 'Magnésium', 'Phosphore', 'Zinc'],
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  }
];

// Variétés disponibles pour le riz paddy
export const RICE_VARIETIES = [
  {
    name: "NERICA (New Rice for Africa)",
    description: "Variétés hybrides à haut rendement adaptées aux zones de savane"
  },
  {
    name: "WITA 9",
    description: "Riz irrigué à haut potentiel, très apprécié pour sa productivité"
  },
  {
    name: "ORYLUX 6",
    description: "Riz parfumé, apprécié pour sa qualité culinaire"
  },
  {
    name: "BG90-2",
    description: "Variété traditionnelle utilisée en zones irriguées"
  }
];