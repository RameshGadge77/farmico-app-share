import { siteConfig } from "@/lib/site-config"

export const dynamic = "force-dynamic"

export function GET() {
  const fingerprint = siteConfig.androidSha256Fingerprint

  const body = fingerprint
    ? [
        {
          relation: ["delegate_permission/common.handle_all_urls"],
          target: {
            namespace: "android_app",
            package_name: siteConfig.androidPackage,
            sha256_cert_fingerprints: [fingerprint],
          },
        },
      ]
    : []

  if (!fingerprint) {
    console.warn(
      "[Asset Links] ANDROID_SHA256_FINGERPRINT is not set. App Links will not verify until it is configured.",
    )
  }

  return Response.json(body, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  })
}

export function HEAD() {
  return GET()
}
