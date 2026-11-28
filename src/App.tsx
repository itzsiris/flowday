import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import StatusMessage from './components/ui/StatusMessage'
import { authStore } from './entities/auth'
import router from './router/router'
import { supabase } from './utils/supabase'

const App = () => {
  const isAuthLoading = authStore(state => state.isAuthLoading)
  const setSession = authStore(state => state.setSession)
  const queryClient = useQueryClient()

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        queryClient.clear()
      }
      setSession(session)
    })

    return () => data.subscription.unsubscribe()
  }, [setSession, queryClient])

  if (isAuthLoading) {
    return <StatusMessage>Loading...</StatusMessage>
  }

  return <RouterProvider router={router} />
}

export default App
