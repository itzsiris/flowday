import { supabase } from '@/utils/supabase'
import type { IForm } from './auth.types'

export const handleSignIn = async (data: Pick<IForm, 'email' | 'password'>) => {
  const { error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password
  })
  if (error) {
    throw error
  }
}

export const handleSignUp = async (data: IForm) => {
  const { error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: { data: { name: data.name } }
  })

  if (error) {
    throw error
  }
}

export default {
  handleSignIn,
  handleSignUp
}
