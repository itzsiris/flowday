import parseDate from '@/utils/parseDate'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

interface Props {
  paramName: string
}

const useDateUrlParam = ({ paramName }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawValue = searchParams.get(paramName)
  const [prevDateValue, setPrevDateValue] = useState<string | null>(rawValue)
  const dateValue = parseDate(rawValue)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(dateValue)
  const isInvalid = rawValue !== null && dateValue === undefined

  if (rawValue !== prevDateValue) {
    setPrevDateValue(rawValue)
    setSelectedDate(dateValue)
  }

  useEffect(() => {
    if (isInvalid) {
      setSearchParams(
        prev => {
          prev.delete(paramName)
          return new URLSearchParams(prev)
        },
        { replace: true }
      )
    }
  }, [isInvalid, setSearchParams, paramName])

  return [selectedDate, setSelectedDate] as const
}

export default useDateUrlParam
