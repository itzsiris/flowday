import MotionButton from '@/components/ui/MotionButton'
import { baseMotionSettings } from '@/constants/motion.settings'
import camelCaseToTitleCase from '@/utils/camelCaseToTitleCase'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

interface Props<T> {
  selected: T
  setSelected: (value: T) => void
  columns: readonly T[]
  title: string
  id: string
}

const Select = <T extends string>({ selected, setSelected, columns, title, id }: Props<T>) => {
  const [isOpen, setIsOpen] = useState(false)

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
        className={`bg-background/20 backdrop-blur-sm border-white/10 text-foreground hover:bg-surface hover:border-accent justify-center relative overflow-hidden whitespace-nowrap ${isOpen ? 'border-accent' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <AnimatePresence mode='popLayout' initial={false}>
          <motion.span
            key={selected}
            layout='position'
            className='inline-block'
            {...baseMotionSettings}
          >
            {camelCaseToTitleCase(selected)}
          </motion.span>
        </AnimatePresence>
      </MotionButton>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            aria-labelledby={id}
            role='listbox'
            className='absolute bg-background/20 backdrop-blur-sm border border-white/10 p-5 flex flex-col gap-2 rounded-md z-10 top-full mt-1'
          >
            {columns.map(column => (
              <li
                onClick={() => {
                  setSelected(column)
                  setIsOpen(false)
                }}
                key={column}
                role='option'
                className={`cursor-pointer transition-opacity duration-200 hover:opacity-70 whitespace-nowrap ${column === selected ? 'opacity-70' : ''}`}
              >
                {camelCaseToTitleCase(column)}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Select
