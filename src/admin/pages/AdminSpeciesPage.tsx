import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bird,
  Bug,
  Check,
  Copy,
  Dna,
  Edit3,
  ExternalLink,
  Fish,
  Footprints,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  Leaf,
  Loader2,
  Microscope,
  Plus,
  Search,
  ShieldAlert,
  Table2,
  Trash2,
  Turtle,
  Waves,
  X,
} from 'lucide-react';
import { AMPHIBIA_ORDERS, AMPHIBIA_STATS } from '../../data/amphibiaTaxonomy';
import {
  ARACHNIDA_CORE_RESOURCES,
  ARACHNIDA_DISCLAIMER,
  ARACHNIDA_ORDERS,
  ARACHNIDA_STATS_TABLE,
} from '../../data/arachnidaTaxonomy';
import {
  AVIAN_CORE_RESOURCES,
  AVIAN_GLOBAL_STATS,
  INATPICK_R_SNIPPET,
  getBirdLifeFactsheetUrl,
  getMacaulayLibrarySearchUrl,
} from '../../data/avianResources';
import {
  BIODUMPY_PYTHON_SNIPPET,
  FISHBASE_GLOBAL_STATS,
  FISH_CORE_RESOURCES,
  getFishBaseSummaryUrl,
} from '../../data/fishResources';
import {
  FUNGI_GLOBAL_STATS,
  FUNGI_GROUPS,
  TOTAL_FUNGI_TAXA,
  type FungiTaxonEntry,
} from '../../data/fungiTaxonomy';
import {
  INSECTS_GLOBAL_ESTIMATES,
  INSECT_CONFIRMED_ORDERS,
} from '../../data/insectsTaxonomy';
import {
  DAILY_LIFE_ANIMALS_CLASSIFICATION,
  MAMMALS_CORE_RESOURCES,
  MAMMALS_GLOBAL_STATS,
  MAMMAL_GROUPS,
  TOTAL_MAMMAL_EXTRACTED_TAXA,
  type DailyAnimalClassificationRow,
  type MammalTaxonEntry,
} from '../../data/mammalsTaxonomy';
import {
  MARINE_ANIMALS_DISCLAIMER,
  MARINE_FISH_AND_COASTAL_TAXA,
  MARINE_FISH_ATTRIBUTION_NOTE,
  MARINE_INVERTEBRATE_PHYLA,
  MARINE_MAMMALS_GROUPS,
  MARINE_REPTILES_TAXA,
  TOTAL_MARINE_REFERENCE_SPECIES,
  type MarineNamedTaxon,
} from '../../data/marineAnimalsTaxonomy';
import {
  MICROORGANISM_DISCLAIMER,
  MICROORGANISM_GROUPS,
  TOTAL_MICROORGANISM_TAXA,
  type MicroorganismTaxonEntry,
} from '../../data/microorganismsTaxonomy';
import {
  PLANTS_AUSTRALIAN_NATIVES,
  PLANTS_CORE_RESOURCES,
  PLANTS_DISCLAIMER,
  PLANTS_DISCREPANCY_NOTE,
  PLANTS_FAO_TOP_CROPS,
  PLANTS_STATS_TABLE,
  PLANTS_TROPICAL_AFRICAN,
  PLANTS_VEGETABLE_GRAIN_CROPS,
  TOTAL_PLANT_NAMED_TAXA,
  type PlantNamedTaxon,
} from '../../data/plantsTaxonomy';
import { REPTILIA_ORDERS, TOTAL_REPTILIA_FAMILIES } from '../../data/reptiliaTaxonomy';
import { searchLiveGlobalSpecies } from '../../lib/api/speciesApi';
import type { LiveTaxonSearchResult } from '../../types/species';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';
import type {
  ConservationCode,
  ConservationStatus,
  DataConfidence,
  DiscoveryTag,
  SensoryEntry,
  SpeciesCategory,
  SpeciesRecord,
} from '../../types/species';

const CATEGORIES: SpeciesCategory[] = [
  'Mammals',
  'Birds',
  'Reptiles',
  'Amphibians',
  'Fish',
  'Insects',
  'Arachnids',
  'Marine Animals',
  'Plants',
  'Fungi',
  'Microorganisms',
];

const CONSERVATION_OPTIONS: { code: ConservationCode; label: ConservationStatus }[] = [
  { code: 'LC', label: 'Least Concern' },
  { code: 'NT', label: 'Near Threatened' },
  { code: 'VU', label: 'Vulnerable' },
  { code: 'EN', label: 'Endangered' },
  { code: 'CR', label: 'Critically Endangered' },
  { code: 'DD', label: 'Data Deficient' },
  { code: 'NE', label: 'Not Evaluated' },
];

const FEEDING_TYPES: SpeciesRecord['dietAndBehavior']['feedingType'][] = [
  'Carnivore',
  'Herbivore',
  'Omnivore',
  'Filter Feeder',
  'Photoautotroph',
  'Saprotroph / Parasite',
  'Insectivore',
  'Mixotroph',
];

type ModalTab = 'core' | 'physical' | 'senses' | 'ecology' | 'conservation';
type SpeciesAdminItem = SpeciesRecord & { id?: string; status?: string };

interface SpeciesFormState {
  commonName: string;
  scientificName: string;
  alternativeNamesText: string;
  category: SpeciesCategory;
  tagsText: string;
  shortFact: string;
  description: string;
  discoveryHistory: string;
  status: 'draft' | 'published' | 'archived';
  taxonomy: SpeciesRecord['taxonomy'];
  physical: SpeciesRecord['physical'];
  senses: SpeciesRecord['senses'];
  specialAbilities: SpeciesRecord['specialAbilities'];
  habitat: {
    primaryHabitat: string;
    habitatsText: string;
    nativeRange: string;
    continentsText: string;
    countriesOrRegionsText: string;
    climatePreferences: string;
    ecologicalRole: string;
    approximateCoordinates: SpeciesRecord['habitat']['approximateCoordinates'];
  };
  dietAndBehavior: SpeciesRecord['dietAndBehavior'];
  conservation: {
    status: ConservationStatus;
    code: ConservationCode;
    populationEstimate: string;
    estimateDate: string;
    populationSource: string;
    majorThreatsText: string;
    habitatAndClimateImpact: string;
    conservationEffortsText: string;
  };
  primaryImageUrl: string;
  primaryImageCaption: string;
  primaryImageAttribution: string;
  primaryImageSourceUrl: string;
  mediaExtras: SpeciesRecord['media'];
  amazingFactsText: string;
  gbifUsageKey: string;
  inatTaxonId: string;
  referenceTitle: string;
  referencePublisher: string;
  referenceUrl: string;
  referenceExtras: SpeciesRecord['references'];
}

function emptySense(summary = 'Not well studied in peer-reviewed literature.'): SensoryEntry {
  return { status: 'Unknown', summary, measuredRange: 'Unknown' };
}

function createEmptySpeciesForm(): SpeciesFormState {
  return {
    commonName: '',
    scientificName: '',
    alternativeNamesText: '',
    category: 'Mammals',
    tagsText: 'featured',
    shortFact: '',
    description: '',
    discoveryHistory: 'Documented in peer-reviewed taxonomic literature.',
    status: 'published',
    taxonomy: {
      kingdom: 'Animalia',
      phylum: 'Chordata',
      class: 'Mammalia',
      order: '',
      family: '',
      genus: '',
      species: '',
    },
    physical: {
      averageSize: 'Unknown',
      maxRecordedSize: 'Unknown',
      averageWeight: 'Unknown',
      maxRecordedWeight: 'Unknown',
      lifespan: 'Unknown',
      bodyStructure: '',
      colorAndAppearance: '',
      sexualDimorphism: 'Unknown',
      specialAdaptations: [],
    },
    senses: {
      vision: emptySense(),
      hearing: emptySense(),
      smell: emptySense(),
      taste: emptySense(),
      touch: emptySense(),
      otherSenses: [],
    },
    specialAbilities: {
      speedAndMovement: 'Unknown',
      locomotionModes: [],
      camouflageAndMimicry: 'None documented',
      regeneration: 'None documented',
      venomOrPoison: 'None',
      defenseMechanisms: [],
      huntingOrSurvivalStrategies: '',
      communicationMethods: [],
      intelligenceAndProblemSolving: 'Unknown',
      uniqueAdaptations: [],
    },
    habitat: {
      primaryHabitat: '',
      habitatsText: '',
      nativeRange: '',
      continentsText: '',
      countriesOrRegionsText: '',
      climatePreferences: '',
      ecologicalRole: '',
      approximateCoordinates: [],
    },
    dietAndBehavior: {
      feedingType: 'Carnivore',
      foodSources: [],
      feedingBehavior: '',
      predatorsAndThreats: '',
      socialStructure: '',
      reproductionAndLifeCycle: '',
      migrationAndSeasonality: 'Non-migratory or undocumented',
    },
    conservation: {
      status: 'Least Concern',
      code: 'LC',
      populationEstimate: 'Unknown',
      estimateDate: '2024',
      populationSource: 'IUCN Red List',
      majorThreatsText: '',
      habitatAndClimateImpact: '',
      conservationEffortsText: '',
    },
    primaryImageUrl: '',
    primaryImageCaption: '',
    primaryImageAttribution: 'Wikimedia Commons / iNaturalist',
    primaryImageSourceUrl: 'https://www.inaturalist.org/',
    mediaExtras: [],
    amazingFactsText: '',
    gbifUsageKey: '',
    inatTaxonId: '',
    referenceTitle: 'GBIF Backbone Taxonomy',
    referencePublisher: 'GBIF',
    referenceUrl: 'https://www.gbif.org/',
    referenceExtras: [],
  };
}

