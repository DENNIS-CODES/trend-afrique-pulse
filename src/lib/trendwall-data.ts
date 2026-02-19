export type TrendStatus = "Trending ↑" | "Peaking" | "Declining ↓";
export type ItemType = "image" | "video";

export interface MosaicItem {
  id: string;
  type: ItemType;
  src: string;
  poster?: string;
  alt: string;
  category: string;
  region: string;
  trendStatus: TrendStatus;
  span?: { col: number; row: number };
}

// ─── REAL Pexels African fashion images ───────────────────────────────────────
// All images sourced from Pexels (free to use, no attribution required for landing demos)

export const mosaicItems: MosaicItem[] = [
  // ─── Batch 1 (3 images + 1 video) ───
  {
    id: "1",
    type: "image",
    src: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Ankara Modern editorial look — Lagos",
    category: "Ankara Modern",
    region: "Lagos",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },
  {
    id: "2",
    type: "image",
    src: "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Street Luxe — Nairobi",
    category: "Street Luxe",
    region: "Nairobi",
    trendStatus: "Peaking",
    span: { col: 3, row: 1 },
  },
  {
    id: "3",
    type: "image",
    src: "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Bridal elegance — Accra",
    category: "Bridal",
    region: "Accra",
    trendStatus: "Trending ↑",
    span: { col: 5, row: 1 },
  },
  {
    id: "4",
    type: "video",
    src: "https://videos.pexels.com/video-files/6984700/6984700-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/6984700/pexels-photo-6984700.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "African Fashion Runway — Johannesburg",
    category: "Afro-Minimal",
    region: "Johannesburg",
    trendStatus: "Peaking",
    span: { col: 4, row: 2 },
  },

  // ─── Batch 2 ───
  {
    id: "5",
    type: "image",
    src: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Menswear tailoring — Kigali",
    category: "Menswear Tailoring",
    region: "Kigali",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },
  {
    id: "6",
    type: "image",
    src: "https://images.pexels.com/photos/2232981/pexels-photo-2232981.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Accessories statement — Lagos",
    category: "Accessories",
    region: "Lagos",
    trendStatus: "Peaking",
    span: { col: 4, row: 1 },
  },
  {
    id: "7",
    type: "image",
    src: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Afro-Minimal men — Nairobi",
    category: "Afro-Minimal",
    region: "Nairobi",
    trendStatus: "Declining ↓",
    span: { col: 4, row: 1 },
  },
  {
    id: "8",
    type: "video",
    src: "https://videos.pexels.com/video-files/5699934/5699934-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/5699934/pexels-photo-5699934.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Street fashion video — Accra",
    category: "Street Luxe",
    region: "Accra",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },

  // ─── Batch 3 ───
  {
    id: "9",
    type: "image",
    src: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Editorial runway — Addis Ababa",
    category: "Ankara Modern",
    region: "Addis Ababa",
    trendStatus: "Peaking",
    span: { col: 3, row: 2 },
  },
  {
    id: "10",
    type: "image",
    src: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Bridal head-wrap — Accra",
    category: "Bridal",
    region: "Accra",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 1 },
  },
  {
    id: "11",
    type: "image",
    src: "https://images.pexels.com/photos/1375849/pexels-photo-1375849.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Tailored suit — Johannesburg",
    category: "Menswear Tailoring",
    region: "Johannesburg",
    trendStatus: "Peaking",
    span: { col: 5, row: 1 },
  },
  {
    id: "12",
    type: "video",
    src: "https://videos.pexels.com/video-files/4763824/4763824-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/4763824/pexels-photo-4763824.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Accessories video — Lagos",
    category: "Accessories",
    region: "Lagos",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },

  // ─── Batch 4 ───
  {
    id: "13",
    type: "image",
    src: "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Afro-chic street — Nairobi",
    category: "Street Luxe",
    region: "Nairobi",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },
  {
    id: "14",
    type: "image",
    src: "https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Modern Ankara print — Kigali",
    category: "Ankara Modern",
    region: "Kigali",
    trendStatus: "Peaking",
    span: { col: 4, row: 1 },
  },
  {
    id: "15",
    type: "image",
    src: "https://images.pexels.com/photos/2896840/pexels-photo-2896840.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Accessories layered — Lagos",
    category: "Accessories",
    region: "Lagos",
    trendStatus: "Declining ↓",
    span: { col: 4, row: 1 },
  },
  {
    id: "16",
    type: "video",
    src: "https://videos.pexels.com/video-files/5699916/5699916-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/5699916/pexels-photo-5699916.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Fashion reel — Addis Ababa",
    category: "Afro-Minimal",
    region: "Addis Ababa",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },

  // ─── Batch 5 ───
  {
    id: "17",
    type: "image",
    src: "https://images.pexels.com/photos/3819517/pexels-photo-3819517.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Bridal gown — Johannesburg",
    category: "Bridal",
    region: "Johannesburg",
    trendStatus: "Peaking",
    span: { col: 4, row: 2 },
  },
  {
    id: "18",
    type: "image",
    src: "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Menswear minimalist — Accra",
    category: "Menswear Tailoring",
    region: "Accra",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 1 },
  },
  {
    id: "19",
    type: "image",
    src: "https://images.pexels.com/photos/3622561/pexels-photo-3622561.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Street Luxe editorial — Lagos",
    category: "Street Luxe",
    region: "Lagos",
    trendStatus: "Peaking",
    span: { col: 4, row: 1 },
  },
  {
    id: "20",
    type: "video",
    src: "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/3195394/pexels-photo-3195394.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Style video — Nairobi",
    category: "Ankara Modern",
    region: "Nairobi",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },
  {
    id: "21",
    type: "image",
    src: "https://images.pexels.com/photos/2220317/pexels-photo-2220317.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Accessories detailed — Kigali",
    category: "Accessories",
    region: "Kigali",
    trendStatus: "Peaking",
    span: { col: 4, row: 1 },
  },
  {
    id: "22",
    type: "image",
    src: "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Afro-Minimal women — Accra",
    category: "Afro-Minimal",
    region: "Accra",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 1 },
  },
  {
    id: "23",
    type: "image",
    src: "https://images.pexels.com/photos/3621234/pexels-photo-3621234.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Bridal accessories — Lagos",
    category: "Bridal",
    region: "Lagos",
    trendStatus: "Declining ↓",
    span: { col: 4, row: 1 },
  },
  {
    id: "24",
    type: "video",
    src: "https://videos.pexels.com/video-files/5699942/5699942-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/photos/5699942/pexels-photo-5699942.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Trend reel — Johannesburg",
    category: "Street Luxe",
    region: "Johannesburg",
    trendStatus: "Trending ↑",
    span: { col: 4, row: 2 },
  },
];

