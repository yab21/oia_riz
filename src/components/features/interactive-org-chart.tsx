"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Users,
  MapPin,
  Mail,
  Phone,
  Calendar,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getOrganizationHierarchy,
  organizationUtils,
  type OrganizationHierarchy,
} from "@/lib/services/organization-service";
import { type OrgMember } from "@/types/oia";

// Animation constants
const ANIMATION_CONSTANTS = {
  DURATION: {
    FAST: 0.25,
    NORMAL: 0.4,
    SLOW: 0.6,
  },
  EASING: {
    EASE_OUT: [0.25, 0.1, 0.25, 1],
    EASE_IN_OUT: [0.4, 0, 0.2, 1],
    SPRING: { damping: 20, stiffness: 300 },
  },
} as const;

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const levelVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.95,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.FAST,
    },
  },
};

const memberCardVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL,
      ease: ANIMATION_CONSTANTS.EASING.SPRING,
    },
  },
  hover: {
    scale: 1.02,
    y: -2,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.FAST,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL,
      ease: ANIMATION_CONSTANTS.EASING.SPRING,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.FAST,
    },
  },
};

const statsVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

interface MemberCardProps {
  member: OrgMember;
  onClick: (member: OrgMember) => void;
  index: number;
}

function MemberCard({ member, onClick, index }: MemberCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : memberCardVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "hover"}
      whileTap={shouldReduceMotion ? {} : "tap"}
      custom={index}
      className="cursor-pointer"
      onClick={() => onClick(member)}
    >
      <Card className="h-full border-2 border-transparent transition-colors duration-200 hover:border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Avatar className="h-12 w-12">
                <AvatarImage src={member.photo} alt={member.name} />
                <AvatarFallback className="bg-green-100 font-semibold text-green-700">
                  {member.firstName?.[0]}
                  {member.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="min-w-0 flex-1">
              <h4 className="truncate font-semibold text-gray-900">
                {member.name}
              </h4>
              <p className="truncate text-sm text-gray-600">
                {member.position}
              </p>
              {member.region && (
                <div className="mt-1 flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{member.region}</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface HierarchyLevelProps {
  title: string;
  members: OrgMember[];
  level: string;
  isExpanded: boolean;
  onToggle: () => void;
  onMemberClick: (member: OrgMember) => void;
  memberCount: number;
}

function HierarchyLevel({
  title,
  members,
  level,
  isExpanded,
  onToggle,
  onMemberClick,
  memberCount,
}: HierarchyLevelProps) {
  const shouldReduceMotion = useReducedMotion();
  const levelColor = organizationUtils.getLevelColor(level as any);

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : levelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="rounded-lg border bg-white p-6 shadow-sm"
    >
      <motion.button
        onClick={onToggle}
        className="flex w-full items-center justify-between text-left"
        whileHover={{ scale: shouldReduceMotion ? 1 : 1.01 }}
        whileTap={{ scale: shouldReduceMotion ? 1 : 0.99 }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            className={`flex h-8 w-8 items-center justify-center rounded-full ${levelColor} text-white`}
            whileHover={{ rotate: shouldReduceMotion ? 0 : 5 }}
            transition={{ duration: 0.2 }}
          >
            <Users className="h-4 w-4" />
          </motion.div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">
              {memberCount} membre{memberCount > 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: ANIMATION_CONSTANTS.DURATION.FAST }}
        >
          <ChevronRight className="h-5 w-5 text-gray-400" />
        </motion.div>
      </motion.button>

      <AnimatePresence mode="wait">
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: "auto",
              transition: {
                height: { duration: ANIMATION_CONSTANTS.DURATION.NORMAL },
                opacity: {
                  duration: ANIMATION_CONSTANTS.DURATION.FAST,
                  delay: 0.1,
                },
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                opacity: { duration: ANIMATION_CONSTANTS.DURATION.FAST },
                height: {
                  duration: ANIMATION_CONSTANTS.DURATION.NORMAL,
                  delay: 0.1,
                },
              },
            }}
            className="mt-4 overflow-hidden"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {members?.map((member, index) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onClick={onMemberClick}
                  index={index}
                />
              )) || []}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface MemberModalProps {
  member: OrgMember | null;
  isOpen: boolean;
  onClose: () => void;
}

