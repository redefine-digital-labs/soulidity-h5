'use client'

import { useQuery } from '@tanstack/react-query'
import { resolveBrowserNativeMarketConfig } from '@/lib/animacraft/browser-native-market-scope'

/** New intents require a release matched to the actual SoulState. A pending
 * or failed resolution supplies null so action hooks keep recovery available. */
export function useNativeMarketScope(scope: { soulId: string; stateId: string } | null) {
  const query = useQuery({
    queryKey: ['native-market-release', scope?.soulId, scope?.stateId],
    enabled: scope !== null,
    retry: false,
    staleTime: 15000,
    queryFn: ({ signal }) => {
      if (!scope) throw new Error('Choose a Soul before loading its market release.')
      return resolveBrowserNativeMarketConfig({ ...scope, signal })
    },
  })
  return { config: scope && !query.isError ? query.data ?? null : null,
    error: query.error, isPending: scope !== null && query.isPending }
}