function splitCsv(text: string): string[] {
  return text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const AdminSpeciesPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [speciesList, setSpeciesList] = useState<SpeciesAdminItem[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [collectionFilter, setCollectionFilter] = useState<'all' | 'spice'>('all');
  const [showReptiliaConsole, setShowReptiliaConsole] = useState(false);
  const [reptileOrderFilter, setReptileOrderFilter] = useState('all');
  const [reptileFamilySearch, setReptileFamilySearch] = useState('');
  const [showAmphibiaConsole, setShowAmphibiaConsole] = useState(false);
  const [showAvesConsole, setShowAvesConsole] = useState(false);
  const [birdLookupQuery, setBirdLookupQuery] = useState('Falco peregrinus');
  const [birdLookupResults, setBirdLookupResults] = useState<LiveTaxonSearchResult[]>([]);
  const [birdLookupLoading, setBirdLookupLoading] = useState(false);
  const [copiedBirdCode, setCopiedBirdCode] = useState<string | null>(null);
  const [showFishConsole, setShowFishConsole] = useState(false);
  const [fishLookupQuery, setFishLookupQuery] = useState('Thunnus albacares');
  const [fishLookupResults, setFishLookupResults] = useState<LiveTaxonSearchResult[]>([]);
  const [fishLookupLoading, setFishLookupLoading] = useState(false);
  const [copiedFishCode, setCopiedFishCode] = useState<string | null>(null);
  const [showMicrobeConsole, setShowMicrobeConsole] = useState(false);
  const [microbeGroupFilter, setMicrobeGroupFilter] = useState('all');
  const [microbeSearch, setMicrobeSearch] = useState('');
  const [showFungiConsole, setShowFungiConsole] = useState(false);
  const [fungiGroupFilter, setFungiGroupFilter] = useState('all');
  const [fungiSearch, setFungiSearch] = useState('');
  const [showMarineConsole, setShowMarineConsole] = useState(false);
  const [marineConsoleTab, setMarineConsoleTab] = useState<'all' | 'mammals' | 'reptiles' | 'invertebrates' | 'fish'>('all');
  const [marineSearch, setMarineSearch] = useState('');
  const [showInsectConsole, setShowInsectConsole] = useState(false);
  const [showArachnidaConsole, setShowArachnidaConsole] = useState(false);
  const [copiedArachnidCode, setCopiedArachnidCode] = useState<string | null>(null);
  const [showPlantsConsole, setShowPlantsConsole] = useState(false);
  const [plantsConsoleTab, setPlantsConsoleTab] = useState<'all' | 'crops' | 'australian' | 'african'>('all');
  const [plantsSearch, setPlantsSearch] = useState('');
  const [copiedPlantCode, setCopiedPlantCode] = useState<string | null>(null);
  const [showMammalsConsole, setShowMammalsConsole] = useState(false);
  const [mammalGroupFilter, setMammalGroupFilter] = useState('all');
  const [mammalSearch, setMammalSearch] = useState('');
  const [copiedMammalCode, setCopiedMammalCode] = useState<string | null>(null);
  const [showDailyAnimalsConsole, setShowDailyAnimalsConsole] = useState(false);
  const [dailyAdminSearch, setDailyAdminSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<ModalTab>('core');
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SpeciesFormState>(createEmptySpeciesForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getSpecies(), adminApi.getMedia()])
      .then(([sRes, mRes]) => {
        setSpeciesList(sRes.species || []);
        setMedia(mRes.media || []);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const spiceCount = useMemo(
    () => speciesList.filter((sp) => sp.tags?.includes('spice')).length,
    [speciesList],
  );

  const filteredSpecies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return speciesList.filter((sp) => {
      if (categoryFilter !== 'all' && sp.category !== categoryFilter) return false;
      if (collectionFilter === 'spice' && !sp.tags?.includes('spice')) return false;
      const st = sp.status || 'published';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        sp.commonName.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        sp.category.toLowerCase().includes(q) ||
        (sp.taxonomy?.family || '').toLowerCase().includes(q)
      );
    });
  }, [speciesList, search, categoryFilter, collectionFilter, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setModalTab('core');
    setForm(createEmptySpeciesForm());
    setModalOpen(true);
  };

  const openCreateReptileInFamily = (orderName: string, familyName: string, commonGroup: string) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    setForm({
      ...base,
      category: 'Reptiles',
      tagsText: 'fascinating',
      shortFact: `Representative member of Reptilia order ${orderName}, family ${familyName} (${commonGroup}).`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Reptilia',
        order: orderName,
        family: familyName,
        genus: '',
        species: '',
      },
    });
    setModalOpen(true);
  };

  const openCreateAmphibianInOrder = (orderName: string, commonName: string) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    setForm({
      ...base,
      category: 'Amphibians',
      tagsText: 'fascinating',
      shortFact: `Member of Amphibia order ${orderName} (${commonName}) exhibiting permeable cutaneous respiration.`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Amphibia',
        order: orderName,
        family: '',
        genus: '',
        species: '',
      },
    });
    setModalOpen(true);
  };

  const handleBirdLiveLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = birdLookupQuery.trim();
    if (q.length < 2) return;
    setBirdLookupLoading(true);
    try {
      const res = await searchLiveGlobalSpecies(q, 6);
      setBirdLookupResults(res.results || []);
    } catch (err: any) {
      notify(err.message || 'Live iNaturalist / GBIF lookup unavailable', 'error');
      setBirdLookupResults([]);
    } finally {
      setBirdLookupLoading(false);
    }
  };

  const prefillBirdFromLive = (item: LiveTaxonSearchResult) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const birdLifeUrl = getBirdLifeFactsheetUrl(item.commonName, item.scientificName);
    setForm({
      ...base,
      commonName: item.commonName,
      scientificName: item.scientificName,
      category: 'Birds',
      tagsText: 'featured, fascinating',
      shortFact: `${item.commonName} (${item.scientificName}) documented via ${item.source} taxonomy & global avian registries.`,
      description: `${item.commonName} (${item.scientificName}) is an avian member of Class Aves cataloged on IOC World Bird List (${AVIAN_GLOBAL_STATS.iocVersion}). Use BirdLife DataZone and Macaulay Library links for full field metrics.`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Aves',
        order: '',
        family: '',
        genus: item.scientificName.split(' ')[0] || '',
        species: item.scientificName,
      },
      primaryImageUrl: item.imageUrl || '',
      primaryImageCaption: `${item.commonName} (${item.scientificName})`,
      primaryImageAttribution: item.attribution || `${item.source} contributor`,
      primaryImageSourceUrl: item.sourceUrl || 'https://www.inaturalist.org/',
      inatTaxonId: item.source === 'iNaturalist' ? item.taxonId : '',
      gbifUsageKey: item.source === 'GBIF' ? item.taxonId : '',
      referenceTitle: `${item.commonName} Factsheet — BirdLife DataZone`,
      referencePublisher: 'BirdLife International / Cornell Lab',
      referenceUrl: birdLifeUrl,
    });
    setModalOpen(true);
  };

  const handleFishLiveLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = fishLookupQuery.trim();
    if (q.length < 2) return;
    setFishLookupLoading(true);
    try {
      const res = await searchLiveGlobalSpecies(q, 6);
      setFishLookupResults(res.results || []);
    } catch (err: any) {
      notify(err.message || 'Live iNaturalist / GBIF lookup unavailable', 'error');
      setFishLookupResults([]);
    } finally {
      setFishLookupLoading(false);
    }
  };

  const prefillFishFromLive = (item: LiveTaxonSearchResult) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const fbUrl = getFishBaseSummaryUrl(item.scientificName);
    setForm({
      ...base,
      commonName: item.commonName,
      scientificName: item.scientificName,
      category: 'Fish',
      tagsText: 'featured, fascinating',
      shortFact: `${item.commonName} (${item.scientificName}) cataloged across FishBase & GBIF marine/freshwater occurrence archives.`,
      description: `${item.commonName} (${item.scientificName}) belongs to global ichthyological diversity tracked by FishBase (${FISHBASE_GLOBAL_STATS.speciesCount} described species) and GBIF occurrence datasets.`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Actinopterygii',
        order: '',
        family: '',
        genus: item.scientificName.split(' ')[0] || '',
        species: item.scientificName,
      },
      primaryImageUrl: item.imageUrl || '',
      primaryImageCaption: `${item.commonName} (${item.scientificName})`,
      primaryImageAttribution: item.attribution || `${item.source} contributor`,
      primaryImageSourceUrl: item.sourceUrl || 'https://www.inaturalist.org/',
      inatTaxonId: item.source === 'iNaturalist' ? item.taxonId : '',
      gbifUsageKey: item.source === 'GBIF' ? item.taxonId : '',
      referenceTitle: `${item.scientificName} — FishBase Summary`,
      referencePublisher: 'FishBase / GBIF',
      referenceUrl: fbUrl,
    });
    setModalOpen(true);
  };

  const openCreateMicrobeFromEntry = (entry: MicroorganismTaxonEntry) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const cleanBinomial = entry.scientificName.replace(/^Candidatus\s+/i, '');
    setForm({
      ...base,
      commonName: entry.scientificName,
      scientificName: entry.scientificName,
      category: entry.cmsCategory,
      tagsText: 'fascinating',
      shortFact: entry.note || `${entry.scientificName} (${entry.subgroup}) micro-organism entry.`,
      description: `${entry.scientificName} categorized under ${entry.subgroup}${entry.note ? `: ${entry.note}` : ''}.`,
      taxonomy: {
        kingdom: entry.kingdomHint,
        phylum: 'Unknown',
        class: 'Unknown',
        order: 'Unknown',
        family: 'Unknown',
        genus: cleanBinomial.split(' ')[0] || 'Unknown',
        species: entry.scientificName,
      },
      dietAndBehavior: {
        ...base.dietAndBehavior,
        feedingType: entry.kingdomHint === 'Fungi' || entry.pathogenic ? 'Saprotroph / Parasite' : 'Mixotroph',
      },
      conservation: {
        ...base.conservation,
        status: 'Not Evaluated',
        code: 'NE',
      },
    });
    setModalOpen(true);
  };

  const openCreateFungusFromEntry = (entry: FungiTaxonEntry) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const cleanGenus = entry.scientificName.replace(/\s*\(genus\)|\s+sp\./gi, '').split(' ')[0] || 'Unknown';
    setForm({
      ...base,
      commonName: entry.commonOrNote !== '—' ? entry.commonOrNote : entry.scientificName,
      scientificName: entry.scientificName,
      category: 'Fungi',
      tagsText: entry.endangered ? 'endangered, rare, fascinating' : 'fascinating',
      shortFact: `${entry.scientificName}${entry.commonOrNote !== '—' ? ` (${entry.commonOrNote})` : ''} classified under ${entry.phylumHint} in the 2024 Fungal Taxonomy Outline.`,
      description: `${entry.scientificName} (${entry.commonOrNote}) belongs to phylum ${entry.phylumHint}, Kingdom Fungi.`,
      taxonomy: {
        kingdom: 'Fungi',
        phylum: entry.phylumHint,
        class: 'Unknown',
        order: 'Unknown',
        family: 'Unknown',
        genus: cleanGenus,
        species: entry.scientificName,
      },
      dietAndBehavior: {
        ...base.dietAndBehavior,
        feedingType: 'Saprotroph / Parasite',
      },
      conservation: {
        ...base.conservation,
        status: entry.endangered ? 'Critically Endangered' : 'Not Evaluated',
        code: entry.endangered ? 'CR' : 'NE',
      },
    });
    setModalOpen(true);
  };

  const openCreateMarineFromEntry = (entry: MarineNamedTaxon) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const isMammal = ['Whales', 'Dolphins & Porpoises', 'Seals & Sea Lions'].includes(entry.subgroup);
    const isReptile = ['Sea Turtles', 'Other Marine Reptiles'].includes(entry.subgroup);
    const isFish = entry.subgroup === 'Marine Fish';
    setForm({
      ...base,
      commonName: entry.commonName,
      scientificName: entry.scientificName,
      category: entry.cmsCategory,
      tagsText: entry.note?.includes('Critically Endangered') ? 'endangered, rare, featured' : 'featured, fascinating',
      shortFact: entry.note
        ? `${entry.commonName} (${entry.scientificName}): ${entry.note}.`
        : `${entry.commonName} (${entry.scientificName}) marine taxon documented in NOAA Fisheries / CITES / UN Atlas frameworks.`,
      description: `${entry.commonName} (${entry.scientificName}) is classified under ${entry.subgroup}.`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: entry.subgroup === 'Coastal Mollusks' ? 'Mollusca' : 'Chordata',
        class: isMammal ? 'Mammalia' : isReptile ? 'Reptilia' : isFish ? 'Actinopterygii' : 'Unknown',
        order: 'Unknown',
        family: 'Unknown',
        genus: entry.scientificName.split(' ')[0] || 'Unknown',
        species: entry.scientificName,
      },
      habitat: {
        ...base.habitat,
        primaryHabitat: 'Marine / Pelagic & Coastal Waters',
        habitatsText: 'Marine, Coastal, Open Ocean',
        continentsText: 'Global Oceans',
      },
    });
    setModalOpen(true);
  };

  const openCreateInsectFromTaxon = (orderName: 'Hymenoptera' | 'Diptera' | 'Coleoptera', sciName: string, roleNote: string) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const cleanBinomial = sciName.replace(/\s*\([^)]*\)/g, '').trim();
    setForm({
      ...base,
      commonName: sciName,
      scientificName: cleanBinomial,
      category: 'Insects',
      tagsText: 'fascinating',
      shortFact: `${sciName}: ${roleNote}.`,
      description: `Insecta taxon under Order ${orderName} referenced in GBIF/ITIS biodiversity frameworks (${roleNote}).`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Arthropoda',
        class: 'Insecta',
        order: orderName,
        family: '',
        genus: cleanBinomial.split(' ')[0] || '',
        species: cleanBinomial,
      },
    });
    setModalOpen(true);
  };

  const openCreateArachnidFromOrder = (orderName: string, commonName: string, traits: string) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    setForm({
      ...base,
      commonName: `${commonName} Taxon`,
      scientificName: '',
      category: 'Arachnids',
      tagsText: 'fascinating',
      shortFact: `${orderName} (${commonName}): ${traits}`,
      description: `Order ${orderName} (${commonName}) documented under World Arachnid Catalog (WAC, 2026): ${traits}`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Arthropoda',
        class: 'Arachnida',
        order: orderName,
        family: '',
        genus: '',
        species: '',
      },
      referenceTitle: 'World Arachnid Catalog (WAC)',
      referencePublisher: 'NMBE',
      referenceUrl: 'https://wac.nmbe.ch/',
    });
    setModalOpen(true);
  };

  const openCreatePlantFromTaxon = (item: PlantNamedTaxon) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const cleanBinomial = item.scientificName.replace(/\s+spp\./gi, '').trim();
    setForm({
      ...base,
      commonName: item.commonName || item.scientificName,
      scientificName: item.scientificName,
      category: 'Plants',
      tagsText: 'fascinating',
      shortFact: `${item.commonName ? `${item.commonName} (${item.scientificName})` : item.scientificName} — ${item.familyOrNote}.`,
      description: `${item.scientificName} (${item.familyOrNote}) archived across POWO / World Plants / Tropicos reference datasets.`,
      taxonomy: {
        kingdom: 'Plantae',
        phylum: 'Tracheophyta',
        class: 'Magnoliopsida',
        order: '',
        family: item.familyOrNote.split(' ')[0] || '',
        genus: cleanBinomial.split(' ')[0] || '',
        species: item.scientificName,
      },
      dietAndBehavior: {
        ...base.dietAndBehavior,
        feedingType: 'Photoautotroph',
      },
      referenceTitle: 'Plants of the World Online (POWO)',
      referencePublisher: 'RBG Kew',
      referenceUrl: 'https://powo.science.kew.org/',
    });
    setModalOpen(true);
  };

  const openCreateMammalFromTaxon = (entry: MammalTaxonEntry) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const orderMap: Record<MammalTaxonEntry['group'], string> = {
      Primates: 'Primates',
      Rodents: 'Rodentia',
      Carnivora: 'Carnivora',
      'Cetaceans & Artiodactyls': 'Artiodactyla',
      Others: '',
    };
    setForm({
      ...base,
      commonName: entry.commonName,
      scientificName: entry.scientificName,
      category: 'Mammals',
      tagsText: 'featured, fascinating',
      shortFact: `${entry.commonName} (${entry.scientificName}) classified under ${entry.group} in the Mammal Diversity Database (MDD).`,
      description: `${entry.commonName} (${entry.scientificName}) tracked across American Society of Mammalogists (MDD 2025), iNaturalist, and EOL datasets.`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: 'Chordata',
        class: 'Mammalia',
        order: orderMap[entry.group],
        family: '',
        genus: entry.scientificName.split(' ')[0] || '',
        species: entry.scientificName,
      },
      referenceTitle: 'Mammal Diversity Database (MDD)',
      referencePublisher: 'American Society of Mammalogists',
      referenceUrl: 'https://mammaldiversity.org/',
    });
    setModalOpen(true);
  };

  const openCreateFromDailyAnimalRow = (row: DailyAnimalClassificationRow) => {
    setEditingId(null);
    setModalTab('core');
    const base = createEmptySpeciesForm();
    const classClean = row.belongsToClass.replace(/^.*\(([^)]+)\)$/, '$1');
    setForm({
      ...base,
      commonName: row.dailyName,
      scientificName: row.liveLookupTerm || '',
      category: row.speciesCategory,
      tagsText: 'featured, fascinating',
      shortFact: `${row.dailyName} (${row.belongsToClass}): ${row.notes}.`,
      description: `${row.dailyName} belongs to ${row.belongsToClass} (${row.notes}).`,
      taxonomy: {
        kingdom: 'Animalia',
        phylum: ['Arachnids', 'Insects'].includes(row.speciesCategory) ? 'Arthropoda' : 'Chordata',
        class: classClean,
        order: '',
        family: '',
        genus: '',
        species: row.liveLookupTerm || '',
      },
    });
    setModalOpen(true);
  };

  const openEdit = (sp: SpeciesAdminItem) => {
    setEditingId(sp.id || sp.slug);
    setModalTab('core');
    const firstMedia = sp.media?.[0];
    const firstRef = sp.references?.[0];
    setForm({
      commonName: sp.commonName,
      scientificName: sp.scientificName,
      alternativeNamesText: (sp.alternativeNames || []).join(', '),
      category: sp.category,
      tagsText: (sp.tags || []).join(', '),
      shortFact: sp.shortFact,
      description: sp.description,
      discoveryHistory: sp.discoveryHistory || '',
      status: (sp.status as 'draft' | 'published' | 'archived') || 'published',
      taxonomy: { ...sp.taxonomy },
      physical: {
        ...sp.physical,
        specialAdaptations: sp.physical?.specialAdaptations || [],
      },
      senses: {
        vision: sp.senses?.vision || emptySense(),
        hearing: sp.senses?.hearing || emptySense(),
        smell: sp.senses?.smell || emptySense(),
        taste: sp.senses?.taste || emptySense(),
        touch: sp.senses?.touch || emptySense(),
        otherSenses: sp.senses?.otherSenses || [],
      },
      specialAbilities: {
        ...sp.specialAbilities,
        locomotionModes: sp.specialAbilities?.locomotionModes || [],
        defenseMechanisms: sp.specialAbilities?.defenseMechanisms || [],
        communicationMethods: sp.specialAbilities?.communicationMethods || [],
        uniqueAdaptations: sp.specialAbilities?.uniqueAdaptations || [],
      },
      habitat: {
        primaryHabitat: sp.habitat?.primaryHabitat || '',
        habitatsText: (sp.habitat?.habitats || []).join(', '),
        nativeRange: sp.habitat?.nativeRange || '',
        continentsText: (sp.habitat?.continents || []).join(', '),
        countriesOrRegionsText: (sp.habitat?.countriesOrRegions || []).join(', '),
        climatePreferences: sp.habitat?.climatePreferences || '',
        ecologicalRole: sp.habitat?.ecologicalRole || '',
        approximateCoordinates: sp.habitat?.approximateCoordinates || [],
      },
      dietAndBehavior: {
        ...sp.dietAndBehavior,
        foodSources: sp.dietAndBehavior?.foodSources || [],
      },
      conservation: {
        status: sp.conservation?.status || 'Least Concern',
        code: sp.conservation?.code || 'LC',
        populationEstimate: sp.conservation?.populationEstimate || 'Unknown',
        estimateDate: sp.conservation?.estimateDate || '2024',
        populationSource: sp.conservation?.populationSource || 'IUCN Red List',
        majorThreatsText: (sp.conservation?.majorThreats || []).join(', '),
        habitatAndClimateImpact: sp.conservation?.habitatAndClimateImpact || '',
        conservationEffortsText: (sp.conservation?.conservationEfforts || []).join('\n'),
      },
      primaryImageUrl: firstMedia?.url || '',
      primaryImageCaption: firstMedia?.caption || `${sp.commonName} (${sp.scientificName})`,
      primaryImageAttribution: firstMedia?.attribution || 'Wikimedia Commons / iNaturalist',
      primaryImageSourceUrl: firstMedia?.sourceUrl || 'https://www.inaturalist.org/',
      mediaExtras: (sp.media || []).slice(1),
      amazingFactsText: (sp.amazingFacts || []).map((f) => f.fact).join('\n'),
      gbifUsageKey: sp.externalIds?.gbifUsageKey ? String(sp.externalIds.gbifUsageKey) : '',
      inatTaxonId: sp.externalIds?.inatTaxonId ? String(sp.externalIds.inatTaxonId) : '',
      referenceTitle: firstRef?.title || 'GBIF Backbone Taxonomy',
      referencePublisher: firstRef?.publisher || 'GBIF',
      referenceUrl: firstRef?.url || 'https://www.gbif.org/',
      referenceExtras: (sp.references || []).slice(1),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        commonName: form.commonName,
        scientificName: form.scientificName,
        alternativeNames: splitCsv(form.alternativeNamesText),
        category: form.category,
        secondaryCategories: [],
        tags: splitCsv(form.tagsText) as DiscoveryTag[],
        shortFact: form.shortFact,
        description: form.description,
        taxonomy: {
          ...form.taxonomy,
          species: form.taxonomy.species || form.scientificName,
        },
        discoveryHistory: form.discoveryHistory || 'Documented in taxonomic literature.',
        physical: form.physical,
        senses: form.senses,
        specialAbilities: form.specialAbilities,
        habitat: {
          primaryHabitat: form.habitat.primaryHabitat,
          habitats: splitCsv(form.habitat.habitatsText),
          nativeRange: form.habitat.nativeRange,
          countriesOrRegions: splitCsv(form.habitat.countriesOrRegionsText),
          continents: splitCsv(form.habitat.continentsText),
          climatePreferences: form.habitat.climatePreferences,
          ecologicalRole: form.habitat.ecologicalRole,
          approximateCoordinates: form.habitat.approximateCoordinates,
        },
        dietAndBehavior: form.dietAndBehavior,
        conservation: {
          status: form.conservation.status,
          code: form.conservation.code,
          populationEstimate: form.conservation.populationEstimate,
          estimateDate: form.conservation.estimateDate,
          populationSource: form.conservation.populationSource,
          majorThreats: splitCsv(form.conservation.majorThreatsText),
          habitatAndClimateImpact: form.conservation.habitatAndClimateImpact,
          conservationEfforts: splitLines(form.conservation.conservationEffortsText),
        },
        amazingFacts: splitLines(form.amazingFactsText).map((fact) => ({
          fact,
          status: 'Observed' as const,
          source: form.referencePublisher || 'Peer-reviewed biological literature',
        })),
        media: form.primaryImageUrl.trim()
          ? [
              {
                type: 'Photograph' as const,
                url: form.primaryImageUrl.trim(),
                caption: form.primaryImageCaption || `${form.commonName} (${form.scientificName})`,
                attribution: form.primaryImageAttribution || 'Wikimedia Commons / iNaturalist',
                license: 'CC / Public Domain',
                sourceName: form.primaryImageAttribution || 'Wikimedia Commons / iNaturalist',
                sourceUrl: form.primaryImageSourceUrl || 'https://www.inaturalist.org/',
              },
              ...form.mediaExtras,
            ]
          : form.mediaExtras,
        externalIds: {
          ...(form.gbifUsageKey.trim() ? { gbifUsageKey: Number(form.gbifUsageKey) } : {}),
          ...(form.inatTaxonId.trim() ? { inatTaxonId: Number(form.inatTaxonId) } : {}),
        },
        references: [
          {
            title: form.referenceTitle || 'GBIF Backbone Taxonomy',
            url: form.referenceUrl || 'https://www.gbif.org/',
            publisher: form.referencePublisher || 'GBIF',
          },
          ...form.referenceExtras,
        ],
        status: form.status,
      };

      if (editingId) {
        await adminApi.updateSpecies(editingId, payload);
        notify(`Updated ${form.commonName}`);
      } else {
        await adminApi.createSpecies(payload);
        notify(`Added ${form.commonName} to Species Explorer`);
      }
      setModalOpen(false);
      loadData();
    } catch (err: any) {
      notify(err.message || 'Failed to save species record', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteSpecies(deleteId);
      notify('Species deleted');
      setDeleteId(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const updateSense = (key: 'vision' | 'hearing' | 'smell' | 'taste' | 'touch', patch: Partial<SensoryEntry>) => {
    setForm((prev) => ({
      ...prev,
      senses: {
        ...prev.senses,
        [key]: { ...prev.senses[key], ...patch },
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Dna className="w-6 h-6 text-emerald-500" />
            <span>Species Explorer (Biodiversity CMS)</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage taxonomy, physical specs, sensory biology, habitat distribution, IUCN status, and verified facts shown on /species.
          </p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap mobile-touch-scroll pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setShowDailyAnimalsConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showDailyAnimalsConsole
                ? 'bg-sky-600/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
            }`}
          >
            <Dna className="w-3.5 h-3.5 text-sky-500" />
            <span>Daily Animals ({DAILY_LIFE_ANIMALS_CLASSIFICATION.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMammalsConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showMammalsConsole
                ? 'bg-rose-600/15 text-rose-700 dark:text-rose-300 border-rose-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-rose-500/40'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-rose-500" />
            <span>Mammals ({MAMMALS_GLOBAL_STATS.totalSpecies} MDD)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPlantsConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showPlantsConsole
                ? 'bg-green-600/15 text-green-700 dark:text-green-300 border-green-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-green-500/40'
            }`}
          >
            <Leaf className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
            <span>Plants (360k+ / {TOTAL_PLANT_NAMED_TAXA} Ref)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowArachnidaConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showArachnidaConsole
                ? 'bg-orange-600/15 text-orange-700 dark:text-orange-300 border-orange-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-orange-500/40'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-orange-500" />
            <span>Arachnida (WAC 2026)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowInsectConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showInsectConsole
                ? 'bg-lime-600/15 text-lime-700 dark:text-lime-300 border-lime-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-lime-500/40'
            }`}
          >
            <Bug className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400" />
            <span>Insects (~20M Est.)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMarineConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showMarineConsole
                ? 'bg-blue-600/15 text-blue-700 dark:text-blue-300 border-blue-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-blue-500/40'
            }`}
          >
            <Waves className="w-3.5 h-3.5 text-blue-500" />
            <span>Marine ({TOTAL_MARINE_REFERENCE_SPECIES} + 9 Phyla)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFungiConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showFungiConsole
                ? 'bg-amber-600/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-amber-500/40'
            }`}
          >
            <Leaf className="w-3.5 h-3.5 text-amber-500" />
            <span>Fungi ({TOTAL_FUNGI_TAXA})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMicrobeConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showMicrobeConsole
                ? 'bg-indigo-600/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-indigo-500/40'
            }`}
          >
            <Microscope className="w-3.5 h-3.5 text-indigo-500" />
            <span>Microbes ({TOTAL_MICROORGANISM_TAXA})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFishConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showFishConsole
                ? 'bg-teal-600/15 text-teal-700 dark:text-teal-300 border-teal-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-500/40'
            }`}
          >
            <Fish className="w-3.5 h-3.5 text-teal-500" />
            <span>Fish ({FISHBASE_GLOBAL_STATS.speciesCount} FishBase)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAvesConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showAvesConsole
                ? 'bg-sky-600/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
            }`}
          >
            <Bird className="w-3.5 h-3.5 text-sky-500" />
            <span>Aves ({AVIAN_GLOBAL_STATS.iocSpeciesCount} IOC)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAmphibiaConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showAmphibiaConsole
                ? 'bg-cyan-600/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/40'
            }`}
          >
            <Footprints className="w-3.5 h-3.5 text-cyan-500" />
            <span>Amphibia (3 Orders)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReptiliaConsole((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              showReptiliaConsole
                ? 'bg-amber-600/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-amber-500/40'
            }`}
          >
            <Turtle className="w-3.5 h-3.5 text-amber-500" />
            <span>Reptilia ({TOTAL_REPTILIA_FAMILIES} Families)</span>
          </button>

          <button
            type="button"
            onClick={() => setCollectionFilter((prev) => (prev === 'spice' ? 'all' : 'spice'))}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              collectionFilter === 'spice'
                ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
            }`}
          >
            <Leaf className="w-3.5 h-3.5 text-emerald-500" />
            <span>Spices ({spiceCount})</span>
          </button>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-label="Card grid view"
              title="Card Grid View"
              className={`p-2 rounded-lg text-xs transition-colors ${
                viewMode === 'cards' ? 'bg-slate-900 text-white dark:bg-sky-600' : 'text-slate-500'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-label="Scientific table view"
              title="Binomial Reference Table View"
              className={`p-2 rounded-lg text-xs transition-colors ${
                viewMode === 'table' ? 'bg-slate-900 text-white dark:bg-sky-600' : 'text-slate-500'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add Species</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-white dark:bg-slate-900/75 p-4 rounded-2xl border border-slate-200 dark:border-white/10">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search common name, scientific binomial, or group..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-medium"
        >
          <option value="all">All 11 Groups ({speciesList.length})</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-medium"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {showDailyAnimalsConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-sky-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Dna className="w-4 h-4 text-sky-500" />
                <span>Everyday Common Animals &amp; Biological Class Mapping ({DAILY_LIFE_ANIMALS_CLASSIFICATION.length} Taxa)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Verifies daily animals (Human, Lion, Dog, Cow, Horse, Cat, Kangaroo, Reptilia, Amphibia, Fish, Aves, Arachnida, Insecta, Marine invertebrates) mapped cleanly to scientific Class &amp; CMS Category.
              </p>
            </div>
            <input
              type="search"
              value={dailyAdminSearch}
              onChange={(e) => setDailyAdminSearch(e.target.value)}
              placeholder="Search Human, Cow, Kangaroo, Parrot..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="overflow-x-auto max-h-[420px] rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 text-[10px] font-mono uppercase text-slate-500">
                  <th className="py-2 px-3">Daily Animal</th>
                  <th className="py-2 px-3">Biological Class</th>
                  <th className="py-2 px-3">CMS Category</th>
                  <th className="py-2 px-3">Scientific Notes</th>
                  <th className="py-2 px-3 text-right">CMS Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {DAILY_LIFE_ANIMALS_CLASSIFICATION.filter((row) => {
                  const q = dailyAdminSearch.trim().toLowerCase();
                  return (
                    !q ||
                    row.dailyName.toLowerCase().includes(q) ||
                    row.belongsToClass.toLowerCase().includes(q) ||
                    row.notes.toLowerCase().includes(q)
                  );
                }).map((row) => {
                  const existing = row.curatedSlug ? speciesList.find((sp) => sp.slug === row.curatedSlug) : undefined;
                  return (
                    <tr key={row.dailyName}>
                      <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.dailyName}</td>
                      <td className="py-2 px-3 font-mono text-sky-700 dark:text-sky-300 whitespace-nowrap">{row.belongsToClass}</td>
                      <td className="py-2 px-3 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">{row.speciesCategory}</td>
                      <td className="py-2 px-3 text-slate-500">{row.notes}</td>
                      <td className="py-2 px-3 text-right whitespace-nowrap">
                        {existing ? (
                          <button
                            type="button"
                            onClick={() => openEdit(existing)}
                            className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                          >
                            Edit
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openCreateFromDailyAnimalRow(row)}
                            className="px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                          >
                            + Add
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showMammalsConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-rose-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-rose-500" />
                <span>Class Mammalia — {MAMMALS_GLOBAL_STATS.totalSpecies} Species ({MAMMALS_GLOBAL_STATS.source}, {MAMMALS_GLOBAL_STATS.snapshotDate})</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{MAMMALS_GLOBAL_STATS.disclaimer}</p>
            </div>
            <input
              type="search"
              value={mammalSearch}
              onChange={(e) => setMammalSearch(e.target.value)}
              placeholder="Search primates, rodents, carnivores..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
              <div className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">MDD Total</div>
              <div className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.totalSpecies}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
              <div className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Extant</div>
              <div className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.extantSpecies}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
              <div className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Wild Extant</div>
              <div className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.wildExtantSpecies}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
              <div className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Recently Extinct</div>
              <div className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.recentlyExtinct}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMammalGroupFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                mammalGroupFilter === 'all'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 5 Groups ({TOTAL_MAMMAL_EXTRACTED_TAXA})
            </button>
            {MAMMAL_GROUPS.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setMammalGroupFilter(grp.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  mammalGroupFilter === grp.id
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {grp.label.split(' (')[0]} ({grp.entries.length})
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {MAMMAL_GROUPS.filter((g) => mammalGroupFilter === 'all' || g.id === mammalGroupFilter).map((grp) => {
              const q = mammalSearch.trim().toLowerCase();
              const visible = grp.entries.filter(
                (e) =>
                  !q ||
                  e.commonName.toLowerCase().includes(q) ||
                  e.scientificName.toLowerCase().includes(q) ||
                  e.group.toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div key={grp.id} className="space-y-2">
                  <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 uppercase">
                    {grp.label} ({visible.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((entry) => {
                      const existing = speciesList.find(
                        (sp) => sp.scientificName.toLowerCase() === entry.scientificName.toLowerCase(),
                      );
                      return (
                        <div
                          key={entry.scientificName}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{entry.commonName}</p>
                            <p className="text-[10px] font-mono italic text-slate-500 truncate">{entry.scientificName}</p>
                          </div>
                          {existing ? (
                            <button
                              type="button"
                              onClick={() => openEdit(existing)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                            >
                              Edit
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openCreateMammalFromTaxon(entry)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {MAMMALS_CORE_RESOURCES.map((res) => (
              <div key={res.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{res.title}</p>
                  <p className="text-[10px] font-mono text-slate-500 truncate">{res.url}</p>
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${res.title}`}
                    className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-sky-500/20"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(res.url);
                      setCopiedMammalCode(res.id);
                      setTimeout(() => setCopiedMammalCode(null), 1500);
                    }}
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[10px] font-mono"
                  >
                    {copiedMammalCode === res.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showPlantsConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-green-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Leaf className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span>Kingdom Plantae — Global Diversity (POWO / World Plants / Tropicos) &amp; {TOTAL_PLANT_NAMED_TAXA} Binomials</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{PLANTS_DISCLAIMER}</p>
            </div>
            <input
              type="search"
              value={plantsSearch}
              onChange={(e) => setPlantsSearch(e.target.value)}
              placeholder="Search crops, Australian or African flora..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 text-[10px] font-mono uppercase text-slate-500">
                  <th className="py-2 px-3">Source</th>
                  <th className="py-2 px-3">Count</th>
                  <th className="py-2 px-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {PLANTS_STATS_TABLE.map((row) => (
                  <tr key={row.source}>
                    <td className="py-1.5 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                    <td className="py-1.5 px-3 font-mono text-green-700 dark:text-green-300">{row.count}</td>
                    <td className="py-1.5 px-3 text-slate-500">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{PLANTS_DISCREPANCY_NOTE}</p>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All Binomial Groups (${TOTAL_PLANT_NAMED_TAXA})` },
              { id: 'crops', label: `Crops (${PLANTS_VEGETABLE_GRAIN_CROPS.length})` },
              { id: 'australian', label: `Australian Natives (${PLANTS_AUSTRALIAN_NATIVES.length})` },
              { id: 'african', label: `Tropical African (${PLANTS_TROPICAL_AFRICAN.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPlantsConsoleTab(tab.id as typeof plantsConsoleTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  plantsConsoleTab === tab.id
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {[
              { id: 'crops', label: 'Vegetable & Grain Crops + FAOSTAT 47', items: PLANTS_VEGETABLE_GRAIN_CROPS },
              { id: 'australian', label: 'Australian Native Flora (Nyctaginaceae & Lythraceae)', items: PLANTS_AUSTRALIAN_NATIVES },
              { id: 'african', label: 'Tropical African Flora (Smithsonian / Tropicos)', items: PLANTS_TROPICAL_AFRICAN },
            ]
              .filter((grp) => plantsConsoleTab === 'all' || plantsConsoleTab === grp.id)
              .map((grp) => {
                const q = plantsSearch.trim().toLowerCase();
                const visible = grp.items.filter(
                  (e) =>
                    !q ||
                    (e.commonName || '').toLowerCase().includes(q) ||
                    e.scientificName.toLowerCase().includes(q) ||
                    e.familyOrNote.toLowerCase().includes(q),
                );
                if (visible.length === 0) return null;
                return (
                  <div key={grp.id} className="space-y-2">
                    <div className="text-xs font-mono font-bold text-green-700 dark:text-green-300 uppercase">
                      {grp.label} ({visible.length})
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {visible.map((item) => {
                        const existing = speciesList.find(
                          (sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase(),
                        );
                        return (
                          <div
                            key={`${item.commonName || ''}-${item.scientificName}`}
                            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                {item.commonName || item.scientificName}
                              </p>
                              <p className="text-[10px] font-mono italic text-slate-500 truncate">
                                {item.commonName ? `${item.scientificName} · ` : ''}{item.familyOrNote}
                              </p>
                            </div>
                            {existing ? (
                              <button
                                type="button"
                                onClick={() => openEdit(existing)}
                                className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openCreatePlantFromTaxon(item)}
                                className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            {plantsConsoleTab === 'all' && (
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-green-700 dark:text-green-400">FAOSTAT 2024 Top Crops ({PLANTS_FAO_TOP_CROPS.length}): </span>
                {PLANTS_FAO_TOP_CROPS.join(', ')}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {PLANTS_CORE_RESOURCES.map((res) => (
              <div key={res.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{res.title}</p>
                  <p className="text-[10px] font-mono text-slate-500 truncate">{res.url}</p>
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${res.title}`}
                    className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-sky-500/20"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(res.url);
                      setCopiedPlantCode(res.id);
                      setTimeout(() => setCopiedPlantCode(null), 1500);
                    }}
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[10px] font-mono"
                  >
                    {copiedPlantCode === res.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showArachnidaConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-orange-500/30 p-5 space-y-4 shadow-sm">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-orange-500" />
              <span>Class Arachnida — World Arachnid Catalog (WAC 2026), 8 Orders &amp; Resource Portals</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {ARACHNIDA_DISCLAIMER}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 text-[10px] font-mono uppercase text-slate-500">
                  <th className="py-2 px-3">Source</th>
                  <th className="py-2 px-3">Species Count</th>
                  <th className="py-2 px-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {ARACHNIDA_STATS_TABLE.map((row) => (
                  <tr key={row.source}>
                    <td className="py-1.5 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                    <td className="py-1.5 px-3 font-mono text-orange-700 dark:text-orange-300">{row.countSummary}</td>
                    <td className="py-1.5 px-3 text-slate-500">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ARACHNIDA_ORDERS.map((ord) => {
              const existing = ord.curatedSlug
                ? speciesList.find((sp) => sp.slug === ord.curatedSlug)
                : speciesList.find((sp) => sp.taxonomy?.order?.toLowerCase() === ord.order.toLowerCase());
              return (
                <div key={ord.order} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-bold text-orange-700 dark:text-orange-400">
                      {ord.order} <span className="font-sans font-semibold text-slate-600 dark:text-slate-300">({ord.commonName})</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{ord.characteristics}</p>
                  </div>
                  <div className="flex items-center justify-end gap-1.5">
                    {existing ? (
                      <button
                        type="button"
                        onClick={() => openEdit(existing)}
                        className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                      >
                        Edit Curated
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => openCreateArachnidFromOrder(ord.order, ord.commonName, ord.characteristics)}
                      className="px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                    >
                      + New {ord.order.split(' ')[0]}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {ARACHNIDA_CORE_RESOURCES.map((res) => (
              <div key={res.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{res.title}</p>
                  <p className="text-[10px] font-mono text-slate-500 truncate">{res.url}</p>
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${res.title}`}
                    className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-sky-500/20"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(res.url);
                      setCopiedArachnidCode(res.id);
                      setTimeout(() => setCopiedArachnidCode(null), 1500);
                    }}
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[10px] font-mono"
                  >
                    {copiedArachnidCode === res.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showInsectConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-lime-500/30 p-5 space-y-4 shadow-sm">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Bug className="w-4 h-4 text-lime-600 dark:text-lime-400" />
              <span>Class Insecta — 2026 PNAS / Nature Diversity Estimates &amp; Confirmed Orders</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {INSECTS_GLOBAL_ESTIMATES.gbifBackbone} · {INSECTS_GLOBAL_ESTIMATES.disclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
              <div className="font-mono font-bold text-lime-800 dark:text-lime-300">Described (~1 Million)</div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{INSECTS_GLOBAL_ESTIMATES.describedShare}</p>
            </div>
            <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
              <div className="font-mono font-bold text-lime-800 dark:text-lime-300">PNAS 2026 ({INSECTS_GLOBAL_ESTIMATES.pnasMetrics.extrapolatedRange})</div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">Median ~20.3M ({INSECTS_GLOBAL_ESTIMATES.pnasMetrics.barcodedSpecimens} Guanacaste barcoded specimens; bounds near ~30M)</p>
            </div>
            <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
              <div className="font-mono font-bold text-lime-800 dark:text-lime-300">Nature 2026 ({INSECTS_GLOBAL_ESTIMATES.natureMetrics.recentAverage})</div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">Overall range 6M–30M; recent 13M–25M interval</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {INSECT_CONFIRMED_ORDERS.map((ord) => (
              <div key={ord.order} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-2">
                <div>
                  <div className="text-xs font-mono font-bold text-lime-700 dark:text-lime-400 uppercase">{ord.order}</div>
                  <div className="text-[11px] text-slate-500">{ord.commonGroups}</div>
                </div>
                <div className="space-y-1.5">
                  {ord.referenceTaxa.map((tax) => {
                    const cleanKey = tax.name.replace(/\s*\([^)]*\)/g, '').toLowerCase();
                    const existing = speciesList.find(
                      (sp) =>
                        (tax.curatedSlug && sp.slug === tax.curatedSlug) ||
                        sp.scientificName.toLowerCase() === cleanKey,
                    );
                    return (
                      <div key={tax.name} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10">
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono italic font-bold text-slate-900 dark:text-white truncate">{tax.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{tax.roleOrSource}</p>
                        </div>
                        {existing ? (
                          <button
                            type="button"
                            onClick={() => openEdit(existing)}
                            className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                          >
                            Edit
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openCreateInsectFromTaxon(ord.order, tax.name, tax.roleOrSource)}
                            className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showMarineConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-blue-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Waves className="w-4 h-4 text-blue-500" />
                <span>Marine Animals Framework — {TOTAL_MARINE_REFERENCE_SPECIES} Taxa &amp; 9 Invertebrate Phyla</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{MARINE_ANIMALS_DISCLAIMER}</p>
            </div>
            <input
              type="search"
              value={marineSearch}
              onChange={(e) => setMarineSearch(e.target.value)}
              placeholder="Search whales, turtles, phyla, fish..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Marine Sections' },
              { id: 'mammals', label: 'Marine Mammals (24)' },
              { id: 'reptiles', label: 'Marine Reptiles (10)' },
              { id: 'invertebrates', label: 'Invertebrates (9 Phyla)' },
              { id: 'fish', label: 'Marine Fish & Mollusks (10)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMarineConsoleTab(tab.id as typeof marineConsoleTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  marineConsoleTab === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {(marineConsoleTab === 'all' || marineConsoleTab === 'mammals') &&
              MARINE_MAMMALS_GROUPS.map((grp) => {
                const q = marineSearch.trim().toLowerCase();
                const visible = grp.entries.filter(
                  (e) => !q || e.commonName.toLowerCase().includes(q) || e.scientificName.toLowerCase().includes(q),
                );
                if (visible.length === 0) return null;
                return (
                  <div key={grp.id} className="space-y-2">
                    <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 uppercase">
                      {grp.label} ({visible.length})
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {visible.map((entry) => {
                        const existing = speciesList.find(
                          (sp) => sp.scientificName.toLowerCase() === entry.scientificName.toLowerCase(),
                        );
                        return (
                          <div
                            key={entry.scientificName}
                            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{entry.commonName}</p>
                              <p className="text-[10px] font-mono italic text-slate-500 truncate">{entry.scientificName}</p>
                            </div>
                            {existing ? (
                              <button
                                type="button"
                                onClick={() => openEdit(existing)}
                                className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openCreateMarineFromEntry(entry)}
                                className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            {(marineConsoleTab === 'all' || marineConsoleTab === 'reptiles') && (() => {
              const q = marineSearch.trim().toLowerCase();
              const visible = MARINE_REPTILES_TAXA.filter(
                (e) =>
                  !q ||
                  e.commonName.toLowerCase().includes(q) ||
                  e.scientificName.toLowerCase().includes(q) ||
                  (e.note || '').toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 uppercase">
                    Marine Reptiles — 7 Sea Turtles + 3 Marine Reptiles ({visible.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((entry) => {
                      const existing = speciesList.find(
                        (sp) => sp.scientificName.toLowerCase() === entry.scientificName.toLowerCase(),
                      );
                      return (
                        <div
                          key={entry.scientificName}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{entry.commonName}</p>
                            <p className="text-[10px] font-mono italic text-slate-500 truncate">{entry.scientificName}</p>
                          </div>
                          {existing ? (
                            <button
                              type="button"
                              onClick={() => openEdit(existing)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                            >
                              Edit
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openCreateMarineFromEntry(entry)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {(marineConsoleTab === 'all' || marineConsoleTab === 'invertebrates') && (() => {
              const q = marineSearch.trim().toLowerCase();
              const visible = MARINE_INVERTEBRATE_PHYLA.filter(
                (p) => !q || p.phylum.toLowerCase().includes(q) || p.representativeTaxa.toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 uppercase">
                    Marine Invertebrate Phyla — Branch (2001) &amp; NOAA ({visible.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((row) => (
                      <div
                        key={row.phylum}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-0.5"
                      >
                        <p className="text-xs font-mono font-bold text-slate-900 dark:text-white">{row.phylum}</p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">{row.representativeTaxa}</p>
                        <p className="text-[10px] text-slate-500">{row.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {(marineConsoleTab === 'all' || marineConsoleTab === 'fish') && (() => {
              const q = marineSearch.trim().toLowerCase();
              const visible = MARINE_FISH_AND_COASTAL_TAXA.filter(
                (e) => !q || e.commonName.toLowerCase().includes(q) || e.scientificName.toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 uppercase">
                    Marine Fish &amp; Mollusks Sample ({visible.length}) — {MARINE_FISH_ATTRIBUTION_NOTE}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((entry) => {
                      const existing = speciesList.find(
                        (sp) => sp.scientificName.toLowerCase() === entry.scientificName.toLowerCase(),
                      );
                      return (
                        <div
                          key={entry.scientificName}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{entry.commonName}</p>
                            <p className="text-[10px] font-mono italic text-slate-500 truncate">{entry.scientificName}</p>
                          </div>
                          {existing ? (
                            <button
                              type="button"
                              onClick={() => openEdit(existing)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                            >
                              Edit
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openCreateMarineFromEntry(entry)}
                              className="shrink-0 px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {showFungiConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-amber-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Leaf className="w-4 h-4 text-amber-500" />
                <span>Kingdom Fungi — {TOTAL_FUNGI_TAXA} Reference Taxa ({FUNGI_GLOBAL_STATS.outlineTitle})</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {FUNGI_GLOBAL_STATS.phyla} phyla, {FUNGI_GLOBAL_STATS.classes} classes, {FUNGI_GLOBAL_STATS.families} families, {FUNGI_GLOBAL_STATS.genera} genera, {FUNGI_GLOBAL_STATS.speciesEstimateA}–{FUNGI_GLOBAL_STATS.speciesEstimateB} species ({FUNGI_GLOBAL_STATS.topTwoShare} in Ascomycota &amp; Basidiomycota). {FUNGI_GLOBAL_STATS.disclaimer}
              </p>
            </div>
            <input
              type="search"
              value={fungiSearch}
              onChange={(e) => setFungiSearch(e.target.value)}
              placeholder="Search fungus, lichen, or rust..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFungiGroupFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                fungiGroupFilter === 'all'
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 3 Groups ({TOTAL_FUNGI_TAXA})
            </button>
            {FUNGI_GROUPS.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setFungiGroupFilter(grp.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  fungiGroupFilter === grp.id
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {grp.label.split(' (')[0]} ({grp.entries.length})
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {FUNGI_GROUPS.filter((g) => fungiGroupFilter === 'all' || g.id === fungiGroupFilter).map((grp) => {
              const q = fungiSearch.trim().toLowerCase();
              const visible = grp.entries.filter(
                (e) =>
                  !q ||
                  e.scientificName.toLowerCase().includes(q) ||
                  e.commonOrNote.toLowerCase().includes(q) ||
                  e.phylumHint.toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div key={grp.id} className="space-y-2">
                  <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 uppercase">
                    {grp.label} ({visible.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((entry) => {
                      const sciLower = entry.scientificName.toLowerCase();
                      const genusPrefix = sciLower.endsWith(' (genus)')
                        ? sciLower.replace(' (genus)', ' ')
                        : null;
                      const existing = speciesList.find((sp) => {
                        const spSci = sp.scientificName.toLowerCase();
                        return spSci === sciLower || (genusPrefix ? spSci.startsWith(genusPrefix) : false);
                      });
                      return (
                        <div
                          key={entry.scientificName}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-xs font-mono italic font-bold text-slate-900 dark:text-white truncate">
                              {entry.scientificName}
                            </p>
                            <p className="text-[10px] text-amber-600 dark:text-amber-400 font-mono truncate">
                              {entry.commonOrNote !== '—' ? entry.commonOrNote : entry.phylumHint}
                            </p>
                          </div>
                          <div className="shrink-0 flex items-center gap-1">
                            {existing ? (
                              <button
                                type="button"
                                onClick={() => openEdit(existing)}
                                className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openCreateFungusFromEntry(entry)}
                                className="px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showMicrobeConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-indigo-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Microscope className="w-4 h-4 text-indigo-500" />
                <span>Microorganisms Index — {TOTAL_MICROORGANISM_TAXA} Taxa (Bacteria, Archaea, Protozoa, Fungi &amp; Algae)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{MICROORGANISM_DISCLAIMER}</p>
            </div>
            <input
              type="search"
              value={microbeSearch}
              onChange={(e) => setMicrobeSearch(e.target.value)}
              placeholder="Search microbe, subgroup, or trait..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMicrobeGroupFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                microbeGroupFilter === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 4 Groups ({TOTAL_MICROORGANISM_TAXA})
            </button>
            {MICROORGANISM_GROUPS.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setMicrobeGroupFilter(grp.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  microbeGroupFilter === grp.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {grp.label} ({grp.entries.length})
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {MICROORGANISM_GROUPS.filter((g) => microbeGroupFilter === 'all' || g.id === microbeGroupFilter).map((grp) => {
              const q = microbeSearch.trim().toLowerCase();
              const visible = grp.entries.filter(
                (e) =>
                  !q ||
                  e.scientificName.toLowerCase().includes(q) ||
                  e.subgroup.toLowerCase().includes(q) ||
                  (e.note || '').toLowerCase().includes(q),
              );
              if (visible.length === 0) return null;
              return (
                <div key={grp.id} className="space-y-2">
                  <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 uppercase">
                    {grp.label} ({visible.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.map((entry) => {
                      const existing = speciesList.find(
                        (sp) => sp.scientificName.toLowerCase() === entry.scientificName.toLowerCase(),
                      );
                      return (
                        <div
                          key={entry.scientificName}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-xs font-mono italic font-bold text-slate-900 dark:text-white truncate">
                              {entry.scientificName}
                            </p>
                            <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono truncate">
                              {entry.subgroup}
                            </p>
                            {entry.note && <p className="text-[11px] text-slate-500 line-clamp-1">{entry.note}</p>}
                          </div>
                          <div className="shrink-0 flex items-center gap-1">
                            {existing ? (
                              <button
                                type="button"
                                onClick={() => openEdit(existing)}
                                className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => openCreateMicrobeFromEntry(entry)}
                                className="px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showFishConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-teal-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Fish className="w-4 h-4 text-teal-500" />
                <span>Global Fish Portal — {FISHBASE_GLOBAL_STATS.speciesCount} FishBase Species &amp; Batch Acquisition</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                UN 2024 Ocean Assessment: {FISHBASE_GLOBAL_STATS.marineTeleostPct} teleosts ({FISHBASE_GLOBAL_STATS.marineTeleostCount}), {FISHBASE_GLOBAL_STATS.marineElasmobranchPct} elasmobranchs ({FISHBASE_GLOBAL_STATS.marineElasmobranchCount}), +{FISHBASE_GLOBAL_STATS.iucnAssessedSince2019} IUCN assessments since 2019.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(BIODUMPY_PYTHON_SNIPPET);
                setCopiedFishCode('py');
                setTimeout(() => setCopiedFishCode(null), 1600);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 text-xs font-mono"
            >
              {copiedFishCode === 'py' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFishCode === 'py' ? 'Copied biodumpy Script' : 'Copy Python biodumpy Script'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {FISH_CORE_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-teal-500/40 space-y-1 transition-colors"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 font-bold">{res.badge}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                </div>
                <p className="font-display font-bold text-xs text-slate-900 dark:text-white">{res.title}</p>
                <p className="text-[11px] text-slate-500 line-clamp-2">{res.description}</p>
              </a>
            ))}
          </div>

          <form onSubmit={handleFishLiveLookup} className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
            <input
              type="text"
              value={fishLookupQuery}
              onChange={(e) => setFishLookupQuery(e.target.value)}
              placeholder="Search any of 36,761 fish (e.g. Thunnus albacares, Sardinops sagax, Gadus morhua)..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
            <button
              type="submit"
              disabled={fishLookupLoading}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold disabled:opacity-60"
            >
              {fishLookupLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
              <span>Fetch Live &amp; Prefill</span>
            </button>
            <a
              href={getFishBaseSummaryUrl(fishLookupQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200"
            >
              <span>FishBase</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </form>

          {fishLookupResults.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {fishLookupResults.map((item) => (
                <div
                  key={`${item.source}-${item.taxonId}`}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                    <p className="text-[11px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => prefillFishFromLive(item)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-600/25"
                  >
                    + Prefill Fish
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAvesConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-sky-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Bird className="w-4 h-4 text-sky-500" />
                <span>Class Aves — Global Avian Checklists &amp; Rapid Acquisition ({AVIAN_GLOBAL_STATS.iocSpeciesCount} IOC {AVIAN_GLOBAL_STATS.iocVersion} Species)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download authoritative IOC v15.2 / BirdNET+ checklists, query BirdLife DataZone &amp; Macaulay Library, or fetch live iNaturalist records to prefill new Birds into the CMS.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(INATPICK_R_SNIPPET);
                setCopiedBirdCode('r');
                setTimeout(() => setCopiedBirdCode(null), 1600);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 text-xs font-mono"
            >
              {copiedBirdCode === 'r' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedBirdCode === 'r' ? 'Copied inatpick R Script' : 'Copy R inatpick Batch Script'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {AVIAN_CORE_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-sky-500/40 space-y-1 transition-colors"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-bold">{res.badge}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                </div>
                <p className="font-display font-bold text-xs text-slate-900 dark:text-white">{res.title}</p>
                <p className="text-[11px] text-slate-500 line-clamp-2">{res.description}</p>
              </a>
            ))}
          </div>

          {/* Live iNaturalist / GBIF Search -> Prefill New Bird Modal */}
          <form onSubmit={handleBirdLiveLookup} className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
            <input
              type="text"
              value={birdLookupQuery}
              onChange={(e) => setBirdLookupQuery(e.target.value)}
              placeholder="Search any of 11,227 birds (e.g. Falco peregrinus, Circus pygargus, Snowy Owl)..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
            <button
              type="submit"
              disabled={birdLookupLoading}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-60"
            >
              {birdLookupLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
              <span>Fetch Live &amp; Prefill</span>
            </button>
            <a
              href={getMacaulayLibrarySearchUrl(birdLookupQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200"
            >
              <span>Macaulay</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </form>

          {birdLookupResults.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {birdLookupResults.map((item) => (
                <div
                  key={`${item.source}-${item.taxonId}`}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                    <p className="text-[11px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => prefillBirdFromLive(item)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-600/25"
                  >
                    + Prefill Bird
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAmphibiaConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-cyan-500/30 p-5 space-y-4 shadow-sm">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Footprints className="w-4 h-4 text-cyan-500" />
              <span>Amphibia — 3 Living Orders ({AMPHIBIA_STATS.amphibiaWebMid2026} AmphibiaWeb mid-2026 species)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage representatives across Anura ({AMPHIBIA_STATS.anuraCount}), Caudata / Urodela ({AMPHIBIA_STATS.caudataCount}), and Gymnophiona ({AMPHIBIA_STATS.gymnophionaCount}).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {AMPHIBIA_ORDERS.map((ord) => {
              const orderKey = ord.searchOrder.toLowerCase();
              const matches = speciesList.filter(
                (sp) => sp.category === 'Amphibians' && sp.taxonomy?.order?.toLowerCase().includes(orderKey),
              );
              return (
                <div
                  key={ord.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-xs text-cyan-700 dark:text-cyan-300">{ord.order}</span>
                      <span className="text-[11px] font-mono text-slate-500">{ord.speciesCount} spp.</span>
                    </div>
                    <p className="font-display font-bold text-sm text-slate-900 dark:text-white">{ord.commonName}</p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{ord.definingTraits}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10">
                    <div className="flex flex-wrap gap-1">
                      {matches.map((m) => (
                        <button
                          key={m.id || m.slug}
                          type="button"
                          onClick={() => openEdit(m)}
                          className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                          title={`Edit ${m.commonName}`}
                        >
                          {m.commonName}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openCreateAmphibianInOrder(ord.searchOrder, ord.commonName)}
                      className="w-full py-1.5 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-600/25"
                    >
                      + Add {ord.searchOrder} Amphibian
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showReptiliaConsole && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-amber-500/30 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Turtle className="w-4 h-4 text-amber-500" />
                <span>Reptilia — 4 Living Orders &amp; {TOTAL_REPTILIA_FAMILIES} Extant Families</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Browse Testudines, Crocodilia, Squamata, and Rhynchocephalia families and add or edit species directly inside each taxonomic family.
              </p>
            </div>
            <input
              type="search"
              value={reptileFamilySearch}
              onChange={(e) => setReptileFamilySearch(e.target.value)}
              placeholder="Search reptile family or group..."
              className="w-full sm:w-64 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setReptileOrderFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                reptileOrderFilter === 'all'
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 4 Orders ({TOTAL_REPTILIA_FAMILIES})
            </button>
            {REPTILIA_ORDERS.map((ord) => (
              <button
                key={ord.id}
                type="button"
                onClick={() => setReptileOrderFilter(ord.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  reptileOrderFilter === ord.id
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {ord.number}. {ord.order} ({ord.families.length})
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {REPTILIA_ORDERS.filter((o) => reptileOrderFilter === 'all' || o.id === reptileOrderFilter).map((ord) => {
              const q = reptileFamilySearch.trim().toLowerCase();
              const fams = ord.families.filter(
                (f) => !q || f.family.toLowerCase().includes(q) || f.commonGroup.toLowerCase().includes(q),
              );
              if (fams.length === 0) return null;
              return (
                <div key={ord.id} className="space-y-2">
                  <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 uppercase">
                    {ord.number}. {ord.label} — {ord.commonName} ({fams.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {fams.map((fam) => {
                      const matches = speciesList.filter(
                        (sp) => sp.taxonomy?.family?.toLowerCase() === fam.family.toLowerCase(),
                      );
                      return (
                        <div
                          key={fam.family}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-mono font-bold text-slate-900 dark:text-white truncate">
                              {fam.family}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">{fam.commonGroup}</p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {matches.length > 0 && (
                              <button
                                type="button"
                                onClick={() => openEdit(matches[0])}
                                className="px-2 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/25"
                                title={`Edit ${matches[0].commonName}`}
                              >
                                Edit ({matches.length})
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => openCreateReptileInFamily(ord.order, fam.family, fam.commonGroup)}
                              className="px-2 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-600/25"
                              title={`Add new Reptile species in family ${fam.family}`}
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-52 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : filteredSpecies.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 text-xs text-slate-500">
          No species records match the selected filters.
        </div>
      ) : viewMode === 'table' ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden shadow-sm">
          {/* Mobile Card View (< md) */}
          <div className="md:hidden divide-y divide-slate-100 dark:divide-white/5 text-xs">
            {filteredSpecies.map((sp) => {
              const recordId = sp.id || sp.slug;
              return (
                <div key={recordId} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white">{sp.commonName}</p>
                      <p className="font-mono italic text-[11px] text-sky-700 dark:text-sky-300">{sp.scientificName}</p>
                      <p className="text-[11px] text-slate-500">{sp.category}{sp.taxonomy?.family ? ` · ${sp.taxonomy.family}` : ''}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <StatusBadge status={sp.status || 'published'} />
                      <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">{sp.conservation?.code || 'LC'}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 pt-1">
                    <a
                      href={`/species/${sp.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      title="View public detail page"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => openEdit(sp)}
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      title="Edit species"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteId(recordId)}
                      className="p-2 rounded-lg bg-rose-500/10 text-rose-500"
                      title="Delete species"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Common Name</th>
                  <th className="px-4 py-3">Scientific Name</th>
                  <th className="px-4 py-3">Group / Family</th>
                  <th className="px-4 py-3">IUCN</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {filteredSpecies.map((sp) => {
                  const recordId = sp.id || sp.slug;
                  return (
                    <tr key={recordId} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{sp.commonName}</td>
                      <td className="px-4 py-3 font-mono italic text-sky-700 dark:text-sky-300">{sp.scientificName}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        <span>{sp.category}</span>
                        {sp.taxonomy?.family && (
                          <span className="ml-1.5 font-mono text-[11px] text-slate-400">· {sp.taxonomy.family}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-amber-700 dark:text-amber-300">
                        {sp.conservation?.code || 'LC'}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={sp.status || 'published'} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <a
                            href={`/species/${sp.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500"
                            title="View public detail page"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => openEdit(sp)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                            title="Edit species"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteId(recordId)}
                            className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                            title="Delete species"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSpecies.map((sp) => {
            const recordId = sp.id || sp.slug;
            return (
              <div
                key={recordId}
                className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div className="relative h-36 bg-slate-950">
                  {sp.media?.[0]?.url && (
                    <img src={sp.media[0].url} alt={sp.commonName} className="w-full h-full object-cover opacity-85" />
                  )}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-emerald-300 border border-emerald-500/30">
                      {sp.category}
                    </span>
                    <StatusBadge status={sp.status || 'published'} />
                  </div>
                </div>

                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{sp.commonName}</h3>
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">{sp.scientificName}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1.5">{sp.shortFact}</p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-slate-100 dark:border-white/5">
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {sp.conservation?.code || 'LC'}
                    </span>
                    <div className="flex items-center gap-1">
                      <a
                        href={`/species/${sp.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500"
                        title="View public detail page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => openEdit(sp)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                        title="Edit species"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteId(recordId)}
                        className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                        title="Delete species"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-4xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {editingId ? `Edit ${form.commonName}` : 'Add New Species'}
                </h2>
                <p className="text-[11px] text-slate-500">All 8 scientific sections save directly to the live Species Explorer database.</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Section Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto md:flex-wrap mobile-touch-scroll border-b border-slate-200 dark:border-white/10 pb-3">
              {([
                ['core', 'A. Core & Taxonomy'],
                ['physical', 'B. Physical Specs'],
                ['senses', 'C. Senses & Abilities'],
                ['ecology', 'D–F. Adaptations, Habitat & Diet'],
                ['conservation', 'G–H. IUCN, Media & Facts'],
              ] as [ModalTab, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setModalTab(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    modalTab === key
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {modalTab === 'core' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Common Name *</label>
                    <input required value={form.commonName} onChange={(e) => setForm({ ...form, commonName: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Scientific Name *</label>
                    <input required value={form.scientificName} onChange={(e) => setForm({ ...form, scientificName: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs italic" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Group *</label>
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as SpeciesCategory })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Alternative Names (comma-separated)</label>
                    <input value={form.alternativeNamesText} onChange={(e) => setForm({ ...form, alternativeNamesText: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Discovery Tags (comma-separated)</label>
                    <input value={form.tagsText} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} placeholder="featured, rare, endangered, fascinating, spice" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Publish Status</label>
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Short Interesting Fact *</label>
                  <input required minLength={10} value={form.shortFact} onChange={(e) => setForm({ ...form, shortFact: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Scientific Description *</label>
                  <textarea required minLength={15} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species'] as const).map((rank) => (
                    <div key={rank} className="space-y-1">
                      <label className="text-[11px] font-mono uppercase font-semibold">{rank}</label>
                      <input
                        required={rank === 'kingdom' || rank === 'species'}
                        value={form.taxonomy[rank]}
                        onChange={(e) => setForm({ ...form, taxonomy: { ...form.taxonomy, [rank]: e.target.value } })}
                        className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Discovery & Naming History</label>
                  <textarea rows={2} value={form.discoveryHistory} onChange={(e) => setForm({ ...form, discoveryHistory: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            {modalTab === 'physical' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Average Size</label>
                    <input value={form.physical.averageSize} onChange={(e) => setForm({ ...form, physical: { ...form.physical, averageSize: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Max Recorded Size</label>
                    <input value={form.physical.maxRecordedSize} onChange={(e) => setForm({ ...form, physical: { ...form.physical, maxRecordedSize: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Average Weight</label>
                    <input value={form.physical.averageWeight} onChange={(e) => setForm({ ...form, physical: { ...form.physical, averageWeight: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Max Recorded Weight</label>
                    <input value={form.physical.maxRecordedWeight} onChange={(e) => setForm({ ...form, physical: { ...form.physical, maxRecordedWeight: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Lifespan</label>
                    <input value={form.physical.lifespan} onChange={(e) => setForm({ ...form, physical: { ...form.physical, lifespan: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Sexual Dimorphism</label>
                    <input value={form.physical.sexualDimorphism} onChange={(e) => setForm({ ...form, physical: { ...form.physical, sexualDimorphism: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Body Structure</label>
                  <textarea rows={2} value={form.physical.bodyStructure} onChange={(e) => setForm({ ...form, physical: { ...form.physical, bodyStructure: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Colour & Appearance</label>
                  <textarea rows={2} value={form.physical.colorAndAppearance} onChange={(e) => setForm({ ...form, physical: { ...form.physical, colorAndAppearance: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Special Physical Adaptations (one per line)</label>
                  <textarea rows={3} value={(form.physical.specialAdaptations || []).join('\n')} onChange={(e) => setForm({ ...form, physical: { ...form.physical, specialAdaptations: splitLines(e.target.value) } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            {modalTab === 'senses' && (
              <div className="space-y-3">
                {(['vision', 'hearing', 'smell', 'taste', 'touch'] as const).map((senseKey) => {
                  const s = form.senses[senseKey];
                  return (
                    <div key={senseKey} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="text-xs font-bold capitalize flex items-center">{senseKey}</div>
                        <select
                          value={s.status}
                          onChange={(e) => updateSense(senseKey, { status: e.target.value as DataConfidence })}
                          className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        >
                          <option value="Measured">Measured</option>
                          <option value="Observed">Observed</option>
                          <option value="Estimated">Estimated</option>
                          <option value="Unknown">Unknown</option>
                          <option value="Not well studied">Not well studied</option>
                        </select>
                        <input
                          value={s.measuredRange || ''}
                          onChange={(e) => updateSense(senseKey, { measuredRange: e.target.value })}
                          placeholder="Measured range / Hz / UV..."
                          className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                      </div>
                      <input
                        value={s.summary}
                        onChange={(e) => updateSense(senseKey, { summary: e.target.value })}
                        placeholder="Scientific sensory description..."
                        className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {modalTab === 'ecology' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Speed & Movement</label>
                    <input value={form.specialAbilities.speedAndMovement} onChange={(e) => setForm({ ...form, specialAbilities: { ...form.specialAbilities, speedAndMovement: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Primary Habitat</label>
                    <input value={form.habitat.primaryHabitat} onChange={(e) => setForm({ ...form, habitat: { ...form.habitat, primaryHabitat: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Feeding Type</label>
                    <select value={form.dietAndBehavior.feedingType} onChange={(e) => setForm({ ...form, dietAndBehavior: { ...form.dietAndBehavior, feedingType: e.target.value as any } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                      {FEEDING_TYPES.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Camouflage & Mimicry</label>
                    <input value={form.specialAbilities.camouflageAndMimicry} onChange={(e) => setForm({ ...form, specialAbilities: { ...form.specialAbilities, camouflageAndMimicry: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Venom / Poison</label>
                    <input value={form.specialAbilities.venomOrPoison} onChange={(e) => setForm({ ...form, specialAbilities: { ...form.specialAbilities, venomOrPoison: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Habitats / Biomes (comma-separated)</label>
                    <input value={form.habitat.habitatsText} onChange={(e) => setForm({ ...form, habitat: { ...form.habitat, habitatsText: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Continents (comma-separated)</label>
                    <input value={form.habitat.continentsText} onChange={(e) => setForm({ ...form, habitat: { ...form.habitat, continentsText: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Native Geographical Range</label>
                  <textarea rows={2} value={form.habitat.nativeRange} onChange={(e) => setForm({ ...form, habitat: { ...form.habitat, nativeRange: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Reproduction & Life Cycle</label>
                  <textarea rows={2} value={form.dietAndBehavior.reproductionAndLifeCycle} onChange={(e) => setForm({ ...form, dietAndBehavior: { ...form.dietAndBehavior, reproductionAndLifeCycle: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            {modalTab === 'conservation' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">IUCN Conservation Status</label>
                    <select
                      value={form.conservation.code}
                      onChange={(e) => {
                        const found = CONSERVATION_OPTIONS.find((c) => c.code === e.target.value) || CONSERVATION_OPTIONS[0];
                        setForm({ ...form, conservation: { ...form.conservation, code: found.code, status: found.label } });
                      }}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                    >
                      {CONSERVATION_OPTIONS.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Population Estimate</label>
                    <input value={form.conservation.populationEstimate} onChange={(e) => setForm({ ...form, conservation: { ...form.conservation, populationEstimate: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Major Threats (comma-separated)</label>
                    <input value={form.conservation.majorThreatsText} onChange={(e) => setForm({ ...form, conservation: { ...form.conservation, majorThreatsText: e.target.value } })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Primary Photograph URL</label>
                  <div className="flex flex-wrap sm:flex-nowrap gap-2">
                    <input value={form.primaryImageUrl} onChange={(e) => setForm({ ...form, primaryImageUrl: e.target.value })} className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                    <button
                      type="button"
                      onClick={() => setMediaOpen(true)}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Media</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Photo Attribution / Credit</label>
                    <input value={form.primaryImageAttribution} onChange={(e) => setForm({ ...form, primaryImageAttribution: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">External Reference URL</label>
                    <input value={form.referenceUrl} onChange={(e) => setForm({ ...form, referenceUrl: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">GBIF Usage Key (optional)</label>
                    <input value={form.gbifUsageKey} onChange={(e) => setForm({ ...form, gbifUsageKey: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">iNaturalist Taxon ID (optional)</label>
                    <input value={form.inatTaxonId} onChange={(e) => setForm({ ...form, inatTaxonId: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Verified Amazing Facts (5–10 recommended, one fact per line)</label>
                  <textarea rows={5} value={form.amazingFactsText} onChange={(e) => setForm({ ...form, amazingFactsText: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold disabled:opacity-60">
                {saving ? 'Saving...' : editingId ? 'Save Species' : 'Create Species'}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        open={mediaOpen}
        media={media}
        onClose={() => setMediaOpen(false)}
        onSelect={(url) => setForm({ ...form, primaryImageUrl: url })}
      />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Species Record?"
        description="This will permanently remove this organism from the Species Explorer database and public pages."
        confirmLabel="Delete Species"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
