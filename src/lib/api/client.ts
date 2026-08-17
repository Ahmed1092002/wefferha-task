import type { ApiResponse } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://mock-api-plum.vercel.app";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) { super(message); }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    cache: "no-store",
  });
  const body = (await response.json()) as ApiResponse<T> & { error?: { code?: string; status?: number } };
  if (!response.ok || !body.success) throw new ApiError(body.message || "Request failed", response.status, body.error?.code);
  return body.data;
}

export async function apiRequestWithMeta<T>(path: string): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  const body = (await response.json()) as ApiResponse<T> & { error?: { code?: string } };
  if (!response.ok || !body.success) throw new ApiError(body.message || "Request failed", response.status, body.error?.code);
  return body;
}
