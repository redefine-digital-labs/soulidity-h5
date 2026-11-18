import type { ReactNode } from 'react'
import Link from 'next/link'
import { FlowBar } from '@/components/nav/flow-bar'
import { PageContainer } from '@/components/layout/page-container'

const createSteps = [{ label: 'Basic Info' }, { label: 'Living Content' }, { label: 'Preview & Confirm' },
  { label: 'Pay Fee' }, { label: 'Result' }]

export function CreationRequestFrame({ result, backHref, backLabel, caption, title, steps = createSteps, children }: {
  result?: boolean; backHref: string; backLabel: string; caption: ReactNode; title?: string; steps?: { label: string }[]; children: ReactNode
}) {
  return <div className="relative z-10 border-t border-border">
    <FlowBar steps={steps} currentStep={steps.length - (result ? 1 : 2)} className="bg-[var(--ui-surface-muted)]" />
    <PageContainer size="request" className="space-y-5">
      <Link href={backHref} className="inline-flex text-sm font-semibold text-action-label hover:underline">← {backLabel}</Link>
      <header>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ui-brand-text)]">Creation request</p>
        <h1 className="text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-tight">
          {title ?? (result ? 'Create Soul · Success' : 'Create Soul')}
        </h1>
        <p className="mt-1 break-words text-sm text-muted">{caption}</p>
      </header>
      <section aria-label={result ? 'Creation receipt' : 'Creation confirmations'}
        className="space-y-3.5 rounded-xl border border-border bg-card p-4 sm:p-6">
        {children}
      </section>
    </PageContainer>
  </div>
}

export function CreationRequestRows({ rows }: { rows: ReadonlyArray<readonly [string, ReactNode]> }) {
  return <dl className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface-muted">
    {rows.map(([name, value]) => <div key={name} className="grid grid-cols-[minmax(95px,0.75fr)_minmax(0,1.4fr)] gap-2.5 px-2.5 py-2">
      <dt className="text-xs text-muted">{name}</dt>
      <dd className="min-w-0 break-words text-[13px] font-semibold">{value}</dd>
    </div>)}
  </dl>
}

export function CreationDisclosure({ title, children, panel }: { title: string; children: ReactNode; panel?: boolean }) {
  return <details className={panel ? 'rounded-lg border border-border bg-surface-muted px-3 py-2.5' : 'py-1.5'}>
    <summary className="cursor-pointer text-sm font-semibold">{title}</summary>
    <div className="mt-3 space-y-3">{children}</div>
  </details>
}
