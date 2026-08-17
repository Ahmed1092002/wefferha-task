import { apiRequest, apiRequestWithMeta } from "./client";
import type { ActionResult, Ad, Brand, Category, Offer, SiteConfig } from "@/types";

export const getConfig = (query = "") => apiRequest<SiteConfig>(`/api/config${query}`);
export const getCategories = (query = "") => apiRequest<Category[]>(`/api/categories${query}`);
export const getAd = (id: string, query = "") => apiRequest<Ad>(`/api/ads/${id}${query}`);
export const getBrand = (id: string, query = "") => apiRequest<Brand>(`/api/brands/${id}${query}`);
export const getOffers = (adId: string, query: string) => apiRequestWithMeta<Offer[]>(`/api/ads/${adId}/offers${query}`);
export const getSimilarAds = (adId: string, query = "") => apiRequest<Ad[]>(`/api/ads/${adId}/similar${query}`);
export const toggleLike = (adId: string) => apiRequest<ActionResult>(`/api/ads/${adId}/like`, { method: "POST" });
export const toggleFavorite = (adId: string) => apiRequest<ActionResult>(`/api/ads/${adId}/favorite`, { method: "POST" });
export const registerView = (adId: string) => apiRequest<ActionResult>(`/api/ads/${adId}/view`, { method: "POST" });
