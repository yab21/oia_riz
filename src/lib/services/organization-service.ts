import { client } from "@/lib/sanity/client";
import { OrgMember, OrganizationLevel } from "@/types/oia";

// GROQ queries pour les membres de l'organisation
const ORG_MEMBER_FIELDS = `
  _id,
  firstName,
  lastName,
  position,
  level,
  region,
  bio,
  "photo": photo.asset->url,
  "photoAlt": photo.alt,
  email,
  phone,
  startDate,
  isActive,
  order
`;

const ALL_ORG_MEMBERS_QUERY = `
  *[_type == "orgMember" && isActive == true] | order(level asc, order asc, lastName asc) {
    ${ORG_MEMBER_FIELDS}
  }
`;

const ORG_MEMBERS_BY_LEVEL_QUERY = `
  *[_type == "orgMember" && isActive == true && level == $level] | order(order asc, lastName asc) {
    ${ORG_MEMBER_FIELDS}
  }
`;

const ORG_MEMBER_BY_ID_QUERY = `
  *[_type == "orgMember" && _id == $id][0] {
    ${ORG_MEMBER_FIELDS}
  }
`;

const ORG_HIERARCHY_QUERY = `
  {
    "president": *[_type == "orgMember" && isActive == true && level == "president-ca"] | order(order asc, lastName asc) {
      ${ORG_MEMBER_FIELDS}
    },
    "bureau": *[_type == "orgMember" && isActive == true && level == "bureau-executif"] | order(order asc, lastName asc) {
      ${ORG_MEMBER_FIELDS}
    },
    "presidentsRegionaux": *[_type == "orgMember" && isActive == true && level == "president-regional"] | order(region asc, order asc, lastName asc) {
      ${ORG_MEMBER_FIELDS}
    },
    "membresCA": *[_type == "orgMember" && isActive == true && level == "membre-ca"] | order(order asc, lastName asc) {
      ${ORG_MEMBER_FIELDS}
    },
    "coordinateurs": *[_type == "orgMember" && isActive == true && level == "coordinateur"] | order(region asc, order asc, lastName asc) {
      ${ORG_MEMBER_FIELDS}
    }
  }
`;

// Interface pour la hiérarchie organisationnelle
export interface OrganizationHierarchy {
  president: OrgMember[];
  bureau: OrgMember[];
  presidentsRegionaux: OrgMember[];
  membresCA: OrgMember[];
  coordinateurs: OrgMember[];
}

// Interface pour les statistiques de l'organisation
export interface OrganizationStats {
  totalMembers: number;
  membersByLevel: Record<OrganizationLevel, number>;
  regions: string[];
  activeMembers: number;
}

/**
 * Récupère tous les membres actifs de l'organisation
 */
export async function getAllOrgMembers(): Promise<OrgMember[]> {
  try {
    const members = await client.fetch<any[]>(ALL_ORG_MEMBERS_QUERY);

    return members.map(member => ({
      ...member,
      id: member._id || member.id,
      name: `${member.firstName} ${member.lastName}`,
    }));
  } catch (error) {
    console.error("Erreur lors de la récupération des membres:", error);
    return [];
  }
}

/**
 * Récupère les membres par niveau hiérarchique
 */
export async function getOrgMembersByLevel(
  level: OrganizationLevel
): Promise<OrgMember[]> {
  try {
    const members = await client.fetch<any[]>(ORG_MEMBERS_BY_LEVEL_QUERY, {
      level,
    });

    return members.map(member => ({
      ...member,
      id: member._id || member.id,
      name: `${member.firstName} ${member.lastName}`,
    }));
  } catch (error) {
    console.error(
      `Erreur lors de la récupération des membres ${level}:`,
      error
    );
    return [];
  }
}

/**
 * Récupère un membre par son ID
 */
export async function getOrgMemberById(id: string): Promise<OrgMember | null> {
  try {
    const member = await client.fetch<any>(ORG_MEMBER_BY_ID_QUERY, {
      id,
    });

    if (!member) return null;

    return {
      ...member,
      id: member._id || member.id,
      name: `${member.firstName} ${member.lastName}`,
    };
  } catch (error) {
    console.error("Erreur lors de la récupération du membre:", error);
    return null;
  }
}

