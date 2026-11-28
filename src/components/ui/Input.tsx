import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

type Props = ComponentProps<'input'> & {
  variant?: 'default' | 'secondary'
}

const BASE_CLASSES =
  'border rounded-md px-2 py-1 duration-200 min-w-0 flex-1 text-foreground placeholder:text-muted outline-none focus:border-primary transition-colors border-border'
const DEFAULT_CLASSES = `${BASE_CLASSES} bg-transparent`
const SECONDARY_CLASSES = `${BASE_CLASSES} bg-surface`

const Input = ({ className, type = 'text', variant = 'default', ...props }: Props) => {
  return (
    <input
      type={type}
      className={cn(variant === 'default' ? DEFAULT_CLASSES : SECONDARY_CLASSES, className)}
      {...props}
    />
  )
}

export default Input
