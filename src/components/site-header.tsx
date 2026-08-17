import Link from "next/link"
import { siteConfig } from "@/lib/site-config"

export function SiteHeader() {
  return (
    <header className="border-b border-emerald-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold text-white">
            F
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            {siteConfig.appName}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
          <a href="#features" className="hover:text-emerald-700">
            Features
          </a>
          <a href="#download" className="hover:text-emerald-700">
            Download
          </a>
        </nav>
      </div>
    </header>
  )
}
