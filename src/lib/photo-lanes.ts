import manifest from '../data/photo-manifest.json';

export interface TravelPhoto {
  id: string;
  thumb: string;
  full: string;
  orientation: string;
  description?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  countryCode?: string | null;
  lat?: number | null;
  lng?: number | null;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const shuffledPhotos: TravelPhoto[] = [...manifest.photos];
const rng = mulberry32(42);
for (let i = shuffledPhotos.length - 1; i > 0; i--) {
  const j = Math.floor(rng() * (i + 1));
  [shuffledPhotos[i], shuffledPhotos[j]] = [
    shuffledPhotos[j],
    shuffledPhotos[i],
  ];
}

export function getPhotoLane(laneIndex: number, totalLanes = 5): TravelPhoto[] {
  return shuffledPhotos.filter((_, i) => i % totalLanes === laneIndex);
}

export function photoLabel(photo: TravelPhoto): string {
  const parts = [
    photo.description,
    photo.city,
    photo.state,
    photo.country,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : 'Travel photo';
}
