/**
 * Every photo on the site, keyed by a readable name. Values are Pexels
 * photo IDs. Alt text lives in the locale dictionaries so it is
 * translated with the rest of the copy.
 */
export const photos = {
  smocks: 7122397,
  printBlazer: 8567128,
  printDresses: 6191906,
  matchingPrints: 6192554,
  headwrapGroup: 2170387,
  greenHeadwrap: 29887049,
  beadedBracelets: 5112013,
  silkScarf: 9439696,
  mustardJacket: 1317712,
  streetDuo: 15390201,
  wovenWrap: 15456011,
  runwayWalk: 17627680,
  magentaDress: 19578020,
  lilacShirt: 2896840,
  redHat: 7584032,
} as const;

export type PhotoKey = keyof typeof photos;

/** Source URL capped at 1200px; next/image resizes it per viewport. */
export function photoSrc(key: PhotoKey): string {
  const id = photos[key];
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
}
