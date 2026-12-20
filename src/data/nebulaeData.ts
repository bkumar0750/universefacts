import type { Nebula } from '../types';

export const nebulaeData: Nebula[] = [
  {
    id: 'orion-nebula',
    name: 'Orion Nebula (M42)',
    type: 'Emission',
    constellation: 'Orion',
    distance: '1,344 Light Years',
    size: '24 Light Years across',
    description: 'The closest massive star-forming region and blister H II layer to Earth, visible to the naked eye in Orion’s sword.',
    image: '/images/evolution/ch15-orion-nebula.jpg',
    sources: [{ name: 'NASA', url: 'https://science.nasa.gov/' }, { name: 'ESA', url: 'https://www.esa.int/' }]
  },
  {
    id: 'eagle-nebula',
    name: 'Eagle Nebula (M16 / Pillars of Creation)',
    type: 'Emission',
    constellation: 'Serpens',
    distance: '5,700 Light Years',
    size: '70 × 55 Light Years',
    description: 'Home to towering interstellar hydrogen gas and dust pillars sculpting newly birthed stars via ultraviolet feedback.',
    image: '/images/evolution/ch15-stellar-nurseries-new-stars.jpg',
    sources: [{ name: 'NASA', url: 'https://webbtelescope.org/' }]
  },
  {
    id: 'carina-nebula',
    name: 'Carina Nebula (NGC 3372)',
    type: 'Emission',
    constellation: 'Carina',
    distance: '8,500 Light Years',
    size: '460 Light Years across',
    description: 'Vast diffuse emission nursery hosting Eta Carinae, Trumpler 16, and the cometary Treasure Chest globule shaped by massive stellar winds.',
    image: '/images/evolution/era02-carina-cliffs.jpg',
    sources: [{ name: 'ESA', url: 'https://esawebb.org/' }]
  },
  {
    id: 'crab-nebula',
    name: 'Crab Nebula (M1)',
    type: 'Supernova Remnant',
    constellation: 'Taurus',
    distance: '6,500 Light Years',
    size: '11 Light Years across',
    description: 'Expanding synchrotron and optical-filament remnant of the 1054 AD supernova, energized continuously by a central pulsar.',
    image: '/images/evolution/ch14-crab-nebula.jpg',
    sources: [{ name: 'NASA', url: 'https://hubblesite.org/' }]
  },
  {
    id: 'cassiopeia-a',
    name: 'Cassiopeia A (Cas A)',
    type: 'Supernova Remnant',
    constellation: 'Cassiopeia',
    distance: '11,000 Light Years',
    size: '10 Light Years across',
    description: 'Young ~350-year oxygen-rich supernova remnant mapped in mid-infrared by JWST MIRI, revealing reverse-shock dust condensation and the Green Monster.',
    image: '/images/evolution/ch14-cassiopeia-a.jpg',
    sources: [{ name: 'NASA', url: 'https://webbtelescope.org/' }]
  },
  {
    id: 'ring-nebula',
    name: 'Ring Nebula (M57)',
    type: 'Planetary',
    constellation: 'Lyra',
    distance: '2,570 Light Years',
    size: '1.3 Light Years across',
    description: 'Glowing ionized gaseous shell expelled by an evolved low-mass star transitioning into a dense white dwarf core.',
    image: '/images/evolution/ch22-supernova-shockwave-hubble.jpg',
    sources: [{ name: 'NASA', url: 'https://webbtelescope.org/' }]
  }
];
