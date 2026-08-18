"use client"

import { buildCustomSchemeBuyUrl, type BuyLinkParams } from "@/lib/deep-link"

type Props = {
  params: BuyLinkParams
  className?: string
  label?: string
}

export function OpenInAppButton({
  params,
  className = "",
  label = "Open in Farmico World",
}: Props) {
  const customSchemeUrl = buildCustomSchemeBuyUrl(params)

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.location.href = customSchemeUrl
      }}
    >
      {label}
    </button>
  )
}
