import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ShareProductCard } from "@/components/share-product-card"
import { fetchShareLinkPreview } from "@/lib/share-api"

type PageProps = {
  params: Promise<{ code: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params
  const preview = await fetchShareLinkPreview(code)
  const title = preview?.productName?.trim() || "Product listing"

  return {
    title,
    description: `View ${title} on Farmico World. Trade agricultural commodities with live pricing.`,
    openGraph: {
      title: `${title} · Farmico World`,
      description: `Open this commodity listing in Farmico World.`,
      images: preview?.image ? [{ url: preview.image }] : undefined,
    },
  }
}

export default async function ShortSharePage({ params }: PageProps) {
  const { code } = await params
  const preview = await fetchShareLinkPreview(code)

  if (!preview?.appParams?.id) {
    notFound()
  }

  return (
    <ShareProductCard
      product={{
        productName: preview.productName,
        brand: preview.brand,
        commodity: preview.commodity,
        category: preview.category,
        quality: preview.quality,
        grade: preview.grade,
        origin: preview.origin,
        city: preview.city,
        price: preview.price,
        available: preview.available,
        packagingUnit: preview.packagingUnit,
        packagingQty: preview.packagingQty,
        image: preview.image,
        appParams: {
          id: preview.appParams.id,
          listingId: preview.appParams.listingId,
          commodityId: preview.appParams.commodityId,
          scrollToWarehouse: preview.appParams.scrollToWarehouse,
        },
      }}
    />
  )
}
