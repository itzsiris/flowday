import UserInfo from '@/components/Layout/Header/UserInfo'
import Logo from '@/components/ui/Logo'

const Header = () => {
  return (
    <header className='p-5 flex justify-between bg-background/20 backdrop-blur-sm border-b border-white/10 items-center'>
      <Logo />
      <UserInfo />
    </header>
  )
}

export default Header
