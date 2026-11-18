'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, buttonStyles } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { CreationDisclosure, CreationRequestFrame, CreationRequestRows } from '@/app/create/_request-ui'
import { useWrapPublish } from '@/lib/hooks/use-wrap-publish'
import { useWrap, wrapSteps } from '@/components/providers/wrap-provider'

export default function WrapSuccessPage() {
  const router = useRouter()
  const ctx = useWrap()
  const completion = useWrapPublish(async () => false)

  useEffect(() => {
    if (!ctx.publishResult) {
      router.replace('/wrap-link/personal/preview')
    }
  }, [ctx.publishResult, router])

  if (!ctx.publishResult) return null

  const { txDigest, soulOnChainId, provenanceKind, originRef } = ctx.publishResult
  const soulHref = '/souls/' + encodeURIComponent(soulOnChainId)
  const mySoulsHref = '/my-souls?' + new URLSearchParams({ soul: soulOnChainId })
  return <CreationRequestFrame result title="Personal Join · Success" steps={wrapSteps}
    backHref="/wrap-link/personal" backLabel="Return to original page" caption="Sui Mainnet">
    <Tag color="success">Confirmed</Tag>
    <CreationRequestRows rows={[
      ['Soul ID', <code className="break-all text-xs">{soulOnChainId}</code>],
      ['Original NFT', ctx.selectedNft?.name ?? <code className="break-all text-xs">{originRef}</code>],
    ]} />
    <div className="flex flex-wrap gap-2">
      <Link href={soulHref} className={buttonStyles({ variant: 'primary' })}>View Soul</Link>
      <Link href={mySoulsHref} className={buttonStyles({ variant: 'outline' })}>Manage in My Souls</Link>
    </div>
    <CreationDisclosure title="Review phases and receipts">
      <CreationRequestRows rows={[
        ['Wrap type', provenanceKind],
        ['Origin reference', <code className="break-all text-xs">{originRef}</code>],
        ['Mint transaction digest', <code className="break-all text-xs">{txDigest}</code>],
      ]} />
    </CreationDisclosure>
    <CreationDisclosure title="Completion and recovery" panel>
      <Button variant="outline" disabled={completion.loadingRecovery || completion.status === 'building' || completion.status === 'syncing'}
        onClick={async () => {
          if (await completion.startAnother(txDigest, ctx.publishResult?.authoringCompletionKey)) {
            ctx.reset(); router.push('/wrap-link/personal')
          }
        }}>Wrap Another NFT</Button>
      {completion.error && <p role="alert" className="text-sm text-danger">{completion.error}</p>}
    </CreationDisclosure>
  </CreationRequestFrame>
}
