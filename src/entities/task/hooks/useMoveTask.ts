import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { moveTask } from '../task.api'
import { type ITask, type TTaskColumn } from '../task.types'

const useMoveTask = () => {
  const queryClient = useQueryClient()

  const handleMoveTask = useMutation({
    mutationFn: async ({
      id,
      from,
      to
    }: {
      id: ITask['id']
      from: ITask['column']
      to: TTaskColumn
    }) => {
      await moveTask(id, from, to)
    },
    onMutate: async ({ id, from, to }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] })
      const previous = queryClient.getQueryData<ITask[]>(['tasks'])
      queryClient.setQueryData<ITask[]>(['tasks'], old =>
        old?.map(task =>
          task.id === id
            ? {
                ...task,
                column: to,
                lastColumnBeforeCompleted: to === 'completed' ? from : null
              }
            : task
        )
      )
      return { previous }
    },
    onError(error, _, context) {
      queryClient.setQueryData<ITask[]>(['tasks'], context?.previous)
      toast.error(error instanceof Error ? error.message : 'Failed to move task')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })

  return { handleMoveTask }
}

export default useMoveTask
