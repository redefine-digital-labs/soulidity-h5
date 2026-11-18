import Link from 'next/link'
import { PageContainer } from '@/components/layout/page-container'
import { SectionHeader } from '@/components/layout/section-header'
import { buttonStyles } from '@/components/ui/button'

export default function CollectionWrapPage() {
  return <PageContainer size="request">
    <SectionHeader heading="h1" label="Wrap + Link" title="Collection wrapping is unavailable"
      subtitle="You can create a native Collection or add a Soul layer to an NFT held by your wallet." />
    <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-card p-4 sm:p-6">
      <Link href="/collections/create" className={buttonStyles({ variant: 'primary' })}>Create Collection</Link>
      <Link href="/wrap-link/personal" className={buttonStyles({ variant: 'outline' })}>Personal Join</Link>
    </div>
  </PageContainer>
}
