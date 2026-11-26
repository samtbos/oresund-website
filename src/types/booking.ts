export type ServiceType = 'sands' | 'truck';

export type MaterialName = 'River Sand' | 'Pit Sand' | 'Quarry' | 'Filler';

export interface MaterialItem {
  id: string;
  index: string;
  name: MaterialName;
  selectLabel: string;
  useCategory: string;
  description: string;
  specs: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface BookingRecord {
  ref: string;
  createdAt: string;
  serviceType: ServiceType;
  material: MaterialName;
  loads: number;
  truckCount: number;
  hireDuration: string;
  jobType: string;
  area: string;
  address: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  notes: string;
}

export interface BookingFormState {
  serviceType: ServiceType;
  material: MaterialName;
  loads: number;
  truckCount: number;
  hireDuration: string;
  jobType: string;
  area: string;
  address: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  notes: string;
}

export const WHATSAPP_NUMBER = '263788021030';
export const DISPLAY_PHONE = '+263 78 802 1030';
export const STORAGE_KEY = 'oresund_logistics_bookings';
export const TONNES_PER_LOAD = 21;
export const CUBIC_METERS_PER_LOAD = 14;

export const HERO_IMAGE_URL = '/src/assets/images/hero_tipper_truck_1795726005376.jpg';
export const POSTER_IMAGE_URL = '/src/assets/images/oresund_poster_clean_1795727513619.jpg';

export const MATERIALS: MaterialItem[] = [
  {
    id: 'river-sand',
    index: '01.',
    name: 'River Sand',
    selectLabel: 'River Sand (21-Tonne Load)',
    useCategory: 'Concrete & Structural Slabs',
    description:
      'Clean, coarse, well-graded washed sand engineered for structural concrete mixing, floor screeding, foundation slabs, and heavy-duty civil work.',
    specs: ['Low silt content for strong cement bonding', 'Ideal for structural concrete & floor screeds'],
    imageUrl: '/src/assets/images/aggregate_river_sand_1795726005813.jpg',
    imageAlt: 'Stockpile of coarse washed river sand at Bulawayo aggregates depot',
  },
  {
    id: 'pit-sand',
    index: '02.',
    name: 'Pit Sand',
    selectLabel: 'Pit Sand (21-Tonne Load)',
    useCategory: 'Brickwork & Plastering',
    description:
      'Fine, rich building sand with smooth trowel workability, screened specifically for bricklaying mortar, internal and external plastering, and pointing.',
    specs: ['Consistent fine grain for smooth mortar', 'Ready for bricklaying, blockwork & plastering'],
    imageUrl: '/src/assets/images/aggregate_pit_sand_1795726006747.jpg',
    imageAlt: 'Screened fine ochre building pit sand for mortar and plastering',
  },
  {
    id: 'quarry',
    index: '03.',
    name: 'Quarry',
    selectLabel: 'Quarry / Crushed Stone (21-Tonne Load)',
    useCategory: 'Foundations & Driveways',
    description:
      'High-density crushed granite quarry stone (19mm / 3/4" and graded aggregates) delivering compressive strength for slabs, foundations, road bases, and drainage.',
    specs: ['Angular crushed granite for high load strength', 'Suited for concrete slabs, driveways & drainage'],
    imageUrl: '/src/assets/images/aggregate_quarry_stone_1795726007254.jpg',
    imageAlt: '19mm angular crushed dark grey granite quarry stone stockpile',
  },
  {
    id: 'filler',
    index: '04.',
    name: 'Filler',
    selectLabel: 'Filler / Sub-base (21-Tonne Load)',
    useCategory: 'Leveling & Backfilling',
    description:
      'Compactable earthwork filling material for raising foundation plinths, backfilling service trenches, plot leveling, and sub-base preparation.',
    specs: ['High compaction density under roller or rammer', 'Cost-effective bulk earthfill & sub-base prep'],
    imageUrl: '/src/assets/images/aggregate_filler_earth_1795726008573.jpg',
    imageAlt: 'Compactable earthwork filler and sub-base gravel bay at supply yard',
  },
];

export const BULAWAYO_AREAS: string[] = [
  'Bulawayo CBD',
  'Belmont / Donnington Industrial',
  'Burnside / Hillside',
  'Suburbs / Kumalo',
  'Cowdray Park',
  'Mahatshula / Killarney',
  'Selborne Park / Matsheumhlope',
  'Waterford / Manningdale',
  'Nkulumane / Pumula / Luveve',
  'Other / Outskirts of Bulawayo',
];

export const HIRE_DURATIONS: string[] = [
  'Daily Hire',
  'Per-Trip / Per-Load',
  'Weekly Contract',
  'Monthly Contract',
];

export const JOB_TYPES: string[] = [
  'Bulk Haulage',
  'Earthmoving / Excavation',
  'Rubble & Site Clearing',
  'Mining / Quarry Support',
];

export const TIME_WINDOWS: string[] = [
  'Morning (07:30 - 11:30)',
  'Midday (11:30 - 14:30)',
  'Afternoon (14:30 - 17:00)',
  'Flexible / Earliest Available',
];

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateBookingRef(): string {
  return `ORE-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function formatDispatchSlipText(booking: BookingRecord): string {
  const lines: string[] = [
    'Hello Oresund Logistics! I have made a booking on your website:',
    '',
    `*Booking Ref:* ${booking.ref}`,
  ];

  if (booking.serviceType === 'sands') {
    lines.push('*Service:* Building Sand Supply');
    lines.push(`*Material:* ${booking.material}`);
    lines.push(
      `*Quantity:* ${booking.loads} x 21-Tonne Load (${booking.loads * TONNES_PER_LOAD} Tonnes)`
    );
  } else {
    lines.push('*Service:* 21-Tonne Tipper Truck Hire');
    lines.push(`*Trucks:* ${booking.truckCount} x 21T Tipper`);
    lines.push(`*Hire Basis:* ${booking.hireDuration}`);
    lines.push(`*Work Type:* ${booking.jobType}`);
  }

  lines.push(`*Location:* ${booking.area}, ${booking.address}`);
  lines.push(`*Date & Time:* ${booking.date} (${booking.time})`);
  lines.push(`*Client:* ${booking.clientName}`);
  lines.push(`*Phone:* ${booking.clientPhone}`);

  if (booking.notes) {
    lines.push(`*Notes:* ${booking.notes}`);
  }

  lines.push('');
  lines.push('Please confirm availability and quotation.');

  return lines.join('\n');
}

export function buildWhatsAppLink(booking: BookingRecord): string {
  const message = formatDispatchSlipText(booking);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppLink(customMessage: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
}

export function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookingsToStorage(bookings: BookingRecord[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
