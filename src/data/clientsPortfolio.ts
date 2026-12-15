export interface ProjectCaseStudy {
  id: string;
  client: string;
  title: string;
  sector: 'Residential Luxury' | 'Commercial & Hospitality' | 'Bespoke Joinery';
  year: number;
  location: string;
  leadArchitect: string;
  description: string;
  curationStatement: string;
  materials: string[];
  metrics: { label: string; value: string }[];
  sliderComparison: {
    beforeLabel: string;
    beforeImage: string;
    afterLabel: string;
    afterImage: string;
  };
  gallery: { url: string; caption: string; aspect: string }[];
}

export const ARCHITECTURE_CLIENTS_PORTFOLIO: ProjectCaseStudy[] = [
  {
    id: 'ahmed-goda',
    client: 'Eng. Ahmed Goda',
    title: 'The Monolithic Sanctuary - Maadi Residence',
    sector: 'Residential Luxury',
    year: 2026,
    location: 'Maadi, Cairo',
    leadArchitect: 'Ahmed Ramadan x Ahmed Goda',
    description: 'A comprehensive interior overhaul transforming an outdated residential flat into a warm-brutalist sanctuary with seamless acoustic zoning and custom oak joinery.',
    curationStatement: 'Balancing raw tectonic honesty with curated ambient lighting to redefine luxury living in historical Cairo.',
    materials: ['Travertine Silver', 'Smoked European Oak', 'Fluted Cast Glass', 'Matte Black Anodized Aluminum'],
    metrics: [
      { label: 'Surface Area', value: '340 m²' },
      { label: 'Execution Timeline', value: '14 Weeks' },
      { label: 'Craftsmanship Score', value: '9.8 / 10' }
    ],
    sliderComparison: {
      beforeLabel: 'Raw Site Status',
      beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop',
      afterLabel: 'Curated Completion',
      afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop'
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop', caption: 'Master Reception & Integrated Fluted Paneling', aspect: '16/9' },
      { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop', caption: 'Bespoke Minimalist Kitchen Island', aspect: '4/3' }
    ]
  },
  {
    id: 'nagaty',
    client: 'Nagaty Living',
    title: 'Kinetic Pavilions & Private Hospitality',
    sector: 'Residential Luxury',
    year: 2026,
    location: 'New Cairo, Egypt',
    leadArchitect: 'Ahmed Ramadan Studio',
    description: 'High-contrast architectural spatial sequencing designed for entertaining, featuring floating marble volumes and concealed pocket doors.',
    curationStatement: 'Designed to Awwwards editorial standards: stark monochromatic composition and deliberate tactile transitions.',
    materials: ['Nero Marquina Marble', 'Brushed Brass', 'Microcement Floors', 'Acoustic Wool Felt'],
    metrics: [
      { label: 'Total Footprint', value: '520 m²' },
      { label: 'Bespoke Elements', value: '42 Custom Details' },
      { label: 'Client Satisfaction', value: '100%' }
    ],
    sliderComparison: {
      beforeLabel: 'Initial Framing',
      beforeImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861593?q=80&w=1600&auto=format&fit=crop',
      afterLabel: 'Final Monolith',
      afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop'
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop', caption: 'Double Height Atrium with Linear Brass Fixtures', aspect: '16/9' }
    ]
  },
  {
    id: 'hisham-elqenawy',
    client: 'Hisham Elqenawy',
    title: 'The Sculptural Workspace - Executive Headquarters',
    sector: 'Commercial & Hospitality',
    year: 2025,
    location: 'Smart Village, Giza',
    leadArchitect: 'Ahmed Ramadan',
    description: 'A forward-thinking executive suite blending ergonomic Scandinavian principles with bold brutalist concrete geometries.',
    curationStatement: 'Eliminating corporate friction through seamless automated environmental controls and acoustic zoning.',
    materials: ['Fair-faced Concrete', 'Natural Ash Wood', 'Sound-absorbing Baswaphon Ceiling'],
    metrics: [
      { label: 'Office Area', value: '280 m²' },
      { label: 'Daylight Autonomy', value: '88%' }
    ],
    sliderComparison: {
      beforeLabel: 'Core & Shell',
      beforeImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop',
      afterLabel: 'Completed Suite',
      afterImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop'
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop', caption: 'Executive Boardroom with Recessed Diffused Skylight', aspect: '16/9' }
    ]
  },
  {
    id: 'ashraf-mehrem',
    client: 'Ashraf Mehrem',
    title: 'Atelier of Craft - Bespoke Penthouse',
    sector: 'Bespoke Joinery',
    year: 2025,
    location: 'Zamalek, Cairo',
    leadArchitect: 'Ahmed Ramadan Architecture',
    description: 'An artisanal penthouse where every piece of millwork was custom-fabricated to preserve panoramic Nile views while creating intimate library alcoves.',
    curationStatement: 'Where bespoke woodwork meets contemporary architectural discipline.',
    materials: ['Walnut Burl Veneer', 'Raw Calacatta Viola', 'Hand-patinated Steel'],
    metrics: [
      { label: 'Custom Joinery', value: '18 Units' },
      { label: 'Nile Facing Glass', value: '24 Meters' }
    ],
    sliderComparison: {
      beforeLabel: 'Demolition Phase',
      beforeImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop',
      afterLabel: 'Bespoke Atelier',
      afterImage: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop'
    },
    gallery: [
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop', caption: 'Private Reading Alcove in Smoked Walnut', aspect: '4/3' }
    ]
  }
];
