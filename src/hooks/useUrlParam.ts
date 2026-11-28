import isOneOf from '@/utils/isOneOf'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

interface Props<T> {
  paramName: string
  allowedValues: readonly T[]
  defaultValue: T
}

const useUrlParam = <T extends string>({ paramName, allowedValues, defaultValue }: Props<T>) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawValue = searchParams.get(paramName)

  const urlValue: T = isOneOf(allowedValues, rawValue) ? rawValue : defaultValue
  const [value, setValue] = useState<T>(urlValue)
  const [prevUrlValue, setPrevUrlValue] = useState<T>(urlValue)

  if (urlValue !== prevUrlValue) {
    setValue(urlValue)
    setPrevUrlValue(urlValue)
  }

  useEffect(() => {
    if (rawValue !== null && !isOneOf(allowedValues, rawValue)) {
      setSearchParams(
        prev => {
          prev.delete(paramName)
          return new URLSearchParams(prev)
        },
        { replace: true }
      )
    }
  }, [rawValue, setSearchParams, allowedValues, paramName])

  return [value, setValue]
}

export default useUrlParam
