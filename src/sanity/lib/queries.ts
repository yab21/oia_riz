import { defineQuery } from "next-sanity";

// Requête pour récupérer les informations de l'organisation
export const ORGANIZATION_QUERY = defineQuery(`
  *[_type == "organization"][0] {
    _id,
    name,
    description,
    mission,
    vision,
    values,
    founded,
    headquarters {
      street,
      city,
      region,
      country,
      postalCode,
      coordinates
    }
  }
`);

// Requête pour récupérer tous les produits actifs
export const PRODUCTS_QUERY = defineQuery(`
  *[_type == "product" && isActive == true] | order(name asc) {
    _id,
    name,
    description,
    longDescription,
    category,
    formats[] {
      weight,
      unit,
      packaging,
      price,
      currency
    },
    certifications[] {
      name,
      description,
      logo,
      issuer,
      validUntil
    },
    nutritionalInfo,
    images[] {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt,
      isPrimary,
      order
    },
    isActive,
    _createdAt,
    _updatedAt
  }
`);

// Requête pour récupérer un produit spécifique par ID
export const PRODUCT_BY_ID_QUERY = defineQuery(`
  *[_type == "product" && _id == $id][0] {
    _id,
    name,
    description,
    longDescription,
    category,
    formats[] {
      weight,
      unit,
      packaging,
      price,
      currency
    },
    certifications[] {
      name,
      description,
      logo,
      issuer,
      validUntil
    },
    nutritionalInfo,
    images[] {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt,
      isPrimary,
      order
    },
    isActive,
    _createdAt,
    _updatedAt
  }
`);

// Requête pour récupérer les membres de l'organisation
export const ORG_MEMBERS_QUERY = defineQuery(`
  *[_type == "orgMember" && isActive == true] | order(level asc, name asc) {
    _id,
    name,
    firstName,
    lastName,
    position,
    level,
    region,
    bio,
    photo {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    contact {
      email,
      phone
    },
    startDate,
    isActive
  }
`);

// Requête pour récupérer les membres par niveau hiérarchique
export const ORG_MEMBERS_BY_LEVEL_QUERY = defineQuery(`
  *[_type == "orgMember" && isActive == true && level == $level] | order(name asc) {
    _id,
    name,
    firstName,
    lastName,
    position,
    level,
    region,
    bio,
    photo {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    contact {
      email,
      phone
    },
    startDate,
    isActive
  }
`);

// Requête pour récupérer les articles d'actualités publiés
export const NEWS_ARTICLES_QUERY = defineQuery(`
  *[_type == "newsArticle" && isPublished == true] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    content,
    featuredImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    author {
      name,
      role,
      bio,
      avatar {
        asset->{
          _id,
          url
        }
      }
    },
    category,
    tags,
    publishedAt,
    _updatedAt,
    seo {
      title,
      description,
      keywords,
      ogImage {
        asset->{
          _id,
          url
        }
      }
    }
  }
`);

// Requête pour récupérer un article spécifique par slug
export const NEWS_ARTICLE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "newsArticle" && slug.current == $slug && isPublished == true][0] {
    _id,
    title,
    slug,
    excerpt,
    content,
    featuredImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    author {
      name,
      role,
      bio,
      avatar {
        asset->{
          _id,
          url
        }
      }
    },
    category,
    tags,
    publishedAt,
    _updatedAt,
    seo {
      title,
      description,
      keywords,
      ogImage {
        asset->{
          _id,
          url
        }
      }
    }
  }
`);

// Requête pour récupérer les articles récents (pour la page d'accueil)
export const RECENT_NEWS_QUERY = defineQuery(`
  *[_type == "newsArticle" && isPublished == true] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    category,
    publishedAt
  }
`);

// Requête pour récupérer les articles par catégorie
export const NEWS_BY_CATEGORY_QUERY = defineQuery(`
  *[_type == "newsArticle" && isPublished == true && category == $category] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    category,
    publishedAt
  }
`);
