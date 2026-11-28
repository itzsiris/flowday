import { baseMotionSettings } from '@/constants/motion.settings'
import { formatDate } from '@/utils/formatDate'
import { DayPicker, getDefaultClassNames } from '@daypicker/react'
import '@daypicker/react/style.css'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import MotionButton from './MotionButton'

interface Props {
  id: string
  title: string
  selected?: Date
  setSelected: (date: Date | undefined) => void
}

const DatePicker = ({ id, title, selected, setSelected }: Props) => {
  console.log('DatePicker selected:', {
    value: selected,
    type: typeof selected,
    isDate: selected instanceof Date,
    time: selected instanceof Date ? selected.getTime() : null
  })
  const [isOpen, setIsOpen] = useState(false)
  const defaultClassNames = getDefaultClassNames()

  return (
    <motion.div
      transition={{ duration: 0.2 }}
      layout='position'
      className='flex flex-col gap-2 relative'
    >
      <label htmlFor={id}>{title}</label>

      <MotionButton
        type='button'
        layout
        transition={{ duration: 0.2 }}
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        id={id}
        className={`bg-surface border-border text-foreground hover:bg-surface hover:border-accent justify-center relative overflow-hidden whitespace-nowrap ${isOpen ? 'border-accent' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <AnimatePresence mode='popLayout' initial={false}>
          <motion.span
            key={selected?.toDateString()}
            layout='position'
            className='inline-block'
            {...baseMotionSettings}
          >
            {selected ? formatDate(selected) : 'Select a date'}
          </motion.span>
        </AnimatePresence>
      </MotionButton>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            className='absolute z-10 top-full'
          >
            <DayPicker
              animate
              mode='single'
              selected={selected}
              onSelect={setSelected}
              footer={selected ? `Selected: ${selected.toLocaleDateString()}` : 'Pick a day.'}
              classNames={{
                root: `${defaultClassNames.root} bg-surface border-2 border-border p-5 flex flex-col gap-2 rounded-md`,
                selected: `bg-accent text-background font-medium rounded-md transition-colors duration-200`,
                today: `bg-foreground text-background font-medium rounded-md transition-colors duration-200`,
                chevron: `fill-accent hover:!fill-foreground transition-colors duration-200`
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default DatePicker
