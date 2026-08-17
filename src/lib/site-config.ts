const trim = (value: string | undefined, fallback = "") =>
  (value ?? fallback).trim()

export const siteConfig = {
  domain: trim(process.env.NEXT_PUBLIC_SITE_DOMAIN, "app.farmico.world"),
  appName: "Farmico World",
  tagline: "Trade agricultural commodities with confidence.",
  iosBundleId: trim(
    process.env.IOS_BUNDLE_ID,
    "com.yash10052.FarmicoXExpo",
  ),
  androidPackage: trim(process.env.ANDROID_PACKAGE, "com.farmico.world"),
  appleTeamId: trim(process.env.APPLE_TEAM_ID),
  androidSha256Fingerprint: trim(process.env.ANDROID_SHA256_FINGERPRINT),
  urlScheme: trim(process.env.APP_URL_SCHEME, "farmicoxexpo"),
  iosAppStoreUrl: trim(
    process.env.NEXT_PUBLIC_IOS_APP_STORE_URL,
    "https://apps.apple.com/search?term=Farmico%20World",
  ),
  androidPlayStoreUrl: trim(
    process.env.NEXT_PUBLIC_ANDROID_PLAY_STORE_URL,
    "https://play.google.com/store/apps/details?id=com.farmico.world",
  ),
  supportEmail: trim(process.env.NEXT_PUBLIC_SUPPORT_EMAIL, "support@farmico.com"),
} as const

export const siteOrigin = `https://${siteConfig.domain}`

export function getAppleAppId() {
  if (!siteConfig.appleTeamId) return null
  return `${siteConfig.appleTeamId}.${siteConfig.iosBundleId}`
}
