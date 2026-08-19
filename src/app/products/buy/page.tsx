import type { Metadata } from "next"
import Image from "next/image"
import { OpenInAppButton } from "@/components/open-in-app-button"
import {
  buildUniversalBuyUrl,
  parseBuySearchParams,
} from "@/lib/deep-link"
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

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
      {children}
    </span>
  )
}

export default async function ProductBuyPage({ searchParams }: PageProps) {
  const params = parseBuySearchParams(await searchParams)
  const productName = params.productName?.trim() || "Farmico product"
  const city = params.city?.trim()
  const price = params.price?.trim()
  const commodity = params.commodity?.trim()
  const category = params.category?.trim()
  const quality = params.quality?.trim()
  const grade = params.grade?.trim()
  const available = params.available?.trim()
  const packagingUnit = params.packagingUnit?.trim()
  const packagingQty = params.packagingQty?.trim()
  const origin = params.origin?.trim()
  const brand = params.brand?.trim()
  const universalUrl = buildUniversalBuyUrl(params)

  const unitLabel = packagingUnit
    ? `${packagingQty ? packagingQty + " kg / " : ""}${packagingUnit}`
    : packagingQty
      ? `${packagingQty} kg`
      : null

  const availableLabel = available
    ? `${available} ${packagingUnit || "units"}`
    : null

  const badges: string[] = []
  if (grade && grade !== "NOT_GRADED") {
    badges.push(grade.startsWith("GRADE") ? grade : `Grade ${grade}`)
  }
  if (quality) badges.push(quality)

  return (
    <div className="mx-auto max-w-md px-5 py-10 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg">
        {/* Header with logo */}
        <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 px-6 pb-7 pt-5">
          <div className="flex items-center justify-between">
            <Image
              src="/farmico-logo.png"
              alt="Farmico World"
              width={130}
              height={40}
              className="brightness-0 invert"
              priority
            />
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-200">
              Shared
            </span>
          </div>

          <div className="mt-6">
            {commodity ? (
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                {commodity}
                {category && category !== commodity ? ` · ${category}` : ""}
              </p>
            ) : null}
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
              {productName}
            </h1>
            {brand ? (
              <p className="mt-1 text-sm font-medium text-emerald-200">
                {brand}
              </p>
            ) : null}
          </div>

          {badges.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white"
                >
                  {b}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* Product details */}
        <div className="px-6 py-5">
          {origin ? <InfoRow label="Origin" value={origin} /> : null}
          {city ? <InfoRow label="Location" value={city} /> : null}
          {unitLabel ? <InfoRow label="Packing" value={unitLabel} /> : null}
          {availableLabel ? (
            <InfoRow label="Available" value={availableLabel} accent />
          ) : null}

          {price ? (
            <div className="mt-4 flex items-end justify-between rounded-2xl bg-emerald-50 px-5 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
                  Indicative price
                </p>
              </div>
              <span className="text-3xl font-bold tracking-tight text-emerald-800">
                ₹{Number(price).toLocaleString("en-IN")}
              </span>
            </div>
          ) : null}
        </div>

        {/* Actions */}
        <div className="border-t border-slate-100 px-6 py-5">
          <OpenInAppButton
            params={params}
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
