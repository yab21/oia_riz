"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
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
} from "@/lib/services/organization-service";
import { type OrganizationMember } from "@/types/oia";

// Animation constants optimized for mobile
const MOBILE_ANIMATION_CONSTANTS = {
  DURATION: {
    FAST: 0.2,
    NORMAL: 0.3,
    SLOW: 0.4,
  },
  EASING: {
    EASE_OUT: [0.25, 0.1, 0.25, 1],
    SPRING: { damping: 25, stiffness: 400 },
  },
} as const;

// Optimized animation variants for mobile
const mobileAccordionVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: {
      duration: MOBILE_ANIMATION_CONSTANTS.DURATION.FAST,
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      height: { duration: MOBILE_ANIMATION_CONSTANTS.DURATION.NORMAL },
      opacity: {
        duration: MOBILE_ANIMATION_CONSTANTS.DURATION.FAST,
        delay: 0.1,
      },
    },
  },
};

const mobileMemberCardVariants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: MOBILE_ANIMATION_CONSTANTS.DURATION.NORMAL,
      delay: index * 0.05,
      ease: MOBILE_ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  }),
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
};

interface MobileMemberCardProps {
  member: OrganizationMember;
  onClick: (member: OrganizationMember) => void;
  index: number;
}

function MobileMemberCard({ member, onClick, index }: MobileMemberCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : mobileMemberCardVariants}
      initial="hidden"
      animate="visible"
      whileTap={shouldReduceMotion ? {} : "tap"}
      custom={index}
      className="cursor-pointer"
      onClick={() => onClick(member)}
    >
      <Card className="border border-gray-200 transition-colors duration-200 hover:border-green-300">
        <CardContent className="p-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 flex-shrink-0">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback className="bg-green-100 text-sm font-semibold text-green-700">
                {member.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-sm font-medium text-gray-900">
                {member.name}
              </h4>
              <p className="truncate text-xs text-gray-600">
                {member.role}
              </p>
              {member.region && (
                <div className="mt-1 flex items-center gap-1">
                  <MapPin className="h-3 w-3 flex-shrink-0 text-gray-400" />
                  <span className="truncate text-xs text-gray-500">
                    {member.region}
                  </span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface MobileAccordionLevelProps {
  title: string;
  members: OrganizationMember[];
  level: string;
  isExpanded: boolean;
  onToggle: () => void;
  onMemberClick: (member: OrganizationMember) => void;
  memberCount: number;
}

function MobileAccordionLevel({
  title,
  members,
  level,
  isExpanded,
  onToggle,
  onMemberClick,
  memberCount,
}: MobileAccordionLevelProps) {
  const shouldReduceMotion = useReducedMotion();
  const levelColor = organizationUtils.getLevelColor(level as any);

  // Memoize members to avoid re-renders
  const memoizedMembers = useMemo(() => members, [members]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-4 text-left"
        aria-expanded={isExpanded}
        aria-controls={`level-${level}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full ${levelColor} flex-shrink-0 text-white`}
          >
            <Users className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-gray-900">
              {title}
            </h3>
            <p className="text-xs text-gray-600">
              {memberCount} membre{memberCount > 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: MOBILE_ANIMATION_CONSTANTS.DURATION.FAST }}
          className="flex-shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence mode="wait">
        {isExpanded && (
          <motion.div
            id={`level-${level}`}
            variants={shouldReduceMotion ? {} : mobileAccordionVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden"
          >
            <div className="space-y-2 px-4 pb-4">
              {memoizedMembers.map((member, index) => (
                <MobileMemberCard
                  key={member.id}
                  member={member}
                  onClick={onMemberClick}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MobileMemberModalProps {
  member: OrganizationMember | null;
  isOpen: boolean;
  onClose: () => void;
}

function MobileMemberModal({
  member,
  isOpen,
  onClose,
}: MobileMemberModalProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!member) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="mx-4 max-h-[90vh] max-w-sm overflow-y-auto">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.9 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? {} : { opacity: 0, scale: 0.9 }}
              transition={{
                duration: MOBILE_ANIMATION_CONSTANTS.DURATION.NORMAL,
              }}
            >
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="pr-8 text-lg font-bold">
                    Détails du membre
                  </DialogTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="absolute top-4 right-4 h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </DialogHeader>

              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-14 w-14 flex-shrink-0">
                    <AvatarImage
                      src={member.avatar}
                      alt={member.name}
                    />
                    <AvatarFallback className="bg-green-100 text-lg font-semibold text-green-700">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {organizationUtils.getLevelLabel(member.level)}
                    </Badge>
                  </div>
                </div>

                {member.bio && (
                  <div>
                    <h4 className="mb-2 text-sm font-medium text-gray-900">
                      Biographie
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {member.bio}
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  {member.region && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      <span className="text-gray-600">
                        Région : {member.region}
                      </span>
                    </div>
                  )}

                  {member.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      <a
                        href={`mailto:${member.email}`}
                        className="truncate text-green-600 transition-colors hover:text-green-700"
                      >
                        {member.email}
                      </a>
                    </div>
                  )}

                  {member.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      <a
                        href={`tel:${member.phone}`}
                        className="text-green-600 transition-colors hover:text-green-700"
                      >
                        {member.phone}
                      </a>
                    </div>
                  )}

                  {member.joinedDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      <span className="text-gray-600">
                        En poste depuis{" "}
                        {new Date(member.joinedDate).toLocaleDateString(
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

export default function MobileOrgChart() {
  const [hierarchy, setHierarchy] = useState<{ [level: string]: OrganizationMember[] } | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedLevels, setExpandedLevels] = useState<Set<string>>(
    new Set(["president"])
  );
  const [selectedMember, setSelectedMember] = useState<OrganizationMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleMemberClick = (member: OrganizationMember) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 200);
  };

  // Memoize levels to avoid re-computation
  const levels = useMemo(() => {
    if (!hierarchy) return [];

    return [
      {
        key: "president",
        title: "Président du CA",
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
        title: "Membres du CA",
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
  }, [hierarchy]);

  const totalMembers = useMemo(() => {
    return levels.reduce((sum, level) => sum + level.members.length, 0);
  }, [levels]);

  if (loading) {
    return <MobileOrgChartSkeleton />;
  }

  if (error || !hierarchy) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-red-600">
          {error || "Aucune donnée disponible"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile Statistics */}
      <div className="rounded-lg bg-gradient-to-r from-green-50 to-green-100 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-green-900">
              Organisation OIA RIZ
            </h3>
            <p className="text-xs text-green-700">
              {totalMembers} membres actifs
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white">
            <Users className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Mobile Accordion Levels */}
      <div className="space-y-3">
        {levels.map(levelData => (
          <MobileAccordionLevel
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
      </div>

      {/* Mobile Member Modal */}
      <MobileMemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}

function MobileOrgChartSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-300" />
            <div className="h-3 w-24 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="h-10 w-10 animate-pulse rounded-full bg-gray-300" />
        </div>
      </div>

      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 animate-pulse rounded-full bg-gray-300" />
              <div className="space-y-1">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-300" />
                <div className="h-3 w-16 animate-pulse rounded bg-gray-300" />
              </div>
            </div>
            <div className="h-5 w-5 animate-pulse rounded bg-gray-300" />
          </div>
        </div>
      ))}
    </div>
  );
}
