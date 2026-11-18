import { createHash } from 'node:crypto'
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519'
import { Inputs, Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { fromBase64, toBase58, toBase64 } from '@mysten/sui/utils'
import { verifyPersonalMessageSignature, verifyTransactionSignature } from '@mysten/sui/verify'
import { buildUpdatePrivateNamedLoadoutTx } from '@soulidity/sdk'
import { expect, it, vi } from 'vitest'
import { browserPrivateNamedLoadoutDeployment } from '../../web/lib/animacraft/browser-private-loadout'
import { privateLoadoutAad, PrivateLoadoutEnvelopeBcs } from '../../web/lib/animacraft/private-loadout-crypto'
import { createPrivateLoadoutHandoff, readPrivateLoadoutHandoff } from '../../web/lib/animacraft/private-loadout-handoff-envelope'
import { encodePrivateLoadoutRecovery, privateLoadoutStorageScope, privateLoadoutWalrusKey,
  type PrivateLoadoutRecovery } from '../../web/lib/animacraft/private-loadout-recovery'
import { LEGACY_SOUL_PACKAGE, LEGACY_SOUL_PACKAGE_DIGEST } from '../../web/lib/soulidity/browser-legacy-soul-read'
import type { WalrusSingleRecord } from '../../web/lib/upload/walrus-single-operation'
import { browserPrivateLoadoutFixture } from './fixtures/browser-private-loadout'

const id = (n: number) => `0x${n.toString(16).padStart(64, '0')}`
const hash = (bytes: Uint8Array | string) => createHash('sha256').update(bytes).digest('hex')
const signer = Ed25519Keypair.fromSecretKey(new Uint8Array(32).fill(22))
const originalPackageId = LEGACY_SOUL_PACKAGE

async function fixture() {
  const owner = signer.toSuiAddress(), scope = { soulId: id(12), stateId: id(14), owner, ownershipEpoch: '0' }
  const { config: browser } = browserPrivateLoadoutFixture(true)
  const expectedNativeBinding = Object.fromEntries(Object.entries(browser.target.expectedNativeBinding)
    .map(([name, type]) => [name, originalPackageId + type.slice(66)])) as typeof browser.target.expectedNativeBinding
  const config = { ...browser, protocolGateId: null, target: { ...browser.target, expectedNativeBinding,
    soulidityOriginalPackageId: originalPackageId, soulidityCallablePackageId: originalPackageId,
    soulidityCallableDigest: LEGACY_SOUL_PACKAGE_DIGEST } }
  const context = { scope, revision: '1', requestId: 'ab'.repeat(32), originalPackageId }
  // Canonical test envelope and transactions exercise the real recovery parser.
  const ciphertext = PrivateLoadoutEnvelopeBcs.serialize({ version: 1, aad: privateLoadoutAad(context),
    wrapped_dek: [1], iv: new Uint8Array(12), ciphertext: [2] }).toBytes()
  const cipherSha256 = hash(ciphertext), uploadConfig = { network: 'mainnet' as const,
    relayUrl: 'https://relay.example.com', wasmUrl: '/walrus/walrus_wasm@0.3.5.wasm', storageEpochs: 3 }
  async function packet(tx: Transaction) {
    tx.setSender(owner); tx.setGasOwner(owner); tx.setGasPrice('1000'); tx.setGasBudget('1000000')
    tx.setGasPayment([{ objectId: id(91), version: '1', digest: toBase58(new Uint8Array(32).fill(4)) }])
    tx.setExpiration({ Epoch: '10' })
    const bytes = await tx.build()
    return { bytes: toBase64(bytes), digest: TransactionDataBuilder.getDigestFromBytes(bytes), expirationEpoch: '10', signature: null }
  }
  async function payment(method: string) {
    const tx = new Transaction()
    tx.moveCall({ target: `${id(90)}::system::${method}` })
    return { ...await packet(tx), phase: 'SUCCEEDED' as const }
  }
  const register = await payment('register_blob'), certify = await payment('certify_blob')
  const blobId = toBase64(new Uint8Array(32).fill(7)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
  const reference = { blobObjectId: id(92), blobId, sha256: cipherSha256, byteLength: String(ciphertext.length) }
  const plan = { deployment: browserPrivateNamedLoadoutDeployment(config), scope, expectedRevision: '0',
    requestId: context.requestId, ciphertext: reference, capture: null, protocolId: config.target.protocolConfigId }
  const data = buildUpdatePrivateNamedLoadoutTx(plan).getData()
  data.inputs = data.inputs.map(input => input.UnresolvedObject
    ? Inputs.SharedObjectRef({ objectId: input.UnresolvedObject.objectId, initialSharedVersion: '1', mutable: true }) : input)
  const head = { ...await packet(Transaction.from(JSON.stringify(data))), phase: 'PREPARED' as const }
  const record: PrivateLoadoutRecovery = { schema: 'soulidity.private-loadout-recovery.v1', sequence: 3, status: 'ACTIVE',
    paymentStarted: true, config, uploadConfig, context, capture: null, ciphertext, cipherSha256,
    storage: { reference, storageTxDigest: register.digest, certifyTxDigest: certify.digest,
      recoveryKey: privateLoadoutWalrusKey({ context }), quoteId: 'test-quote' }, transaction: { plan, packet: head } }
  const walrus: WalrusSingleRecord = { schema: 'soulidity.walrus-single.v1',
    intent: { network: 'mainnet', owner, recipient: owner, operationScope: privateLoadoutStorageScope(record), attachmentScope: null,
      contentHash: cipherSha256, payloadHash: cipherSha256, payloadByteLength: ciphertext.length,
      storageEpochs: uploadConfig.storageEpochs, relayUrl: uploadConfig.relayUrl },
    encoding: { blobId, rootHash: 'test-root', unencodedSize: ciphertext.length, nonce: null },
    uploaded: { blobId, blobObjectId: reference.blobObjectId, certificate: 'test-certificate' },
    approved: { relayTip: '1', storageCost: '3', writeCost: '2', gasBudget: '1000000', quoteId: 'test-quote' },
    register, certify, acknowledged: false }
  const recovery = encodePrivateLoadoutRecovery(record, walrus)
  const sign = vi.fn(async (message: Uint8Array) => (await signer.signPersonalMessage(message)).signature)
  const verify = vi.fn(async (message: Uint8Array, signature: string, address: string) => {
    await verifyPersonalMessageSignature(message, signature, { address })
  })
  return { record, head, scope, originalPackageId, recovery, walrus, sign, verify }
}

it('round-trips the exact v1 recovery using a domain-separated owner authorization', async () => {
  const f = await fixture(), encoded = await createPrivateLoadoutHandoff(f)
  expect(await readPrivateLoadoutHandoff({ ...f, encoded })).toMatchObject({
    recovery: f.recovery, walrus: f.walrus, record: { transaction: { packet: f.head } },
  })
  expect(f.sign).toHaveBeenCalledOnce()
  const message = new TextDecoder().decode(f.sign.mock.calls[0][0])
  const [title, , metadata] = message.split('\n')
  expect(title).toBe('Soulidity source device handoff')
  expect(JSON.parse(metadata)).toEqual({ schema: 'soulidity.private-loadout-source-handoff.v1', network: 'sui:mainnet',
    scope: f.scope, originalPackageId, requestId: f.record.context.requestId, headDigest: f.head.digest,
    recoverySha256: hash(f.recovery) })
  const { signature } = JSON.parse(encoded)
  expect(f.verify).toHaveBeenLastCalledWith(f.sign.mock.calls[0][0], signature, f.scope.owner)
  await expect(verifyTransactionSignature(fromBase64(f.head.bytes), signature, { address: f.scope.owner })).rejects.toThrow()
})

it('rejects an otherwise valid changed recovery and a different owner signature', async () => {
  const f = await fixture(), encoded = await createPrivateLoadoutHandoff(f), envelope = JSON.parse(encoded)
  const changed = encodePrivateLoadoutRecovery({ ...f.record, sequence: f.record.sequence + 1 }, f.walrus)
  await expect(readPrivateLoadoutHandoff({ ...f, encoded: JSON.stringify({ ...envelope, recovery: changed }) })).rejects.toThrow()
  const other = Ed25519Keypair.fromSecretKey(new Uint8Array(32).fill(23))
  await expect(createPrivateLoadoutHandoff({ ...f, sign: async bytes => (await other.signPersonalMessage(bytes)).signature }))
    .rejects.toThrow()
  await expect(readPrivateLoadoutHandoff({ ...f, encoded, scope: { ...f.scope, owner: other.toSuiAddress() } }))
    .rejects.toThrow('RECOVERY_KEY_MISMATCH')
})

it('keeps the two envelope formats separate and requires canonical input', async () => {
  const f = await fixture(), encoded = await createPrivateLoadoutHandoff(f)
  await expect(readPrivateLoadoutHandoff({ ...f, encoded: f.recovery })).rejects.toThrow('HANDOFF_INVALID')
  await expect(readPrivateLoadoutHandoff({ ...f, encoded: encoded + '\n' })).rejects.toThrow('HANDOFF_NONCANONICAL')
  await expect(readPrivateLoadoutHandoff({ ...f, encoded: encoded.slice(0, -1) + ',"extra":true}' }))
    .rejects.toThrow('HANDOFF_NONCANONICAL')
  f.sign.mockClear()
  await expect(createPrivateLoadoutHandoff({ ...f, recovery: f.recovery + '\n' })).rejects.toThrow('HANDOFF_NONCANONICAL_RECOVERY')
  await expect(createPrivateLoadoutHandoff({ ...f, originalPackageId: id(99) })).rejects.toThrow('HANDOFF_ORIGINAL_REQUIRED')
  expect(f.sign).not.toHaveBeenCalled()
})

it('rejects an unpaid, packetless, archived, unknown, or already signed record before wallet authorization', async () => {
  const f = await fixture(), transaction = f.record.transaction!
  const invalid = [
    encodePrivateLoadoutRecovery({ ...f.record, transaction: null, storage: null, paymentStarted: false }, null),
    encodePrivateLoadoutRecovery({ ...f.record, transaction: null }, f.walrus),
    encodePrivateLoadoutRecovery({ ...f.record, status: 'ARCHIVED' }, f.walrus),
    encodePrivateLoadoutRecovery({ ...f.record, transaction: { ...transaction, packet: { ...f.head, phase: 'SIGNING' } } }, f.walrus),
    encodePrivateLoadoutRecovery({ ...f.record, transaction: { ...transaction,
      packet: { ...f.head, phase: 'SIGNED', signature: 'AQ==' } } }, f.walrus),
  ]
  for (const recovery of invalid) {
    await expect(createPrivateLoadoutHandoff({ ...f, recovery })).rejects.toThrow('HANDOFF_PREPARED_PAID_REQUIRED')
  }
  expect(f.sign).not.toHaveBeenCalled()
})

it('verifies the original message even if the signing adapter mutates its copy', async () => {
  const f = await fixture()
  await expect(createPrivateLoadoutHandoff({ ...f, sign: async message => {
    message[0] ^= 1
    return (await signer.signPersonalMessage(message)).signature
  } })).rejects.toThrow()
})
