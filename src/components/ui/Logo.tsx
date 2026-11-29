import { cn } from '@/utils/cn'
import { ListTodo } from 'lucide-react'

const Logo = ({ size = 36, className }: { size?: number; className?: string }) => {
  return (
    <div className='flex gap-2 items-center justify-center'>
      <ListTodo
        size={size}
        strokeWidth={3}
        color='var(--color-foreground)'
        className='bg-linear-to-br from-accent to-accent-secondary rounded-md p-2'
      />
      <span className={cn('text-2xl text-foreground font-bold', className)}>Flowday</span>
    </div>
  )
}

export default Logo
