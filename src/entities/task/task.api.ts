import { supabase } from '@/utils/supabase'
import type { ITask } from './task.types'

const getTasks = async (): Promise<ITask[]> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('date', { ascending: true })

  if (error) {
    throw error
  }
  return data
}

const addTask = async (name: ITask['name'], column: ITask['column']): Promise<ITask> => {
  const { data, error } = await supabase.from('tasks').insert({ name, column }).select('*').single()

  if (error) {
    throw error
  }

  return data
}

const deleteTask = async (id: ITask['id']): Promise<void> => {
  const { error } = await supabase.from('tasks').delete().eq('id', id)

  if (error) {
    throw error
  }
}

const moveTask = async (
  id: ITask['id'],
  from: ITask['column'],
  to: ITask['lastColumnBeforeCompleted']
): Promise<ITask> => {
  const patch = {
    column: to,
    lastColumnBeforeCompleted: to === 'completed' ? from : null
  }
  const { data, error } = await supabase
    .from('tasks')
    .update(patch)
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw error
  }

  return data
}

const changeTaskPriority = async (id: number, priority: ITask['priority']): Promise<ITask> => {
  const { data, error } = await supabase
    .from('tasks')
    .update({ priority })
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw error
  }

  return data
}

export { addTask, changeTaskPriority, deleteTask, getTasks, moveTask }
