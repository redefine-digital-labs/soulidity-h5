import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { bcs } from '@mysten/sui/bcs'
import { fromBase64 } from '@mysten/sui/utils'
import { sha256 } from '@noble/hashes/sha2.js'
import { renderResolvedMakerV8RecipePngV8 } from '@soulidity/animacraft-render-core'
import { readNativeEquipment, type EquipmentBaseItemBcs, type EquipmentSelectionBcs } from './native-equipment'
import { baseSelectionEligibility, equipmentEligibility, packSelectionEligibility, clearableEquipmentSelection } from './equipment-eligibility'
import type { EquipmentPackQuery, PackRelease } from './native-equipment-pack'
import { readNativePackDefinitions } from './native-pack-definitions'
import { nativePackProfiles } from './native-pack-profiles'
import { readNativeSourceAuthority } from './native-source-authority'
import { NativeRenderReadSet, readNativeRenderSource } from './native-render-source'
import { resolveNativeRenderScene } from './native-render-scene'
import { createNativeRenderAssetLoader } from './native-render-client'
import { assertNativeSceneVisibility } from './native-visibility'
import type { NativeReceiveTarget } from './native-receive'

type Equipment = Awaited<ReturnType<typeof readNativeEquipment>>
type Selection = ReturnType<typeof EquipmentSelectionBcs.parse>
type BaseItem = ReturnType<typeof EquipmentBaseItemBcs.parse>
export interface ShowcaseCustody {
  status: 'ACTIVE'
  inventory: { revision: string; assets: { item_id: string; equipped: boolean }[] }
  showcase: { enabled: boolean; owner: string | null; ownershipEpoch: string }
}
export interface NativeShowcaseQuery {
  styleStart?: number
  itemId?: string
  pack?: EquipmentPackQuery
}
export function nativeShowcaseOpen(snapshot: Pick<Equipment, 'owner' | 'ownershipEpoch' | 'listed'> & { wardrobe?: unknown }) {
  const wardrobe = snapshot.wardrobe as ShowcaseCustody | null | undefined
  return wardrobe?.status === 'ACTIVE' && snapshot.listed && wardrobe.showcase?.enabled === true
    && wardrobe.showcase.owner === snapshot.owner && wardrobe.showcase.ownershipEpoch === snapshot.ownershipEpoch
}
export interface ShowcaseStyle {
  key: string
  label: string
  selectionIndex: number
  kind: 'maker' | 'base' | 'external' | 'pack'
  temporaryPart?: boolean
  selection: Selection
}
interface ShowcaseDraftParts {
  releaseId: string
  definitionCommitment: number[]
  profiles: NonNullable<Equipment['source']>['slots']
}
const A = bcs.Address, U = bcs.u64(), V = bcs.vector(bcs.u8()), S = bcs.string()
const BaseCommitment = bcs.struct('OwnedBaseItemCommitmentInputV8', {
  domain: V, version: U, item_id: A, root_id: A, root_version: U, root_content_commitment: V,
  definition_registry_id: A, pack_registry_id: A, base_registry_id: A, part_key: S, item_key: S,
  item_payload_commitment: V, holder: A, ownership_epoch: U,
})
const PackPricing = bcs.struct('PricingCommitmentInputV8', {
  domain: V, version: U, release_id: A, release_content_commitment: V, access_kind: bcs.u8(), access_price_atomic: U,
  complete_mode: bcs.u8(), complete_price_atomic: U, complete_free_quota_per_wallet: U, complete_total_cap: U,
})
const hashDomain = (value: string) => [...new TextEncoder().encode(value)]
function baseCommitment(item: BaseItem) {
  return [...sha256(BaseCommitment.serialize({ ...item, item_id: item.id,
    domain: hashDomain('animacraft-v8/runtime/owned-base-item') }).toBytes())]
}
function packPricing(release: PackRelease) {
  return [...sha256(PackPricing.serialize({ ...release, release_id: release.id, release_content_commitment: release.content_commitment,
    domain: hashDomain('animacraft-v8/runtime/pack-pricing') }).toBytes())]
}

/** Listing freezes actual equipment. A public draft reuses the existing source,
 * entitlement and placement checks with only that write-specific freeze omitted. */