/**
 * Récupère la hiérarchie complète de l'organisation
 */
export async function getOrganizationHierarchy(): Promise<OrganizationHierarchy> {
  try {
    const hierarchy =
      await client.fetch<OrganizationHierarchy>(ORG_HIERARCHY_QUERY);

    // Transformer les données pour ajouter les champs calculés
    const transformMembers = (members: any[]): OrgMember[] =>
      members.map(member => ({
        ...member,
        id: member._id || member.id,
        name: `${member.firstName} ${member.lastName}`,
      }));

    return {
      president: transformMembers(hierarchy.president || []),
      bureau: transformMembers(hierarchy.bureau || []),
      presidentsRegionaux: transformMembers(
        hierarchy.presidentsRegionaux || []
      ),
      membresCA: transformMembers(hierarchy.membresCA || []),
      coordinateurs: transformMembers(hierarchy.coordinateurs || []),
    };
  } catch (error) {
    console.error("Erreur lors de la récupération de la hiérarchie:", error);
    return {
      president: [],
      bureau: [],
      presidentsRegionaux: [],
      membresCA: [],
      coordinateurs: [],
    };
  }
}

/**
 * Récupère les statistiques de l'organisation
 */
export async function getOrganizationStats(): Promise<OrganizationStats> {
  try {
    const members = await getAllOrgMembers();

    const membersByLevel = members.reduce(
      (acc, member) => {
        acc[member.level] = (acc[member.level] || 0) + 1;
        return acc;
      },
      {} as Record<OrganizationLevel, number>
    );

    const regions = [
      ...new Set(
        members.filter(member => member.region).map(member => member.region!)
      ),
    ].sort();

    return {
      totalMembers: members.length,
      membersByLevel,
      regions,
      activeMembers: members.filter(member => member.isActive).length,
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des statistiques:", error);
    return {
      totalMembers: 0,
      membersByLevel: {} as Record<OrganizationLevel, number>,
      regions: [],
      activeMembers: 0,
    };
  }
}

/**
 * Récupère les membres par région
 */
export async function getOrgMembersByRegion(
  region: string
): Promise<OrgMember[]> {
  try {
    const query = `
      *[_type == "orgMember" && isActive == true && region == $region] | order(level asc, order asc, lastName asc) {
        ${ORG_MEMBER_FIELDS}
      }
    `;

    const members = await client.fetch<any[]>(query, { region });

    return members.map(member => ({
      ...member,
      id: member._id || member.id,
      name: `${member.firstName} ${member.lastName}`,
    }));
  } catch (error) {
    console.error(
      `Erreur lors de la récupération des membres de ${region}:`,
      error
    );
    return [];
  }
}

/**
 * Utilitaires pour l'organigramme
 */
export const organizationUtils = {
  /**
   * Obtient le label d'un niveau hiérarchique
   */
  getLevelLabel: (level: OrganizationLevel): string => {
    const labels: Record<OrganizationLevel, string> = {
      "president-ca": "Président du Conseil d'Administration",
      "bureau-executif": "Bureau Exécutif",
      "president-regional": "Président Régional",
      "membre-ca": "Membre du Conseil d'Administration",
      coordinateur: "Coordinateur",
    };
    return labels[level] || level;
  },

  /**
   * Obtient la couleur associée à un niveau hiérarchique
   */
  getLevelColor: (level: OrganizationLevel): string => {
    const colors: Record<OrganizationLevel, string> = {
      "president-ca": "bg-green-600",
      "bureau-executif": "bg-orange-600",
      "president-regional": "bg-yellow-600",
      "membre-ca": "bg-blue-600",
      coordinateur: "bg-purple-600",
    };
    return colors[level] || "bg-gray-600";
  },

  /**
   * Obtient l'ordre de priorité d'un niveau hiérarchique
   */
  getLevelOrder: (level: OrganizationLevel): number => {
    const orders: Record<OrganizationLevel, number> = {
      "president-ca": 1,
      "bureau-executif": 2,
      "membre-ca": 3,
      "president-regional": 4,
      coordinateur: 5,
    };
    return orders[level] || 999;
  },
};
