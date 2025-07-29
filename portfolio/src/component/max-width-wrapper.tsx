import { cn } from '../lib/utils'

const MaxWidthWrapper = ({
  // isLarge,
  children,
  className,
}: {
  // isLarge?: boolean
  children: React.ReactNode
  className?: string
}) => {
  return (
    <div
      className={cn(
        'max-w-7xl mx-auto px-4 sm:px-6 lg:px-44',
        // isLarge && 'max-w-[90rem]',
        className
      )}
    >
      {children}
    </div>
  )
}

export { MaxWidthWrapper }