export const features = [
  {
    id: "cat",
    icon: "Layers",
    title: "Category Filtering",
    desc: "Filter by Ankara, Bridal, Street Luxe, Menswear and more.",
    accent: "yellow",
  },
  {
    id: "region",
    icon: "MapPin",
    title: "Region Momentum",
    desc: "Track what's rising in Lagos, Nairobi, Accra and beyond.",
    accent: "green",
  },
  {
    id: "rhythm",
    icon: "Grid2x2",
    title: "Photo + Video Rhythm",
    desc: "A mosaic of real looks and short clips — no algorithm fluff.",
    accent: "pink",
  },
  {
    id: "curate",
    icon: "ShieldCheck",
    title: "Expert Curation",
    desc: "Designers and stylists vet every piece for quality and relevance.",
    accent: "yellow",
  },
  {
    id: "community",
    icon: "Users",
    title: "Community Signals",
    desc: "Real saves, shares and demand signals from inside the industry.",
    accent: "green",
  },
  {
    id: "digest",
    icon: "Newspaper",
    title: "Weekly Trend Digest",
    desc: "A curated briefing every week — signal over noise.",
    accent: "pink",
  },
];

export const trustBadges = [
  "Real demand signals",
  "Curated by experts",
  "Africa-first trends",
  "Photos + short video",
  "Category + region",
  "Built for designers",
];

