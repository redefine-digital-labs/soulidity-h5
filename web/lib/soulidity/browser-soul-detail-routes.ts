import { getBrowserLegacySoulDetailConfig, getBrowserSoulDetailConfig,
  type BrowserSoulDetailRoutes, type SoulDetailMarketPolicy } from './browser-soul-detail'

export function getBrowserSoulDetailRoutes(marketPolicy: SoulDetailMarketPolicy): BrowserSoulDetailRoutes {
  const capture = (read: () => ReturnType<typeof getBrowserSoulDetailConfig> | null) => {
    try { return { config: read(), error: null } }
    catch (error) { return { config: null, error: error instanceof Error ? error.message : 'Soul release configuration unavailable' } }
  }
  return { currentTypeOrigin: process.env.NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID ?? null,
    current: capture(() => getBrowserSoulDetailConfig(marketPolicy)), legacy: capture(getBrowserLegacySoulDetailConfig) }
}
