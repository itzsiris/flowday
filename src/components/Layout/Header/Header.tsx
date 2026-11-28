import UserInfo from '@/components/Layout/Header/UserInfo'
import Logo from '@/components/ui/Logo'

const Header = () => {
  return (
    <header className='p-5 flex justify-between bg-surface border-b border-border items-center'>
      <Logo />
      <UserInfo />
    </header>
  )
}

export default Header