export function nativeShowcaseStyles(snapshot: Equipment, draft: ShowcaseDraftParts | null = null): ShowcaseStyle[] {
  const actual = snapshot.equipment, source = snapshot.source
  if (!actual || !source || !nativeShowcaseOpen(snapshot)) return []
  const equipment = !draft ? actual : { ...actual, loadout: { ...actual.loadout,
    attached_pack_definitions: [...actual.loadout.attached_pack_definitions, { release_id: draft.releaseId, definition_commitment: draft.definitionCommitment }],
    definition_slots: [...actual.loadout.definition_slots, ...draft.profiles.map(profile => ({ source_definition_id: draft.releaseId,
      part_key: profile.part_key, profile_commitment: profile.profile_commitment, start: String(profile.slotStart), capacity: '1' }))],
    selections: [...actual.loadout.selections, ...draft.profiles.map(() => null)],
  } }
  const preview = { ...snapshot, listed: false, equipment,
    source: draft ? { ...source, slots: [...source.slots, ...draft.profiles] } : source }
  const place = (definitionId: string, partKey: string) => {
    const slot = equipment.loadout.definition_slots.find(row => row.source_definition_id === definitionId && row.part_key === partKey)
    if (!slot || slot.capacity !== '1') return null
    const index = Number(slot.start), selected = equipment.loadout.selections[index]
    const instance = selected && equipment.instances.find(row => row.item.id === selected.access_subject)
    const replaces = !selected ? undefined : clearableEquipmentSelection(snapshot, index)
      ? { kind: 'selection' as const, selectionIndex: String(index) }
      : instance ? { kind: instance.kind, itemId: instance.item.id } : undefined
    if (selected && !replaces) return null
    return { index, targetSelectionIndex: String(index), ...(replaces ? { replaces } : {}) }
  }
  const result: ShowcaseStyle[] = []
  for (const style of source.styles) {
    if (style.protected) continue
    const placement = place(snapshot.rootId, style.part_key)
    if (!placement) continue
    const base = { selection_index: String(placement.index), part_key: style.part_key, item_key: style.item_key,
      style_key: style.style_key, color_channel_key: style.color_channel_key, swatch_key: style.default_swatch_key,
      layer_track_key: style.track_key, asset_blob_id: style.asset_blob_id, asset_sha256: [...style.asset_sha256],
      asset_content_commitment: [...style.payload_commitment], source_class: 0, source_definition_id: snapshot.rootId,
      source_semantic_id: '', protected: false, seal_binding_commitment: [] }
    if (!source.definitions.item_assetization && baseSelectionEligibility(preview, { ...placement,
      selection: { baseRegistryId: source.base.id, partKey: style.part_key, itemKey: style.item_key,
        styleKey: style.style_key, swatchKey: style.default_swatch_key } }).allowed) {
      result.push({ key: JSON.stringify(['maker', style.part_key, style.item_key, style.style_key]),
        label: `${style.part_key} · ${style.label || style.style_key}`, selectionIndex: placement.index, kind: 'maker',
        selection: { ...base, access_subject: equipment.loadout.maker_access_pass_id, source_epoch: '0',
          pricing_commitment: [...equipment.loadout.maker_access_commitment] } })
    }
    for (const row of snapshot.inventory?.objects ?? []) {
      if (row.kind !== 'base' || !('part_key' in row.item)
        || !snapshot.wardrobe?.items.some(stored => stored.kind === 'base' && stored.item.id === row.item.id)) continue
      const item = row.item
      if (!equipmentEligibility(preview, { ...placement, item: { kind: 'base', itemId: item.id,
        baseRegistryId: source.base.id, styleKey: style.style_key, swatchKey: style.default_swatch_key } }).allowed) continue
      result.push({ key: JSON.stringify(['base', item.id, style.part_key, style.item_key, style.style_key]),
        label: `${style.part_key} · ${style.label || style.style_key}`, selectionIndex: placement.index, kind: 'base',
        selection: { ...base, access_subject: item.id, source_epoch: item.ownership_epoch, pricing_commitment: baseCommitment(item) } })
    }
  }
  for (const row of snapshot.inventory?.objects ?? []) {
    if (row.kind !== 'external' || !('product_id' in row.item)
      || !snapshot.wardrobe?.items.some(stored => stored.kind === 'external' && stored.item.id === row.item.id)) continue
    const item = row.item, product = source.external.find(entry => entry.product.id === item.product_id)?.product
    if (!product) continue
    const placement = place(snapshot.rootId, product.part_key)
    if (!placement || !equipmentEligibility(preview, { ...placement,
      item: { kind: 'external', itemId: item.id, productId: product.id } }).allowed) continue
    result.push({ key: JSON.stringify(['external', item.id, product.id]), label: `${product.part_key} · ${product.item_key} · ${product.style_key}`,
      selectionIndex: placement.index, kind: 'external', selection: { selection_index: String(placement.index),
        part_key: product.part_key, item_key: product.item_key, style_key: product.style_key, color_channel_key: product.color_channel_key,
        swatch_key: product.default_swatch_key, layer_track_key: product.layer_track_key, asset_blob_id: product.asset_blob_id,
        asset_sha256: [...product.asset_sha256], asset_content_commitment: [...product.asset_content_commitment], source_class: 2,
        source_definition_id: product.id, source_semantic_id: '', access_subject: item.id, source_epoch: item.ownership_epoch,
        pricing_commitment: [...sha256(new TextEncoder().encode('animacraft-v8/runtime/external-pricing'))],
        protected: false, seal_binding_commitment: [] } })
  }
  const pack = source.pack?.selected
  if (pack?.soulBinding) for (const style of pack.styles) {
    if (style.protected) continue
    const definitionId = style.definition_sources.part === 2 ? pack.release.id : snapshot.rootId
    const placement = place(definitionId, style.part_key)
    if (!placement || !packSelectionEligibility(preview, { ...placement, selection: { passId: pack.pass.id,
      releaseId: pack.release.id, baseRegistryId: source.base.id, partKey: style.part_key, itemKey: style.item_key,
      styleKey: style.style_key, swatchKey: style.default_swatch_key, entitlementKind: 'soul' } }).allowed) continue
    result.push({ key: JSON.stringify(['pack', pack.pass.id, style.part_key, style.item_key, style.style_key]),
      label: `${style.part_key} · ${style.item_key} · ${style.style_key}`, selectionIndex: placement.index, kind: 'pack',
      ...(placement.index >= actual.loadout.selections.length ? { temporaryPart: true } : {}),
      selection: { selection_index: String(placement.index), part_key: style.part_key, item_key: style.item_key,
        style_key: style.style_key, color_channel_key: style.color_channel_key, swatch_key: style.default_swatch_key,
        layer_track_key: style.layer_track_key, asset_blob_id: style.asset_blob_id, asset_sha256: [...style.asset_sha256],
        asset_content_commitment: [...style.asset_content_commitment], source_class: 1, source_definition_id: pack.release.id,
        source_semantic_id: pack.release.semantic_pack_id, access_subject: pack.pass.id, source_epoch: '0',
        pricing_commitment: packPricing(pack.release), protected: false, seal_binding_commitment: [] } })
  }
  return result
}
export function nativeShowcaseIdentity(snapshot: Equipment, draft: ShowcaseDraftParts | null = null) {
  const wardrobe = (snapshot as Equipment & { wardrobe?: ShowcaseCustody }).wardrobe
  return JSON.stringify([snapshot.soulId, snapshot.stateId, snapshot.owner, snapshot.ownershipEpoch, snapshot.listed,
    snapshot.equipment?.loadout.id, snapshot.equipment?.loadout.revision, snapshot.equipment?.loadout.commitment,
    wardrobe?.inventory?.revision, wardrobe?.showcase, snapshot.source?.root.lifecycle, snapshot.source?.access?.id,
    snapshot.source?.packs.revision, snapshot.source?.pack?.selected?.release, snapshot.source?.pack?.selected?.admission,
    snapshot.source?.styles, snapshot.source?.pack?.selected?.styles, snapshot.source?.external, draft])
}

