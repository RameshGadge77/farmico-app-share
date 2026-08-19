import Image from "next/image"
import Link from "next/link"

export function SiteHeader() {
  return (
    <header className="border-b border-emerald-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/farmico-logo.png"
            alt="Farmico World"
            width={140}
            height={42}
            priority
          />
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
