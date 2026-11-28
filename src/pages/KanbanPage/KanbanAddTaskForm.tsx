import { Button, Input } from '@/components/ui'
import { motionSettings } from '@/constants/motion.settings'
import { type ITask, useAddTask } from '@/entities/task'

import { motion } from 'motion/react'

const KanbanAddTaskForm = ({ column }: { column: ITask['column'] }) => {
  const { register, handleSubmit, errors, onSubmit, onInvalid, isLoading } = useAddTask(column)

  return (
    <div className='opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300'>
      <motion.form
        layout='position'
        {...motionSettings}
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className='flex items-center gap-2 justify-between'
      >
        <Input
          placeholder='Name'
          {...register('name', {
            required: 'Name field is required',
            minLength: {
              value: 2,
              message: 'Name must be at least 2 characters long'
            }
          })}
          className={errors.name ? 'border-red-500/30' : ''}
        />
        <Button
          type='submit'
          disabled={isLoading}
          variant='default'
          className='justify-center w-fit'
        >
          Add
        </Button>
      </motion.form>
    </div>
  )
}

export default KanbanAddTaskForm
