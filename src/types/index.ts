export type Locale = "ar" | "en";
export type LocalizedValue = { ar: string; en: string };

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page?: number;
  limit: number;
  total: number;
  totalPages?: number;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export interface LinkItem { label: LocalizedValue; href: string }
export interface SiteConfig {
  brand: { name: string; latinName: string; logo: string; tagline: LocalizedValue; primaryColor: string; darkColor: string };
  nav: Array<LinkItem & { key: string }>;
  authAction: LinkItem & { key: string };
  languages: Array<{ code: Locale; label: string; flag: string; dir: "rtl" | "ltr"; default: boolean }>;
  cta: { badge: LocalizedValue; title: LocalizedValue; button: LinkItem; features: Array<{ key: string; icon: string; label: LocalizedValue; color: string }> };
  footer: {
    description: LocalizedValue;
    columns: Array<{ key: string; title: LocalizedValue; links: LinkItem[] }>;
    socials: Array<{ key: string; url: string }>;
    app: { title: LocalizedValue; subtitle: LocalizedValue; googlePlay: string; appStore: string };
    copyright: LocalizedValue;
  };
}

export interface Category { id: string; slug: string; name: LocalizedValue; icon: string; color: string; adsCount?: number }
export interface Brand { id: string; name: LocalizedValue; logo: string; color: string; verified: boolean; description: LocalizedValue; website: string }
export interface Ad {
  id: string; slug: string; title: LocalizedValue; description: LocalizedValue; excerpt: LocalizedValue;
  brandId: string; categoryId: string; thumbnail: string; poster: string; videoUrl: string; durationSeconds: number;
  badge: LocalizedValue; sponsored: boolean; status: string; views: number; likes: number; shares: number;
  commentsCount: number; offersCount: number; rating: number; budget: { amount: number; currency: string };
  publishedAt: string; updatedAt: string; tags: string[]; brand: Brand; category: Category;
  isLiked?: boolean; isFavorite?: boolean;
  stats?: { views: number; likes: number; shares: number; comments: number; offers: number };
}
export interface Influencer { id: string; name: string; handle: string; avatar: string; verified: boolean; rating: number; followers: number; city: string }
export interface Offer { id: string; adId: string; influencerId: string; influencer: Influencer; price: { amount: number; currency: string }; deliveryDays: number; status: string; statusLabel: LocalizedValue; note: LocalizedValue; submittedAt: string }
export interface ActionResult { liked?: boolean; favorited?: boolean; isLiked?: boolean; isFavorite?: boolean; likes?: number; views?: number }