/** New Pack Parts exist only in this local draft. The actual equipment object,
 * its commitment and its displayed owner/epoch remain the chain snapshot. */
async function readDraftParts(client: SuiGrpcClient, target: NativeReceiveTarget, reads: NativeRenderReadSet,
  snapshot: Equipment): Promise<ShowcaseDraftParts | null> {
  const source = snapshot.source, equipment = snapshot.equipment, pack = source?.pack?.selected
  if (!nativeShowcaseOpen(snapshot) || !source || !equipment || !pack?.soulBinding || !pack.definitionCommitment
    || equipment.loadout.attached_pack_definitions.some(row => row.release_id === pack.release.id)) return null
  const { rt } = await readNativeSourceAuthority(client, target)
  const definitions = await readNativePackDefinitions(reads, pack.release, rt)
  if (!definitions.commitment.every((byte, index) => byte === pack.definitionCommitment![index])
    || definitions.commitment.length !== pack.definitionCommitment.length) throw new Error('Pack draft definitions changed. Refresh the Soul.')
  const profiles = nativePackProfiles(definitions, source.definitions.admission_ceiling)
  if (equipment.loadout.selections.length + profiles.length > 500) throw new Error('This Pack exceeds the public preview slot limit.')
  return { releaseId: pack.release.id, definitionCommitment: [...definitions.commitment],
    profiles: profiles.map((profile, index) => ({ ...profile, makerCapacity: profile.capacity, capacity: '1',
      source_definition_id: pack.release.id, slotStart: equipment.loadout.selections.length + index })) }
}
async function readShowcaseSnapshot(client: SuiGrpcClient, target: NativeReceiveTarget,
  input: NativeShowcaseQuery & { soulId: string; stateId: string }, reads: NativeRenderReadSet, signal: AbortSignal) {
  if (input.itemId && input.pack?.passId) throw new Error('Choose one wardrobe item or Soul Pack for this preview.')
  const source = { styleStart: input.styleStart, pack: input.pack ?? {} }
  let snapshot = await readNativeEquipment(client, target, { soulId: input.soulId, stateId: input.stateId, source }, reads)
  if (nativeShowcaseOpen(snapshot) && input.itemId) {
    const item = snapshot.wardrobe?.items.find(row => row.item.id === input.itemId)
    if (!item) throw new Error('The selected component is no longer in this Soul wardrobe.')
    signal.throwIfAborted()
    snapshot = await readNativeEquipment(client, target, { soulId: input.soulId, stateId: input.stateId,
      inventory: { kind: item.kind, itemId: item.item.id }, source }, reads)
  }
  return { snapshot, draft: await readDraftParts(client, target, reads, snapshot) }
}

