import { DatePicker, Input, MotionButton, Select } from '@/components/ui'
import { TASK_COLUMNS, TASK_PRIORITIES } from '@/entities/task'
import useDateUrlParam from '@/hooks/useDateUrlParam'
import useUrlParam from '@/hooks/useUrlParam'
import { formatDate } from '@/utils/formatDate'
import { LayoutGroup } from 'motion/react'
import { type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router'

const SELECTED_COLUMNS = ['all', ...TASK_COLUMNS] as const
const SELECTED_PRIORITIES = ['all', ...TASK_PRIORITIES] as const

const KanbanFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedColumn, setSelectedColumn] = useUrlParam({
    paramName: 'column',
    allowedValues: SELECTED_COLUMNS,
    defaultValue: 'all'
  })
  const [selectedPriority, setSelectedPriority] = useUrlParam({
    paramName: 'priority',
    allowedValues: SELECTED_PRIORITIES,
    defaultValue: 'all'
  })
  const [selectedDate, setSelectedDate] = useDateUrlParam({
    paramName: 'date'
  })
  const rawName = searchParams.get('name') ?? ''

  const handleFiltersSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('rawName')?.toString().trim()
    setSearchParams(prev => {
      const url = new URLSearchParams(prev)
      if (name) {
        url.set('name', name)
      } else {
        url.delete('name')
      }
      if (selectedColumn !== 'all') {
        url.set('column', selectedColumn)
      } else {
        url.delete('column')
      }
      if (selectedDate) {
        url.set('date', formatDate(selectedDate))
      } else {
        url.delete('date')
      }
      if (selectedPriority !== 'all') {
        url.set('priority', selectedPriority)
      } else {
        url.delete('priority')
      }
      return url
    })
  }
  return (
    <>
      <h2
        className='text-xl
      '
      >
        Filters
      </h2>

      <form onSubmit={handleFiltersSubmit} className='flex gap-5 items-center'>
        <LayoutGroup>
          <div className='flex flex-col gap-2 '>
            <label htmlFor='name'>Name</label>
            <Input
              type='text'
              placeholder='Search tasks...'
              defaultValue={rawName}
              key={rawName}
              variant='secondary'
              name='rawName'
              id='name'
              className='max-w-fit'
            />
          </div>

          <Select
            selected={selectedColumn}
            setSelected={setSelectedColumn}
            columns={SELECTED_COLUMNS}
            title='Column'
            id='column'
          />
          <Select
            selected={selectedPriority}
            setSelected={setSelectedPriority}
            columns={SELECTED_PRIORITIES}
            title='Priority'
            id='priority'
          />
          <DatePicker
            id='date'
            title='Date'
            selected={selectedDate}
            setSelected={setSelectedDate}
          />

          <MotionButton
            type='submit'
            className='max-w-fit self-end'
            transition={{ duration: 0.2 }}
            layout='position'
          >
            Search
          </MotionButton>
        </LayoutGroup>
      </form>
    </>
  )
}

export default KanbanFilters
