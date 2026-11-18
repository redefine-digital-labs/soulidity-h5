'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useImportSoul } from '@/components/providers/import-soul-provider'
import { useImport } from '@/lib/hooks/use-import'
import { Button, buttonStyles } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { CreationDisclosure, CreationRequestFrame, CreationRequestRows } from '@/app/create/_request-ui'

const steps = [
  { label: 'Choose Source' },
  { label: 'Upload File' },
  { label: 'Map Fields' },
  { label: 'Preview & Confirm' },
  { label: 'Pay Gas' },
  { label: 'On-chain' },
]

export default function ImportSuccessPage() {
  const router = useRouter()
  const ctx = useImportSoul()
  const completion = useImport(async () => false)

  useEffect(() => {
    if (ctx.isHydrated && !ctx.importResult) {
      router.replace('/import')
    }
  }, [ctx.isHydrated, ctx.importResult, router])

  if (!ctx.importResult) return null

  const { txDigest, soulOnChainId, originRef } = ctx.importResult

  const soulHref = '/souls/' + encodeURIComponent(soulOnChainId)
  const mySoulsHref = '/my-souls?' + new URLSearchParams({ soul: soulOnChainId })
  return <CreationRequestFrame result title="Import Soul · Success" steps={steps}
    backHref="/import" backLabel="Return to original page" caption="Sui Mainnet">
    <Tag color="success">Confirmed</Tag>
    <CreationRequestRows rows={[
      ['Soul ID', <code className="break-all text-xs">{soulOnChainId}</code>],
      ['Source', ctx.rawFile?.name ?? 'External file'],
    ]} />
    <div className="flex flex-wrap gap-2">
      <Link href={soulHref} className={buttonStyles({ variant: 'primary' })}>View Soul</Link>
      <Link href={mySoulsHref} className={buttonStyles({ variant: 'outline' })}>Manage in My Souls</Link>
    </div>
    <CreationDisclosure title="Review phases and receipts">
      <CreationRequestRows rows={[
        ['Walrus storage', 'Confirmed'],
        ['Soul mint', 'Confirmed'],
        ['Mint transaction digest', <code className="break-all text-xs">{txDigest}</code>],
        ['Origin reference', <code className="break-all text-xs">{originRef}</code>],
      ]} />
    </CreationDisclosure>
    <CreationDisclosure title="Completion and recovery" panel>
      <Button variant="outline" disabled={completion.loadingRecovery || completion.status === 'building' || !completion.suiWallet}
        onClick={async () => {
          if (await completion.startAnother(txDigest, ctx.importResult!.authoringCompletionKey)) {
            ctx.reset(); router.replace('/import')
          }
        }}>
        {completion.status === 'building' ? 'Retaining completion proof…' : 'Import Another Soul'}
      </Button>
      {completion.error && <p role="alert" className="text-sm text-danger">{completion.error}</p>}
    </CreationDisclosure>
  </CreationRequestFrame>
}
