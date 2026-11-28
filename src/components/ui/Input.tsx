import { cn } from '@/utils/cn'
import type { ComponentProps } from 'react'

const Input = ({ className, type = 'text', ...props }: ComponentProps<'input'>) => {
  return (
    <input
      type={type}
      className={cn(
        `border rounded-md px-2 py-1 duration-200 min-w-0 flex-1 text-foreground placeholder:text-muted outline-none focus:border-accent transition-colors border-white/10 bg-background/20 backdrop-blur-sm`,
        className
      )}
      {...props}
    />
  )
}

export default Input
