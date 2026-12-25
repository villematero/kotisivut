export const ajat = [
  { id: 'aamu', nimi: 'Aamu', alkaa: 5 },
  { id: 'paiva', nimi: 'Päivä', alkaa: 10 },
  { id: 'ilta', nimi: 'Ilta', alkaa: 17 },
  { id: 'yo', nimi: 'Yö', alkaa: 22 },
] as const;

export type Aika = (typeof ajat)[number]['id'];
