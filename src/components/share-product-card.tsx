import Image from "next/image"
import { OpenInAppButton } from "@/components/open-in-app-button"
import type { BuyLinkParams } from "@/lib/deep-link"
import { siteConfig } from "@/lib/site-config"

export type ShareProductView = {
  productName: string
  brand?: string
  commodity?: string
  category?: string
  quality?: string
  grade?: string
  origin?: string
  city?: string
  price?: number | string
  available?: number | string
  packagingUnit?: string
  packagingQty?: number | string
  image?: string
  appParams: BuyLinkParams
}

function InfoRow({
  label,
  value,
  accent = false,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span
        className={`text-right text-sm font-semibold ${accent ? "text-emerald-700" : "text-slate-900"}`}
      >
        {value}
      </span>
    </div>
  )
}

export function ShareProductCard({ product }: { product: ShareProductView }) {
  const unitLabel = product.packagingUnit
    ? `${product.packagingQty ? `${product.packagingQty} kg / ` : ""}${product.packagingUnit}`
    : product.packagingQty
      ? `${product.packagingQty} kg`
      : null

  const availableLabel =
    product.available != null && String(product.available).trim()
      ? `${product.available} ${product.packagingUnit || "units"}`
      : null

  const badges: string[] = []
  if (product.grade && product.grade !== "NOT_GRADED") {
    badges.push(
      product.grade.startsWith("GRADE") ? product.grade : `Grade ${product.grade}`,
    )
  }
  if (product.quality) badges.push(product.quality)

  const priceValue =
    product.price != null && String(product.price).trim()
      ? Number(product.price)
      : null

  return (
    <div className="mx-auto max-w-md px-5 py-10 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg">
        <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 px-6 pb-7 pt-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-200">
              Shared Listing
            </span>
          </div>

          <div className="mt-4 flex items-start gap-4">
            {product.image ? (
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white/10">
                <Image
                  src={product.image}
                  alt={product.productName}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : null}

            <div className="min-w-0 flex-1">
              {product.commodity ? (
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  {product.commodity}
                  {product.category && product.category !== product.commodity
                    ? ` · ${product.category}`
                    : ""}
                </p>
              ) : null}
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {product.productName}
              </h1>
              {product.brand ? (
                <p className="mt-1 text-sm font-medium text-emerald-200">
                  {product.brand}
                </p>
              ) : null}

              {badges.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="px-6 py-5">
          {product.origin ? <InfoRow label="Origin" value={product.origin} /> : null}
          {product.city ? <InfoRow label="Location" value={product.city} /> : null}
          {unitLabel ? <InfoRow label="Packing" value={unitLabel} /> : null}
          {availableLabel ? (
            <InfoRow label="Available" value={availableLabel} accent />
          ) : null}

          {priceValue != null && Number.isFinite(priceValue) ? (
            <div className="mt-4 flex items-end justify-between rounded-2xl bg-emerald-50 px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
                Indicative price
              </p>
              <span className="text-3xl font-bold tracking-tight text-emerald-800">
                ₹{priceValue.toLocaleString("en-IN")}
              </span>
            </div>
          ) : null}
        </div>

        <div className="border-t border-slate-100 px-6 py-5">
          <OpenInAppButton
            params={product.appParams}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          />

          <div className="mt-3 grid grid-cols-2 gap-3">
            <a
              href={siteConfig.iosAppStoreUrl}
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Get iOS app
            </a>
            <a
              href={siteConfig.androidPlayStoreUrl}
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Get Android app
            </a>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            If the app is installed, it opens directly.
            <br />
            Otherwise, get it from the store.
          </p>
        </div>
      </div>
    </div>
  )
}
