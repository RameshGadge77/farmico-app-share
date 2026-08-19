import { siteConfig, siteOrigin } from "@/lib/site-config"

export type BuyLinkParams = Record<string, string | undefined>

function sanitizeParams(params: BuyLinkParams) {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => typeof value === "string" && value.trim().length > 0,
    ),
  ) as Record<string, string>
}

function toQueryString(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString()
  return query ? `?${query}` : ""
}

export function buildUniversalBuyUrl(params: BuyLinkParams = {}) {
  const clean = sanitizeParams(params)
  return `${siteOrigin}/products/buy${toQueryString(clean)}`
}

export function buildCustomSchemeBuyUrl(params: BuyLinkParams = {}) {
  const clean = sanitizeParams(params)
  return `${siteConfig.urlScheme}://products/buy${toQueryString(clean)}`
}

export function firstParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0]
  return value
}

export function parseBuySearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): BuyLinkParams {
  return {
    id: firstParam(searchParams.id),
    productId: firstParam(searchParams.productId),
    listingId: firstParam(searchParams.listingId),
    productName: firstParam(searchParams.productName),
    sku: firstParam(searchParams.sku),
    commodityId: firstParam(searchParams.commodityId),
    city: firstParam(searchParams.city),
    price: firstParam(searchParams.price),
    scrollToWarehouse: firstParam(searchParams.scrollToWarehouse),
    commodity: firstParam(searchParams.commodity),
    category: firstParam(searchParams.category),
    quality: firstParam(searchParams.quality),
    grade: firstParam(searchParams.grade),
    available: firstParam(searchParams.available),
    packagingUnit: firstParam(searchParams.packagingUnit),
    packagingQty: firstParam(searchParams.packagingQty),
    origin: firstParam(searchParams.origin),
    brand: firstParam(searchParams.brand),
  }
}
