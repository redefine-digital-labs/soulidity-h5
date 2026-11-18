'use client'

import React, { useId } from 'react'
import { useQuery } from '@tanstack/react-query'
import { readBrowserNativeEquipment } from '@/lib/animacraft/browser-native-equipment'
import type { ChainSoulDetail } from '@/lib/soulidity/soul-detail-model'
import { getBrowserWardrobeRelease } from '@/lib/soulidity/browser-wardrobe-release'
import { NativeWardrobePanel } from './native-wardrobe'

/** An original-package match is insufficient. The exact State, protocol binding,
 * connected holder and Maker root must all match before offering this workspace. */
export function ScopedNativeWardrobe({ soul }: { soul: ChainSoulDetail }) {
  let release: ReturnType<typeof getBrowserWardrobeRelease>
  try { release = getBrowserWardrobeRelease() }
  catch { return <p role="status">The compatible wardrobe release is unavailable.</p> }
  if (!release || !soul.isOwner || soul.provenanceKind !== 'animacraft'
    || soul.originalPackageId !== release.native.soulidityOriginalPackageId) return null
  const key = JSON.stringify([soul.onChainId, soul.stateOnChainId, soul.viewerAddress, soul.currentOwnershipEpoch, release])
  return <VerifiedWardrobe key={key} soul={soul} release={release} />
}

function VerifiedWardrobe({ soul, release }: { soul: ChainSoulDetail; release: NonNullable<ReturnType<typeof getBrowserWardrobeRelease>> }) {
  const mountId = useId()
  const equipment = useQuery({
    queryKey: ['scoped-native-wardrobe', soul.onChainId, soul.stateOnChainId, soul.viewerAddress, soul.currentOwnershipEpoch, release, mountId],
    retry: false, gcTime: 0,
    queryFn: async ({ signal }) => {
      const snapshot = await readBrowserNativeEquipment({ soulId: soul.onChainId, stateId: soul.stateOnChainId, signal },
        { target: () => release.native })
      if (snapshot.soulId !== soul.onChainId || snapshot.stateId !== soul.stateOnChainId
        || snapshot.owner !== soul.viewerAddress || snapshot.ownershipEpoch !== soul.currentOwnershipEpoch) {
        throw new Error('Soul ownership changed before the wardrobe opened.')
      }
      return snapshot.rootId === release.makerRootId ? snapshot : null
    },
  })
  if (equipment.isPending) return <p role="status">Checking wardrobe compatibility…</p>
  if (equipment.isError) return <p role="status">Unable to verify wardrobe compatibility. <button type="button"
    onClick={() => { void equipment.refetch() }}>Retry wardrobe check</button></p>
  if (!equipment.data) return null
  return <NativeWardrobePanel soulObjectId={soul.onChainId} stateObjectId={soul.stateOnChainId} target={release.native}
    expectedMakerRootId={release.makerRootId} initialSnapshot={equipment.data} privateLoadouts={release.privateLoadouts} />
}
