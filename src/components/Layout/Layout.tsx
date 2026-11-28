import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { motionSettings } from '@/constants/motion.settings'
import { useLocation } from 'react-router'
import CustomToaster from '../ui/CustomToaster'
import Header from './Header/Header'
import Sidebar from './Sidebar/Sidebar'

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation()
  return (
    <div className='flex flex-col h-screen text-foreground overflow-x-hidden'>
      <Header />
      <div className='flex flex-1 min-h-0'>
        <Sidebar />
        <CustomToaster />
        <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden'>
          <div className='animate-blob absolute -top-40 left-[10%] size-125 rounded-full bg-purple-600/20 blur-[120px]' />

          <div className='animate-blob animation-delay-2000 absolute top-[20%] -right-25 size-112.5 rounded-full bg-blue-500/20 blur-[120px]' />

          <div className='animate-blob animation-delay-4000 absolute -bottom-50 left-[35%] size-125 rounded-full bg-cyan-500/15 blur-[120px]' />

          <div className='bg-noise absolute inset-0 opacity-[0.035]' />
        </div>
        <main className='flex-1 overflow-y-auto'>
          <motion.div key={pathname} {...motionSettings}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default Layout
