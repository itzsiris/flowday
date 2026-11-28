import { useState } from 'react'
import { useForm, type SubmitErrorHandler, type SubmitHandler } from 'react-hook-form'
import { toast } from 'sonner'
import { handleSignIn, handleSignUp } from '../auth.api'
import type { IForm } from '../auth.types'

const useAuthForm = () => {
  const [currentTab, setCurrentTab] = useState<'signin' | 'signup'>('signin')

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<IForm>({
    mode: 'onTouched'
  })

  const onInvalid: SubmitErrorHandler<IForm> = validationErrors => {
    const firstError = Object.values(validationErrors)[0]?.message
    if (firstError) {
      toast.error(firstError)
    }
  }

  const handleTabChange = (tab: 'signin' | 'signup') => {
    setCurrentTab(tab)
    reset()
  }

  const submitForm: SubmitHandler<IForm> = async data => {
    try {
      if (currentTab === 'signin') {
        await handleSignIn(data)
        toast.success('Signed in successfully')
      } else {
        await handleSignUp(data)
        toast.success('Signed up successfully')
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
        setError('email', { type: 'server' })
        setError('password', { type: 'server', message: error.message }, { shouldFocus: true })
      }
    }
  }

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    currentTab,
    handleTabChange,
    submitForm,
    onInvalid
  }
}

export default useAuthForm
