import type { BlackHole } from '../types';

export const blackHolesData: BlackHole[] = [
  {
    id: 'sagittarius-a',
    name: 'Sagittarius A* (Sgr A*)',
    type: 'Supermassive',
    mass: '4.154 Million Solar Masses',
    location: 'Galactic Center of Milky Way',
    distanceFromEarth: '26,670 Light Years',
    eventHorizonRadius: '12 Million km (0.08 AU)',
    description: 'The supermassive black hole anchoring the center of our Milky Way galaxy, directly imaged by the Event Horizon Telescope (EHT) collaboration.',
    isObserved: true,
    image: '/images/evolution/ch16-overmassive-black-hole.jpg',
    sources: [{ name: 'ESO', url: 'https://www.eso.org/' }, { name: 'NASA', url: 'https://science.nasa.gov/universe/black-holes/' }]
  },
  {
    id: 'm87-star',
    name: 'M87* (Messier 87 Central Black Hole)',
    type: 'Supermassive',
    mass: '6.5 Billion Solar Masses',
    location: 'Center of Elliptical Galaxy Virgo A (M87)',
    distanceFromEarth: '53.5 Million Light Years',
    eventHorizonRadius: '19 Billion km (120 AU)',
    description: 'First black hole ever directly imaged (April 2019), launching a 5,000-light-year relativistic jet and tracked by multi-epoch EHT polarization campaigns.',
    isObserved: true,
    image: '/images/evolution/ch16-super-eddington-cocoon.jpg',
    sources: [{ name: 'NSF / EHT', url: 'https://eventhorizontelescope.org/' }]
  },
  {
    id: 'cygnus-x1',
    name: 'Cygnus X-1',
    type: 'Stellar-mass',
    mass: '21.2 Solar Masses',
    location: 'Constellation Cygnus',
    distanceFromEarth: '7,200 Light Years',
    eventHorizonRadius: '60 km',
    description: 'First widely confirmed stellar-mass black hole (1971), stripping winds in a tight binary orbit with blue supergiant HDE 226868.',
    isObserved: true,
    image: '/images/evolution/ch14-gw170817-kilonova.jpg',
    sources: [{ name: 'NASA', url: 'https://chandra.harvard.edu/' }]
  },
  {
    id: 'ton-618',
    name: 'TON 618',
    type: 'Supermassive',
    mass: '66 Billion Solar Masses',
    location: 'Constellation Canes Venatici',
    distanceFromEarth: '18.2 Billion Light Years',
    eventHorizonRadius: '390 Billion km (2,600 AU)',
    description: 'Ultramassive quasar core among the heaviest black holes measured in the cosmos, outshining entire host galaxies across cosmic time.',
    isObserved: true,
    image: '/images/evolution/ch16-birth-of-supermassive-black-holes.jpg',
    sources: [{ name: 'Peer-Reviewed Literature', url: 'https://arxiv.org/' }]
  },
  {
    id: 'gaia-bh1',
    name: 'Gaia BH1',
    type: 'Stellar-mass',
    mass: '9.6 Solar Masses',
    location: 'Constellation Ophiuchus',
    distanceFromEarth: '1,560 Light Years',
    eventHorizonRadius: '28 km',
    description: 'Nearest known dormant black hole to Earth, revealed by ESA Gaia orbital wobble tracking of a Sun-like companion star.',
    isObserved: true,
    image: '/images/evolution/ch18-milky-way-spitzer.jpg',
    sources: [{ name: 'ESA', url: 'https://www.esa.int/Gaia' }]
  },
  {
    id: 'abell2744-qso1',
    name: 'Abell2744-QSO1 (A2744-QSO1)',
    type: 'Supermassive',
    mass: '~50 Million Solar Masses',
    location: 'Behind Pandora’s Cluster (z ≈ 7.04)',
    distanceFromEarth: '~13.1 Billion Light Years (z ≈ 7.04)',
    eventHorizonRadius: '~148 Million km (~1 AU)',
    description: 'JWST NIRSpec IFU dynamical mass benchmark: a ~50M M☉ black hole outweighing its host galaxy (>2:1 BH-to-stellar ratio) ~700 Myr after the Big Bang.',
    isObserved: true,
    image: '/images/evolution/ch16-little-red-dots-jwst.jpg',
    sources: [{ name: 'NASA', url: 'https://esawebb.org/' }]
  }
];
