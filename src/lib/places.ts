export interface Place {
  name: string;
  lat: number;
  lng: number;
}

export const places: Place[] = [
  { name: "UCD Belfield campus", lat: 53.3068, lng: -6.221 },
  { name: "Rathmines", lat: 53.3238, lng: -6.2655 },
  { name: "Ranelagh", lat: 53.3265, lng: -6.2563 },
  { name: "Donnybrook", lat: 53.3207, lng: -6.2362 },
  { name: "Dundrum", lat: 53.2915, lng: -6.2434 },
  { name: "Stillorgan", lat: 53.2899, lng: -6.1951 },
  { name: "Blackrock", lat: 53.3015, lng: -6.1778 },
  { name: "Sandymount", lat: 53.3312, lng: -6.2135 },
];
