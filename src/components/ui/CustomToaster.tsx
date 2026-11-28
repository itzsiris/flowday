import { Toaster } from 'sonner'

const CustomToaster = () => {
  return (
    <Toaster
      richColors
      theme='dark'
      style={
        {
          '--success-bg': 'var(--color-priority-low-bg)',
          '--success-text': 'var(--color-priority-low-text)',
          '--success-border': 'var(--color-priority-low)',
          '--warning-bg': 'var(--color-priority-medium-bg)',
          '--warning-text': 'var(--color-priority-medium-text)',
          '--warning-border': 'var(--color-priority-medium)',
          '--error-bg': 'var(--color-priority-high-bg)',
          '--error-text': 'var(--color-priority-high-text)',
          '--error-border': 'var(--color-priority-high)'
        } as React.CSSProperties
      }
    />
  )
}

export default CustomToaster
