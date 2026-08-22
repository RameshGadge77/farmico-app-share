import type { Metadata } from "next"
import { ShareProductCard } from "@/components/share-product-card"
import { parseBuySearchParams } from "@/lib/deep-link"
import { siteConfig } from "@/lib/site-config"

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = parseBuySearchParams(await searchParams)
  const title = params.productName?.trim() || "Product listing"

  return {
    title,
    description: `View ${title} on ${siteConfig.appName}. Trade agricultural commodities with live pricing.`,
    openGraph: {
      title: `${title} · ${siteConfig.appName}`,
      description: `Open this commodity listing in ${siteConfig.appName}. Live pricing, verified sellers, and direct trading.`,
    },
  }
}

export default async function ProductBuyPage({ searchParams }: PageProps) {
  const params = parseBuySearchParams(await searchParams)

  return (
    <ShareProductCard
      product={{
        productName: params.productName?.trim() || "Farmico product",
        brand: params.brand,
        commodity: params.commodity,
        category: params.category,
        quality: params.quality,
        grade: params.grade,
        origin: params.origin,
        city: params.city,
        price: params.price,
        available: params.available,
        packagingUnit: params.packagingUnit,
        packagingQty: params.packagingQty,
        appParams: params,
      }}
    />
  )
}
