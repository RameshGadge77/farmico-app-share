import Link from "next/link"
import { siteConfig } from "@/lib/site-config"

const features = [
  {
    title: "Live marketplace",
    description:
      "Browse commodity offers, grades, and warehouse locations in real time.",
  },
  {
    title: "Secure trading",
    description:
      "Trade with verified listings, broker support, and transparent pricing.",
  },
  {
    title: "Mobile-first",
    description:
      "Share product links that open directly in the Farmico World app.",
  },
]

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Agricultural commodity trading
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {siteConfig.appName}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              {siteConfig.tagline} Discover products, compare offers, and trade
              from your phone.
            </p>
            <div id="download" className="mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.iosAppStoreUrl} className="btn-primary">
                Download for iOS
              </a>
              <a href={siteConfig.androidPlayStoreUrl} className="btn-secondary">
                Download for Android
              </a>
            </div>
          </div>

          <div className="card p-8">
            <div className="mb-6 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Shared product links
            </div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Open listings instantly
            </h2>
            <p className="mt-3 text-slate-600">
              When someone shares a product from the app, the link opens
              directly in Farmico World — just like Amazon or YouTube links open
              their apps.
            </p>
            <div className="mt-6 rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-300">
              https://{siteConfig.domain}/products/buy?id=...
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-emerald-100 bg-white py-16">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-2xl font-bold text-slate-900">Built for traders</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="card p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Need help?</h2>
            <p className="mt-2 text-slate-600">
              Contact our team for onboarding, listings, or trade support.
            </p>
          </div>
          <a href={`mailto:${siteConfig.supportEmail}`} className="btn-secondary">
            {siteConfig.supportEmail}
          </a>
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          Deployed at{" "}
          <Link href="/" className="font-medium text-emerald-700">
            {siteConfig.domain}
          </Link>
        </p>
      </section>
    </div>
  )
}
