import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, type SubmitErrorHandler, type SubmitHandler } from 'react-hook-form'
import { toast } from 'sonner'
import { addTask } from '../task.api'
import type { ITask } from '../task.types'

interface IAddTaskForm {
  name: string
}

const useAddTask = (column: ITask['column']) => {
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<IAddTaskForm>({
    mode: 'onSubmit'
  })

  const submitAddTask = useMutation({
    mutationFn: (name: string) => addTask(name, column),
    onSuccess: async () => {
      toast.success('Task added successfully')
      reset()
      await queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
    onError: error => {
      toast.error(error instanceof Error ? error.message : 'Failed to add task')
    }
  })

  const onSubmit: SubmitHandler<IAddTaskForm> = data => {
    submitAddTask.mutate(data.name)
  }

  const onInvalid: SubmitErrorHandler<IAddTaskForm> = validationErrors => {
    const firstError = Object.values(validationErrors)[0]?.message
    if (firstError) {
      toast.error(firstError)
    }
  }

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    onInvalid,
    isLoading: submitAddTask.isPending
  }
}

export default useAddTask
