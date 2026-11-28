import { motionSettings } from '@/constants/motion.settings'
import { useChangeTaskPriority, useDeleteTask, useMoveTask, type ITask } from '@/entities/task'
import { formatDate } from '@/utils/formatDate'
import { useDraggable } from '@dnd-kit/react'
import { GripVertical, Trash } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { toast } from 'sonner'

const KanbanTaskCard = ({ id, name, date, priority, column, lastColumnBeforeCompleted }: ITask) => {
  const { handleDeleteTask } = useDeleteTask()
  const { handleChangeTaskPriority } = useChangeTaskPriority()
  const { handleMoveTask } = useMoveTask()
  const formattedDate = formatDate(date)

  const { ref, handleRef, isDragging } = useDraggable({
    id: `${column}-${id}`,
    data: { taskId: id }
  })

  const moveTask = () => {
    const targetColumn = column === 'completed' ? lastColumnBeforeCompleted : 'completed'
    if (!targetColumn) {
      toast.error('Failed to revert the task: the column it was previously in was not found.')
      return
    }

    handleMoveTask.mutate({
      id,
      from: column,
      to: targetColumn
    })
  }

  return (
    <div ref={ref}>
      <motion.div
        layout={!isDragging}
        layoutId={`task-${id}`}
        layoutCrossfade={false}
        {...motionSettings}
        className='flex flex-col gap-2 bg-background/20 backdrop-blur-sm p-5 rounded-md border border-white/10 '
      >
        <div className='flex gap-2 items-center justify-between'>
          <div className='flex gap-2 min-w-0'>
            <label>
              <input
                type='checkbox'
                className='peer sr-only'
                checked={column === 'completed'}
                onChange={moveTask}
              />
              <span
                aria-hidden='true'
                className='w-3 h-3 rounded-md text-foreground/0 peer-checked:bg-foreground peer-checked:text-background p-2.5 flex items-center justify-center border border-foreground select-none cursor-pointer transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent'
              >
                ✓
              </span>
            </label>
            <h3 className='text-base font-bold whitespace-nowrap truncate min-w-0'>{name}</h3>
          </div>
          <button
            ref={handleRef}
            className='cursor-pointer text-muted transition-colors duration-200 hover:text-foreground items-end'
          >
            <GripVertical size={20} />
          </button>
        </div>
        <span>{formattedDate}</span>
        <div className='flex items-center justify-between'>
          <AnimatePresence mode='wait' initial={false}>
            <motion.button
              key={`${priority}-${id}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              onClick={() =>
                handleChangeTaskPriority.mutate({
                  id,
                  priority: priority === 'low' ? 'medium' : priority === 'medium' ? 'high' : 'low'
                })
              }
              className={`px-1 py-0.5 rounded-md cursor-pointer ${
                priority === 'high'
                  ? 'bg-priority-high-bg text-priority-high'
                  : priority === 'medium'
                    ? 'bg-priority-medium-bg text-priority-medium'
                    : 'bg-priority-low-bg text-priority-low'
              }`}
            >
              <span>{priority.charAt(0).toUpperCase() + priority.slice(1)}</span>
            </motion.button>
          </AnimatePresence>
          <button
            onClick={() => handleDeleteTask.mutate(id)}
            className='cursor-pointer text-muted transition-colors duration-200 hover:text-foreground'
          >
            <Trash size={20} />
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default KanbanTaskCard
