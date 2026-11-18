import { validateAnimacraftSoulDeliveryManifest, type AnimacraftSoulDeliveryManifestV1 } from '@soulidity/sdk'

/** This validates the reader's display binding. The reader and transaction
 * adapter remain responsible for raw custody proofs and quote freshness. */
export function nativeSoulDelivery(snapshot: { soulId: string; stateId: string; ownershipEpoch: string } | null,
  owner: string | undefined): AnimacraftSoulDeliveryManifestV1 | null {
  if (!snapshot || !owner || !('delivery' in snapshot)) return null
  try {
    const manifest = validateAnimacraftSoulDeliveryManifest(snapshot.delivery as AnimacraftSoulDeliveryManifestV1)
    return manifest.soulId === snapshot.soulId && manifest.stateId === snapshot.stateId
      && manifest.owner === owner && manifest.ownershipEpoch === snapshot.ownershipEpoch ? manifest : null
  } catch { return null }
}
