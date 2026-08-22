import { siteConfig } from "@/lib/site-config"

const trim = (value: string | undefined, fallback = "") =>
  (value ?? fallback).trim()

export const shareApiBaseUrl = trim(
  process.env.API_URL || process.env.NEXT_PUBLIC_API_URL,
  "https://api.farmico.com",
).replace(/\/$/, "")

export type ShareLinkPreview = {
  code: string
  productName: string
  brand?: string
  commodity?: string
  category?: string
  quality?: string
  grade?: string
  origin?: string
  city?: string
  price?: number
  available?: number
  packagingUnit?: string
  packagingQty?: number
  image?: string
  appParams: {
    id: string
    listingId?: string
    commodityId?: string
    scrollToWarehouse?: string
  }
}

export async function fetchShareLinkPreview(
  code: string,
): Promise<ShareLinkPreview | null> {
  const normalized = String(code || "").trim()
  if (!normalized) return null

  try {
    const response = await fetch(
      `${shareApiBaseUrl}/share-links/${encodeURIComponent(normalized)}`,
      { next: { revalidate: 60 } },
    )
    if (!response.ok) return null
    return (await response.json()) as ShareLinkPreview
  } catch {
    return null
  }
}

export function buildShortShareUrl(code: string) {
  return `https://${siteConfig.domain}/p/${encodeURIComponent(code)}`
}
