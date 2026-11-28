import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { changeTaskPriority } from '../task.api'
import type { ITask } from '../task.types'

const useChangeTaskPriority = () => {
  const queryClient = useQueryClient()

  const handleChangeTaskPriority = useMutation({
    mutationFn: ({ id, priority }: { id: ITask['id']; priority: ITask['priority'] }) =>
      changeTaskPriority(id, priority),
    onMutate: async ({ id, priority }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] })
      const previous = queryClient.getQueryData<ITask[]>(['tasks'])
      queryClient.setQueryData<ITask[]>(['tasks'], old =>
        old?.map(task => (task.id === id ? { ...task, priority } : task))
      )
      return { previous }
    },
    onError: (error, _, context) => {
      queryClient.setQueryData(['tasks'], context?.previous)
      toast.error(error instanceof Error ? error.message : 'Failed to change priority')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })

  return { handleChangeTaskPriority }
}

export default useChangeTaskPriority
