import { NewsArticle } from '@/types/oia';

export const STATIC_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Assemblée Générale de l\'OIA-RIZ',
    slug: 'assemblee-generale-oia-riz-2022',
    excerpt: 'L\'Organisation Interprofessionnelle Agricole de la filière Riz (OIA-RIZ) a tenu son Assemblée Générale annuelle à Yamoussoukro, réunissant les représentants des producteurs, transformateurs et distributeurs.',
    content: `L'Organisation Interprofessionnelle Agricole de la filière Riz (OIA-RIZ) a tenu son Assemblée Générale annuelle à Yamoussoukro, réunissant les représentants des producteurs, transformateurs et distributeurs.

## Au cœur de cette session

**L'élection des nouveaux membres du Conseil d'Administration** - Un processus démocratique qui a permis de renouveler les instances dirigeantes de l'organisation.

**Le renouvellement du Président de l'OIA-RIZ, désormais confié à Monsieur Diabaté Mory** - Une transition importante pour l'avenir de la filière riz ivoirienne.

## Conclusion

Cette session s'est déroulée dans une atmosphère conviviale et constructive, avec l'engagement renouvelé des membres pour une filière riz structurée, compétitive et durable. De nombreuses figures du secteur ont participé à cet événement majeur.`,
    featuredImage: '/images/Photos_article_du_blog/a1.jpg',
    category: 'evenements',
    author: {
      id: 'oia-admin',
      name: 'Administration OIA-RIZ',
      role: 'Équipe Communications',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['assemblée générale', 'élections', 'gouvernance', 'yamoussoukro'],
    publishedAt: new Date('2022-01-22'),
    updatedAt: new Date('2022-01-22'),
    isPublished: true,
    isFeatured: true,
    location: 'Hôtel des Parlementaires, Yamoussoukro',
    eventDate: {
      start: new Date('2022-01-19'),
      end: new Date('2022-01-22'),
    },
    images: [
      {
        id: 'img1',
        url: '/images/Photos_article_du_blog/a1.jpg',
        alt: 'Photo de groupe de l\'Assemblée Générale OIA-RIZ',
        caption: 'Assemblée Générale OIA-RIZ - Yamoussoukro, janvier 2022',
      },
      {
        id: 'img2',
        url: '/images/Photos_article_du_blog/a2.jpg',
        alt: 'Poignée de main lors de l\'Assemblée Générale',
        caption: 'Moments d\'échanges entre les participants',
      },
      {
        id: 'img3',
        url: '/images/Photos_article_du_blog/a3.jpg',
        alt: 'Présentation lors de l\'Assemblée Générale',
        caption: 'Présentation des activités de l\'organisation',
      }
    ],
  },
  {
    id: '2',
    title: 'Nouvelle récolte de riz 2024',
    slug: 'nouvelle-recolte-riz-2024',
    excerpt: 'La campagne rizicole 2024 s\'annonce prometteuse avec l\'introduction de nouvelles variétés à haut rendement et l\'amélioration des techniques de production.',
    content: `La campagne rizicole 2024 marque une étape importante dans le développement de la filière riz en Côte d'Ivoire.

## Innovations de cette campagne

**Introduction de variétés NERICA améliorées** - Des semences à haut rendement adaptées aux conditions climatiques locales.

**Formation renforcée des producteurs** - Plus de 500 producteurs ont bénéficié de formations sur les nouvelles techniques de culture.

**Amélioration des infrastructures** - Réhabilitation de plusieurs périmètres irrigués dans les régions du Nord.

## Résultats attendus

Cette campagne devrait permettre d'atteindre une production de 800 000 tonnes de riz paddy, soit une augmentation de 15% par rapport à 2023.`,
    featuredImage: '/images/producteurs-champs.jpg',
    category: 'actualites',
    author: {
      id: 'oia-tech',
      name: 'Service Technique OIA-RIZ',
      role: 'Équipe Technique',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['récolte', 'production', 'NERICA', 'formation'],
    publishedAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-15'),
    isPublished: true,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Certification bio OIA-RIZ',
    slug: 'certification-bio-oia-riz',
    excerpt: 'OIA-RIZ obtient la certification biologique pour ses produits premium, renforçant son engagement vers une agriculture durable.',
    content: `OIA-RIZ franchit une nouvelle étape dans son engagement vers une agriculture durable avec l'obtention de la certification biologique.

## Un processus rigoureux

**Audit complet des pratiques** - Vérification de toutes les étapes de production selon les standards biologiques.

**Formation des producteurs bio** - Accompagnement technique pour la transition vers l'agriculture biologique.

**Traçabilité renforcée** - Mise en place d'un système de suivi complet de la semence au consommateur.

## Impact sur la filière

Cette certification ouvre de nouveaux marchés et répond à la demande croissante des consommateurs pour des produits sains et respectueux de l'environnement.`,
    featuredImage: '/images/certification-qualite.jpg',
    category: 'innovations',
    author: {
      id: 'oia-qualite',
      name: 'Service Qualité OIA-RIZ',
      role: 'Responsable Certification',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['certification', 'bio', 'qualité', 'durabilité'],
    publishedAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    isPublished: true,
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Partenariat avec les coopératives locales',
    slug: 'partenariat-cooperatives-locales',
    excerpt: 'Signature d\'accords de partenariat avec 25 coopératives rizicoles pour renforcer la structuration de la filière.',
    content: `OIA-RIZ renforce sa stratégie de structuration de la filière à travers de nouveaux partenariats avec les coopératives locales.

## Objectifs du partenariat

**Structuration de l'offre** - Organiser la production pour répondre aux besoins du marché.

**Amélioration de la qualité** - Accompagnement technique pour l'amélioration des pratiques.

**Accès au financement** - Faciliter l'accès des producteurs aux crédits agricoles.

## Résultats attendus

Ces partenariats concernent plus de 2000 producteurs et devraient permettre d'augmenter la production de qualité de 30%.`,
    featuredImage: '/images/apropos.jpeg',
    category: 'partenariats',
    author: {
      id: 'oia-partenariats',
      name: 'Service Partenariats OIA-RIZ',
      role: 'Chargé des Relations',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['partenariat', 'coopératives', 'structuration', 'producteurs'],
    publishedAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    isPublished: true,
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Innovation en agriculture durable',
    slug: 'innovation-agriculture-durable',
    excerpt: 'Lancement du programme d\'innovation pour une agriculture durable avec l\'introduction de technologies respectueuses de l\'environnement.',
    content: `OIA-RIZ lance son programme d'innovation pour une agriculture durable, intégrant les dernières technologies respectueuses de l'environnement.

## Technologies introduites

**Système d'irrigation intelligent** - Optimisation de l'usage de l'eau grâce aux capteurs connectés.

**Fertilisation biologique** - Utilisation de bio-fertilisants pour réduire l'impact environnemental.

**Monitoring par drone** - Surveillance des cultures pour une intervention ciblée.

## Impact environnemental

Ce programme vise à réduire de 40% l'usage des intrants chimiques tout en maintenant les rendements.`,
    featuredImage: '/images/champs-riz.jpg',
    category: 'innovations',
    author: {
      id: 'oia-innovation',
      name: 'Service Innovation OIA-RIZ',
      role: 'Responsable R&D',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['innovation', 'durable', 'technologie', 'environnement'],
    publishedAt: new Date('2024-04-05'),
    updatedAt: new Date('2024-04-05'),
    isPublished: true,
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Exportation du riz ivoirien',
    slug: 'exportation-riz-ivoirien',
    excerpt: 'Premier envoi de riz ivoirien certifié vers les marchés régionaux, marquant une étape importante dans la stratégie d\'exportation.',
    content: `OIA-RIZ franchit une étape historique avec le premier envoi de riz ivoirien certifié vers les marchés d'exportation régionaux.

## Marchés ciblés

**Afrique de l'Ouest** - Mali, Burkina Faso et Ghana comme premiers marchés d'exportation.

**Standards internationaux** - Respect des normes de qualité et de sécurité alimentaire.

**Traçabilité complète** - Système de suivi depuis la production jusqu'à l'exportation.

## Perspectives d'avenir

Cette première exportation ouvre la voie à une stratégie d'expansion régionale ambitieuse pour le riz ivoirien.`,
    featuredImage: '/images/riz-varietes/riz-blanc.png',
    category: 'actualites',
    author: {
      id: 'oia-export',
      name: 'Service Export OIA-RIZ',
      role: 'Responsable Export',
      avatar: '/images/OIA_RIZ_LOGO.jpg',
    },
    tags: ['exportation', 'marché régional', 'qualité', 'expansion'],
    publishedAt: new Date('2024-05-15'),
    updatedAt: new Date('2024-05-15'),
    isPublished: true,
    isFeatured: true,
  }
];