export const storyBeats = [
  {
    id: "likes",
    tag: "01 — The Problem",
    heading: "Likes aren't demand.",
    body: "Thousands of likes don't move a single unit. TrendWall maps real purchase signals — not applause.",
    visual: "likes",
    imageUrl:
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "culture",
    tag: "02 — The Insight",
    heading: "Local culture drives what sells.",
    body: "Fashion in Africa isn't monolithic. Lagos, Nairobi, Accra — each market pulses differently. We track all of it.",
    visual: "culture",
    imageUrl:
      "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "confidence",
    tag: "03 — The Result",
    heading: "Design with clarity. Produce with confidence.",
    body: "When you know what's rising and what's fading, every design decision becomes sharper and every production run leaner.",
    visual: "confidence",
    imageUrl:
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

// ─── Per-country sneak-preview trending data ──────────────────────────────────
export interface CountryTrend {
  country: string;
  city: string;
  hot: string;
  momentum: string;
  previewImages: string[]; // 3 preview thumbnails
  topVideo: string;        // 1 video URL for the country
  topVideoPoster: string;
  topVideoCategory: string;
}

export const countryTrends: CountryTrend[] = [
  {
    country: "Kenya",
    city: "Nairobi",
    hot: "Street Luxe",
    momentum: "+41%",
    previewImages: [
      "https://images.pexels.com/photos/8567128/pexels-photo-8567128.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/7584032/pexels-photo-7584032.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/15456011/pexels-photo-15456011.jpeg?auto=compress&cs=tinysrgb&w=400",
    ],
    topVideo: "https://videos.pexels.com/video-files/5699934/5699934-uhd_2560_1440_25fps.mp4",
    topVideoPoster: "https://images.pexels.com/photos/5699934/pexels-photo-5699934.jpeg?auto=compress&cs=tinysrgb&w=600",
    topVideoCategory: "Afro-Minimal",
  },
  {
    country: "Nigeria",
    city: "Lagos",
    hot: "Ankara Modern",
    momentum: "+34%",
    previewImages: [
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/2232981/pexels-photo-2232981.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/3622561/pexels-photo-3622561.jpeg?auto=compress&cs=tinysrgb&w=400",
    ],
    topVideo: "https://videos.pexels.com/video-files/5699942/5699942-uhd_2560_1440_25fps.mp4",
    topVideoPoster: "https://images.pexels.com/photos/5699942/pexels-photo-5699942.jpeg?auto=compress&cs=tinysrgb&w=600",
    topVideoCategory: "Street Luxe",
  },
  {
    country: "Ghana",
    city: "Accra",
    hot: "Bridal",
    momentum: "+28%",
    previewImages: [
      "https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=400",
    ],
    topVideo: "https://videos.pexels.com/video-files/4763824/4763824-uhd_2560_1440_25fps.mp4",
    topVideoPoster: "https://images.pexels.com/photos/4763824/pexels-photo-4763824.jpeg?auto=compress&cs=tinysrgb&w=600",
    topVideoCategory: "Accessories",
  },
  {
    country: "South Africa",
    city: "Johannesburg",
    hot: "Afro-Minimal",
    momentum: "+22%",
    previewImages: [
      "https://images.pexels.com/photos/1375849/pexels-photo-1375849.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/3819517/pexels-photo-3819517.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
    ],
    topVideo: "https://videos.pexels.com/video-files/6984700/6984700-uhd_2560_1440_25fps.mp4",
    topVideoPoster: "https://images.pexels.com/photos/6984700/pexels-photo-6984700.jpeg?auto=compress&cs=tinysrgb&w=600",
    topVideoCategory: "Menswear Tailoring",
  },
  {
    country: "Rwanda",
    city: "Kigali",
    hot: "Menswear",
    momentum: "+19%",
    previewImages: [
      "https://images.pexels.com/photos/2896840/pexels-photo-2896840.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/2220317/pexels-photo-2220317.jpeg?auto=compress&cs=tinysrgb&w=400",
    ],
    topVideo: "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4",
    topVideoPoster: "https://images.pexels.com/photos/3195394/pexels-photo-3195394.jpeg?auto=compress&cs=tinysrgb&w=600",
    topVideoCategory: "Ankara Modern",
  },
];
