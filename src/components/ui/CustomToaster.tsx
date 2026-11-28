import type { CSSProperties } from 'react'
import { Toaster } from 'sonner'

const CustomToaster = () => {
  return (
    <Toaster
      richColors
      theme='dark'
      style={
        {
          '--success-bg': 'var(--color-priority-low-bg)',
          '--success-text': 'var(--color-priority-low)',
          '--success-border': 'color-mix(in srgb, var(--color-priority-low) 35%, transparent)',

          '--warning-bg': 'var(--color-priority-medium-bg)',
          '--warning-text': 'var(--color-priority-medium)',
          '--warning-border': 'color-mix(in srgb, var(--color-priority-medium) 35%, transparent)',

          '--error-bg': 'var(--color-priority-high-bg)',
          '--error-text': 'var(--color-priority-high)',
          '--error-border': 'color-mix(in srgb, var(--color-priority-high) 35%, transparent)'
        } as CSSProperties
      }
    />
  )
}

export default CustomToaster
