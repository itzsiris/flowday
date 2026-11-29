import { Button } from '@/components/ui'
import { AnimatePresence } from 'framer-motion' // или 'motion/react'
import { useState } from 'react'
import KanbanFilters from './KanbanFilters'
import KanbanSorting from './KanbanSorting'

const KanbanSwitcher = () => {
  const [currentView, setCurrentView] = useState<'filters' | 'sorting'>('filters')

  return (
    <div className='flex flex-col gap-5'>
      <div className='flex gap-2 max-w-fit'>
        <Button
          type='button'
          variant={currentView === 'filters' ? 'default' : 'inactive'}
          className='justify-center'
          onClick={() => setCurrentView('filters')}
        >
          Filters
        </Button>
        <Button
          type='button'
          variant={currentView === 'sorting' ? 'default' : 'inactive'}
          className='justify-center'
          onClick={() => setCurrentView('sorting')}
        >
          Sorting
        </Button>
      </div>

      {/* AnimatePresence должен быть снаружи */}
      <AnimatePresence initial={false} mode='wait'>
        {currentView === 'filters' ? (
          <KanbanFilters key='filters' />
        ) : (
          <KanbanSorting key='sorting' />
        )}
      </AnimatePresence>
    </div>
  )
}

export default KanbanSwitcher
