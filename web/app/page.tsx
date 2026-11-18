import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonStyles } from '@/components/ui/button'
import { PageContainer } from '@/components/layout/page-container'

const landingTitle = 'Soulidity — On-chain Soul Ownership'
const landingDescription =
  'On-chain ownership infrastructure for digital entities — original characters, AI agents, and everything in between. Mint, grant, and trade Souls on Sui.'

export const metadata: Metadata = {
  title: { absolute: landingTitle },
  description: landingDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: landingTitle,
    description: landingDescription,
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: landingTitle,
    description: landingDescription,
  },
}

const paths = [
  { title: 'Create Soul', description: 'Build a Soul from artwork, a persona, and founding memory.', href: '/create', icon: '✦' },
  { title: 'Import Soul', description: 'Map an existing character file and add Living Content.', href: '/import', icon: '▤' },
  { title: 'Personal Join', description: 'Add a Soul layer to an NFT held by your wallet.', href: '/wrap-link/personal', icon: '◇' },
  { title: 'Create Collection', description: 'Create a Collection and issue Souls as members.', href: '/collections/create', icon: '▦' },
  { title: 'Animacraft', description: 'Discover Maker, Player, and Soulidity integration.', href: '/integrations/animacraft', icon: '✧' },
  { title: 'My Souls', description: 'Find and manage your Souls, collections, and equipment.', href: '/my-souls', icon: '▣' },
]

const related = [
  { title: 'Community', href: '/community', icon: '◉' },
  { title: 'Documentation', href: '/resources', icon: '▥' },
]

export default function LandingPage() {
  return (
    <PageContainer size="portfolio" className="space-y-5">
      <section className="grid justify-items-center gap-4 pb-7 pt-[clamp(22px,5vw,70px)] text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-action-label">
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" /> The Living Asset Protocol
        </p>
        <h1 className="text-[clamp(54px,10vw,103px)] font-extrabold leading-[0.94] tracking-[-0.07em]">
          Redefine<br />
          <span className="bg-[linear-gradient(90deg,var(--purple),var(--teal))] bg-clip-text text-transparent">the Soul</span>
        </h1>
        <p className="max-w-[480px] text-base text-muted">
          Give your character a persistent identity, living content, and an appearance that can evolve with you.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <Link href="/market" className={buttonStyles({ variant: 'landing', size: 'lg' })}>
            Browse the Market <span aria-hidden="true">→</span>
          </Link>
          <Link href="/create" className={buttonStyles({ variant: 'outline', size: 'lg' })}>Create a Soul</Link>
        </div>
      </section>

      <section aria-label="Soulidity journeys" className="grid grid-cols-2 gap-2 border-t border-border pt-4 sm:gap-3 sm:pt-5">
        {paths.map(({ title, description, href, icon }) => (
          <Link key={href} href={href} className="card card-hover flex min-w-0 flex-col items-start gap-2 p-3 sm:p-5">
            <span className="text-xl leading-none text-action-label" aria-hidden="true">{icon}</span>
            <h2 className="text-sm font-bold sm:text-base">{title}</h2>
            <p className="text-xs leading-relaxed text-muted sm:text-sm">{description}</p>
          </Link>
        ))}
      </section>

      <nav aria-label="Related pages" className="flex flex-wrap gap-3">
        {related.map(({ title, href, icon }) => (
          <Link key={href} href={href} className={buttonStyles({ variant: 'outline' })}>
            <span aria-hidden="true">{icon}</span> {title} <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
    </PageContainer>
  )
}
