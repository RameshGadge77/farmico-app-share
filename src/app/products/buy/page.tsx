import type { Metadata } from "next"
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
    description: `View ${title} on ${siteConfig.appName}.`,
    openGraph: {
      title: `${title} · ${siteConfig.appName}`,
      description: `Open this commodity listing in ${siteConfig.appName}.`,
    },
  }
}

export default async function ProductBuyPage({ searchParams }: PageProps) {
  const params = parseBuySearchParams(await searchParams)
  const productName = params.productName?.trim() || "Farmico product"
  const city = params.city?.trim()
  const sku = params.sku?.trim()
  const price = params.price?.trim()
  const universalUrl = buildUniversalBuyUrl(params)

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <div className="card p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Shared listing
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          {productName}
        </h1>
        <p className="mt-3 text-slate-600">
          Open this product in {siteConfig.appName} to view live pricing,
          warehouse details, and place a trade.
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {city ? (
            <div className="rounded-xl bg-emerald-50 px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Location
              </dt>
              <dd className="mt-1 font-medium text-slate-900">{city}</dd>
            </div>
          ) : null}
          {sku ? (
            <div className="rounded-xl bg-emerald-50 px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                SKU
              </dt>
              <dd className="mt-1 font-medium text-slate-900">{sku}</dd>
            </div>
          ) : null}
          {price ? (
            <div className="rounded-xl bg-emerald-50 px-4 py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Shared price
              </dt>
              <dd className="mt-1 font-medium text-slate-900">₹{price}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <OpenInAppButton params={params} className="btn-primary w-full sm:w-auto" />
          <a href={siteConfig.iosAppStoreUrl} className="btn-secondary w-full sm:w-auto">
            Get iOS app
          </a>
          <a
            href={siteConfig.androidPlayStoreUrl}
            className="btn-secondary w-full sm:w-auto"
          >
            Get Android app
          </a>
        </div>

        <p className="mt-8 break-all rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-300">
          {universalUrl}
        </p>
        <p className="mt-4 text-sm text-slate-500">
          If the app is installed, this link opens directly in Farmico World.
          Otherwise, download the app from the store links above.
        </p>
      </div>
    </div>
  )
}
