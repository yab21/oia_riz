import { OrganizationMember } from "@/types/oia";
import { STATIC_ORGANIZATION, ORGANIZATION_STATS } from "@/data/organization";

/**
 * Service de gestion de l'organisation avec données statiques
 */
export class OrganizationService {
  /**
   * Récupère tous les membres de l'organisation
   */
  static async getAllOrgMembers(): Promise<OrganizationMember[]> {
    try {
      return STATIC_ORGANIZATION.filter(member => member.isActive);
    } catch {
      return [];
    }
  }

  /**
   * Récupère les membres par niveau hiérarchique
   */
  static async getOrgMembersByLevel(level: string): Promise<OrganizationMember[]> {
    try {
      return STATIC_ORGANIZATION.filter(
        member => member.isActive && member.level === level
      );
    } catch {
      return [];
    }
  }

  /**
   * Récupère un membre par son ID
   */
  static async getOrgMemberById(id: string): Promise<OrganizationMember | null> {
    try {
      const member = STATIC_ORGANIZATION.find(
        member => member.id === id && member.isActive
      );
      return member || null;
    } catch {
      return null;
    }
  }

  /**
   * Récupère la hiérarchie organisationnelle
   */
  static async getOrganizationHierarchy(): Promise<{
    [level: string]: OrganizationMember[];
  }> {
    try {
      const members = STATIC_ORGANIZATION.filter(member => member.isActive);
      const hierarchy: { [level: string]: OrganizationMember[] } = {};

      // Définir l'ordre des niveaux hiérarchiques
      const levelOrder = [
        'governance', // Assemblée Générale, Conseil d'Administration
        'supervision', // Commissaire du Gouvernement
        'control', // Commissaire aux Comptes
        'mediation', // Comité de Conciliation
        'direction', // Direction Exécutive
        'management', // Chargés et Responsables
      ];

      // Grouper les membres par niveau
      members.forEach(member => {
        if (!hierarchy[member.level]) {
          hierarchy[member.level] = [];
        }
        hierarchy[member.level].push(member);
      });

      // Trier selon l'ordre hiérarchique
      const sortedHierarchy: { [level: string]: OrganizationMember[] } = {};
      levelOrder.forEach(level => {
        if (hierarchy[level]) {
          sortedHierarchy[level] = hierarchy[level];
        }
      });

      // Ajouter les niveaux non prévus à la fin
      Object.keys(hierarchy).forEach(level => {
        if (!levelOrder.includes(level)) {
          sortedHierarchy[level] = hierarchy[level];
        }
      });

      return sortedHierarchy;
    } catch {
      return {};
    }
  }

  /**
   * Récupère les statistiques de l'organisation
   */
  static async getOrganizationStats(): Promise<typeof ORGANIZATION_STATS> {
    try {
      return ORGANIZATION_STATS;
    } catch {
      return {
        totalMembers: 0,
        activeProducers: 0,
        processors: 0,
        distributors: 0,
        regions: 0,
        cooperatives: 0,
        processingUnits: 0,
        foundationYear: 2017,
      };
    }
  }

  /**
   * Récupère les membres par région
   */
  static async getOrgMembersByRegion(region: string): Promise<OrganizationMember[]> {
    try {
      return STATIC_ORGANIZATION.filter(
        member => member.isActive && member.region === region
      );
    } catch {
      return [];
    }
  }

  /**
   * Récupère les régions disponibles
   */
  static async getAvailableRegions(): Promise<string[]> {
    try {
      const regions = Array.from(
        new Set(
          STATIC_ORGANIZATION
            .filter(member => member.isActive && member.region)
            .map(member => member.region!)
        )
      );
      return regions.sort();
    } catch {
      return [];
    }
  }

  /**
   * Récupère les départements disponibles
   */
  static async getAvailableDepartments(): Promise<string[]> {
    try {
      const departments = Array.from(
        new Set(
          STATIC_ORGANIZATION
            .filter(member => member.isActive)
            .map(member => member.department)
            .filter(Boolean)
        )
      );
      return departments.sort();
    } catch {
      return [];
    }
  }

  /**
   * Recherche de membres
   */
  static async searchMembers(
    query: string,
    filters?: {
      level?: string;
      department?: string;
      region?: string;
      limit?: number;
    }
  ): Promise<OrganizationMember[]> {
    try {
      let members = STATIC_ORGANIZATION.filter(member => member.isActive);

      // Filtrage par recherche textuelle
      if (query.trim()) {
        const searchTerm = query.toLowerCase();
        members = members.filter(
          member =>
            member.name.toLowerCase().includes(searchTerm) ||
            member.role.toLowerCase().includes(searchTerm) ||
            member.department.toLowerCase().includes(searchTerm) ||
            (member.bio && member.bio.toLowerCase().includes(searchTerm))
        );
      }

      // Filtrage par niveau
      if (filters?.level) {
        members = members.filter(member => member.level === filters.level);
      }

      // Filtrage par département
      if (filters?.department) {
        members = members.filter(member => member.department === filters.department);
      }

      // Filtrage par région
      if (filters?.region) {
        members = members.filter(member => member.region === filters.region);
      }

      // Limitation des résultats
      if (filters?.limit) {
        members = members.slice(0, filters.limit);
      }

      return members;
    } catch {
      return [];
    }
  }

  /**
   * Génère un slug à partir du nom
   */
  static generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
      .replace(/\s+/g, "-") // Remplace les espaces par des tirets
      .replace(/-+/g, "-") // Supprime les tirets multiples
      .trim();
  }

  /**
   * Formate la date d'adhésion
   */
  static formatJoinedDate(date: Date, locale: string = "fr-FR"): string {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
    }).format(date);
  }

  /**
   * Calcule l'ancienneté d'un membre
   */
  static calculateSeniority(joinedDate: Date): number {
    const now = new Date();
    const diffInMs = now.getTime() - joinedDate.getTime();
    const diffInYears = diffInMs / (1000 * 60 * 60 * 24 * 365.25);
    return Math.floor(diffInYears);
  }
}

// Utilitaires pour l'organisation
export const organizationUtils = {
  getLevelColor: (level: string) => {
    const colors: Record<string, string> = {
      'governance': 'from-red-500 to-red-600',
      'supervision': 'from-blue-500 to-blue-600', 
      'control': 'from-purple-500 to-purple-600',
      'mediation': 'from-orange-500 to-orange-600',
      'direction': 'from-green-500 to-green-600',
      'management': 'from-amber-500 to-amber-600',
    };
    return colors[level] || 'from-gray-500 to-gray-600';
  },
  
  getLevelLabel: (level: string) => {
    const labels: Record<string, string> = {
      'governance': 'Gouvernance',
      'supervision': 'Supervision',
      'control': 'Contrôle',
      'mediation': 'Médiation', 
      'direction': 'Direction',
      'management': 'Management',
    };
    return labels[level] || level;
  }
};

// Fonctions utilitaires pour les composants
export const getAllOrgMembers = OrganizationService.getAllOrgMembers;
export const getOrgMembersByLevel = OrganizationService.getOrgMembersByLevel;
export const getOrgMemberById = OrganizationService.getOrgMemberById;
export const getOrganizationHierarchy = OrganizationService.getOrganizationHierarchy;
export const getOrganizationStats = OrganizationService.getOrganizationStats;
export const getOrgMembersByRegion = OrganizationService.getOrgMembersByRegion;