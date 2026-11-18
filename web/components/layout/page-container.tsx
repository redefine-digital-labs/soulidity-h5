import { cn } from '@/lib/utils/cn'

type PageContainerSize = 'default' | 'sm' | 'md' | 'request' | 'portfolio'

interface PageContainerProps {
  size?: PageContainerSize
  className?: string
  children: React.ReactNode
}

const standardGutters = 'w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8'
const h5Gutters = 'w-[calc(100%-1.75rem)] pb-10 pt-5 sm:w-[calc(100%-3.5rem)] sm:pb-14 sm:pt-8'
const layouts: Record<PageContainerSize, string> = {
  default: standardGutters + ' max-w-[1100px]',
  sm: standardGutters + ' max-w-[540px]',
  md: standardGutters + ' max-w-[720px]',
  request: h5Gutters + ' max-w-[780px]',
  portfolio: h5Gutters + ' max-w-[1180px]',
}

export function PageContainer({ size = 'default', className, children }: PageContainerProps) {
  return (
    <div className={cn('relative z-10 mx-auto', layouts[size], className)}>
      {children}
    </div>
  )
}
