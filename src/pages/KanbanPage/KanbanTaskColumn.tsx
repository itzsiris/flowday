import { motionSettings } from '@/constants/motion.settings'
import { type ITask } from '@/entities/task'
import camelCaseToTitleCase from '@/utils/camelCaseToTitleCase'
import { useDroppable } from '@dnd-kit/react'
import { AnimatePresence, motion } from 'motion/react'
import AddTaskForm from './KanbanAddTaskForm'
import KanbanTaskCard from './KanbanTaskCard'

interface Props {
  tasks: ITask[]
  column: ITask['column']
}

const KanbanTaskColumn = ({ tasks, column }: Props) => {
  const filteredTasks = tasks.filter(task => task.column === column)
  const title = camelCaseToTitleCase(column)

  const { ref, isDropTarget } = useDroppable({ id: column })

  return (
    <div
      ref={ref}
      className={`flex flex-col w-72 shrink-0 group border-2 transition-colors duration-200 rounded-md p-4 ${isDropTarget ? ' border-accent' : 'border-transparent'}`}
    >
      <h2 className='text-2xl mb-5 text-center font-bold'>{title}</h2>
      <div className='flex flex-col'>
        <AnimatePresence mode='popLayout' initial={false}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <div key={task.id} className='mb-5'>
                <KanbanTaskCard
                  id={task.id}
                  name={task.name}
                  date={task.date}
                  priority={task.priority}
                  column={task.column}
                  lastColumnBeforeCompleted={task.lastColumnBeforeCompleted}
                />
              </div>
            ))
          ) : (
            <motion.p {...motionSettings} className='text-muted text-center mb-5'>
              No tasks
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      {column !== 'completed' ? <AddTaskForm column={column} /> : null}
    </div>
  )
}

export default KanbanTaskColumn
