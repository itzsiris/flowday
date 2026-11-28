import { useQuery } from '@tanstack/react-query'
import { getTasks } from '../task.api'

const useTasks = () => {
  const {
    data: tasks = [],
    error,
    isLoading
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks
  })

  return {
    tasks,
    error,
    isLoading
  }
}

export default useTasks
