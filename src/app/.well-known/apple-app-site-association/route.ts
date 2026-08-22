import { getAppleAppId, siteConfig } from "@/lib/site-config"

export const dynamic = "force-dynamic"

export function GET() {
  const appID = getAppleAppId()

  const body = {
    applinks: {
      apps: [],
      details: appID
        ? [
            {
              appID,
              paths: ["/products/*", "/products/buy", "/products/buy/*", "/p/*"],
            },
          ]
        : [],
    },
  }

  if (!appID) {
    console.warn(
      "[AASA] APPLE_TEAM_ID is not set. Universal Links will not verify until it is configured.",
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
