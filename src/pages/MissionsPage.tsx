import React, { useEffect, useState } from 'react';
import { MissionHero } from '../components/missions/MissionHero';
import { LaunchWatch2026Studio } from '../components/missions/LaunchWatch2026Studio';
import { MissionCategories } from '../components/missions/MissionCategories';
import { MissionCards } from '../components/missions/MissionCards';
import { Spacecraft3DViewer } from '../components/missions/Spacecraft3DViewer';
import { LaunchSequenceAnimation } from '../components/missions/LaunchSequenceAnimation';
import { MissionJourneyAndGravityAssist } from '../components/missions/MissionJourneyAndGravityAssist';
import { MissionControlAndTelemetry } from '../components/missions/MissionControlAndTelemetry';
import { ISROIndiaInSpaceHub } from '../components/missions/ISROIndiaInSpaceHub';
import { MissionScienceAndDiscoveries } from '../components/missions/MissionScienceAndDiscoveries';
import { RealMissionImageManifestViewer } from '../components/missions/RealMissionImageManifestViewer';
import { MissionImageGallery } from '../components/missions/MissionImageGallery';
import { MissionSearchAndComparison } from '../components/missions/MissionSearchAndComparison';
import { EXTENDED_MISSIONS_DATA } from '../data/missionsData';
import { getPublicMissions } from '../lib/api/publicApi';
import type { ExtendedMission } from '../types';

export const MissionsPage: React.FC = () => {
  const [missions, setMissions] = useState<ExtendedMission[]>(EXTENDED_MISSIONS_DATA);
  const [agencyFilter, setAgencyFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    getPublicMissions()
      .then((list) => {
        if (list.length > 0) {
          // Preserve newly curated 2026 dossiers if not yet in backend DB
          const ids = new Set(list.map((m) => m.id));
          const additions = EXTENDED_MISSIONS_DATA.filter((m) => !ids.has(m.id));
          setMissions([...list, ...additions]);
        }
      })
      .catch(() => {});
  }, []);

  const filteredMissions = missions.filter((m) => {
    // Agency Filter
    if (agencyFilter !== 'ALL') {
      if (agencyFilter === 'INTERNATIONAL') {
        if (!m.partnerAgencies || m.partnerAgencies.length === 0) return false;
      } else if (m.agency !== agencyFilter && (!m.partnerAgencies || !m.partnerAgencies.includes(agencyFilter))) {
        return false;
      }
    }

    // Status Filter
    if (statusFilter !== 'ALL' && m.status !== statusFilter) {
      return false;
    }

    // Category Filter
    if (categoryFilter !== 'ALL') {
      const destUpper = m.destination.toUpperCase();
      const typeUpper = m.missionType.toUpperCase();
      if (categoryFilter === 'MOON' && !destUpper.includes('MOON') && !destUpper.includes('LUNAR')) return false;
      if (categoryFilter === 'SUN' && !destUpper.includes('SUN') && !destUpper.includes('SOLAR')) return false;
      if (categoryFilter === 'PLANETS' && !destUpper.includes('MARS') && !destUpper.includes('JUPITER') && !destUpper.includes('SATURN') && !destUpper.includes('PHOBOS')) return false;
      if (categoryFilter === 'TELESCOPE' && !typeUpper.includes('TELESCOPE') && !typeUpper.includes('OBSERVATORY')) return false;
      if (categoryFilter === 'EARTH_OBS' && !typeUpper.includes('EARTH') && !typeUpper.includes('CLIMATE') && !typeUpper.includes('NAVIGATION')) return false;
      if (categoryFilter === 'PLANETARY_DEFENSE' && !typeUpper.includes('DEFENSE') && !destUpper.includes('ASTEROID') && !destUpper.includes('DIDYMOS')) return false;
      if (categoryFilter === 'OUTER_SOLAR' && !destUpper.includes('INTERSTELLAR') && !destUpper.includes('JUPITER') && !destUpper.includes('SATURN') && !destUpper.includes('EUROPA')) return false;
      if (
        categoryFilter === 'HUMAN' &&
        !typeUpper.includes('HUMAN') &&
        !typeUpper.includes('CREW') &&
        !typeUpper.includes('SPACE STATION') &&
        !destUpper.includes('LOW EARTH ORBIT') &&
        !m.name.toLowerCase().includes('apollo') &&
        !m.name.toLowerCase().includes('iss') &&
        !m.name.toLowerCase().includes('artemis') &&
        !m.name.toLowerCase().includes('gaganyaan')
      ) {
        return false;
      }
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = m.name.toLowerCase().includes(q);
      const matchAgency = m.agency.toLowerCase().includes(q);
      const matchDest = m.destination.toLowerCase().includes(q);
      const matchRocket = m.rocket.toLowerCase().includes(q);
      if (!matchName && !matchAgency && !matchDest && !matchRocket) return false;
    }

    return true;
  });

  return (
    <div className="text-slate-900 dark:text-slate-100 transition-colors duration-300 space-y-6 pb-8">
      
      {/* 1. Cinematic Hero with 6-step lifecycle ribbon & CTAs */}
      <MissionHero />

      {/* 1B. 2026 Launch Watch, Interactive Timeline SVG & Multi-Agency Hubs */}
      <LaunchWatch2026Studio
        onSelectAgency={(a) => setAgencyFilter(a)}
        onSelectCategory={(c) => setCategoryFilter(c)}
      />

      {/* 2. Agency, Type & Status Multi-Filters + Search Bar */}
      <MissionCategories
        selectedAgency={agencyFilter}
        onAgencyChange={(a) => setAgencyFilter(a)}
        selectedCategory={categoryFilter}
        onCategoryChange={(c) => setCategoryFilter(c)}
        selectedStatus={statusFilter}
        onStatusChange={(s) => setStatusFilter(s)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        totalCount={filteredMissions.length}
      />

      {/* 3. Detailed Mission Cards (Grid + Timeline Toggle + Compare Matrix) */}
      <MissionCards
        missions={filteredMissions}
        isFiltered={agencyFilter !== 'ALL' || categoryFilter !== 'ALL' || statusFilter !== 'ALL' || searchQuery.trim().length > 0}
      />

      {/* 4. Strict Real Mission Image Manifest: Hardware vs Science Discovery */}
      <RealMissionImageManifestViewer />

      {/* 4. Interactive 3D Spacecraft Anatomy & Subsystem Inspector */}
      <Spacecraft3DViewer />

      {/* 5. Rocket Launch & Stage Separation Flight Simulation */}
      <LaunchSequenceAnimation />

      {/* 6. 3D Interplanetary Trajectory Map & Gravity Assist Slinghot Simulator */}
      <MissionJourneyAndGravityAssist />

      {/* 7. "If You Sent a Command Now" Light-Time Delay Calculator & Status Legend */}
      <MissionControlAndTelemetry />

      {/* 8. 🇮🇳 ISRO India in Space Dedicated First-Class Hub */}
      <ISROIndiaInSpaceHub />

      {/* 9. Before vs After Mission Science Discoveries, Failure Risks & Records */}
      <MissionScienceAndDiscoveries />

      {/* 10. Authentic Mission Image Gallery with Mandatory Classification Badges */}
      <MissionImageGallery />

      {/* 11. Mission Knowledge AI Assistant & Primary Science Data Archives */}
      <MissionSearchAndComparison />

    </div>
  );
};