/** Every option is rebuilt from current verified custody and source data. */
export async function readNativeShowcase(client: SuiGrpcClient, target: NativeReceiveTarget,
  input: NativeShowcaseQuery & { soulId: string; stateId: string }, signal: AbortSignal) {
  const reads = new NativeRenderReadSet(client)
  const { snapshot, draft } = await readShowcaseSnapshot(client, target, input, reads, signal)
  await reads.verify(); signal.throwIfAborted()
  const open = nativeShowcaseOpen(snapshot), pack = snapshot.source?.pack
  return { snapshot, open, styles: open ? nativeShowcaseStyles(snapshot, draft) : [], identity: nativeShowcaseIdentity(snapshot, draft),
    items: open ? snapshot.wardrobe?.items.map(row => ({ id: row.item.id, kind: row.kind, equipped: Boolean(row.item.equip_lock) })) ?? [] : [],
    packs: open ? pack?.passes.filter(row => row.compatible && row.soulBinding).map(row => ({ id: row.pass.id, releaseId: row.pass.release_id })) ?? [] : [],
    nextPackCursor: open && pack?.hasNextPage ? pack.cursor : null,
    nextPackStyleCursor: open && pack?.selected?.hasNextPage ? pack.selected.cursor : null,
    nextStyleStart: open ? snapshot.source?.stylePage.next ?? null : null }
}

export async function renderNativeShowcase(input: NativeShowcaseQuery & {
  client: SuiGrpcClient; target: NativeReceiveTarget; soulId: string; stateId: string; styleKey: string | null;
  expectedIdentity: string; signal: AbortSignal
}) {
  const reads = new NativeRenderReadSet(input.client), signal = input.signal
  const { snapshot, draft } = await readShowcaseSnapshot(input.client, input.target, input, reads, signal)
  if (!nativeShowcaseOpen(snapshot) || nativeShowcaseIdentity(snapshot, draft) !== input.expectedIdentity || !snapshot.equipment) {
    throw new Error('The owner, listing or public Showcase changed. Refresh the Soul.')
  }
  const loadout = snapshot.equipment.loadout
  const selections = structuredClone(loadout.selections)
  if (selections.some(selection => selection?.protected)) throw new Error('This appearance contains protected sources. Public try-on is unavailable.')
  if (input.styleKey !== null) {
    const candidate = nativeShowcaseStyles(snapshot, draft).find(style => style.key === input.styleKey)
    if (!candidate) throw new Error('The selected public Style is unavailable.')
    if (candidate.temporaryPart) selections.push(...draft!.profiles.map(() => null))
    // An owned instance cannot appear twice in the local composite.
    selections.forEach((selection, index) => {
      if (candidate.kind !== 'maker' && candidate.kind !== 'pack' && selection?.access_subject === candidate.selection.access_subject) selections[index] = null
    })
    selections[candidate.selectionIndex] = structuredClone(candidate.selection)
  }
  if (!selections.some(Boolean)) throw new Error('This Soul has no public appearance to preview.')
  const source = await readNativeRenderSource(input.client, input.target, { rootId: loadout.root_id,
    makerVersion: loadout.root_version, rootCommitment: loadout.root_content_commitment, selections }, { readSet: reads, signal })
  const scene = await resolveNativeRenderScene(source, { signal })
  assertNativeSceneVisibility(scene)
  if (scene.layers.some(layer => layer.protected)) throw new Error('Protected sources are unavailable in public try-on.')
  const load = createNativeRenderAssetLoader(signal), canvases = new Set<HTMLCanvasElement | OffscreenCanvas>()
  try {
    const png = await renderResolvedMakerV8RecipePngV8({ ...scene,
      canvasFactory: () => {
        signal.throwIfAborted()
        const canvas = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(1, 1) : document.createElement('canvas')
        canvases.add(canvas); return canvas
      },
      loadAsset: async asset => { signal.throwIfAborted(); return load(asset) }, decryptProtectedSelection: null,
    })
    await reads.verify(); signal.throwIfAborted()
    return new Blob([new Uint8Array(fromBase64(png.bytesBase64))], { type: 'image/png' })
  } finally { for (const canvas of canvases) { canvas.width = 0; canvas.height = 0 } }
}
