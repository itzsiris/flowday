import Button from '@/components/ui/Button'
import { SquareArrowRightExit } from 'lucide-react'
import { toast } from 'sonner'
import { supabase } from '../../../utils/supabase'
import SideBarLink from './SideBarLink'
import SIDEBAR_DATA from './sidebar.data'

const Sidebar = () => {
  const handleSignOut = async () => {
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) {
      console.error(signOutError)
      toast.error(signOutError.message)
    } else {
      toast.success('Signed out successfully!')
    }
  }
  return (
    <aside className='border-r border-white/10 bg-background/20 backdrop-blur-sm w-48 shrink-0 p-5'>
      <ul className='flex flex-col gap-5 min-h-full'>
        {SIDEBAR_DATA.map(item => (
          <li key={item.to}>
            <SideBarLink to={item.to} icon={item.icon} label={item.label} />
          </li>
        ))}
        <li className='mt-auto'>
          <Button onClick={handleSignOut}>
            <SquareArrowRightExit size={20} />
            <span>Log out</span>
          </Button>
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar
