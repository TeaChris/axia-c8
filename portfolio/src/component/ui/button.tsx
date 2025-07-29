import { cn } from '../../lib/utils'

interface Props {
  isOutline?: boolean
  className?: string
  label: string
}

const Button = ({ className, isOutline, label }: Props) => {
  return (
    <button
      className={cn(
        'w-[195px] h-16 rounded-[50px] cursor-pointer text-black text-[21px] font-semibold bg-neutral-300 hover:border-2 hover:border-neutral-300 transition-colors duration-300 hover:bg-transparent hover:text-white',
        isOutline &&
          'bg-transparent border-2 border-neutral-300 text-white hover:bg-neutral-300 hover:text-black',
        className
      )}
    >
      {label}
    </button>
  )
}

export { Button }
