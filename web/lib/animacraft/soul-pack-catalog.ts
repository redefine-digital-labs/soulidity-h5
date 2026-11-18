import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { createChainObjectDiscovery, profileReadStep } from '@soulidity/sdk'
import { parseStructTag } from '@mysten/sui/utils'
import { readNativeSourceAuthority } from './native-source-authority'
import { readSoulPackRelease, type SoulPackReleaseSnapshot } from './soul-pack-read'
import { boundedNativeMarketClient } from './browser-native-market-read'
import type { NativeReceiveTarget } from './native-receive'

/** Retain a failed candidate page until all raw objects verify. Advancing the
 * index cursor cannot silently discard a Pack after a transient read failure. */
export function createSoulPackCatalog(input: {
  client: SuiGrpcClient
  targets: readonly NativeReceiveTarget[]
  endpoint: string
  signal: AbortSignal
}) {
  const targets = structuredClone(input.targets), rows = new Map<string, SoulPackReleaseSnapshot>()
  let sourceIndex = 0, busy = false
  let discovery: ReturnType<typeof createChainObjectDiscovery> | null = null
  let pending: Awaited<ReturnType<ReturnType<typeof createChainObjectDiscovery>['next']>> | null = null
  let limited = false
  return {
    async next() {
      input.signal.throwIfAborted()
      if (busy) throw new Error('Pack discovery is already in progress.')
      if (sourceIndex >= targets.length) throw new Error('Pack discovery is complete.')
      busy = true
      const controller = new AbortController()
      const signal = AbortSignal.any([input.signal, controller.signal, AbortSignal.timeout(30000)])
      const client = boundedNativeMarketClient(input.client, signal)
      try {
        const target = targets[sourceIndex]
        if (!discovery) {
          const authority = await profileReadStep(signal, () => readNativeSourceAuthority(client, target))
          const type = authority.rt('PackReleaseV8')
          discovery = createChainObjectDiscovery({ endpoint: input.endpoint, expectedChainIdentifier: '35834a8a',
            scope: { packageId: parseStructTag(type).address, type, owner: { kind: 'SHARED' } },
            pageSize: 20, maxPages: 200, maxObjects: 4000, timeoutMs: 25000 })
        }
        pending ??= await profileReadStep(signal, () => discovery!.next({ signal }))
        const verified: SoulPackReleaseSnapshot[] = []
        for (let index = 0; index < pending.ids.length; index += 4) {
          const batch = await Promise.all(pending.ids.slice(index, index + 4).map(candidate =>
            profileReadStep(signal, () => readSoulPackRelease(client, target, candidate))))
          verified.push(...batch)
        }
        signal.throwIfAborted()
        for (const pack of verified) rows.set(pack.release.id, pack)
        if (pending.page.status !== 'PARTIAL') {
          limited ||= pending.page.status === 'LIMIT_REACHED'
          sourceIndex++; discovery = null
        }
        pending = null
        return { rows: [...rows.values()], complete: sourceIndex === targets.length && !limited,
          hasNext: sourceIndex < targets.length, limited }
      } finally { controller.abort(); busy = false }
    },
  }
}