function MemberModal({ member, isOpen, onClose }: MemberModalProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!member) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-md">
            <motion.div
              variants={shouldReduceMotion ? {} : modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-xl font-bold">
                    Détails du membre
                  </DialogTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={member.photo} alt={member.name} />
                    <AvatarFallback className="bg-green-100 text-lg font-semibold text-green-700">
                      {member.firstName?.[0]}
                      {member.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-gray-600">{member.position}</p>
                    <Badge variant="secondary" className="mt-1">
                      {organizationUtils.getLevelLabel(member.level)}
                    </Badge>
                  </div>
                </div>

                {member.bio && (
                  <div>
                    <h4 className="mb-2 font-medium text-gray-900">
                      Biographie
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {member.bio}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  {member.region && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">
                        Région : {member.region}
                      </span>
                    </div>
                  )}

                  {member.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <a
                        href={`mailto:${member.email}`}
                        className="text-green-600 transition-colors hover:text-green-700"
                      >
                        {member.email}
                      </a>
                    </div>
                  )}

                  {member.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <a
                        href={`tel:${member.phone}`}
                        className="text-green-600 transition-colors hover:text-green-700"
                      >
                        {member.phone}
                      </a>
                    </div>
                  )}

                  {member.startDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">
                        En poste depuis{" "}
                        {new Date(member.startDate).toLocaleDateString(
                          "fr-FR",
                          {
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
}

export default function InteractiveOrgChart() {
  const [hierarchy, setHierarchy] = useState<OrganizationHierarchy | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedLevels, setExpandedLevels] = useState<Set<string>>(
    new Set(["president"])
  );
  const [selectedMember, setSelectedMember] = useState<OrgMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    async function fetchHierarchy() {
      try {
        setLoading(true);
        const data = await getOrganizationHierarchy();
        setHierarchy(data);
      } catch (err) {
        setError("Erreur lors du chargement de l'organigramme");
        console.error("Error fetching organization hierarchy:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchHierarchy();
  }, []);

  const toggleLevel = (level: string) => {
    setExpandedLevels(prev => {
      const newSet = new Set(prev);
      if (newSet.has(level)) {
        newSet.delete(level);
      } else {
        newSet.add(level);
      }
      return newSet;
    });
  };

  const handleMemberClick = (member: OrgMember) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 300);
  };

  if (loading) {
    return <OrgChartSkeleton />;
  }

  if (error || !hierarchy) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-12 text-center"
      >
        <p className="text-red-600">{error || "Aucune donnée disponible"}</p>
      </motion.div>
    );
  }

  const levels = [
    {
      key: "president",
      title: "Président du Conseil d'Administration",
      members: hierarchy.president,
      level: "president-ca",
    },
    {
      key: "bureau",
      title: "Bureau Exécutif",
      members: hierarchy.bureau,
      level: "bureau-executif",
    },
    {
      key: "membresCA",
      title: "Membres du Conseil d'Administration",
      members: hierarchy.membresCA,
      level: "membre-ca",
    },
    {
      key: "presidentsRegionaux",
      title: "Présidents Régionaux",
      members: hierarchy.presidentsRegionaux,
      level: "president-regional",
    },
    {
      key: "coordinateurs",
      title: "Coordinateurs",
      members: hierarchy.coordinateurs,
      level: "coordinateur",
    },
  ];

  const totalMembers = levels.reduce(
    (sum, level) => sum + (level.members?.length || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <motion.div
        variants={shouldReduceMotion ? {} : statsVariants}
        initial="hidden"
        animate="visible"
        className="rounded-lg bg-gradient-to-r from-green-50 to-green-100 p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-green-900">
              Organisation OIA RIZ
            </h3>
            <p className="text-green-700">
              {totalMembers} membres actifs dans la structure
            </p>
          </div>
          <motion.div
            className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white"
            whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <Users className="h-6 w-6" />
          </motion.div>
        </div>
      </motion.div>

      {/* Hierarchy Levels */}
      <motion.div
        variants={shouldReduceMotion ? {} : containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {levels.map(levelData => (
          <HierarchyLevel
            key={levelData.key}
            title={levelData.title}
            members={levelData.members}
            level={levelData.level}
            isExpanded={expandedLevels.has(levelData.key)}
            onToggle={() => toggleLevel(levelData.key)}
            onMemberClick={handleMemberClick}
            memberCount={levelData.members.length}
          />
        ))}
      </motion.div>

      {/* Member Modal */}
      <MemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}

function OrgChartSkeleton() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-6 w-48 animate-pulse rounded bg-gray-300" />
            <div className="h-4 w-64 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="h-12 w-12 animate-pulse rounded-full bg-gray-300" />
        </div>
      </div>

      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-300" />
            <div className="h-6 w-32 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-gray-300" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded bg-gray-300" />
                    <div className="h-3 w-32 animate-pulse rounded bg-gray-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
