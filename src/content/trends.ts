import type { PhotoKey } from "./photos";

/*
 * Demo data for the landing page. Each record holds only structural
 * fields (IDs, numbers, references); display text comes from the locale
 * dictionaries. In production these would be CMS collections.
 */

export type Category = "ankara" | "kente" | "smock" | "headwrap" | "street" | "tailoring" | "beadwork" | "occasion";

export type TrendStatus = "rising" | "peaking" | "cooling";

export type CountryCode = "GH" | "NG" | "KE" | "ZA" | "RW" | "SN";

export type CityKey = "accra" | "tamale" | "lagos" | "nairobi" | "johannesburg" | "kigali" | "dakar";

export const cityCountry: Record<CityKey, CountryCode> = {
  accra: "GH",
  tamale: "GH",
  lagos: "NG",
  nairobi: "KE",
  johannesburg: "ZA",
  kigali: "RW",
  dakar: "SN",
};

export type TileSize = "base" | "tall" | "wide" | "feature";

export interface WallItem {
  photo: PhotoKey;
  category: Category;
  city: CityKey;
  status: TrendStatus;
  likes: number;
  size: TileSize;
}

export const wallItems: WallItem[] = [
  { photo: "smocks", category: "smock", city: "tamale", status: "rising", likes: 21_700, size: "feature" },
  { photo: "printBlazer", category: "ankara", city: "lagos", status: "rising", likes: 19_200, size: "tall" },
  { photo: "headwrapGroup", category: "headwrap", city: "lagos", status: "peaking", likes: 15_800, size: "wide" },
  { photo: "wovenWrap", category: "kente", city: "accra", status: "rising", likes: 12_400, size: "tall" },
  { photo: "silkScarf", category: "street", city: "johannesburg", status: "peaking", likes: 11_000, size: "tall" },
  { photo: "printDresses", category: "ankara", city: "accra", status: "peaking", likes: 9_800, size: "tall" },
  { photo: "beadedBracelets", category: "beadwork", city: "nairobi", status: "rising", likes: 8_700, size: "base" },
  { photo: "runwayWalk", category: "tailoring", city: "kigali", status: "rising", likes: 6_300, size: "tall" },
  { photo: "magentaDress", category: "occasion", city: "lagos", status: "peaking", likes: 5_200, size: "tall" },
  { photo: "redHat", category: "headwrap", city: "dakar", status: "rising", likes: 4_100, size: "tall" },
  { photo: "streetDuo", category: "street", city: "nairobi", status: "cooling", likes: 3_100, size: "wide" },
  { photo: "mustardJacket", category: "street", city: "dakar", status: "cooling", likes: 2_400, size: "base" },
];

export interface CountryTrend {
  code: CountryCode;
  city: CityKey;
  topCategory: Category;
  /** Week-on-week change as a ratio: 0.28 is +28%. */
  momentum: number;
  /** Share of peak engagement at four points in the week, 0–100. */
  weekly: [number, number, number, number];
  photos: [PhotoKey, PhotoKey, PhotoKey];
}

export const countryTrends: CountryTrend[] = [
  {
    code: "GH",
    city: "accra",
    topCategory: "kente",
    momentum: 0.28,
    weekly: [38, 52, 71, 88],
    photos: ["wovenWrap", "smocks", "printDresses"],
  },
  {
    code: "NG",
    city: "lagos",
    topCategory: "ankara",
    momentum: 0.34,
    weekly: [44, 58, 76, 93],
    photos: ["printBlazer", "headwrapGroup", "magentaDress"],
  },
  {
    code: "KE",
    city: "nairobi",
    topCategory: "beadwork",
    momentum: 0.41,
    weekly: [51, 63, 80, 96],
    photos: ["beadedBracelets", "streetDuo", "greenHeadwrap"],
  },
  {
    code: "ZA",
    city: "johannesburg",
    topCategory: "street",
    momentum: 0.22,
    weekly: [40, 47, 61, 74],
    photos: ["silkScarf", "mustardJacket", "matchingPrints"],
  },
  {
    code: "RW",
    city: "kigali",
    topCategory: "tailoring",
    momentum: 0.19,
    weekly: [35, 44, 52, 67],
    photos: ["runwayWalk", "lilacShirt", "streetDuo"],
  },
  {
    code: "SN",
    city: "dakar",
    topCategory: "headwrap",
    momentum: 0.25,
    weekly: [42, 55, 64, 81],
    photos: ["redHat", "greenHeadwrap", "mustardJacket"],
  },
];

/** One look tracked through three stages, for the "how it works" visual. */
export const signalStages: { status: TrendStatus; likes: number }[] = [
  { status: "cooling", likes: 1_200 },
  { status: "peaking", likes: 8_700 },
  { status: "rising", likes: 24_300 },
];

export const citySnapshot: { city: CityKey; category: Category; status: TrendStatus }[] = [
  { city: "accra", category: "kente", status: "rising" },
  { city: "lagos", category: "ankara", status: "peaking" },
  { city: "nairobi", category: "beadwork", status: "rising" },
  { city: "dakar", category: "headwrap", status: "cooling" },
];

export const categoryByCity: { city: CityKey; share: number }[] = [
  { city: "lagos", share: 85 },
  { city: "accra", share: 64 },
  { city: "nairobi", share: 46 },
];

export interface Creator {
  name: string;
  city: CityKey;
  category: Category;
  likes: number;
  photo: PhotoKey;
}

export const creators: Record<"new" | "featured", Creator[]> = {
  new: [
    { name: "Yaa A.", city: "accra", category: "kente", likes: 5_600, photo: "greenHeadwrap" },
    { name: "Zara O.", city: "lagos", category: "ankara", likes: 3_200, photo: "magentaDress" },
    { name: "Amara K.", city: "nairobi", category: "beadwork", likes: 1_800, photo: "beadedBracelets" },
  ],
  featured: [
    { name: "Kwame M.", city: "tamale", category: "smock", likes: 9_100, photo: "smocks" },
    { name: "Awa D.", city: "dakar", category: "headwrap", likes: 4_400, photo: "redHat" },
    { name: "Thabo N.", city: "johannesburg", category: "street", likes: 2_700, photo: "silkScarf" },
  ],
};
