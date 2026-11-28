import { cn } from '@/utils/cn'
import { ListTodo } from 'lucide-react'

const Logo = ({ size = 36, className }: { size?: number; className?: string }) => {
  return (
    <div className='flex gap-2 items-center justify-center'>
      <ListTodo
        size={size}
        color='var(--color-foreground)'
        className='bg-linear-to-tr from-accent to-accent-secondary rounded-md p-2'
      />
      <span className={cn('text-2xl text-foreground', className)}>Flowday</span>
    </div>
  )
}

export default Logo
