export interface MicroorganismTaxonEntry {
  scientificName: string;
  subgroup: string;
  note?: string;
  kingdomHint: 'Bacteria' | 'Archaea' | 'Protozoa' | 'Fungi';
  cmsCategory: 'Microorganisms' | 'Fungi';
  pathogenic?: boolean;
}

export interface MicroorganismDomainGroup {
  id: 'bacteria' | 'archaea' | 'protozoa' | 'fungi-algae';
  label: string;
  summary: string;
  entries: MicroorganismTaxonEntry[];
}

export const MICROORGANISM_DISCLAIMER =
  'Microbial taxonomy has no canonical global "top 50" ranking. This categorized reference preserves recently described 2024–2025 clinical bacterial isolates, environmental/applied strains, sequenced extremophile archaea, freshwater & parasitic protozoa, model fungi, plant pathogens, and freshwater phytoplankton surveys.';

export const MICROORGANISM_GROUPS: MicroorganismDomainGroup[] = [
  {
    id: 'bacteria',
    label: 'Bacteria',
    summary: 'Prokaryotic domain covering 2024–2025 newly described clinical isolates and applied environmental strains.',
    entries: [
      { scientificName: 'Porphyromonas miyakawae', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Fluviispira vulneris', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Serratia sarumanii', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Stenotrophomonas forensis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Stenotrophomonas pigmentata', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Anaerolentibacter hominis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Diplocloster hominis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Selenobaculum gibii', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Catenibacterium mitsuokai subsp. mitsuokai', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Clostridium amazonitimonense', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Haloimpatiens massiliensis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Pseudoramibacter faecis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Ruminococcoides intestinihominis', subgroup: 'Clinical isolates (2024–2025)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      {
        scientificName: 'Rhodococcus hoagii',
        subgroup: 'Environmental & applied',
        note: 'Gram-positive soil actinomycete, pathogen of horses and immunosuppressed humans',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
        pathogenic: true,
      },
      {
        scientificName: 'Pseudomonas nitroreducens',
        subgroup: 'Environmental & applied',
        note: 'Gram-negative soil bacterium, capable of synthesizing biodegradable plastic (PHB)',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
      },
      {
        scientificName: 'Bacillus toyonensis',
        subgroup: 'Environmental & applied',
        note: 'Gram-positive soil bacterium, used as a probiotic in animal feed',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
      },
      {
        scientificName: 'Microbacterium laevaniformans',
        subgroup: 'Environmental & applied',
        note: 'Found in sewage and activated sludge, heavy metal-tolerant',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
      },
      {
        scientificName: 'Exiguobacterium profundum',
        subgroup: 'Environmental & applied',
        note: 'Moderately thermophilic bacterium isolated from deep-sea hydrothermal vents, optimal growth at 45°C',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
      },
      {
        scientificName: 'Shewanella oneidensis',
        subgroup: 'Environmental & applied',
        note: 'Capable of degrading organic waste and reducing/sequestering toxic metals',
        kingdomHint: 'Bacteria',
        cmsCategory: 'Microorganisms',
      },
    ],
  },
  {
    id: 'archaea',
    label: 'Archaea',
    summary: 'Halophilic and hyperthermophilic extremophile archaea alongside Asgard archaeal genome lineages.',
    entries: [
      { scientificName: 'Haloquadratum walsbyi', subgroup: 'Halophilic archaea (genome projects)', note: 'Flat square-shaped halophile thriving in evaporating hypersaline brines', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Haloferax volcanii', subgroup: 'Halophilic archaea (genome projects)', note: 'Dead Sea model halophilic archaeon', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Haloplanus rubicundus', subgroup: 'Halophilic archaea (genome projects)', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Natrinema gari', subgroup: 'Halophilic archaea (genome projects)', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Natronobacterium gregoryi', subgroup: 'Haloalkaliphilic archaea', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Metallosphaera sedula', subgroup: 'Thermoacidophilic archaea', note: 'Metal-oxidizing extremophile in hot acidic springs', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Acidianus hospitalis', subgroup: 'Hyperthermophilic archaea', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Pyrobaculum aerophilum', subgroup: 'Hyperthermophilic archaea', note: 'Facultative nitrate-reducing hyperthermophile (~100°C)', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
      { scientificName: 'Candidatus Lokiarchaeum ossiferum', subgroup: 'Asgard archaea (genome projects)', note: 'Actin-cytoskeleton Asgard lineage closely allied with eukaryotic ancestry', kingdomHint: 'Archaea', cmsCategory: 'Microorganisms' },
    ],
  },
  {
    id: 'protozoa',
    label: 'Protozoa',
    summary: 'Freshwater ciliates documented in ecological surveys alongside clinically significant parasitic protozoa.',
    entries: [
      { scientificName: 'Paramecium caudatum', subgroup: 'Freshwater ciliates', note: 'Slipper-shaped freshwater ciliate with dual nuclei & star vacuoles', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
      { scientificName: 'Frontonia leucas', subgroup: 'Freshwater ciliates', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
      { scientificName: 'Colpoda cucullus', subgroup: 'Freshwater & soil ciliates', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
      { scientificName: 'Loxodes magnus', subgroup: 'Freshwater benthic ciliates', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
      { scientificName: 'Chilodonella uncinata', subgroup: 'Freshwater ciliates', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
      { scientificName: 'Entamoeba histolytica', subgroup: 'Pathogenic protozoa', note: 'Pathogenic amoeba causing amebiasis', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
      { scientificName: 'Giardia lamblia', subgroup: 'Pathogenic protozoa', note: 'Flagellated enteric pathogen (giardiasis)', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
      { scientificName: 'Balantidium coli', subgroup: 'Pathogenic protozoa', note: 'Largest ciliate known to infect humans (balantidiasis)', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
      { scientificName: 'Cryptosporidium parvum', subgroup: 'Pathogenic protozoa', note: 'Chlorine-tolerant apicomplexan waterborne pathogen', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
      { scientificName: 'Trichomonas vaginalis', subgroup: 'Pathogenic protozoa', note: 'Anaerobic hydrogenosome-bearing flagellate', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
    ],
  },
  {
    id: 'fungi-algae',
    label: 'Fungi & Algae',
    summary: 'Model fungal research organisms, major crop pathogens, and freshwater phytoplankton cyanobacteria/euglenoids.',
    entries: [
      { scientificName: 'Saccharomyces cerevisiae', subgroup: 'Fungi (model organisms)', note: "Baker's & brewer's yeast", kingdomHint: 'Fungi', cmsCategory: 'Fungi' },
      { scientificName: 'Schizosaccharomyces pombe', subgroup: 'Fungi (model organisms)', note: 'Fission yeast', kingdomHint: 'Fungi', cmsCategory: 'Fungi' },
      { scientificName: 'Neurospora crassa', subgroup: 'Fungi (model organisms)', note: 'Red bread mold genetic model', kingdomHint: 'Fungi', cmsCategory: 'Fungi' },
      { scientificName: 'Botrytis cinerea', subgroup: 'Fungi (plant pathogens)', note: 'Gray mold', kingdomHint: 'Fungi', cmsCategory: 'Fungi', pathogenic: true },
      { scientificName: 'Fusarium oxysporum f. sp. lycopersici', subgroup: 'Fungi (plant pathogens)', note: 'Tomato wilt pathogen', kingdomHint: 'Fungi', cmsCategory: 'Fungi', pathogenic: true },
      { scientificName: 'Phytophthora nicotianae', subgroup: 'Oomycete plant pathogen', note: 'Tobacco black shank pathogen', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms', pathogenic: true },
      { scientificName: 'Aphanocapsa roeseana', subgroup: 'Algae & Cyanobacteria', note: 'Freshwater colonial cyanobacterium', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Chroococcus minutus', subgroup: 'Algae & Cyanobacteria', note: 'Freshwater sheath-bound cyanobacterium', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Gleocapsa punctata', subgroup: 'Algae & Cyanobacteria', note: 'Cyanobacterium (also spelled Gloeocapsa punctata)', kingdomHint: 'Bacteria', cmsCategory: 'Microorganisms' },
      { scientificName: 'Euglena gracilis', subgroup: 'Algae & Flagellates', note: 'Mixotrophic photosynthesizing & swimming flagellate', kingdomHint: 'Protozoa', cmsCategory: 'Microorganisms' },
    ],
  },
];

export const TOTAL_MICROORGANISM_TAXA = MICROORGANISM_GROUPS.reduce((sum, g) => sum + g.entries.length, 0);
