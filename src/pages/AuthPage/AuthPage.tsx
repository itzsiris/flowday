import { Button, CustomToaster, Input, Logo } from '@/components/ui'
import { motionSettings } from '@/constants/motion.settings'
import { authValidation, useAuthForm } from '@/entities/auth'
import { AnimatePresence, motion } from 'motion/react'

const AuthPage = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    currentTab,
    handleTabChange,
    submitForm,
    onInvalid
  } = useAuthForm()

  return (
    <motion.div
      {...motionSettings}
      className='flex flex-col gap-5 h-screen items-center overflow-hidden pt-[35vh]'
    >
      <CustomToaster />
      <Logo size={42} className='text-4xl' />
      <AnimatePresence mode='wait' initial={false}>
        <form className='flex flex-col gap-5' onSubmit={handleSubmit(submitForm, onInvalid)}>
          <div className='flex gap-2'>
            <Button
              className='justify-center'
              variant={currentTab === 'signin' ? 'default' : 'inactive'}
              onClick={() => handleTabChange('signin')}
            >
              Sign In
            </Button>
            <Button
              className='justify-center'
              variant={currentTab === 'signup' ? 'default' : 'inactive'}
              onClick={() => handleTabChange('signup')}
            >
              Sign Up
            </Button>
          </div>
          <motion.div
            className='flex flex-col gap-5'
            key={currentTab}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <div className='flex flex-col gap-2'>
              {currentTab === 'signup' && (
                <Input
                  {...register('name', {
                    ...authValidation.name
                  })}
                  type='text'
                  placeholder='Name'
                  className={errors.name ? 'border-red-500/30' : ''}
                />
              )}
              <Input
                type='email'
                placeholder='Email'
                className={errors.email ? 'border-red-500/30' : ''}
                {...register('email', {
                  ...authValidation.email
                })}
              />
              <Input
                type='password'
                placeholder='Password'
                className={errors.password ? 'border-red-500/30' : ''}
                {...register('password', {
                  ...authValidation.password
                })}
              />
            </div>
            {currentTab === 'signin' ? (
              <Button type='submit' disabled={isSubmitting} className='justify-center'>
                Sign In
              </Button>
            ) : (
              <Button type='submit' disabled={isSubmitting} className='justify-center'>
                Sign Up
              </Button>
            )}
          </motion.div>
        </form>
      </AnimatePresence>
    </motion.div>
  )
}

export default AuthPage
