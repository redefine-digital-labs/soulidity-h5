'use client'

import { useId } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useCommittedSession } from './use-committed-session'
import { useCurrentAccount } from '@mysten/dapp-kit'
import { normalizeSuiAddress } from '@mysten/sui/utils'
import { readBrowserSoulDetail, type SoulDetailMarketPolicy } from '@/lib/soulidity/browser-soul-detail'
import { getBrowserSoulDetailRoutes } from '@/lib/soulidity/browser-soul-detail-routes'

export { usePublicSoulsMarket as useSoulsList } from './use-public-market'
export type { SoulsSortOption, SoulsListParams } from '../soulidity/public-market-model'

export function useSoulDetail(id: string, marketPolicy: SoulDetailMarketPolicy = 'required') {
  const account = useCurrentAccount(), mountId = useId()
  const viewerAddress = account?.address ? normalizeSuiAddress(account.address) : null
  const routes = getBrowserSoulDetailRoutes(marketPolicy)
  const scope = JSON.stringify([id, viewerAddress, marketPolicy, routes])
  const session = useCommittedSession(scope, viewerAddress, null, null)
  return useQuery({
    // A reopened detail waits for its own verified read, even while another
    // view still observes this Soul. Keep the shared mutation invalidation prefix.
    queryKey: ['soul', id, viewerAddress, 'chain-detail-v1', marketPolicy, scope, mountId, session.generation],
    gcTime: 0,
    queryFn: ({ signal }) => {
      const lease = session.capture()
      if (!lease?.matches()) throw new Error('Soul detail identity changed.')
      const abort = new AbortController(); lease.requests.add(abort)
      return readBrowserSoulDetail({ soulId: id, viewerAddress, routes, marketPolicy, signal: AbortSignal.any([signal, abort.signal]),
        getViewerAddress: () => lease.matches() ? viewerAddress : null }).finally(() => lease.requests.delete(abort))
    },
    enabled: !!id,
  })
}

export { useMySouls } from './use-my-souls'
